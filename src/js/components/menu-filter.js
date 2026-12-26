
 // ==================================================
 // MENU FILTER & SEARCH
 // ==================================================

 // ==================================================
 // SELECT ELEMENTS
 // ==================================================

 const filterButtons = document.querySelectorAll(
     ".menu-filter-btn"
 );

 const menuItems = document.querySelectorAll(
     ".menu-item"
 );

 const searchInput = document.querySelector(
     "#menu-search-input"
 );

 // ==================================================
 // CURRENT FILTER
 // ==================================================

 let currentCategory = "all";

 // ==================================================
 // UPDATE MENU
 // ==================================================

 function updateMenu() {

     const searchTerm = searchInput.value
         .trim()
         .toLowerCase();

     menuItems.forEach((item) => {

         const itemCategory = item.dataset.category;

         const itemText = item.textContent.toLowerCase();

         const matchesCategory =
             currentCategory === "all" ||
             itemCategory === currentCategory;

         const matchesSearch =
             itemText.includes(searchTerm);

         item.hidden = !(
             matchesCategory && matchesSearch
         );

     });

 }

 // ==================================================
 // CATEGORY FILTERS
 // ==================================================

 filterButtons.forEach((button) => {

     button.addEventListener("click", () => {

         currentCategory = button.dataset.filter;

         filterButtons.forEach((filterButton) => {

             const isActive = filterButton === button;

             filterButton.classList.toggle(
                 "active",
                 isActive
             );

             filterButton.setAttribute(
                 "aria-pressed",
                 String(isActive)
             );

         });

         updateMenu();

     });

 });

 // ==================================================
 // LIVE SEARCH
 // ==================================================

 if (searchInput) {

     searchInput.addEventListener(
         "input",
         updateMenu
     );

 }
 