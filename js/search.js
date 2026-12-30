/* =====================================
   FINDIT - SEARCH SYSTEM
===================================== */

const FindItSearch = {

    // Search items by keyword
    search(keyword, type = "all", category = "All") {

        const searchText = keyword.trim().toLowerCase();

        let items = FindItItems.getAllItems();

        // Filter by lost or found
        if (type !== "all") {
            items = items.filter(
                item => item.type === type
            );
        }

        // Filter by category
        if (category !== "All") {
            items = items.filter(
                item => item.category === category
            );
        }

        // Search by name, location and description
        if (searchText) {
            items = items.filter(item => {

                const searchableText = [
                    item.name,
                    item.location,
                    item.category,
                    item.description
                ].join(" ").toLowerCase();

                return searchableText.includes(searchText);
            });
        }

        return items;
    },

    // Display clean search results
showResults(keyword) {

    const results = this.search(keyword);

    if (results.length === 0) {
        console.log("No matching items found!");
        return;
    }

    console.table(
        results.map(item => ({
            Name: item.name,
            Category: item.category,
            Location: item.location,
            Type: item.type
        }))
    );

    console.log("Total matching items:", results.length);
}
};

// Homepage search form
const homeSearchForm = document.getElementById("homeSearchForm");

if (homeSearchForm) {

    homeSearchForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const keyword = document
            .getElementById("homeSearch")
            .value.trim();

        if (!keyword) {
            alert("Please enter an item name or location!");
            return;
        }

        window.location.href =
            "lost-items.html?search=" +
            encodeURIComponent(keyword);

    });

}

console.log("FindIt Search System Loaded Successfully!");