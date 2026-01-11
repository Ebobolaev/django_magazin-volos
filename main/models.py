from django.db import models
from django.forms import ValidationError
import os

class Carusel(models.Model):
    image = models.ImageField(upload_to='goods_images', blank=True, null=True, verbose_name='Изображение')
    order = models.PositiveIntegerField(default=0, verbose_name='Порядок')
    is_active = models.BooleanField(default=True, verbose_name='Активно')

    class Meta:
        db_table = 'carusel'
        verbose_name = 'Карусель'
        verbose_name_plural = 'Карусели'
        ordering = ['order']

    def __str__(self):
        return f"Карусель {self.id}"

def validate_video_file(value):
    ext = os.path.splitext(value.name)[1]
    valid_extensions = ['.mp4', '.webm', '.ogg']
    if not ext.lower() in valid_extensions:
        raise ValidationError('Поддерживаемые форматы видео: .mp4, .webm, .ogg')

