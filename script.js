// ---------- MENU TABS ----------
const tabs = document.querySelectorAll(".tab");
const menuLists = document.querySelectorAll(".menu-list");

tabs.forEach(function (tab) {
  tab.addEventListener("click", function () {
    // Highlight only the tab that was clicked
    tabs.forEach(function (otherTab) {
      const isClicked = otherTab === tab;
      otherTab.classList.toggle("active", isClicked);
      otherTab.setAttribute("aria-pressed", isClicked);
    });

    // Show only the list whose id matches the tab's data-panel
    menuLists.forEach(function (list) {
      list.hidden = list.id !== tab.dataset.panel;
    });
  });
});

// ---------- INTERACTIVE ELEMENT 1: DAIRY-FREE FILTER ----------
const dairyFilter = document.querySelector("#dairy-filter");
const menuItems = document.querySelectorAll(".menu-list li");

dairyFilter.addEventListener("change", function () {
  menuItems.forEach(function (item) {
    // Hide an item when the box is checked AND the item has dairy
    item.hidden = dairyFilter.checked && item.dataset.dairy === "yes";
  });
});

// ---------- INTERACTIVE ELEMENT 2: DRINK PRICE CALCULATOR ----------
const drinkForm = document.querySelector("#drink-form");
const totalText = document.querySelector("#total");

function updateTotal() {
  // Form values are text, so Number() turns them into numbers
  let total = Number(document.querySelector("#base").value);
  total += Number(document.querySelector("#size").value);

  document.querySelectorAll(".extra:checked").forEach(function (extra) {
    total += Number(extra.value);
  });

  totalText.textContent = "$" + total.toFixed(2);
}

drinkForm.addEventListener("change", updateTotal);
updateTotal();

// ---------- INTERACTIVE ELEMENT 3: EVENING MODE ----------
const themeButton = document.querySelector("#theme-button");

themeButton.addEventListener("click", function () {
  const isEvening = document.body.classList.toggle("evening");
  themeButton.textContent = isEvening ? "Morning mode" : "Evening mode";
});
