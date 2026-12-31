'use strict';

const LOGIN_URL = '../backend/login.php';
const root = document.documentElement;

// Apply the theme before the page is drawn, to avoid a flash.
function savedTheme() {
  try { return localStorage.getItem('theme'); } catch { return null; }
}
root.dataset.theme = savedTheme()
  || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');

document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.getElementById('theme-toggle');
  const form = document.getElementById('login-form');
  const button = document.getElementById('submit');
  const message = document.getElementById('message');

  const labelToggle = () => {
    toggle.textContent = root.dataset.theme === 'dark' ? 'Light mode' : 'Dark mode';
  };
  labelToggle();

  toggle.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('theme', root.dataset.theme); } catch {}
    labelToggle();
  });

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    message.textContent = '';
    button.disabled = true;
    button.textContent = 'Signing in…';

    try {
      const response = await fetch(LOGIN_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'same-origin',
        body: JSON.stringify({
          username: form.elements.username.value.trim(),
          password: form.elements.password.value
        })
      });
      const data = await response.json();

      if (response.ok && data.success) {
        window.location.assign(data.redirect || 'dashboard.php');
        return;
      }
      message.textContent = data.message || 'Wrong username or password.';
    } catch {
      message.textContent = 'Could not reach the server. Check the connection and try again.';
    }

    button.disabled = false;
    button.textContent = 'Sign in';
  });
});