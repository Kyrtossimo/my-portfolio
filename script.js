const themeBtn = document.getElementById('theme-toggle');
const avatar = document.querySelector('.avatar');
const emojis = ['👨‍💻', '🚀', '⚡', '🔥', '😎'];
let currentEmoji = 0;

// Переключение светлой и тёмной темы
themeBtn.addEventListener('click', () => {
    document.body.classList.toggle('light-theme');
    
    if (document.body.classList.contains('light-theme')) {
        themeBtn.textContent = '🌙 Тёмная тема';
    } else {
        themeBtn.textContent = '☀️ Светлая тема';
    }
});

// Смена смайлика при клике на аватар
avatar.addEventListener('click', () => {
    currentEmoji = (currentEmoji + 1) % emojis.length;
    avatar.textContent = emojis[currentEmoji];
});
