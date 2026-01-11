
from django.contrib import admin
from django.utils.safestring import mark_safe

from main.models import Carusel

@admin.register(Carusel)
class CaruselAdmin(admin.ModelAdmin):
    list_display = ['id', 'image_preview', 'order', 'is_active']
    list_editable = ['order', 'is_active']
    list_filter = ['is_active']
    
    def image_preview(self, obj):
        if obj.image:
            return mark_safe(f'<img src="{obj.image.url}" width="100" height="100" style="object-fit: cover;" />')
        return "Нет изображения"
    image_preview.short_description = 'Превью'

