/* =====================================
   FINDIT - LOCAL STORAGE MANAGEMENT
===================================== */

const FindItStorage = {

    // Storage keys
    KEYS: {
        USERS: "findit_users",
        CURRENT_USER: "findit_current_user",
        ITEMS: "findit_items",
        NOTIFICATIONS: "findit_notifications"
    },

    // Save data in localStorage
    save(key, data) {
        try {
            localStorage.setItem(key, JSON.stringify(data));
            return true;
        } catch (error) {
            console.error("Unable to save data:", error);
            return false;
        }
    },

    // Get data from localStorage
    get(key, defaultValue = []) {
        try {
            const data = localStorage.getItem(key);
            return data ? JSON.parse(data) : defaultValue;
        } catch (error) {
            console.error("Unable to read data:", error);
            return defaultValue;
        }
    },

    // Get all reported items
    getItems() {
        return this.get(this.KEYS.ITEMS, []);
    },

    // Add a new item
    addItem(item) {
        const items = this.getItems();

        items.push(item);

        return this.save(this.KEYS.ITEMS, items);
    },

    // Find item using ID
    getItemById(id) {
        const items = this.getItems();

        return items.find(item => item.id === id);
    },

    // Update existing item
    updateItem(id, updatedData) {
        const items = this.getItems();

        const index = items.findIndex(item => item.id === id);

        if (index === -1) {
            return false;
        }

        items[index] = {
            ...items[index],
            ...updatedData
        };

        return this.save(this.KEYS.ITEMS, items);
    },

    // Delete an item
    deleteItem(id) {
        const items = this.getItems();

        const updatedItems = items.filter(
            item => item.id !== id
        );

        if (updatedItems.length === items.length) {
            return false;
        }

        return this.save(this.KEYS.ITEMS, updatedItems);
    },

    // Get all registered users
    getUsers() {
        return this.get(this.KEYS.USERS, []);
    },

    // Save registered users
    saveUsers(users) {
        return this.save(this.KEYS.USERS, users);
    },

    // Get logged-in user
    getCurrentUser() {
        return this.get(this.KEYS.CURRENT_USER, null);
    },

    // Save current user
    setCurrentUser(user) {
        return this.save(this.KEYS.CURRENT_USER, user);
    },

    // Logout user
    logout() {
        localStorage.removeItem(this.KEYS.CURRENT_USER);
    },

    // Save notifications
    getNotifications() {
        return this.get(this.KEYS.NOTIFICATIONS, []);
    },

    addNotification(notification) {
        const notifications = this.getNotifications();

        notifications.push(notification);

        return this.save(this.KEYS.NOTIFICATIONS, notifications);
    }

};

console.log("FindIt Storage System Loaded Successfully!");