from django.http import Http404
from django.utils import timezone
from rest_framework import filters, generics, mixins, permissions, viewsets
from rest_framework.pagination import PageNumberPagination
from rest_framework.throttling import ScopedRateThrottle
from . import serializers as s
from .models import Agenda, Berita, Layanan, Pengurus, PesanMasuk, Profil, TautanTerkait

class IsStaf(permissions.BasePermission):
    def has_permission(self, request, view):
        return bool(request.user and request.user.is_authenticated and request.user.is_staff)

class Publik:
    authentication_classes = []
    permission_classes = [permissions.AllowAny]

class ProfilView(Publik, generics.RetrieveAPIView):
    serializer_class = s.ProfilSerializer
    def get_object(self):
        profil = Profil.objects.first()
        if profil is None:
            raise Http404
        return profil

class PengurusViewSet(Publik, viewsets.ReadOnlyModelViewSet):
    queryset = Pengurus.objects.all()
    serializer_class = s.PengurusSerializer

class LayananViewSet(Publik, viewsets.ReadOnlyModelViewSet):
    queryset = Layanan.objects.all()
    serializer_class = s.LayananSerializer
    lookup_field = 'slug'

class TautanViewSet(Publik, viewsets.ReadOnlyModelViewSet):
    queryset = TautanTerkait.objects.all()
    serializer_class = s.TautanSerializer

class HalamanBerita(PageNumberPagination):
    page_size = 6

class BeritaViewSet(Publik, viewsets.ReadOnlyModelViewSet):
    serializer_class = s.BeritaSerializer
    lookup_field = 'slug'
    pagination_class = HalamanBerita
    filter_backends = [filters.SearchFilter]
    search_fields = ['judul', 'isi']
    def get_queryset(self):
        return Berita.objects.terbit()

class AgendaViewSet(Publik, viewsets.ReadOnlyModelViewSet):
    serializer_class = s.AgendaSerializer
    def get_queryset(self):
        waktu = self.request.query_params.get('waktu')
        if waktu == 'akan-datang':
            return Agenda.objects.filter(waktu_mulai__gte=timezone.now()).order_by('waktu_mulai')
        if waktu == 'selesai':
            return Agenda.objects.filter(waktu_mulai__lt=timezone.now()).order_by('-waktu_mulai')
        return Agenda.objects.all()

class PesanCreateView(Publik, generics.CreateAPIView):
    serializer_class = s.PesanSerializer
    throttle_classes = [ScopedRateThrottle]
    throttle_scope = 'pesan'

class KelolaBeritaViewSet(viewsets.ModelViewSet):
    queryset = Berita.objects.all()
    serializer_class = s.BeritaSerializer
    permission_classes = [IsStaf]

class KelolaPesanViewSet(mixins.ListModelMixin, mixins.RetrieveModelMixin,
                         mixins.UpdateModelMixin, viewsets.GenericViewSet):
    queryset = PesanMasuk.objects.all()
    serializer_class = s.KelolaPesanSerializer
    permission_classes = [IsStaf]
