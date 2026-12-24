from datetime import timedelta
from django.contrib.auth.models import User
from django.core.cache import cache
from django.utils import timezone
from rest_framework.test import APITestCase
from .models import Berita, PesanMasuk, Profil

PESAN = {'nama': 'Uji', 'email': 'uji@example.com', 'subjek': 'Tes',
         'pesan': 'Ini pesan uji yang cukup panjang.'}
BERITA = {'judul': 'Judul', 'ringkasan': 'r', 'isi': 'i', 'status': 'terbit'}

class ApiTest(APITestCase):
    def setUp(self):
        cache.clear()
        Profil.objects.create(nama='Uji', nama_singkat='Uji')
    def test_endpoint_publik(self):
        for url in ['profil', 'pengurus', 'layanan', 'berita', 'agenda', 'tautan']:
            self.assertEqual(self.client.get(f'/api/{url}/').status_code, 200, url)
    def test_draf_dan_masa_depan_tersembunyi(self):
        draf = Berita.objects.create(**{**BERITA, 'status': 'draf'})
        nanti = Berita.objects.create(**BERITA, tanggal_terbit=timezone.now() + timedelta(days=1))
        self.assertEqual(self.client.get('/api/berita/').data['count'], 0)
        for b in (draf, nanti):
            self.assertEqual(self.client.get(f'/api/berita/{b.slug}/').status_code, 404)
        self.assertNotEqual(draf.slug, nanti.slug)
    def test_pesan_valid(self):
        self.assertEqual(self.client.post('/api/pesan/', PESAN).status_code, 201)
        self.assertEqual(PesanMasuk.objects.count(), 1)
    def test_pesan_tidak_valid(self):
        r = self.client.post('/api/pesan/', {**PESAN, 'pesan': 'pendek'})
        self.assertEqual(r.status_code, 400)
        self.assertIn('pesan', r.data)
    def test_tanpa_token(self):
        self.assertEqual(self.client.get('/api/kelola/berita/').status_code, 401)
    def test_staf_dan_non_staf(self):
        for nama, staf, kode in [('staf', True, 201), ('biasa', False, 403)]:
            User.objects.create_user(nama, password='sandi-uji-123', is_staff=staf)
            token = self.client.post('/api/auth/token/',
                                     {'username': nama, 'password': 'sandi-uji-123'}).data['access']
            r = self.client.post('/api/kelola/berita/', BERITA,
                                 HTTP_AUTHORIZATION=f'Bearer {token}')
            self.assertEqual(r.status_code, kode)
