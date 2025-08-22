// Mobile Navigation Toggle
document.addEventListener("DOMContentLoaded", () => {
  const mobileMenuBtn = document.getElementById("mobileMenuBtn")
  const mobileNav = document.getElementById("mobileNav")
  const navbar = document.getElementById("navbar")

  // Toggle mobile menu
  mobileMenuBtn.addEventListener("click", () => {
    mobileNav.classList.toggle("active")

    // Animate hamburger menu
    const hamburgers = mobileMenuBtn.querySelectorAll(".hamburger")
    if (mobileNav.classList.contains("active")) {
      hamburgers[0].style.transform = "rotate(45deg) translate(5px, 5px)"
      hamburgers[1].style.opacity = "0"
      hamburgers[2].style.transform = "rotate(-45deg) translate(7px, -6px)"
    } else {
      hamburgers[0].style.transform = "none"
      hamburgers[1].style.opacity = "1"
      hamburgers[2].style.transform = "none"
    }
  })

  // Close mobile menu when clicking on links
  const mobileNavLinks = document.querySelectorAll(".mobile-nav-link")
  mobileNavLinks.forEach((link) => {
    link.addEventListener("click", () => {
      mobileNav.classList.remove("active")
      const hamburgers = mobileMenuBtn.querySelectorAll(".hamburger")
      hamburgers[0].style.transform = "none"
      hamburgers[1].style.opacity = "1"
      hamburgers[2].style.transform = "none"
    })
  })

  // Navbar scroll effect
  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      navbar.style.backgroundColor = "rgba(255, 255, 255, 0.98)"
      navbar.style.boxShadow = "0 2px 10px rgba(0, 0, 0, 0.1)"
    } else {
      navbar.style.backgroundColor = "rgba(255, 255, 255, 0.95)"
      navbar.style.boxShadow = "none"
    }
  })

  // Smooth scrolling for navigation links
  const navLinks = document.querySelectorAll('a[href^="#"]')
  navLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      e.preventDefault()
      const targetId = this.getAttribute("href")
      const targetSection = document.querySelector(targetId)

      if (targetSection) {
        const offsetTop = targetSection.offsetTop - 80 // Account for fixed navbar
        window.scrollTo({
          top: offsetTop,
          behavior: "smooth",
        })
      }
    })
  })

  // Contact form handling
  const contactForm = document.getElementById("contactForm")
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault()

    // Get form data
    const formData = new FormData(contactForm)
    const data = Object.fromEntries(formData)

    // Simple form validation
    if (!data.name || !data.email || !data.phone || !data.service || !data.message) {
      alert("Please fill in all required fields.")
      return
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(data.email)) {
      alert("Please enter a valid email address.")
      return
    }

    // Phone validation (basic)
    const phoneRegex = /^[+]?[1-9][\d]{0,15}$/
    if (!phoneRegex.test(data.phone.replace(/\s/g, ""))) {
      alert("Please enter a valid phone number.")
      return
    }

    // Simulate form submission
    const submitBtn = contactForm.querySelector('button[type="submit"]')
    const originalText = submitBtn.textContent
    submitBtn.textContent = "Sending..."
    submitBtn.disabled = true

    // Simulate API call
    setTimeout(() => {
      alert("Thank you for your message! We will get back to you soon.")
      contactForm.reset()
      submitBtn.textContent = originalText
      submitBtn.disabled = false
    }, 2000)
  })

  // Add scroll animations
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1"
        entry.target.style.transform = "translateY(0)"
      }
    })
  }, observerOptions)

  // Observe elements for animation
  const animateElements = document.querySelectorAll(
    ".service-card, .training-card, .testimonial-card, .about-text, .contact-info",
  )
  animateElements.forEach((el) => {
    el.style.opacity = "0"
    el.style.transform = "translateY(30px)"
    el.style.transition = "opacity 0.6s ease, transform 0.6s ease"
    observer.observe(el)
  })

  // Add hover effects for service cards
  const serviceCards = document.querySelectorAll(".service-card")
  serviceCards.forEach((card) => {
    card.addEventListener("mouseenter", function () {
      this.style.transform = "translateY(-5px)"
    })

    card.addEventListener("mouseleave", function () {
      this.style.transform = "translateY(0)"
    })
  })

  // Add click handlers for CTA buttons
  const ctaButtons = document.querySelectorAll(".btn-primary")
  ctaButtons.forEach((button) => {
    if (button.textContent.includes("Book Consultation")) {
      button.addEventListener("click", () => {
        document.querySelector("#contact").scrollIntoView({
          behavior: "smooth",
          block: "start",
        })
      })
    }

    if (button.textContent.includes("Explore Our Services")) {
      button.addEventListener("click", () => {
        document.querySelector("#services").scrollIntoView({
          behavior: "smooth",
          block: "start",
        })
      })
    }

    if (button.textContent.includes("Join Training Classes")) {
      button.addEventListener("click", () => {
        document.querySelector("#training").scrollIntoView({
          behavior: "smooth",
          block: "start",
        })
      })
    }
  })

  // Add loading animation
  window.addEventListener("load", () => {
    document.body.style.opacity = "1"
    document.body.style.transition = "opacity 0.5s ease"
  })

  // Initialize page
  document.body.style.opacity = "0"
})

// Utility functions
function debounce(func, wait) {
  let timeout
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout)
      func(...args)
    }
    clearTimeout(timeout)
    timeout = setTimeout(later, wait)
  }
}

// Performance optimization for scroll events
const debouncedScrollHandler = debounce(() => {
  const navbar = document.getElementById("navbar")
  if (window.scrollY > 50) {
    navbar.style.backgroundColor = "rgba(255, 255, 255, 0.98)"
    navbar.style.boxShadow = "0 2px 10px rgba(0, 0, 0, 0.1)"
  } else {
    navbar.style.backgroundColor = "rgba(255, 255, 255, 0.95)"
    navbar.style.boxShadow = "none"
  }
}, 10)

window.addEventListener("scroll", debouncedScrollHandler)
