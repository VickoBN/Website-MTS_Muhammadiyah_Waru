from django.core.management.base import BaseCommand
from sekolah_app.models import Layanan, Pengurus, Profil, TautanTerkait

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

class Command(BaseCommand):
    help = 'Mengisi data riil MTs Muhammadiyah Waru.'
    def handle(self, *args, **options):
        if not Profil.objects.exists():
            Profil.objects.create(**PROFIL)
        for urutan, (jabatan, nama) in enumerate(PENGURUS, 1):
            Pengurus.objects.get_or_create(jabatan=jabatan, nama=nama, defaults={'urutan': urutan})
        for urutan, nama in enumerate(['Reguler', 'Tahfidz', 'Multimedia'], 1):
            Layanan.objects.get_or_create(
                nama=nama, defaults={'urutan': urutan, 'ringkasan': f'Program kelas {nama}.'})
        TautanTerkait.objects.get_or_create(
            nama='PP Muhammadiyah', defaults={'url': 'https://muhammadiyah.or.id/'})
        self.stdout.write(self.style.SUCCESS('Data berhasil diisi.'))
