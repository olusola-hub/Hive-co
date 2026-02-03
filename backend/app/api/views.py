from rest_framework.viewsets import ModelViewSet
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework import status
from rest_framework.permissions import IsAuthenticated, AllowAny
from django.contrib.auth.models import User
from django.contrib.auth import authenticate
from ..models import Event, Tutor, Order, StudentProfile
from .serializers import (
    TicketSerializers, TutorSerializer, OrderSerializer,
    StudentProfileSerializer, UserRegistrationSerializer, UserLoginSerializer
)


class PostViewSet(ModelViewSet):
    queryset = Event.objects.all()
    serializer_class = TicketSerializers

    @action(detail=False, methods=['post'], permission_classes=[AllowAny])
    def create_event(self, request):
        """Create a new event"""
        serializer = self.get_serializer(data=request.data)
        if serializer.is_valid():
            serializer.save(
                created_by=request.user if request.user.is_authenticated else None)
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class TutorViewSet(ModelViewSet):
    queryset = Tutor.objects.all()
    serializer_class = TutorSerializer

    @action(detail=False, methods=['post'], permission_classes=[IsAuthenticated])
    def create_tutor(self, request):
        """Create a new tutor profile"""
        data = request.data
        try:
            tutor = Tutor.objects.create(
                user=request.user,
                name=data.get('name'),
                bio=data.get('bio', ''),
                expertise=data.get('expertise'),
                hourly_rate=data.get('hourly_rate'),
                availability=data.get('availability', ''),
            )
            serializer = self.get_serializer(tutor)
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        except Exception as e:
            return Response({'error': str(e)}, status=status.HTTP_400_BAD_REQUEST)


class OrderViewSet(ModelViewSet):
    serializer_class = OrderSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return Order.objects.filter(user=self.request.user)

    @action(detail=False, methods=['post'])
    def create_order(self, request):
        """Create an order for an event ticket"""
        event_id = request.data.get('event_id')
        quantity = int(request.data.get('quantity', 1))

        try:
            event = Event.objects.get(id=event_id)
            if event.tickets_left < quantity:
                return Response(
                    {'error': 'Not enough tickets available'},
                    status=status.HTTP_400_BAD_REQUEST
                )

            total_price = event.price * quantity if not event.is_free else 0
            order = Order.objects.create(
                user=request.user,
                event=event,
                quantity=quantity,
                total_price=total_price
            )

            # Decrease tickets available
            event.tickets_left -= quantity
            event.save()

            serializer = self.get_serializer(order)
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        except Event.DoesNotExist:
            return Response({'error': 'Event not found'}, status=status.HTTP_404_NOT_FOUND)
        except Exception as e:
            return Response({'error': str(e)}, status=status.HTTP_400_BAD_REQUEST)

    @action(detail=False, methods=['get'])
    def my_orders(self, request):
        """Get current user's orders"""
        orders = Order.objects.filter(user=request.user)
        serializer = self.get_serializer(orders, many=True)
        return Response(serializer.data)


class UserViewSet(ModelViewSet):
    queryset = User.objects.all()
    permission_classes = [AllowAny]

    @action(detail=False, methods=['post'], permission_classes=[AllowAny])
    def register(self, request):
        """Register a new user"""
        serializer = UserRegistrationSerializer(data=request.data)
        if serializer.is_valid():
            user = serializer.save()
            return Response(
                {'message': 'User registered successfully', 'user_id': user.id},
                status=status.HTTP_201_CREATED
            )
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    @action(detail=False, methods=['post'], permission_classes=[AllowAny])
    def login(self, request):
        """Login a user and return user info"""
        serializer = UserLoginSerializer(data=request.data)
        if serializer.is_valid():
            username = serializer.validated_data['username']
            password = serializer.validated_data['password']
            user = authenticate(username=username, password=password)

            if user is not None:
                return Response({
                    'id': user.id,
                    'username': user.username,
                    'email': user.email,
                    'first_name': user.first_name,
                    'last_name': user.last_name
                })
            return Response(
                {'error': 'Invalid credentials'},
                status=status.HTTP_401_UNAUTHORIZED
            )
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    @action(detail=False, methods=['get'], permission_classes=[IsAuthenticated])
    def profile(self, request):
        """Get current user's profile"""
        try:
            profile = StudentProfile.objects.get(user=request.user)
            serializer = StudentProfileSerializer(profile)
            return Response(serializer.data)
        except StudentProfile.DoesNotExist:
            return Response({'error': 'Profile not found'}, status=status.HTTP_404_NOT_FOUND)
