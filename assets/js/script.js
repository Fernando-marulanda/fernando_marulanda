"use strict";

//! element toggle function
const elementToggleFunc = function (elem) {
  elem.classList.toggle("active");
};

//! sidebar variables
const sidebar = document.querySelector("[data-sidebar]");
const sidebarBtn = document.querySelector("[data-sidebar-btn]");

//! sidebar toggle functionality for mobile
sidebarBtn.addEventListener("click", function () {
  elementToggleFunc(sidebar);
});

//! custom select variables
const select = document.querySelector("[data-select]");
const selectItems = document.querySelectorAll("[data-select-item]");
const selectValue = document.querySelector("[data-selecct-value]");
const filterBtn = document.querySelectorAll("[data-filter-btn]");

select.addEventListener("click", function () {
  elementToggleFunc(this);
});

//! add event in all select items
for (let i = 0; i < selectItems.length; i++) {
  selectItems[i].addEventListener("click", function () {
    let selectedValue = this.innerText.toLowerCase();
    selectValue.innerText = this.innerText;
    elementToggleFunc(select);
    filterFunc(selectedValue);
  });
}

//! filter variables
const filterItems = document.querySelectorAll("[data-filter-item]");

const filterFunc = function (selectedValue) {
  for (let i = 0; i < filterItems.length; i++) {
    if (selectedValue === "Todo") {
      filterItems[i].classList.add("active");
    } else if (selectedValue === filterItems[i].dataset.category) {
      filterItems[i].classList.add("active");
    } else {
      filterItems[i].classList.remove("active");
    }
  }
};

//! add event in all filter button items for large screen
let lastClickedBtn = filterBtn[0];

for (let i = 0; i < filterBtn.length; i++) {
  filterBtn[i].addEventListener("click", function () {
    let selectedValue = this.innerText.toLowerCase();
    selectValue.innerText = this.innerText;
    filterFunc(selectedValue);

    lastClickedBtn.classList.remove("active");
    this.classList.add("active");
    lastClickedBtn = this;
  });
}

//! contact form variables
const form = document.querySelector("[data-form]");
const formInputs = document.querySelectorAll("[data-form-input]");
const formBtn = document.querySelector("[data-form-btn]");

//! add event to all form input field
for (let i = 0; i < formInputs.length; i++) {
  formInputs[i].addEventListener("input", function () {
    //! check form validation
    if (form.checkValidity()) {
      formBtn.removeAttribute("disabled");
    } else {
      formBtn.setAttribute("disabled", "");
    }
  });
}

//! page navigation variables
const navigationLinks = document.querySelectorAll("[data-nav-link]");
const pages = document.querySelectorAll("[data-page]");

//! add event to all nav link
for (let i = 0; i < navigationLinks.length; i++) {
  navigationLinks[i].addEventListener("click", function (event) {
    for (let x = 0; x < pages.length; x++) {
      if (navigationLinks[i].classList[1] === pages[x].dataset.page) {
        pages[x].classList.add("active");
        navigationLinks.forEach((element) => {
          element.classList.remove("active");
        });
        event.target.classList.add("active");
        window.scrollTo(0, 0);
      } else {
        pages[x].classList.remove("active");
      }
    }
  });
}

let modal = document.getElementById("Modal-portafolio");
let cardsPortafolio = document.querySelectorAll(".project-item");

cardsPortafolio.forEach((card) => {
  card.addEventListener("click", (e) => {
    let item = e.currentTarget;

    

    let img = item.querySelector("img").src;
    let langs = item.querySelector(".langs").innerHTML;
    let title = item.querySelector(".project-title").innerText;
    let subtitle = item.querySelector(".project-category").innerText;
    let desc = item.querySelector(".desc").innerText;

    // Get date in the modal
    let modalimg = modal.querySelector(".img");
    let modallangs = modal.querySelector(".langs");
    let modaltitle = modal.querySelector(".title");
    let modalsubtitle = modal.querySelector(".subtitle");
    let modaldesc = modal.querySelector(".desc");

    modalimg.src = img;
    modallangs.innerHTML = langs;
    modaltitle.textContent = title;
    modalsubtitle.textContent = subtitle;
    modaldesc.textContent = desc;

    // When the user clicks the card, open the modal
    modal.style.display = "block";
    

  });
});

// Get the <span> element that closes the modal
let span = document.getElementsByClassName("close")[0];


// When the user clicks on <span> (x), close the modal
span.onclick = function () {
  modal.style.display = "none";
};

// When the user clicks anywhere outside of the modal, close it
window.onclick = function (event) {
  if (event.target == modal) {
    modal.style.display = "none";
  }
};
