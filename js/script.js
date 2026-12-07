/*  SETTINGS */

// Email address for the contact form
const CONTACT_EMAIL = "avinash06055@gmail.com";

// Check that JavaScript is working
document.documentElement.classList.add("js");


/*  1. MENU  */

// Get menu elements
const menuToggle = document.getElementById("menuToggle");
const menu = document.getElementById("menu");
const menuClose = document.getElementById("menuClose");

// Open or close the menu
function setMenu(open) {

  menu.classList.toggle("open", open);
  menuToggle.classList.toggle("open", open);

  menuToggle.setAttribute("aria-expanded", open);
  menu.setAttribute("aria-hidden", !open);

  if (open) {
    menuToggle.setAttribute("aria-label", "Close menu");
  } else {
    menuToggle.setAttribute("aria-label", "Open menu");
  }

  // Prevent scrolling when menu is open
  document.body.classList.toggle("no-scroll", open);
}

// Menu button click
menuToggle.addEventListener("click", function () {

  if (menu.classList.contains("open")) {
    setMenu(false);
  } else {
    setMenu(true);
  }

});

// Close button click
menuClose.addEventListener("click", function () {
  setMenu(false);
});

// Close menu after clicking a navigation link
const menuLinks = menu.querySelectorAll("a");

menuLinks.forEach(function (link) {

  link.addEventListener("click", function () {
    setMenu(false);
  });

});

// Close menu with Escape key
document.addEventListener("keydown", function (event) {

  if (event.key === "Escape") {
    setMenu(false);
  }

});


/*  2. HEADER ON SCROLL  */

// Get header element
const header = document.getElementById("header");

// Update header background
function updateHeader() {

  if (window.scrollY > 40) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }

}

// Check header when scrolling
window.addEventListener("scroll", updateHeader);

// Check header when page loads
updateHeader();


/*  3. TIMELINE ANIMATION  */

// Select only timeline items
const timelineItems = document.querySelectorAll(".timeline-item.reveal");

// Check browser support
if ("IntersectionObserver" in window) {

  // Detect when timeline items appear on screen
  const timelineObserver = new IntersectionObserver(function (entries) {

    entries.forEach(function (entry) {

      if (entry.isIntersecting) {

        // Show the timeline item
        entry.target.classList.add("visible");

        // Stop checking after it appears
        timelineObserver.unobserve(entry.target);

      }

    });

  }, {
    threshold: 0.12
  });

  // Observe each timeline item
  timelineItems.forEach(function (item) {
    timelineObserver.observe(item);
  });

} else {

  // Show timeline items if browser does not support observer
  timelineItems.forEach(function (item) {
    item.classList.add("visible");
  });

}
