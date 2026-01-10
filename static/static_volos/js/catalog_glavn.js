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
                const productCard = this.closest('.product-card');
                const productInfo = this.closest('.product-info');
                
                const productTitle = productInfo.querySelector('.product-title').textContent;
                const productImageSrc = productCard.querySelector('.product-image').src;
                
                const productData = {
                    color: this.getAttribute('data-color'),
                    length: this.getAttribute('data-length'),
                    weight: this.getAttribute('data-weight'),
                    category: this.getAttribute('data-category') ,
                    image: productImageSrc
                };
                
                openProductModal(productTitle, productData);
            });
        });
    }
    
    let currentModal = null;
    
    function lockBackground() {
        document.body.classList.add('modal-open');
        document.body.style.paddingRight = window.innerWidth - document.documentElement.clientWidth + 'px';
    }
    
    function unlockBackground() {
        document.body.classList.remove('modal-open');
        document.body.style.paddingRight = '';
    }
    
    
    function disableBackgroundElements() {
        if (currentModal) {
            const interactiveElements = document.querySelectorAll(
                'a, button, input, select, textarea, [tabindex]'
            );
            
            interactiveElements.forEach(element => {
                if (!currentModal.contains(element)) {
                    element.setAttribute('data-previous-tabindex', element.getAttribute('tabindex') || '');
                    element.setAttribute('tabindex', '-1');
                    element.style.pointerEvents = 'none';
                }
            });
        }
    }
    
    function enableBackgroundElements() {
        const interactiveElements = document.querySelectorAll(
            '[data-previous-tabindex]'
        );
        
        interactiveElements.forEach(element => {
            const previousTabindex = element.getAttribute('data-previous-tabindex');
            if (previousTabindex !== null) {
                element.setAttribute('tabindex', previousTabindex);
                element.removeAttribute('data-previous-tabindex');
            } else {
                element.removeAttribute('tabindex');
            }
            element.style.pointerEvents = '';
        });
    }
    
    const originalLockBackground = lockBackground;
    lockBackground = function() {
        originalLockBackground();
        disableBackgroundElements();
    };
    
    const originalUnlockBackground = unlockBackground;
    unlockBackground = function() {
        originalUnlockBackground();
        enableBackgroundElements();
    };
});