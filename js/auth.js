/* =====================================
   FINDIT - AUTHENTICATION SYSTEM
===================================== */

const FindItAuth = {

    // Register a new user
    register(name, email, password) {

        name = name.trim();
        email = email.trim().toLowerCase();

        if (!name || !email || !password) {
            return {
                success: false,
                message: "Please fill all fields."
            };
        }

        if (password.length < 6) {
            return {
                success: false,
                message: "Password must contain at least 6 characters."
            };
        }

        const users = FindItStorage.getUsers();

        const existingUser = users.find(
            user => user.email === email
        );

        if (existingUser) {
            return {
                success: false,
                message: "Email is already registered."
            };
        }

        const newUser = {
            id: crypto.randomUUID(),
            name: name,
            email: email,
            createdAt: new Date().toISOString()
        };

        users.push({
            ...newUser,
            password: password
        });

        const saved = FindItStorage.saveUsers(users);

        if (!saved) {
            return {
                success: false,
                message: "Unable to register. Please try again."
            };
        }

        // Automatically log in the new user
        const loggedInUser = {
            id: newUser.id,
            name: newUser.name,
            email: newUser.email
        };

        FindItStorage.setCurrentUser(loggedInUser);

        return {
            success: true,
            message: "Account created successfully!",
            user: loggedInUser
        };

    },


    // Login existing user
    login(email, password) {

        email = email.trim().toLowerCase();

        const users = FindItStorage.getUsers();

        const user = users.find(
            user =>
                user.email === email &&
                user.password === password
        );

        if (!user) {
            return {
                success: false,
                message: "Invalid email or password."
            };
        }

        const loggedInUser = {
            id: user.id,
            name: user.name,
            email: user.email
        };

        FindItStorage.setCurrentUser(loggedInUser);

        return {
            success: true,
            message: "Welcome back, " + user.name + "!",
            user: loggedInUser
        };

    },


    // Check login status
    isLoggedIn() {

        return FindItStorage.getCurrentUser() !== null;

    },


    // Get current user
    getCurrentUser() {

        return FindItStorage.getCurrentUser();

    },


    // Logout
    logout() {

        FindItStorage.logout();

        return {
            success: true,
            message: "You have logged out successfully."
        };

    }

};

console.log("FindIt Authentication System Loaded Successfully!");