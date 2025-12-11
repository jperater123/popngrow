// Contact form handler
document.addEventListener("DOMContentLoaded", () => {
  const contactForm = document.getElementById("contactForm")

  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault()

      // Get form data
      const formData = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        company: document.getElementById("company").value,
        phone: document.getElementById("phone").value,
        message: document.getElementById("message").value,
        interest: document.getElementById("interest").checked,
      }

      // Show success message
      const formMessage = document.getElementById("formMessage")
      formMessage.textContent = "Thank you for your inquiry! We'll be in touch soon."
      formMessage.classList.add("success")
      formMessage.classList.remove("error")

      // Reset form
      contactForm.reset()

      // Hide message after 5 seconds
      setTimeout(() => {
        formMessage.classList.remove("success")
      }, 5000)
    })
  }
})

// Brand detail page - populate with sample data
document.addEventListener("DOMContentLoaded", () => {
  const brandName = document.getElementById("brand-name")

  if (brandName) {
    // Get URL parameters
    const urlParams = new URLSearchParams(window.location.search)
    const brandId = urlParams.get("id")

    const brandData = {
      1: {
        name: "Brew Co. Coffee",
        tagline: "Premium specialty coffee brand",
        story:
          "Brew Co. was created with a passion for artisanal coffee and digital-first engagement. We believe in quality sourcing, sustainable practices, and building a community around exceptional coffee experiences.",
        identity:
          "Brew Co. represents quality, sustainability, and innovation. Our visual identity is modern and Instagram-worthy, reflecting the values of our target demographic—coffee enthusiasts who value both quality and aesthetic.",
      },
      2: {
        name: "Crisp Salads",
        tagline: "Health-focused, customizable nutrition",
        story:
          "Crisp Salads was built for the health-conscious consumer who doesn't want to compromise on taste or convenience. Each salad is carefully crafted with seasonal, fresh ingredients sourced from local suppliers.",
        identity:
          "Crisp represents wellness, freshness, and transparency. Our brand identity emphasizes natural colors, clean design, and authentic storytelling about food sourcing and nutrition.",
      },
      3: {
        name: "Stack Sandwiches",
        tagline: "Gourmet sandwiches for the social media generation",
        story:
          "Stack Sandwiches reimagines the classic sandwich for modern consumers. We focus on trending flavor combinations, Instagram-worthy presentation, and an elevated casual dining experience.",
        identity:
          "Stack is bold, playful, and Instagram-native. Our brand celebrates food as an experience worth sharing, with vibrant colors, creative photography, and a personality that resonates with younger audiences.",
      },
    }

    const data = brandData[brandId] || brandData[1]

    document.getElementById("brand-name").textContent = data.name
    document.getElementById("brand-tagline").textContent = data.tagline
    document.getElementById("brand-story").textContent = data.story
    document.getElementById("brand-identity").textContent = data.identity
  }
})
