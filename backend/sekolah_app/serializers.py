from rest_framework import serializers
from .models import Agenda, Berita, Layanan, Pengurus, PesanMasuk, Profil, TautanTerkait

def buat(model_, fields_='__all__'):
    class Meta:
        model = model_
        fields = fields_
    return type(f'{model_.__name__}Serializer', (serializers.ModelSerializer,), {'Meta': Meta})

ProfilSerializer = buat(Profil)
PengurusSerializer = buat(Pengurus)
LayananSerializer = buat(Layanan)
BeritaSerializer = buat(Berita)
AgendaSerializer = buat(Agenda)
TautanSerializer = buat(TautanTerkait)

class PesanSerializer(serializers.ModelSerializer):
    class Meta:
        model = PesanMasuk
        fields = ['id', 'nama', 'email', 'subjek', 'pesan', 'waktu_kirim', 'sudah_dibaca']
        read_only_fields = ['waktu_kirim', 'sudah_dibaca']
    def validate_pesan(self, value):
        if len(value.strip()) < 20:
            raise serializers.ValidationError('Pesan minimal 20 karakter.')
        return value

class KelolaPesanSerializer(PesanSerializer):
    class Meta(PesanSerializer.Meta):
        read_only_fields = ['nama', 'email', 'subjek', 'pesan', 'waktu_kirim']
