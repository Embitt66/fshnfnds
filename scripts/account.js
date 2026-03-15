import { userService } from './userService.js';

// Данные о статьях
const articlesData = {
    '6': {
        title: '#BootsOnlySummer',
        excerpt: 'Лето в бутсах — новый модный вызов?',
        image: './images/_bootsonlysummer.svg'
    },
    '7': {
        title: 'Оскар 2025',
        excerpt: 'От винтажного гламура до смелых высказываний',
        image: './images/оскар-2025.svg'
    },
    '8': {
        title: 'Джон Гальяно',
        excerpt: 'Возвращение драматурга моды',
        image: './images/john galliano.svg'
    },
    '9': {
        title: 'Эди Слиман',
        excerpt: 'Герой нулевых возвращает моду на неряшливый гламур',
        image: './images/hedi-slimane.svg'
    },
    '1': {
        title: 'Met Gala 2023',
        excerpt: 'Самые яркие образы с главного модного события года',
        image: './images/met-gala-2023.svg'
    },
    '5': {
        title: 'Met Gala 2025',
        excerpt: 'Тема этого года — «черный дендизм»',
        image: './images/met-gala-2025.svg'
    },
    '2': {
        title: 'Paris Fashion Week',
        excerpt: 'Обзор показов и тренды сезона',
        image: './images/Paris-Fashion-Week.svg'
    },
    '3': {
        title: 'Tokyo Fashion Week',
        excerpt: 'Японские дизайнеры и их видение моды',
        image: './images/Tokyo-Fashion-Week.svg'
    },
    '4': {
        title: 'Maison Martin Margiela',
        excerpt: 'История бренда и его влияние на современную моду',
        image: './images/maison-margiela.svg'
    }
};

// Функция для форматирования даты
function formatDate(dateString) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('ru-RU', options);
}

// Функция для получения данных статьи по ID
async function getArticleById(id) {
    try {
        const response = await fetch('/data/articles.json');
        const data = await response.json();
        return data.articles.find(article => article.id === parseInt(id));
    } catch (error) {
        console.error('Ошибка при получении данных статьи:', error);
        return null;
    }
}

// Функция для отображения информации о пользователе
function displayUserInfo() {
    const user = userService.getCurrentUser();
    if (user) {
        document.getElementById('userName').textContent = user.login;
        document.getElementById('userEmail').textContent = user.email;
    }
}

// Функция для отображения избранного
function displayFavorites() {
    const user = userService.getCurrentUser();
    if (!user) return;

    const favoriteArticles = document.getElementById('favoriteArticles');
    const favoriteLooks = document.getElementById('favoriteLooks');
    const favoriteProducts = document.getElementById('favoriteProducts');

    // Отображение избранных статей
    if (favoriteArticles) {
        favoriteArticles.innerHTML = '';
        if (user.favorites?.articles?.length > 0) {
            user.favorites.articles.forEach(articleId => {
                const articleData = articlesData[articleId];
                if (!articleData) return;

                const article = document.createElement('div');
                article.className = 'account__item';
                article.innerHTML = `
                    <img src="${articleData.image}" alt="${articleData.title}">
                    <div class="account__item-content">
                        <h4 class="account__item-title">${articleData.title}</h4>
                        <p class="account__item-excerpt">${articleData.excerpt}</p>
                    </div>
                    <button class="account__remove-favorite" data-type="articles" data-id="${articleId}">
                        <img src="./icons/heart.svg" alt="Like">
                    </button>
                `;
                favoriteArticles.appendChild(article);
            });
        } else {
            favoriteArticles.innerHTML = '<p class="account__empty">У вас пока нет избранных статей</p>';
        }
    }

    // Отображение избранных образов
    if (favoriteLooks) {
        favoriteLooks.innerHTML = '';
        if (user.favorites?.looks?.length > 0) {
            user.favorites.looks.forEach(lookId => {
                const look = document.createElement('div');
                look.className = 'account__item';
                look.innerHTML = `
                    <img src="./images/looks/look-${lookId}.jpg" alt="Look ${lookId}">
                    <button class="account__remove-favorite" data-type="looks" data-id="${lookId}">
                        <span class="icon icon--heart"></span>
                    </button>
                `;
                favoriteLooks.appendChild(look);
            });
        } else {
            favoriteLooks.innerHTML = '<p class="account__empty">У вас пока нет избранных образов</p>';
        }
    }

    // Отображение избранных товаров
    if (favoriteProducts) {
        favoriteProducts.innerHTML = '';
        if (user.favorites?.products?.length > 0) {
            user.favorites.products.forEach(productId => {
                const product = document.createElement('div');
                product.className = 'account__item';
                product.innerHTML = `
                    <img src="./images/products/product-${productId}.jpg" alt="Product ${productId}">
                    <button class="account__remove-favorite" data-type="products" data-id="${productId}">
                        <span class="icon icon--heart"></span>
                    </button>
                `;
                favoriteProducts.appendChild(product);
            });
        } else {
            favoriteProducts.innerHTML = '<p class="account__empty">У вас пока нет избранных товаров</p>';
        }
    }

    // Добавляем обработчики для кнопок удаления из избранного
    document.querySelectorAll('.account__remove-favorite').forEach(button => {
        button.addEventListener('click', async () => {
            const type = button.dataset.type;
            const id = button.dataset.id;
            try {
                await userService.toggleFavorite(id, type);
                displayFavorites(); // Обновляем отображение после удаления
            } catch (error) {
                console.error('Ошибка при удалении из избранного:', error);
            }
        });
    });
}

// Обработчик для кнопки выхода
function handleLogout() {
    userService.logout();
    window.location.href = '/profile.html';
}

// Инициализация страницы
document.addEventListener('DOMContentLoaded', () => {
    const currentUser = userService.getCurrentUser();
    if (!currentUser) {
        window.location.href = '/profile.html';
        return;
    }

    // Отображаем информацию о пользователе
    displayUserInfo();

    // Добавляем обработчик для кнопки выхода
    const logoutButton = document.getElementById('logoutButton');
    if (logoutButton) {
        logoutButton.addEventListener('click', handleLogout);
    }

    // Отображаем избранное
    displayFavorites();
});