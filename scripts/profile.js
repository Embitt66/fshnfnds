import { userService } from './userService.js';

document.addEventListener('DOMContentLoaded', () => {
    // Если пользователь уже авторизован, перенаправляем в личный кабинет
    if (userService.getCurrentUser()) {
        window.location.href = '/account.html';
        return;
    }

    const form = document.querySelector('.profile__form');
    
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const login = form.querySelector('input[type="text"]').value;
        const password = form.querySelector('input[type="password"]').value;
        
        try {
            const user = await userService.loginUser(login, password);
            if (user) {
                window.location.href = '/account.html';
            }
        } catch (error) {
            alert(error.message);
        }
    });
}); 