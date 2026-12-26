from datetime import datetime
from pathlib import Path

from django.conf import settings
from django.core.files import File
from django.core.management.base import BaseCommand
from django.utils import timezone
from django.utils.text import slugify

from sekolah_app.models import Berita, Layanan, Pengurus, Profil, TautanTerkait

TANGGAL = {1: '2026-12-19', 2: '2026-10-02', 3: '2026-09-30'}

MISI = [
    'Meningkatkan ketaqwaan serta terbentuknya jiwa dan perilaku islami.',
    'Mengembangkan Pembelajaran Aktif, Inovatif, Kreatif, Menyenangkan dan Islami (PAIKEMI)',
    'Meningkatkan mutu pendidikan di bidang akademik dan non akademik',
    'Melestarikan dan mengembangkan olah raga, seni, dan budaya',
    'Meningkatkan keterampilan dalam IPTEK',
    'Menanamkan sikap disiplin dalam kehidupan sehari-hari',
    'Mewujudkan lingkungan sekolah yang aman, asri, indah, produktif, dan inovatif',
    'Mampu mengembangkan sikap dan kepribadian untuk bangsa dan negara',
]

PROFIL = {
    'nama': 'MTs Muhammadiyah Waru Baki Sukoharjo',
    'nama_singkat': 'MTs Muhammadiyah Waru',
    'jenis': 'pendidikan',
    'tentang': ('Madrasah Tsanawiyah Muhammadiyah Waru berdiri di tanah milik Yayasan '
                'Muhammadiyah di Dukuh Waru, Kecamatan Baki.'),
    'sejarah': ('Didirikan oleh Yayasan Muhammadiyah pada Januari 1968 dan mulai beroperasi '
                'pada 1974. Memperoleh status "Disamakan" pada 12 Maret 2000.'),
    'visi': 'Bertaqwa, Cerdas, Trampil, Disiplin, Sehat, Berwawasan Lingkungan dan Cinta Tanah Air',
    'misi': '\n'.join(MISI),
    'alamat': 'Waru RT 04/V Baki Sukoharjo',
    'telepon': '(0271) 7890679',
    'email': 'mts.waru@yahoo.com',
    'angka1_label': 'Siswa (per 11 Nov 2019)', 'angka1_nilai': '204',
    'angka2_label': 'Guru', 'angka2_nilai': '20',
    'angka3_label': 'Rombongan belajar (2019)', 'angka3_nilai': '10',
}

PENGURUS = [
    ('Ketua', 'Muh Nur Hasan Al Fathoni, S.S., M.Pd.I'),
    ('Waka Kurikulum', 'Ambar Ratno Suryonugroho, M.Eng., M.Pd'),
    ('Waka Kesiswaan', 'Seri Susanto, S.Pd'),
    ('Waka Humas', 'Drs. Salimul Hadi'),
    ('Waka Sarpras', 'Purwanto, S.Pd'),
    ('Bendahara', 'Sri Prabandani, S.Ag'),
]

BERITA = [
    (1, 'Ghaisan Athaya Sakhi Juara 3 Junior Premier League Solo KU-13',
     'Selamat kepada Ghaisan Athaya Sakhi (8B) atas Juara 3 dalam ajang '
     'Junior Premier League Solo KU-13 Tahun 2026.',
     'https://www.instagram.com/reel/DhHpfe9TEEc/'),
    (2, 'Juara 3 Bulutangkis KejurKab Sukoharjo',
     'Selamat kepada Shakila Risma Putri Irawan (8B) atas Juara 3 KejurKab '
     'Bulu Tangkis Sukoharjo kategori pemula Tahun 2026.',
     'https://www.instagram.com/reel/Dd-uClipDht/'),
    (3, 'Alyskia Putri Maharani Juara 1 KejurKab Sukoharjo',
     'Selamat kepada Alyskia Putri Maharani (7A) atas Juara 1 KejurKab '
     'Sukoharjo cabang bulu tangkis kategori anak.',
     'https://www.instagram.com/reel/Dd6nvsMpmbH/'),
]

TAUTAN = [
    ('PP Muhammadiyah', 'https://muhammadiyah.or.id/'),
    ('Instagram', 'https://www.instagram.com/mtsmuhwaru'),
    ('TikTok', 'https://www.tiktok.com/@matmuwa'),
    ('Facebook', 'https://www.facebook.com/share/1AJPkvEgcN/'),
]


def isi_gambar(obj, field, *nama_file):
    """Pasang gambar pertama yang ditemukan, jika field masih kosong."""
    gambar = getattr(obj, field)
    if gambar:
        return
    for nama in nama_file:
        path = Path(settings.BASE_DIR) / 'seed_images' / nama
        if path.exists():
            with path.open('rb') as f:
                gambar.save(nama, File(f))
            return


class Command(BaseCommand):
    help = 'Mengisi data riil MTs Muhammadiyah Waru.'

    def handle(self, *args, **options):
        profil = Profil.objects.first() or Profil()
        for field, nilai in PROFIL.items():
            setattr(profil, field, nilai)
        profil.save()
        isi_gambar(profil, 'gambar_hero', 'hero.jpg', 'hero.jpeg')

        for urutan, (jabatan, nama) in enumerate(PENGURUS, 1):
            Pengurus.objects.get_or_create(
                jabatan=jabatan, nama=nama, defaults={'urutan': urutan})

        for urutan, nama in enumerate(['Reguler', 'Tahfidz', 'Multimedia'], 1):
            Layanan.objects.get_or_create(
                nama=nama,
                defaults={'urutan': urutan, 'ringkasan': f'Program kelas {nama}.'})

        for nomor, judul, isi, sumber in BERITA:
            tanggal = timezone.make_aware(datetime.fromisoformat(TANGGAL[nomor]))
            berita = Berita.objects.filter(isi__contains=sumber).first() or Berita()
            if not berita.pk:
                berita.slug = slugify(judul)
            berita.judul = judul
            berita.ringkasan = isi
            berita.isi = f'{isi}\n\nSumber: {sumber}'
            berita.tanggal_terbit = tanggal
            berita.status = 'terbit'
            berita.save()
            isi_gambar(berita, 'gambar_sampul', f'berita{nomor}.jpg')


        for urutan, (nama, url) in enumerate(TAUTAN, 1):
            TautanTerkait.objects.update_or_create(
                nama=nama, defaults={'url': url, 'urutan': urutan})

        self.stdout.write(self.style.SUCCESS('Data berhasil diisi.'))