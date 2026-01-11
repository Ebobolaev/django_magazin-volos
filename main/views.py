from django.shortcuts import render
from .models import Carusel

def index(request):

    carousel_images = Carusel.objects.filter(is_active=True).order_by('order')
    
    context = {
        'carousel_images': carousel_images,
    }

    return render(request, 'main/index.html', context)

