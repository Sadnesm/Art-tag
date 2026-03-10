from django.contrib import admin
from .models import Tag, ImagePost

@admin.register(Tag)
class TagAdmin(admin.ModelAdmin):
    list_display = ('id', 'name')
    search_fields = ('name',)

@admin.register(ImagePost)
class ImagePostAdmin(admin.ModelAdmin):
    list_display = ('id', 'title', 'created_at')
    list_filter = ('tags',)
    filter_horizontal = ('tags',)