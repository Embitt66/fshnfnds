class UserService {
    constructor() {
        this.users = JSON.parse(localStorage.getItem('users')) || [];
        this.currentUser = localStorage.getItem('currentUser');
    }

    getCurrentUser() {
        if (!this.currentUser) return null;
        const user = this.users.find(u => u.login === this.currentUser);
        return user || null;
    }

    registerUser(userData) {
        if (this.users.some(user => user.login === userData.login)) {
            throw new Error('Пользователь с таким логином уже существует');
        }
        if (this.users.some(user => user.email === userData.email)) {
            throw new Error('Пользователь с такой почтой уже существует');
        }

        const newUser = {
            ...userData,
            favorites: {
                articles: [],
                looks: [],
                products: []
            }
        };

        this.users.push(newUser);
        this.saveUsers();
        return newUser;
    }

    loginUser(login, password) {
        const user = this.users.find(u => u.login === login && u.password === password);
        if (!user) {
            throw new Error('Неверный логин или пароль');
        }
        this.setCurrentUser(user.login);
        return user;
    }

    logout() {
        this.currentUser = null;
        localStorage.removeItem('currentUser');
    }

    setCurrentUser(login) {
        this.currentUser = login;
        localStorage.setItem('currentUser', login);
    }

    saveUsers() {
        localStorage.setItem('users', JSON.stringify(this.users));
    }

    toggleFavorite(itemId, type) {
        if (!this.currentUser) {
            throw new Error('Необходимо войти в систему');
        }

        const user = this.users.find(u => u.login === this.currentUser);
        if (!user) {
            throw new Error('Пользователь не найден');
        }

        if (!user.favorites || !user.favorites[type]) {
            user.favorites = user.favorites || {};
            user.favorites[type] = user.favorites[type] || [];
        }

        const favorites = user.favorites[type];
        
        const index = favorites.indexOf(itemId);
        if (index === -1) {
            favorites.push(itemId);
        } else {
            favorites.splice(index, 1);
        }

        this.saveUsers();
        return favorites;
    }

    getFavorites(type) {
        if (!this.currentUser) {
            throw new Error('Необходимо войти в систему');
        }
        const user = this.users.find(u => u.login === this.currentUser);
        return user ? user.favorites[type] : [];
    }
}

export const userService = new UserService();