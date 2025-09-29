from rest_framework.serializers import ModelSerializer
from ..models import Event
class TicketSerializers(ModelSerializer):
    class Meta:
        model = Event
        fields = ['title', 'category', 'date', 'time', 'price', 'tickets_left', 'is_popular']
