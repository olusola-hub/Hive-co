from rest_framework.serializers import ModelSerializer, CharField
from rest_framework import serializers
from django.contrib.auth.models import User
from ..models import Event, Tutor, Order, StudentProfile


class TicketSerializers(ModelSerializer):
    class Meta:
        model = Event
        fields = ['id', 'title', 'category', 'date', 'time', 'location',
                  'price', 'tickets_left', 'is_popular', 'rating', 'is_free', 'image']


class TutorSerializer(ModelSerializer):
    class Meta:
        model = Tutor
        fields = ['id', 'name', 'bio', 'expertise', 'hourly_rate',
                  'rating', 'total_students', 'availability', 'is_active', 'image']


class OrderSerializer(ModelSerializer):
    event_title = CharField(source='event.title', read_only=True)
    user_email = CharField(source='user.email', read_only=True)

    class Meta:
        model = Order
        fields = ['id', 'user_email', 'event_title',
                  'quantity', 'total_price', 'status', 'created_at']


class StudentProfileSerializer(ModelSerializer):
    username = CharField(source='user.username', read_only=True)
    email = CharField(source='user.email', read_only=True)

    class Meta:
        model = StudentProfile
        fields = ['username', 'email', 'major', 'year', 'bio', 'avatar']


class UserRegistrationSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True)

    class Meta:
        model = User
        fields = ['username', 'email', 'password', 'first_name', 'last_name']

    def create(self, validated_data):
        user = User.objects.create_user(**validated_data)
        StudentProfile.objects.create(user=user)
        return user


class UserLoginSerializer(serializers.Serializer):
    username = serializers.CharField()
    password = serializers.CharField(write_only=True)
