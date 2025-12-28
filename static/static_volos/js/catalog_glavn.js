document.addEventListener('DOMContentLoaded', function() {
    console.log('Страница загружена');
    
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
    
    
    const detailButtons = document.querySelectorAll('.btn-details');
    if(detailButtons.length > 0) {
        console.log('Найдены кнопки "Подробнее"');
        detailButtons.forEach(button => {
            button.addEventListener('click', function() {
                const productTitle = this.closest('.product-info').querySelector('.product-title').textContent;
                alert(`Товар "${productTitle}" - подробная информация появится в модальном окне`);
            });
        });
    }
    
});