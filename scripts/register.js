import { userService } from './userService.js';

document.addEventListener('DOMContentLoaded', () => {
    const form = document.querySelector('.profile__form');
    
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const formData = {
            fullName: form.querySelector('input[placeholder="ФИО"]').value,
            gender: form.querySelector('select').value,
            age: parseInt(form.querySelector('input[type="number"]').value),
            email: form.querySelector('input[type="email"]').value,
            login: form.querySelector('input[placeholder="Логин"]').value,
            password: form.querySelector('input[type="password"]').value
        };
        
        // Здесь будет логика регистрации
        console.log('Данные регистрации:', formData);

        try {
            userService.registerUser(formData);
            alert('Регистрация успешна! Теперь вы можете войти в систему.');
            window.location.href = '/profile.html';
        } catch (error) {
            alert(error.message);
        }
    });
});