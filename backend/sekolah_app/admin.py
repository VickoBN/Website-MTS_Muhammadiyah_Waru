from django.contrib import admin
from .models import Agenda, Berita, Layanan, Pengurus, PesanMasuk, Profil, TautanTerkait

admin.site.site_header = admin.site.site_title = 'Admin Website MTs Muhammadiyah Waru'

@admin.register(Profil)
class ProfilAdmin(admin.ModelAdmin):
    list_display = ('nama', 'jenis', 'telepon', 'email')
    def has_add_permission(self, request):
        return not Profil.objects.exists()
    def has_delete_permission(self, request, obj=None):
        return False

@admin.register(Pengurus)
class PengurusAdmin(admin.ModelAdmin):
    list_display = ('nama', 'jabatan', 'periode', 'urutan')
    search_fields = ('nama', 'jabatan')

@admin.register(Layanan)
class LayananAdmin(admin.ModelAdmin):
    list_display = ('nama', 'slug', 'urutan')
    search_fields = ('nama',)
    prepopulated_fields = {'slug': ('nama',)}

@admin.register(Berita)
class BeritaAdmin(admin.ModelAdmin):
    list_display = ('judul', 'status', 'tanggal_terbit')
    list_filter = ('status',)
    search_fields = ('judul', 'isi')
    prepopulated_fields = {'slug': ('judul',)}
    date_hierarchy = 'tanggal_terbit'

@admin.register(Agenda)
class AgendaAdmin(admin.ModelAdmin):
    list_display = ('nama_kegiatan', 'waktu_mulai', 'tempat')
    list_filter = ('waktu_mulai',)
    search_fields = ('nama_kegiatan',)

@admin.register(PesanMasuk)
class PesanAdmin(admin.ModelAdmin):
    list_display = ('subjek', 'nama', 'email', 'waktu_kirim', 'sudah_dibaca')
    list_filter = ('sudah_dibaca',)
    search_fields = ('nama', 'email', 'subjek')
    readonly_fields = ('nama', 'email', 'subjek', 'pesan', 'waktu_kirim', 'sudah_dibaca')
    def has_add_permission(self, request):
        return False

@admin.register(TautanTerkait)
class TautanAdmin(admin.ModelAdmin):
    list_display = ('nama', 'url', 'urutan')
    search_fields = ('nama',)
