import re
from django.shortcuts import get_object_or_404, render
from django.core.paginator import Paginator
from .models import Categories, Products

def catalog(request, category_slug=None):
    goods = Products.objects.all()
    
    categories = Categories.objects.all()
    
    if category_slug and category_slug != "all":
        category = get_object_or_404(Categories, slug=category_slug)
        goods = goods.filter(category=category)
    
    selected_category_id = request.GET.get('category')
    if selected_category_id:
        selected_category = get_object_or_404(Categories, id=selected_category_id)
        goods = goods.filter(category=selected_category)
    
    length_filter = request.GET.get('length')
    if length_filter:
        filtered_goods = []
        for product in goods:
            if product.long:  
                try:
                    import re
                    numbers = re.findall(r'\d+', str(product.long))
                    if numbers:
                        length_cm = int(numbers[0])
                        
                        if length_filter == '50-60' and 50 <= length_cm <= 60:
                            filtered_goods.append(product)
                        elif length_filter == '60-70' and 60 <= length_cm <= 70:
                            filtered_goods.append(product)
                        elif length_filter == '70-80' and 70 <= length_cm <= 80:
                            filtered_goods.append(product)
                        elif length_filter == '80+' and length_cm >= 80:
                            filtered_goods.append(product)
                except (ValueError, TypeError):
                    continue
        
        product_ids = [product.id for product in filtered_goods]
        goods = goods.filter(id__in=product_ids)
    
    

    paginator = Paginator(goods, 6)

    page = request.GET.get('page', 1)
    
    current_page = paginator.page(int(page))


    context = {
        'goods': current_page,
        'current_page': current_page,
        'slug_url': category_slug,
        'selected_length': length_filter,
        'categories': categories, 
        'selected_category_id': selected_category_id,
    }

    return render(request, 'goods/catalog.html', context)

def product(request, product_id):

    product = Products.objects.get(id=product_id)

    context = {
        'product' : product
    }

    return render(request, 'goods/product.html', context=context)