from django.db import models

class Categories(models.Model):
    name = models.CharField(max_length=150, unique=True, verbose_name='Название')
    slug = models.SlugField(max_length=200, blank=True, unique=True, null=True, verbose_name='URL')

    class Meta:
        db_table = 'category'
        verbose_name = 'Категория'
        verbose_name_plural = 'Категории'

    def __str__(self):
        return self.name

class Products(models.Model):
    name = models.CharField(max_length=150, unique=True, verbose_name='Название')
    slug = models.SlugField(max_length=200, blank=True, unique=True, null=True, verbose_name='URL')
    description = models.TextField(blank=True, null=True, verbose_name='Описание')
    image = models.ImageField(upload_to='goods_images', blank=True, null=True, verbose_name='Изображение')
    price = models.DecimalField(default=0.00, max_digits=7, decimal_places=2, verbose_name='Цена')
    category = models.ForeignKey(to=Categories, on_delete=models.CASCADE, verbose_name='Категория')
    color = models.TextField(blank=True, null=True, verbose_name='Цвет')
    long = models.TextField(blank=True, null=True, verbose_name='Длина точная')
    weight = models.TextField(blank=True, null=True, verbose_name='Весы')
    is_available = models.BooleanField(default=True, verbose_name='Есть в наличии?')

    def get_availability_text(self):
        return "Есть в наличии" if self.is_available else "Нет в наличии"

    def formatted_id(self):
        return f"id - {self.id:05d}" 

    class Meta:
        db_table = 'product'
        verbose_name = 'Продукт'
        verbose_name_plural = 'Продукты'

    def __str__(self):
        return self.name





    