from django.urls import path
from main import views
from django.conf import settings
from django.conf.urls.static import static
from goods import views

app_name = "goods"



urlpatterns = [
    path('', views.catalog, name='index'),  
    path('<slug:category_slug>/', views.catalog, name='category'),  
    path('product/<int:product_id>/', views.product, name='product'),  
]
if settings.DEBUG:
    urlpatterns += static(settings.STATIC_URL, document_root=settings.STATIC_ROOT)
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)