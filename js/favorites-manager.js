class FavoritesManager {
    constructor() {
        this.favorites = JSON.parse(localStorage.getItem('favorites') || '[]');
        this.lookData = {
            'look-1': {
                title: 'Maison Margiela',
                subtitle: 'Весна-Лето 2024',
                image: './images/look-margela-1.jpg'
            },
            'look-2': {
                title: 'Maison Margiela',
                subtitle: 'Весна-Лето 2024',
                image: './images/look-margela-2.jpg'
            },
            'look-3': {
                title: 'Maison Margiela',
                subtitle: 'Весна-Лето 2024',
                image: './images/look-margela-3.jpg'
            },
            'look-4': {
                title: 'Vivienne Westwood',
                subtitle: 'Осень-Зима 2023/24',
                image: './images/look-westwood-1.jpg'
            },
            'look-5': {
                title: 'Vivienne Westwood',
                subtitle: 'Осень-Зима 2023/24',
                image: './images/look-westwood-2.jpg'
            },
            'look-6': {
                title: 'Vivienne Westwood',
                subtitle: 'Осень-Зима 2023/24',
                image: './images/look-westwood-3.jpg'
            }
        };
    }

    init() {
        this.initFavoriteButtons();
        this.displayFavorites();
    }

    initFavoriteButtons() {
        const favoriteButtons = document.querySelectorAll('.look-card__favorite');
        favoriteButtons.forEach(button => {
            const itemId = button.dataset.id;
            if (this.favorites.includes(itemId)) {
                button.classList.add('active');
            }

            button.addEventListener('click', () => this.toggleFavorite(button));
        });
    }

    toggleFavorite(button) {
        const itemId = button.dataset.id;
        const index = this.favorites.indexOf(itemId);

        if (index === -1) {
            this.favorites.push(itemId);
            button.classList.add('active');
        } else {
            this.favorites.splice(index, 1);
            button.classList.remove('active');
        }

        localStorage.setItem('favorites', JSON.stringify(this.favorites));
        this.displayFavorites();
    }

    displayFavorites() {
        const favoritesGrid = document.getElementById('favoritesGrid');
        if (!favoritesGrid) return;

        favoritesGrid.innerHTML = '';

        if (this.favorites.length === 0) {
            favoritesGrid.innerHTML = '<p class="favorites__no-items">У вас пока нет избранных образов</p>';
            return;
        }

        this.favorites.forEach(lookId => {
            const lookInfo = this.lookData[lookId];
            if (!lookInfo) return;

            const lookCard = this.createFavoriteCard(lookId, lookInfo);
            favoritesGrid.appendChild(lookCard);
        });
    }

    createFavoriteCard(lookId, lookInfo) {
        const article = document.createElement('article');
        article.className = 'favorite-card';
        article.innerHTML = `
            <div class="favorite-card__image-container">
                <img class="favorite-card__image" src="${lookInfo.image}" alt="${lookInfo.title}">
            </div>
            <div class="favorite-card__content">
                <h3 class="favorite-card__title">${lookInfo.title}</h3>
                <p class="favorite-card__subtitle">${lookInfo.subtitle}</p>
                <button class="favorite-card__remove" data-id="${lookId}">
                    <span class="icon icon--heart"></span>
                    Удалить из избранного
                </button>
            </div>
        `;

        const removeButton = article.querySelector('.favorite-card__remove');
        removeButton.addEventListener('click', () => {
            const mainButton = document.querySelector(`.look-card__favorite[data-id="${lookId}"]`);
            if (mainButton) {
                this.toggleFavorite(mainButton);
            } else {
                const index = this.favorites.indexOf(lookId);
                if (index !== -1) {
                    this.favorites.splice(index, 1);
                    localStorage.setItem('favorites', JSON.stringify(this.favorites));
                    this.displayFavorites();
                }
            }
        });

        return article;
    }
}

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', () => {
    const favoritesManager = new FavoritesManager();
    favoritesManager.init();
}); 