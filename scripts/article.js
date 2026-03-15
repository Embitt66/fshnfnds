import { userService } from '/scripts/userService.js';

// Функция для получения параметров из URL
function getUrlParameter(name) {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get(name);
}

// Функция для форматирования даты
function formatDate(dateString) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('ru-RU', options);
}

// Функция для получения имени файла статьи по ID
function getArticleFilename(id) {
    const articleFiles = {
        '5': 'met-gala-2025.txt',
        '6': 'BootsOnlySummer.txt',
        '7': 'oscar-2025.txt',
        '8': 'jonh-gallyano.txt',
        '9': 'ed-sliman.txt',     
        
        // добавьте другие соответствия по мере необходимости
    };
    return articleFiles[id];
}

// Функция для загрузки статьи
async function loadArticle() {
    try {
        // Получаем ID статьи из URL
        const articleId = getUrlParameter('id');
        if (!articleId) {
            throw new Error('ID статьи не указан');
        }

        // Загружаем метаданные статьи
        const metaResponse = await fetch('/data/articles.json');
        const data = await metaResponse.json();
        const article = data.articles.find(a => a.id === parseInt(articleId));
        
        if (!article) {
            throw new Error('Статья не найдена');
        }

        // Заполняем метаданные
        document.title = article.title;
        document.querySelector('.article__title').textContent = article.title;
        document.querySelector('.article__date').textContent = formatDate(article.date);
        document.querySelector('.article__author').textContent = article.author;
        
        const articleImage = document.querySelector('.article__image');
        articleImage.src = article.image;
        articleImage.alt = article.title;

        // Загружаем текст статьи из .txt файла
        const filename = getArticleFilename(articleId);
        if (!filename) {
            throw new Error('Файл статьи не найден');
        }

        const textResponse = await fetch(`/text/${filename}`);
        if (!textResponse.ok) {
            throw new Error('Не удалось загрузить текст статьи');
        }
        const content = await textResponse.text();
        
        // Вставляем контент как есть, так как он уже содержит HTML-теги
        document.querySelector('.article__content').innerHTML = content;

        // Добавляем теги
        const tagsContainer = document.querySelector('.article__tags');
        if (article.tags && article.tags.length > 0) {
            article.tags.forEach(tag => {
                const tagLink = document.createElement('a');
                tagLink.href = `/articles.html?tag=${encodeURIComponent(tag)}`;
                tagLink.className = 'article__tag';
                tagLink.textContent = tag;
                tagsContainer.appendChild(tagLink);
            });
        }

        // Инициализация кнопки избранного
        initializeFavoriteButton(articleId);

    } catch (error) {
        console.error('Ошибка при загрузке статьи:', error);
        document.querySelector('.article').innerHTML = `
            <div class="article__error">
                <h2>Произошла ошибка</h2>
                <p>К сожалению, не удалось загрузить статью. Пожалуйста, попробуйте позже.</p>
                <a href="/articles.html">Вернуться к списку статей</a>
            </div>
        `;
    }
}

// Функция для инициализации кнопки избранного
function initializeFavoriteButton(articleId) {
    const favoriteBtn = document.querySelector('.article__favorite-btn');
    if (!favoriteBtn) return;

    // Получаем текущего пользователя
    const currentUser = userService.getCurrentUser();
    
    // Обработчик клика по кнопке избранного
    favoriteBtn.addEventListener('click', async () => {
        try {
            if (!currentUser) {
                // Если пользователь не авторизован, перенаправляем на страницу входа
                window.location.href = '/profile.html';
                return;
            }

            // Обновляем состояние избранного через userService
            await userService.toggleFavorite(articleId.toString(), 'articles');

            // Обновляем состояние кнопки
            favoriteBtn.classList.toggle('article__favorite-btn--active');

        } catch (error) {
            console.error('Ошибка при обновлении избранного:', error);
            alert('Произошла ошибка при обновлении избранного. Пожалуйста, попробуйте еще раз.');
        }
    });

    // Устанавливаем начальное состояние кнопки
    if (currentUser?.favorites?.articles?.includes(articleId.toString())) {
        favoriteBtn.classList.add('article__favorite-btn--active');
    }
}

// Загружаем статью при загрузке страницы
document.addEventListener('DOMContentLoaded', loadArticle); 