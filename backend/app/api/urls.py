from django.urls import path
from rest_framework.routers import DefaultRouter
from .views import PostViewSet, TutorViewSet, OrderViewSet, UserViewSet

router = DefaultRouter()
router.register(r'events', PostViewSet, basename='events')
router.register(r'tutors', TutorViewSet, basename='tutors')
router.register(r'orders', OrderViewSet, basename='orders')
router.register(r'users', UserViewSet, basename='users')

urlpatterns = router.urls
