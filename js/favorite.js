document.addEventListener('DOMContentLoaded', () => {
    const favoriteButtons = document.querySelectorAll('.look__favorite, .article-card__favorite');
    const favoritesGrid = document.getElementById('favoritesGrid');
    
    // Получаем текущего пользователя
    const currentUser = localStorage.getItem('currentUser');
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const userFavorites = currentUser ? 
        users.find(u => u.login === currentUser)?.favorites?.articles || [] 
        : JSON.parse(localStorage.getItem('favorites') || '[]');
    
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

    // Инициализация состояния кнопок
    favoriteButtons.forEach(button => {
        const itemId = button.dataset.id;
        if (userFavorites.includes(itemId)) {
            button.classList.add('active');
        }
    });

    // Обработчик клика по кнопке избранного
    favoriteButtons.forEach(button => {
        button.addEventListener('click', () => {
            const itemId = button.dataset.id;
            
            if (!currentUser) {
                // Если пользователь не авторизован, перенаправляем на страницу входа
                window.location.href = '/profile.html';
                return;
            }

            const userIndex = users.findIndex(u => u.login === currentUser);
            if (userIndex === -1) return;

            // Инициализируем объект избранного, если его нет
            if (!users[userIndex].favorites) {
                users[userIndex].favorites = { articles: [], looks: [] };
            }
            
            const favorites = users[userIndex].favorites.articles;
            
            if (favorites.includes(itemId)) {
                // Удаляем из избранного
                const index = favorites.indexOf(itemId);
                favorites.splice(index, 1);
                button.classList.remove('active');
            } else {
                // Добавляем в избранное
                favorites.push(itemId);
                button.classList.add('active');
            }
            
            // Сохраняем обновленный список пользователей
            localStorage.setItem('users', JSON.stringify(users));
            
            // Обновляем отображение избранного, если мы на странице профиля
            if (favoritesGrid) {
                displayFavorites();
            }
        });
    });

    // Функция для отображения избранных статей
    function displayFavorites() {
        if (!favoritesGrid) return;

        favoritesGrid.innerHTML = '';

        if (!currentUser) {
            favoritesGrid.innerHTML = '<p class="favorites__empty">Войдите в систему, чтобы видеть избранные статьи</p>';
            return;
        }

        const userIndex = users.findIndex(u => u.login === currentUser);
        if (userIndex === -1) return;

        const favorites = users[userIndex].favorites?.articles || [];

        if (favorites.length === 0) {
            favoritesGrid.innerHTML = '<p class="favorites__empty">У вас пока нет избранных статей</p>';
            return;
        }

        favorites.forEach(id => {
            const articleData = articlesData[id];
            if (!articleData) return;

            const article = document.createElement('article');
            article.className = 'article-card';
            article.innerHTML = `
                <img class="article-card__image" src="${articleData.image}" alt="${articleData.title}">
                <div class="article-card__content">
                    <h3 class="article-card__title">${articleData.title}</h3>
                    <p class="article-card__excerpt">${articleData.excerpt}</p>
                    <button class="article-card__favorite active" data-id="${id}">
                        <span class="icon icon--heart"></span>
                    </button>
                </div>
            `;

            const favoriteButton = article.querySelector('.article-card__favorite');
            favoriteButton.addEventListener('click', () => {
                const index = favorites.indexOf(id);
                favorites.splice(index, 1);
                users[userIndex].favorites.articles = favorites;
                localStorage.setItem('users', JSON.stringify(users));
                displayFavorites();
            });

            favoritesGrid.appendChild(article);
        });
    }

    // Отображаем избранное при загрузке страницы профиля
    if (favoritesGrid) {
        displayFavorites();
    }
}); 