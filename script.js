let isLoggedIn = false;
function showSection(id) {
  document.querySelectorAll(".content-section").forEach((sec) => {
    sec.classList.add("hidden");
  });
  document.getElementById(id).classList.remove("hidden");
}

async function login(event) {
  event.preventDefault();
  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;
  const response = await fetch('/login', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ email, password }),
  });
  const data = await response.json();
  if (data.success) {
    isLoggedIn = true;
    loggedInEmail = email;
    updateUI();
    showSection('home');  
  } else {
    alert('Login failed. Please try again.');
  }
}

function updateUI() {
  const profileLink = document.getElementById('profile-link');
  const storyBooksLink = document.getElementById('story-books-link');
  const educationalBooksLink = document.getElementById('educational-books-link');
  const loginLink = document.getElementById('login-link');
  const logoutLink = document.getElementById('logout-link');
  const profileEmail = document.getElementById('profile-email');

  if (isLoggedIn) {
    profileLink.classList.remove('hidden');
    storyBooksLink.classList.remove('hidden');
    educationalBooksLink.classList.remove('hidden');
    loginLink.classList.add('hidden');
    logoutLink.classList.remove('hidden');
    profileEmail.innerHTML = `<strong>Email:</strong> ${loggedInEmail}`;
  } else {
    profileLink.classList.add('hidden');
    storyBooksLink.classList.add('hidden');
    educationalBooksLink.classList.add('hidden');
    loginLink.classList.remove('hidden');
    logoutLink.classList.add('hidden');
    profileEmail.innerHTML = `<strong>Email:</strong> demouser@gmail.com`;
  }
}

function logout() {
  isLoggedIn = false;
  updateUI();
  showSection('home');
}

window.onload = function () {
  updateUI();  
  showSection('home');  
};