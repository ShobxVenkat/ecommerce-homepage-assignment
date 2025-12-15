// Category Tabs
const categoryTabs = document.querySelectorAll(".category-tab")
categoryTabs.forEach((tab) => {
  tab.addEventListener("click", function () {
    categoryTabs.forEach((t) => t.classList.remove("active"))
    this.classList.add("active")
  })
})

// Wishlist Toggle
const wishlistBtns = document.querySelectorAll(".wishlist-btn")
wishlistBtns.forEach((btn) => {
  btn.addEventListener("click", function (e) {
    e.preventDefault()
    const icon = this.querySelector("i")
    if (icon.classList.contains("far")) {
      icon.classList.remove("far")
      icon.classList.add("fas")
      this.style.color = "#d4af37"
    } else {
      icon.classList.remove("fas")
      icon.classList.add("far")
      this.style.color = ""
    }
  })
})

// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault()
    const target = document.querySelector(this.getAttribute("href"))
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      })
    }
  })
})

// Search Functionality
const searchInput = document.querySelector(".search-input")
searchInput.addEventListener("focus", function () {
  this.style.borderColor = "#d4af37"
})

searchInput.addEventListener("blur", function () {
  this.style.borderColor = "#e0e0e0"
})
