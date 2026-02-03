from django.db import models
from django.utils.text import slugify
from django.contrib.auth.models import User


class Event(models.Model):
    CATEGORY_CHOICES = [
        ('food', 'Food'),
        ('art', 'Art'),
        ('education', 'Education'),
        ('party', 'Party'),
        ('other', 'Other'),
    ]

    title = models.CharField(max_length=255)
    slug = models.SlugField(unique=True, blank=True)
    category = models.CharField(max_length=50, choices=CATEGORY_CHOICES)
    is_popular = models.BooleanField(default=False)
    rating = models.DecimalField(
        max_digits=2, decimal_places=1, null=True, blank=True)
    date = models.DateField()
    time = models.TimeField()
    location = models.CharField(max_length=255)
    price = models.DecimalField(
        max_digits=6, decimal_places=2, null=True, blank=True)
    is_free = models.BooleanField(default=False)
    tickets_left = models.PositiveIntegerField(default=0)
    image = models.ImageField(upload_to='event_images/', blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)
    created_by = models.ForeignKey(
        User, on_delete=models.CASCADE, null=True, blank=True)

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.title)
        super().save(*args, **kwargs)

    def __str__(self):
        return self.title


class Tutor(models.Model):
    EXPERTISE_CHOICES = [
        ('math', 'Mathematics'),
        ('science', 'Science'),
        ('english', 'English'),
        ('history', 'History'),
        ('coding', 'Coding'),
        ('art', 'Art'),
        ('music', 'Music'),
        ('other', 'Other'),
    ]

    user = models.OneToOneField(User, on_delete=models.CASCADE)
    name = models.CharField(max_length=255)
    bio = models.TextField(blank=True)
    expertise = models.CharField(max_length=50, choices=EXPERTISE_CHOICES)
    hourly_rate = models.DecimalField(max_digits=6, decimal_places=2)
    rating = models.DecimalField(max_digits=2, decimal_places=1, default=5.0)
    total_students = models.PositiveIntegerField(default=0)
    availability = models.CharField(
        max_length=255, help_text="e.g., Mon-Fri 3PM-8PM")
    is_active = models.BooleanField(default=True)
    image = models.ImageField(upload_to='tutor_images/', blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.name


class Order(models.Model):
    STATUS_CHOICES = [
        ('pending', 'Pending'),
        ('completed', 'Completed'),
        ('cancelled', 'Cancelled'),
    ]

    user = models.ForeignKey(User, on_delete=models.CASCADE)
    event = models.ForeignKey(Event, on_delete=models.CASCADE)
    quantity = models.PositiveIntegerField(default=1)
    total_price = models.DecimalField(max_digits=10, decimal_places=2)
    status = models.CharField(
        max_length=20, choices=STATUS_CHOICES, default='pending')
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"Order {self.id} - {self.user.username} - {self.event.title}"


class StudentProfile(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE)
    major = models.CharField(max_length=255, blank=True)
    year = models.CharField(max_length=50, choices=[('1st', '1st Year'), ('2nd', '2nd Year'), (
        '3rd', '3rd Year'), ('4th', '4th Year'), ('other', 'Other')], blank=True)
    bio = models.TextField(blank=True)
    avatar = models.ImageField(
        upload_to='student_avatars/', blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.user.username}'s Profile"
