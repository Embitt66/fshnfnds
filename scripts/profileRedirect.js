import { userService } from './userService.js';

// Функция для обработки клика по ссылке профиля
function handleProfileClick(event) {
    const isLoggedIn = userService.getCurrentUser();
    
    // Если пользователь авторизован, перенаправляем в личный кабинет
    if (isLoggedIn) {
        event.preventDefault();
        window.location.href = '/account.html';
    }
    // Если не авторизован, позволяем перейти на страницу входа (/profile.html)
}

// Добавляем обработчик для всех ссылок на профиль
document.addEventListener('DOMContentLoaded', () => {
    const profileLinks = document.querySelectorAll('.header__profile-personal-account');
    profileLinks.forEach(link => {
        link.addEventListener('click', handleProfileClick);
    });
}); 