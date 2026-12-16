```javascript
// =========================
// AUTOMATIC COPYRIGHT YEAR
// =========================

const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}


// =========================
// SEARCH FORM
// =========================

const searchForm = document.getElementById("searchForm");

if (searchForm) {

    searchForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const searchInput = document.getElementById("searchInput");

        const searchValue = searchInput.value.trim();

        if (searchValue === "") {

            alert("Please enter a product name.");

        } else {

            alert("Searching for: " + searchValue);

        }

    });

}
```