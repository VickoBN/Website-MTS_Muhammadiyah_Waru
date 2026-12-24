from django.core.exceptions import ValidationError
from django.db import models
from django.utils import timezone
from django.utils.text import slugify

def slug_unik(obj, teks):
    dasar = slugify(teks)[:200] or 'item'
    slug, nomor = dasar, 2
    while type(obj).objects.filter(slug=slug).exclude(pk=obj.pk).exists():
        slug, nomor = f'{dasar}-{nomor}', nomor + 1
    return slug

class Profil(models.Model):
    JENIS = [('prm', 'PRM'), ('pendidikan', 'AUM pendidikan'), ('kesehatan', 'AUM kesehatan'),
             ('sosial', 'AUM sosial'), ('ekonomi', 'AUM ekonomi'), ('lainnya', 'AUM lainnya')]
    nama = models.CharField(max_length=200)
    nama_singkat = models.CharField(max_length=50)
    jenis = models.CharField(max_length=20, choices=JENIS, default='pendidikan')
    organisasi_induk = models.CharField(max_length=200, blank=True)
    tagline = models.CharField(max_length=200, blank=True)
    tentang = models.TextField(blank=True)
    sejarah = models.TextField(blank=True)
    visi = models.TextField(blank=True)
    misi = models.TextField(blank=True, help_text='Satu misi per baris.')
    alamat = models.CharField(max_length=255, blank=True)
    telepon = models.CharField(max_length=30, blank=True)
    email = models.EmailField(blank=True)
    jam_layanan = models.CharField(max_length=100, blank=True)
    gambar_hero = models.ImageField(upload_to='hero/', blank=True)
    angka1_label = models.CharField(max_length=50, blank=True)
    angka1_nilai = models.CharField(max_length=30, blank=True)
    angka2_label = models.CharField(max_length=50, blank=True)
    angka2_nilai = models.CharField(max_length=30, blank=True)
    angka3_label = models.CharField(max_length=50, blank=True)
    angka3_nilai = models.CharField(max_length=30, blank=True)
    class Meta:
        verbose_name_plural = 'Profil'
    def __str__(self):
        return self.nama
    def save(self, *args, **kwargs):
        if not self.pk and Profil.objects.exists():
            raise ValidationError('Profil hanya boleh satu baris.')
        super().save(*args, **kwargs)

class Pengurus(models.Model):
    nama = models.CharField(max_length=150)
    jabatan = models.CharField(max_length=100)
    periode = models.CharField(max_length=20, blank=True)
    foto = models.ImageField(upload_to='pengurus/', blank=True)
    urutan = models.PositiveIntegerField(default=0)
    class Meta:
        ordering = ['urutan', 'id']
        verbose_name_plural = 'Pengurus'
    def __str__(self):
        return f'{self.jabatan}: {self.nama}'

class Layanan(models.Model):
    nama = models.CharField(max_length=150)
    slug = models.SlugField(max_length=220, unique=True, blank=True)
    ringkasan = models.CharField(max_length=300, blank=True)
    deskripsi = models.TextField(blank=True)
    gambar = models.ImageField(upload_to='layanan/', blank=True)
    urutan = models.PositiveIntegerField(default=0)
    class Meta:
        ordering = ['urutan', 'nama']
        verbose_name_plural = 'Layanan'
    def __str__(self):
        return self.nama
    def save(self, *args, **kwargs):
        self.slug = self.slug or slug_unik(self, self.nama)
        super().save(*args, **kwargs)

class BeritaQuerySet(models.QuerySet):
    def terbit(self):
        return self.filter(status='terbit', tanggal_terbit__lte=timezone.now())

class Berita(models.Model):
    judul = models.CharField(max_length=200)
    slug = models.SlugField(max_length=220, unique=True, blank=True)
    ringkasan = models.CharField(max_length=300)
    isi = models.TextField()
    gambar_sampul = models.ImageField(upload_to='berita/', blank=True)
    tanggal_terbit = models.DateTimeField(default=timezone.now)
    status = models.CharField(max_length=10, default='draf',
                              choices=[('draf', 'Draf'), ('terbit', 'Terbit')])
    objects = BeritaQuerySet.as_manager()
    class Meta:
        ordering = ['-tanggal_terbit', '-id']
        verbose_name_plural = 'Berita'
    def __str__(self):
        return self.judul
    def save(self, *args, **kwargs):
        self.slug = self.slug or slug_unik(self, self.judul)
        super().save(*args, **kwargs)

class Agenda(models.Model):
    nama_kegiatan = models.CharField(max_length=200)
    waktu_mulai = models.DateTimeField()
    tempat = models.CharField(max_length=200, blank=True)
    keterangan = models.TextField(blank=True)
    class Meta:
        ordering = ['waktu_mulai']
        verbose_name_plural = 'Agenda'
    def __str__(self):
        return self.nama_kegiatan

class PesanMasuk(models.Model):
    nama = models.CharField(max_length=150)
    email = models.EmailField()
    subjek = models.CharField(max_length=200)
    pesan = models.TextField()
    waktu_kirim = models.DateTimeField(auto_now_add=True)
    sudah_dibaca = models.BooleanField(default=False)
    class Meta:
        ordering = ['-waktu_kirim']
        verbose_name_plural = 'Pesan masuk'
    def __str__(self):
        return f'{self.subjek} dari {self.nama}'

class TautanTerkait(models.Model):
    nama = models.CharField(max_length=150)
    url = models.URLField()
    urutan = models.PositiveIntegerField(default=0)
    class Meta:
        ordering = ['urutan', 'nama']
        verbose_name_plural = 'Tautan terkait'
    def __str__(self):
        return self.nama
