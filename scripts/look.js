import { userService } from './userService.js';

document.addEventListener('DOMContentLoaded', () => {
    const favoriteButton = document.querySelector('.look__favorite');
    const lookId = new URLSearchParams(window.location.search).get('id');

    if (favoriteButton && lookId) {
        // Проверяем, находится ли образ в избранном
        try {
            const favorites = userService.getFavorites('looks');
            if (favorites.includes(lookId)) {
                favoriteButton.classList.add('active');
                const icon = favoriteButton.querySelector('.icon');
                icon.classList.remove('icon--empty-heart');
                icon.classList.add('icon--heart');
            }
        } catch (error) {
            // Если пользователь не авторизован, ничего не делаем
        }

        // Добавляем обработчик для кнопки избранного
        favoriteButton.addEventListener('click', async (e) => {
            e.preventDefault();

            try {
                await userService.toggleFavorite(lookId, 'looks');
                favoriteButton.classList.toggle('active');
                
                const icon = favoriteButton.querySelector('.icon');
                if (favoriteButton.classList.contains('active')) {
                    icon.classList.remove('icon--empty-heart');
                    icon.classList.add('icon--heart');
                } else {
                    icon.classList.remove('icon--heart');
                    icon.classList.add('icon--empty-heart');
                }
            } catch (error) {
                if (error.message === 'Необходимо войти в систему') {
                    window.location.href = '/profile.html';
                } else {
                    console.error('Ошибка при добавлении в избранное:', error);
                }
            }
        });
    }

    // Анимация для ссылок элементов образа
    const itemLinks = document.querySelectorAll('.look__item-link');
    itemLinks.forEach(link => {
        link.addEventListener('mouseenter', () => {
            link.style.color = 'var(--text-secondary)';
        });
        link.addEventListener('mouseleave', () => {
            link.style.color = 'var(--color-dark)';
        });
    });
}); 