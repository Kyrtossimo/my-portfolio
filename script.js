const themeBtn = document.getElementById('theme-toggle');
const avatar = document.querySelector('.avatar');
const typingElement = document.getElementById('typing-text');
const copyBtn = document.getElementById('copy-btn');

// 1. Переключение темы
themeBtn.addEventListener('click', () => {
    document.body.classList.toggle('light-theme');
    themeBtn.textContent = document.body.classList.contains('light-theme') 
        ? '🌙 Тёмная тема' 
        : '☀️ Светлая тема';
});

// 2. Смена аватарки по клику
const emojis = ['👨‍💻', '🚀', '⚡', '🔥', '😎'];
let currentEmoji = 0;

avatar.addEventListener('click', () => {
    currentEmoji = (currentEmoji + 1) % emojis.length;
    avatar.textContent = emojis[currentEmoji];
});

// 3. Эффект печатной машинки
const phrases = [
    'Начинающий разработчик',
    'Изучаю JavaScript и HTML/CSS',
    'Создаю первые пет-проекты'
];
let phraseIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
    const currentPhrase = phrases[phraseIndex];
    
    if (isDeleting) {
        typingElement.textContent = currentPhrase.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typingElement.textContent = currentPhrase.substring(0, charIndex + 1);
        charIndex++;
    }

    let speed = isDeleting ? 50 : 100;

    if (!isDeleting && charIndex === currentPhrase.length) {
        speed = 2000; // Пауза в конце фразы
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        speed = 400;
    }

    setTimeout(typeEffect, speed);
}

typeEffect();

// 4. Копирование контакта в буфер обмена
const myContact = '@твой_ник';

copyBtn.addEventListener('click', () => {
    navigator.clipboard.writeText(myContact).then(() => {
        const originalText = copyBtn.textContent;
        copyBtn.textContent = '✅ Скопировано!';
        setTimeout(() => {
            copyBtn.textContent = originalText;
        }, 2000);
    });
});
