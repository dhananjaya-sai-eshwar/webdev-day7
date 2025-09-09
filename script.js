// Navbar Hamburger
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("show");
  });
}

// Theme Toggle
const themeToggle = document.getElementById("themeToggle");
if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    localStorage.setItem("theme", document.body.classList.contains("dark") ? "dark" : "light");
    themeToggle.textContent = document.body.classList.contains("dark") ? "☀︎ Light" : "⏾ Dark";
  });
}
if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark");
  if (themeToggle) themeToggle.textContent = "☀︎ Light";
}

// Read More toggle (on single post page)
const readMoreBtn = document.getElementById("readMoreBtn");
if (readMoreBtn) {
  readMoreBtn.addEventListener("click", () => {
    const extraContent = document.getElementById("extraContent");
    if (extraContent.style.display === "none") {
      extraContent.style.display = "block";
      readMoreBtn.textContent = "Show Less";
    } else {
      extraContent.style.display = "none";
      readMoreBtn.textContent = "Read More";
    }
  });
}

// Comments with Validation + localStorage
const form = document.getElementById("commentForm");
if (form) {
  const postId = new URLSearchParams(window.location.search).get("id") || "default";
  const commentsList = document.getElementById("commentsList");
  let comments = JSON.parse(localStorage.getItem("comments-" + postId) || "[]");

  function renderComments() {
    commentsList.innerHTML = comments.map(c => `<p><strong>${c.name}</strong>: ${c.message}</p>`).join("");
  }
  renderComments();

  form.addEventListener("submit", e => {
    e.preventDefault();
    document.querySelectorAll(".error").forEach(el => el.textContent = "");
    const name = document.getElementById("name");
    const email = document.getElementById("email");
    const message = document.getElementById("message");

    let valid = true;
    if (!name.value.trim()) {
      document.getElementById("nameError").textContent = "Name is required.";
      valid = false;
    } else if (!/^[A-Za-z ]+$/.test(name.value.trim())) {
      document.getElementById("nameError").textContent = "Only letters and spaces allowed.";
      valid = false;
    }
    if (!email.value.trim()) {
      document.getElementById("emailError").textContent = "Email is required.";
      valid = false;
    } else if (!/^[^@]+@[^@]+\.[^@]+$/.test(email.value.trim())) {
      document.getElementById("emailError").textContent = "Invalid email format.";
      valid = false;
    }
    if (!message.value.trim()) {
      document.getElementById("messageError").textContent = "Message cannot be empty.";
      valid = false;
    } else if (message.value.trim().length < 3) {
      document.getElementById("messageError").textContent = "Message must be at least 3 characters.";
      valid = false;
    }

    if (!valid) return;

    comments.push({ name: name.value.trim(), message: message.value.trim() });
    localStorage.setItem("comments-" + postId, JSON.stringify(comments));
    renderComments();
    form.reset();
  });
}

// Event Delegation for Categories
const categoryList = document.getElementById("categoryList");
if (categoryList) {
  categoryList.addEventListener("click", (e) => {
    if (e.target.tagName === "LI") {
      categoryList.querySelectorAll("li").forEach(li => li.classList.remove("active"));
      e.target.classList.add("active");

      // filter posts
      const selected = e.target.textContent;
      document.querySelectorAll(".card").forEach(card => {
        if (selected === "All" || card.dataset.category === selected) {
          card.style.display = "block";
        } else {
          card.style.display = "none";
        }
      });
    }
  });
}
