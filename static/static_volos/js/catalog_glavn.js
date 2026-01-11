document.addEventListener('DOMContentLoaded', function() {
    console.log('Страница загружена');
    
    // Плавная прокрутка для якорных ссылок
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if(targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if(targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Обработка кнопок "Подробнее"
    const detailButtons = document.querySelectorAll('.btn-details');
    const modal = document.getElementById('productModal');
    const modalClose = document.querySelector('.modal-close');
    
    if(detailButtons.length > 0) {
        console.log('Найдены кнопки "Подробнее"');
        
        detailButtons.forEach(button => {
            button.addEventListener('click', function() {
                // Получаем все данные из атрибутов
                const productData = {
                    name: this.getAttribute('data-product-name'),
                    color: this.getAttribute('data-color') || '—',
                    length: this.getAttribute('data-length') || '—',
                    weight: this.getAttribute('data-weight') || '—',
                    category: this.getAttribute('data-category') || '—',
                    is_available: this.getAttribute('data-is-available'),
                    image: this.getAttribute('data-image-url') || ''
                };
                
                console.log('Данные товара:', productData);
                
                // Открываем модальное окно с данными
                openProductModal(productData);
            });
        });
    }
    
    // Функция открытия модального окна
    function openProductModal(data) {
        // Заполняем данные в модальном окне
        const modalImage = document.getElementById('modal-product-image');
        console.log('Изображение для модального окна:', data.image);
        
        if (data.image && data.image.trim() !== '') {
            modalImage.src = data.image;
            modalImage.alt = data.name || 'Фото товара';
        } else {
            modalImage.src = ''; // Или URL заглушки
            modalImage.alt = 'Изображение отсутствует';
        }
        
        // Заполняем основные данные
        document.getElementById('modal-color').textContent = data.color;
        document.getElementById('modal-length').textContent = data.length;
        document.getElementById('modal-weight').textContent = data.weight;
        document.getElementById('modal-category').textContent = data.category;
        
        // Обрабатываем наличие товара
        const availabilityElement = document.getElementById('modal-is_available');
        if (availabilityElement) {
            // Преобразуем строку в булево значение
            let isAvailable = false;
            
            // Проверяем разные форматы значения
            if (data.is_available === 'True' || data.is_available === 'true') {
                isAvailable = true;
            } else if (data.is_available === 'False' || data.is_available === 'false') {
                isAvailable = false;
            }
            
            // Устанавливаем текст и стиль
            if (isAvailable) {
                availabilityElement.textContent = "Есть в наличии";
                availabilityElement.style.color = "#28a745"; // Зеленый
                availabilityElement.style.fontWeight = "600";
            } else {
                availabilityElement.textContent = "Нет в наличии";
                availabilityElement.style.color = "#dc3545"; // Красный
                availabilityElement.style.fontWeight = "600";
            }
        }
        
        // Показываем модальное окно
        modal.style.display = 'block';
        
        // Добавляем класс для блокировки прокрутки фона
        document.body.classList.add('modal-open');
    }
    
    // Закрытие модального окна при клике на крестик
    if (modalClose) {
        modalClose.addEventListener('click', function() {
            modal.style.display = 'none';
            document.body.classList.remove('modal-open');
        });
    }
    
    // Закрытие модального окна при клике вне его
    window.addEventListener('click', function(event) {
        if (event.target === modal) {
            modal.style.display = 'none';
            document.body.classList.remove('modal-open');
        }
    });
    
    // Закрытие модального окна при нажатии Escape
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape' && modal.style.display === 'block') {
            modal.style.display = 'none';
            document.body.classList.remove('modal-open');
        }
    });
});