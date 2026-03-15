import { userService } from './userService.js';

document.addEventListener('DOMContentLoaded', () => {
    // Добавление обработчиков событий для карточек образов
    const lookCards = document.querySelectorAll('.look-card');
    
    lookCards.forEach(card => {
        const img = card.querySelector('.look-card__image');
        const lookId = img.src.split('/').pop().split('.')[0]; // Получаем ID образа из имени файла

        // Добавляем кнопку "В избранное"
        const content = card.querySelector('.look-card__content');
        const favoriteButton = document.createElement('button');
        favoriteButton.className = 'look-card__favorite';
        favoriteButton.innerHTML = `
            <svg class="icon icon--empty-heart" width="24" height="24" viewBox="0 0 24 24">
                <path fill="currentColor" d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
            </svg>
        `;

        // Проверяем, находится ли образ в избранном
        try {
            const favorites = userService.getFavorites('looks');
            if (favorites.includes(lookId)) {
                favoriteButton.classList.add('active');
            }
        } catch (error) {
            // Если пользователь не авторизован, ничего не делаем
        }

        // Обработчик клика по кнопке избранного
        favoriteButton.addEventListener('click', async (e) => {
            e.preventDefault();
            e.stopPropagation();

            try {
                await userService.toggleFavorite(lookId, 'looks');
                favoriteButton.classList.toggle('active');
            } catch (error) {
                if (error.message === 'Необходимо войти в систему') {
                    window.location.href = '/profile.html';
                } else {
                    console.error('Ошибка при добавлении в избранное:', error);
                }
            }
        });

        content.appendChild(favoriteButton);
    });
}); 