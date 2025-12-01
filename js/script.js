// Основной объект приложения
const CoffeeLab = {
    // Данные товаров
    products: [
        {
            id: 1,
            name: "Эфиопия Сидамо",
            description: "Цветочный аромат с нотками цитруса и ягод. Легкая кислинка и долгое послевкусие.",
            price: 1200,
            category: "arabica",
            roast: "светлая",
            weight: 250,
            image: "https://i.pinimg.com/736x/96/79/e1/9679e170ad3dd9fc1e4f53f7afd8b5a1.jpg",
            featured: true
        },
        {
            id: 2,
            name: "Колумбия Супремо",
            description: "Сбалансированный вкус с нотами карамели, орехов и горького шоколада.",
            price: 1100,
            category: "arabica",
            roast: "средняя",
            weight: 250,
            image: "https://i.pinimg.com/736x/96/79/e1/9679e170ad3dd9fc1e4f53f7afd8b5a1.jpg",
            featured: true
        },
        {
            id: 3,
            name: "Бразилия Сантос",
            description: "Мягкий кофе с шоколадными нотами и легкой сладостью. Идеален для эспрессо.",
            price: 950,
            category: "arabica",
            roast: "средняя",
            weight: 250,
            image: "https://i.pinimg.com/736x/96/79/e1/9679e170ad3dd9fc1e4f53f7afd8b5a1.jpg",
            featured: true
        },
        {
            id: 4,
            name: "Индия Робуста",
            description: "Крепкий, насыщенный кофе с землистыми нотами. Высокое содержание кофеина.",
            price: 850,
            category: "robusta",
            roast: "темная",
            weight: 250,
            image: "https://img.freepik.com/premium-psd/glossy-foil-coffee-bag-packaging-mockup_47987-6370.jpg?size=626&ext=jpg",
            featured: false
        },
        {
            id: 5,
            name: "Эспрессо Итальяно",
            description: "Смесь арабики и робусты для идеального эспрессо с густой кремой.",
            price: 1050,
            category: "blend",
            roast: "темная",
            weight: 250,
            image: "https://img.freepik.com/premium-psd/craft-paper-coffee-pouch-bag-mockup_475259-1383.jpg?semt=ais_hybrid",
            featured: false
        },
        {
            id: 6,
            name: "Кения AA",
            description: "Яркая кислинка, ягодные ноты и винное послевкусие. Премиальный сорт.",
            price: 1400,
            category: "arabica",
            roast: "светлая",
            weight: 250,
            image: "https://i.pinimg.com/736x/96/79/e1/9679e170ad3dd9fc1e4f53f7afd8b5a1.jpg",
            featured: false
        },
        {
            id: 7,
            name: "Вьетнам Робуста",
            description: "Крепкий, с дымными нотами и горьковатым послевкусием. Для любителей крепкого кофе.",
            price: 800,
            category: "robusta",
            roast: "темная",
            weight: 250,
            image: "https://img.freepik.com/premium-psd/glossy-foil-coffee-bag-packaging-mockup_47987-6370.jpg?size=626&ext=jpg",
            featured: false
        },
        {
            id: 8,
            name: "Уганда Органик",
            description: "Органический кофе с нотами темного шоколада и сухофруктов.",
            price: 1300,
            category: "arabica",
            roast: "средняя",
            weight: 250,
            image: "https://i.pinimg.com/736x/96/79/e1/9679e170ad3dd9fc1e4f53f7afd8b5a1.jpg",
            featured: false
        },
        {
            id: 9,
            name: "Мексика Альтура",
            description: "Мягкий кофе с ореховыми нотами и легкой сладостью. Идеален для фильтра.",
            price: 1000,
            category: "arabica",
            roast: "средняя",
            weight: 250,
            image: "https://i.pinimg.com/736x/96/79/e1/9679e170ad3dd9fc1e4f53f7afd8b5a1.jpg",
            featured: false
        },
        {
            id: 10,
            name: "Френч-пресс",
            description: "Стеклянный френч-пресс на 1 литр. Идеален для приготовления насыщенного кофе.",
            price: 2500,
            category: "accessory",
            type: "френч-пресс",
            material: "стекло, пластик, нерж. сталь",
            image: "https://designboom.ru/upload/iblock/63b/63b0aec26a53125a60eb4281e582c689.jpeg",
            featured: false
        },
        {
            id: 11,
            name: "Кофемолка ручная",
            description: "Ручная кофемолка с керамическими жерновами для идеального помола.",
            price: 3200,
            category: "accessory",
            type: "кофемолка",
            material: "дерево, керамика, металл",
            image: "https://coffeestate.ru/upload/iblock/ad6/hhl89tj4c3ub5l7ru12bcpv1e17n8vc0.jpg",
            featured: false
        },
        {
            id: 12,
            name: "Набор для пуровера",
            description: "Полный набор для приготовления кофе пуровером: V60, кеттл, фильтры, стакан.",
            price: 4800,
            category: "accessory",
            type: "набор",
            material: "керамика, стекло, нерж. сталь",
            image: "https://avatars.mds.yandex.net/get-mpic/6217624/img_id3424333640769638875.jpeg/orig",
            featured: false
        }
    ],

    // Инициализация приложения
    init: function() {
        this.setupNavigation();
        this.loadProducts();
        this.setupFilters();
        this.setupContactForm();
        this.setupProductSelect();
        this.setupCartButtons();
    },

    // Настройка навигации
    setupNavigation: function() {
        const currentPage = window.location.pathname.split('/').pop();
        const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
        
        navLinks.forEach(link => {
            const linkPage = link.getAttribute('href');
            if (linkPage === currentPage || (currentPage === '' && linkPage === 'index.html')) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });

        // Плавная прокрутка для внутренней навигации
        document.querySelectorAll('.page-nav a').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                e.preventDefault();
                
                const targetId = this.getAttribute('href');
                if (targetId === '#top') {
                    window.scrollTo({
                        top: 0,
                        behavior: 'smooth'
                    });
                } else {
                    const targetElement = document.querySelector(targetId);
                    if (targetElement) {
                        window.scrollTo({
                            top: targetElement.offsetTop - 100,
                            behavior: 'smooth'
                        });
                    }
                }
            });
        });
    },

    // Загрузка товаров
    loadProducts: function() {
        const featuredContainer = document.getElementById('featured-products');
        const catalogContainer = document.getElementById('products-container');
        
        if (featuredContainer) {
            this.renderFeaturedProducts(featuredContainer);
        }
        
        if (catalogContainer) {
            this.renderAllProducts(catalogContainer);
        }
    },

    // Отображение избранных товаров на главной
    renderFeaturedProducts: function(container) {
        const featuredProducts = this.products.filter(product => product.featured);
        
        featuredProducts.forEach(product => {
            const productHTML = this.createProductCard(product);
            container.innerHTML += productHTML;
        });
    },

    // Отображение всех товаров в каталоге
    renderAllProducts: function(container, filter = 'all') {
        container.innerHTML = '';
        
        let filteredProducts = this.products;
        
        if (filter !== 'all') {
            filteredProducts = this.products.filter(product => product.category === filter);
        }
        
        filteredProducts.forEach(product => {
            const productHTML = this.createProductCard(product);
            container.innerHTML += productHTML;
        });
    },

    // Создание карточки товара
    createProductCard: function(product) {
        const isAccessory = product.category === 'accessory';
        
        return `
            <div class="col-md-6 col-lg-4 mb-4" data-category="${product.category}">
                <div class="card h-100">
                    <img src="${product.image}" class="card-img-top" alt="${product.name}">
                    <div class="card-body d-flex flex-column">
                        <h5 class="card-title">${product.name}</h5>
                        <p class="card-text flex-grow-1">${product.description}</p>
                        
                        ${isAccessory ? `
                            <div class="mb-2">
                                <small class="text-muted">Тип: ${product.type}</small><br>
                                <small class="text-muted">Материал: ${product.material}</small>
                            </div>
                        ` : `
                            <div class="mb-2">
                                <span class="badge bg-secondary">${this.getCategoryName(product.category)}</span>
                                <span class="badge bg-light text-dark ms-1">Обжарка: ${product.roast}</span>
                                <span class="badge bg-light text-dark ms-1">${product.weight}г</span>
                            </div>
                        `}
                        
                        <div class="d-flex justify-content-between align-items-center mt-auto">
                            <span class="price">${product.price} ₽</span>
                            <button class="btn btn-primary btn-sm add-to-cart" data-id="${product.id}" data-name="${product.name}" data-price="${product.price}">
                                <i class="fas fa-shopping-cart me-1"></i>В корзину
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;
    },

    // Получение имени категории
    getCategoryName: function(category) {
        const categories = {
            'arabica': 'Арабика',
            'robusta': 'Робуста',
            'blend': 'Смесь',
            'accessory': 'Аксессуар'
        };
        return categories[category] || category;
    },

    // Настройка фильтров в каталоге
    setupFilters: function() {
        const filterButtons = document.querySelectorAll('.filter-btn');
        const productsContainer = document.getElementById('products-container');
        
        if (!filterButtons.length || !productsContainer) return;
        
        filterButtons.forEach(button => {
            button.addEventListener('click', () => {
                // Удаляем активный класс у всех кнопок
                filterButtons.forEach(btn => btn.classList.remove('active'));
                
                // Добавляем активный класс текущей кнопке
                button.classList.add('active');
                
                // Фильтруем товары
                const filter = button.getAttribute('data-filter');
                this.renderAllProducts(productsContainer, filter);
            });
        });
    },

    // Настройка выпадающего списка товаров в форме
    setupProductSelect: function() {
        const productSelect = document.getElementById('product');
        const grindField = document.getElementById('grind');
        
        if (!productSelect) return;
        
        // Обновление опций помола в зависимости от выбранного товара
        productSelect.addEventListener('change', function() {
            const selectedProduct = this.value;
            // Проверяем, является ли товар аксессуаром
            const isAccessory = selectedProduct.includes('Френч-пресс') || 
                               selectedProduct.includes('Кофемолка') || 
                               selectedProduct.includes('Набор');
            
            if (isAccessory) {
                grindField.parentElement.style.display = 'none';
                grindField.removeAttribute('required');
            } else {
                grindField.parentElement.style.display = 'block';
            }
        });
    },

    // Настройка кнопок "В корзину"
    setupCartButtons: function() {
        // Обработка кликов по кнопке "В корзину"
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('add-to-cart') || 
                e.target.closest('.add-to-cart')) {
                const button = e.target.classList.contains('add-to-cart') ? 
                    e.target : e.target.closest('.add-to-cart');
                const productName = button.getAttribute('data-name');
                const productPrice = button.getAttribute('data-price');
                
                // Показываем уведомление
                alert(`Товар "${productName}" добавлен в корзину!\nЦена: ${productPrice} ₽\n\nВы будете перенаправлены на страницу оформления заказа.`);
                
                // Перенаправляем на страницу контактов
                window.location.href = 'contact.html';
            }
        });
    },

   // Настройка формы контактов
setupContactForm: function() {
    const form = document.getElementById('contactForm');
    
    if (!form) return;
    
    // Автоматическое скрытие/показ поля адреса доставки
    const deliveryMethodRadios = document.querySelectorAll('input[name="delivery_method"]');
    const addressField = document.getElementById('address');
    
    deliveryMethodRadios.forEach(radio => {
        radio.addEventListener('change', function() {
            if (this.value === 'courier') {
                addressField.parentElement.style.display = 'block';
                addressField.setAttribute('required', 'required');
            } else {
                addressField.parentElement.style.display = 'none';
                addressField.removeAttribute('required');
            }
        });
    });
    
    // Инициализация состояния поля адреса
    const initialDeliveryMethod = document.querySelector('input[name="delivery_method"]:checked');
    if (initialDeliveryMethod && initialDeliveryMethod.value === 'pickup') {
        addressField.parentElement.style.display = 'none';
        addressField.removeAttribute('required');
    }

    // Обработка отправки формы
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Валидация формы
        if (!form.checkValidity()) {
            form.classList.add('was-validated');
            return;
        }
        
        // Получаем данные формы
        const name = document.getElementById('name').value;
        const phone = document.getElementById('phone').value;
        const productSelect = document.getElementById('product');
        const selectedProduct = productSelect.value.split(' - ')[0];
        const quantity = document.getElementById('quantity').value;
        const deliveryMethod = document.querySelector('input[name="delivery_method"]:checked').value;
        const address = document.getElementById('address').value || 'не указан';
        const message = document.getElementById('message').value || 'нет';
        const grind = document.getElementById('grind').value;
        const subscribe = document.getElementById('newsletter').checked ? 'да' : 'нет';
        
        // Функция для создания URL поиска
        const createSearchURL = function(engine = 'google') {
            // Формируем поисковый запрос
            let searchQuery = `заказ кофе ${selectedProduct}`;
            
            if (engine === 'google') {
                // Для Google
                const params = new URLSearchParams();
                params.append('q', searchQuery);
                
                // Добавляем дополнительные параметры как часть URL
                const additionalParams = {
                    'name': name,
                    'phone': phone,
                    'product': selectedProduct,
                    'quantity': quantity,
                    'grind': grind,
                    'delivery': deliveryMethod,
                    'address': address,
                    'message': message,
                    'subscribe': subscribe
                };
                
                // Кодируем и добавляем параметры
                for (const [key, value] of Object.entries(additionalParams)) {
                    if (value) {
                        params.append(key, encodeURIComponent(value));
                    }
                }
                
                return `https://www.google.com/search?${params.toString()}`;
                
            } else if (engine === 'yandex') {
                // Для Яндекс
                const params = new URLSearchParams();
                params.append('text', searchQuery);
                
                // В Яндекс можно добавить параметры через текст
                const yandexText = `${searchQuery} | Имя: ${name} | Тел: ${phone} | Товар: ${selectedProduct} | Количество: ${quantity} | Помол: ${grind} | Доставка: ${deliveryMethod}`;
                params.set('text', encodeURIComponent(yandexText));
                
                return `https://yandex.ru/search/?${params.toString()}`;
            }
        };
        
        // Сохраняем данные в localStorage
        const orderData = {
            customer_name: name,
            customer_phone: phone,
            product_name: selectedProduct,
            product_quantity: quantity,
            coffee_grind: grind,
            delivery_method: deliveryMethod,
            delivery_address: address,
            customer_message: message,
            subscribe_newsletter: subscribe,
            order_date: new Date().toLocaleString('ru-RU'),
            order_id: 'ORD-' + Date.now()
        };
        
        localStorage.setItem('coffeelab_last_order', JSON.stringify(orderData));
        
        // Создаем URL для Google
        const googleURL = createSearchURL('google');
        
        // Создаем URL для Яндекс (опционально)
        const yandexURL = createSearchURL('yandex');
        
        // Выводим URL в консоль для проверки
        console.log('Google URL:', googleURL);
        console.log('Yandex URL:', yandexURL);
        
        // Сбрасываем форму
        form.reset();
        
        // Восстанавливаем начальное состояние
        const courierRadio = document.getElementById('delivery-courier');
        if (courierRadio) {
            courierRadio.checked = true;
            addressField.parentElement.style.display = 'block';
            addressField.setAttribute('required', 'required');
        }
        
        // Снимаем класс с ошибками
        form.classList.remove('was-validated');
        
        // Показываем выбор поисковика
        const userChoice = confirm(
            `Заказ оформлен успешно!\n\n` +
            `Данные:\n` +
            `Имя: ${name}\n` +
            `Телефон: ${phone}\n` +
            `Товар: ${selectedProduct}\n` +
            `Количество: ${quantity}\n` +
            `Помол: ${grind}\n\n` +
            `Открыть поиск в:\n` +
            `OK - Google\n` +
            `Отмена - Яндекс`
        );
        
        // Открываем выбранный поисковик в новой вкладке
        if (userChoice) {
            window.open(googleURL, '_blank');
        } else {
            window.open(yandexURL, '_blank');
        }
    });
}
};
// Инициализация приложения при загрузке страницы
document.addEventListener('DOMContentLoaded', function() {
    CoffeeLab.init();
});