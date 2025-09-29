from django.contrib import admin
from .models import Event

# Register your models here.

@admin.register(Event)
class EventAdmin(admin.ModelAdmin):
    list_display = ('title', 'category', 'date', 'time', 'price', 'tickets_left', 'is_popular')
    list_filter = ('category', 'is_popular', 'date')
    search_fields = ('title', 'location')
    prepopulated_fields = {'slug': ('title',)} 
