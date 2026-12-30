/* =====================================
   FINDIT - ITEM MANAGEMENT SYSTEM
===================================== */

const FindItItems = {

    // Create a new item report
    createItem(itemData) {

        const item = {
            id: crypto.randomUUID(),

            name: itemData.name,
            category: itemData.category,
            description: itemData.description,
            type: itemData.type,

            location: itemData.location,
            date: itemData.date,

            image: itemData.image || "",
            condition: itemData.condition || "",
            verificationStatus:
            itemData.verificationStatus || "",

            status: "active",

            createdAt: new Date().toISOString()
        };

        const saved = FindItStorage.addItem(item);

        return saved ? item : null;
    },

    // Get all items
    getAllItems() {
        return FindItStorage.getItems();
    },

    // Get lost items
    getLostItems() {
        return this.getAllItems().filter(
            item => item.type === "lost"
        );
    },

    // Get found items
    getFoundItems() {
        return this.getAllItems().filter(
            item => item.type === "found"
        );
    },

    // Search items by name
    searchItems(keyword) {

        const searchText = keyword.toLowerCase().trim();

        return this.getAllItems().filter(item =>
            item.name.toLowerCase().includes(searchText)
        );
    },

    // Filter items by category
    filterByCategory(category) {

        if (category === "All") {
            return this.getAllItems();
        }

        return this.getAllItems().filter(
            item => item.category === category
        );
    },

    // Update item details
    updateItem(id, updatedData) {
        return FindItStorage.updateItem(id, updatedData);
    },

    // Delete an item
    deleteItem(id) {
        return FindItStorage.deleteItem(id);
    },

    // Find possible lost and found matches
    findMatches(lostItem) {

        return this.getFoundItems().filter(foundItem => {

            const sameCategory =
                foundItem.category === lostItem.category;

            const sameName =
                foundItem.name.toLowerCase() ===
                lostItem.name.toLowerCase();

            const sameLocation =
                foundItem.location.toLowerCase() ===
                lostItem.location.toLowerCase();

            return sameCategory &&
                (sameName || sameLocation);
        });
    }

};

console.log("FindIt Item Management Loaded Successfully!");