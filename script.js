const panel = document.getElementById('themePanel');
const toggleBtn = document.getElementById('panelToggle');
const themeButtons = document.querySelectorAll('.theme-option');

toggleBtn.addEventListener('click', () => {
    panel.classList.toggle('open');
});

const setTheme = (theme) => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme-pref', theme);
};

themeButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        setTheme(btn.dataset.value);
    });
});

const saved = localStorage.getItem('theme-pref') || 'dark';
setTheme(saved);
