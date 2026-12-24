from django.urls import include, path
from rest_framework.routers import SimpleRouter
from . import views as v

router = SimpleRouter()
router.register('pengurus', v.PengurusViewSet, basename='pengurus')
router.register('layanan', v.LayananViewSet, basename='layanan')
router.register('berita', v.BeritaViewSet, basename='berita')
router.register('agenda', v.AgendaViewSet, basename='agenda')
router.register('tautan', v.TautanViewSet, basename='tautan')
router.register('kelola/berita', v.KelolaBeritaViewSet, basename='kelola-berita')
router.register('kelola/pesan', v.KelolaPesanViewSet, basename='kelola-pesan')

urlpatterns = [
    path('profil/', v.ProfilView.as_view()),
    path('pesan/', v.PesanCreateView.as_view()),
    path('', include(router.urls)),
]
