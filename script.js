// ЗАВДАННЯ 1: LocalStorage (ОС та Браузер) 
function getBrowserAndOS() {
    const userAgent = navigator.userAgent; 
    let osInfo = "Невідома ОС";
    let browserInfo = "Невідомий браузер";

    if (userAgent.indexOf("Win") !== -1) osInfo = "Windows";
    else if (userAgent.indexOf("Mac") !== -1) osInfo = "MacOS";
    else if (userAgent.indexOf("Linux") !== -1) osInfo = "Linux";
    else if (userAgent.indexOf("Android") !== -1) osInfo = "Android";
    else if (userAgent.indexOf("like Mac") !== -1) osInfo = "iOS";

    if (userAgent.indexOf("Chrome") !== -1) browserInfo = "Google Chrome";
    else if (userAgent.indexOf("Firefox") !== -1) browserInfo = "Mozilla Firefox";
    else if (userAgent.indexOf("Safari") !== -1) browserInfo = "Apple Safari";
    else if (userAgent.indexOf("Edge") !== -1) browserInfo = "Microsoft Edge";

    return `ОС: ${osInfo}, Браузер: ${browserInfo}`;
}

const systemInfo = getBrowserAndOS();
localStorage.setItem('userSystemInfo', systemInfo); 

const savedInfo = localStorage.getItem('userSystemInfo');
document.getElementById('footer-info').textContent = `Інформація про вас: ${savedInfo}`;
const variantNumber = 8; 
const apiUrl = `https://jsonplaceholder.typicode.com/posts/${variantNumber}/comments`;

fetch(apiUrl)
    .then(response => response.json()) 
    .then(comments => {
        const container = document.getElementById('comments-container');
        container.innerHTML = ''; 

        comments.forEach(comment => {
            const commentBox = document.createElement('div');
            commentBox.style.marginBottom = '15px';
            commentBox.style.padding = '10px';
            commentBox.style.backgroundColor = '#f9f9f9';
            commentBox.style.borderLeft = '3px solid #6b5b95';
            
            commentBox.innerHTML = `
                <strong>${comment.name}</strong> (<a href="mailto:${comment.email}">${comment.email}</a>)
                <p style="margin-top: 5px; font-size: 0.9em;">${comment.body}</p>
            `;
            container.appendChild(commentBox);
        });
    })
    .catch(error => console.error('Помилка завантаження коментарів:', error));
    // ЗАВДАННЯ 3: Модальне вікно через 1 хвилину
const modal = document.getElementById('feedback-modal');
const closeBtn = document.getElementById('close-modal');

setTimeout(() => {
    modal.style.display = 'block';
}, 60000); 

closeBtn.onclick = function() {
    modal.style.display = 'none';
}
window.onclick = function(event) {
    if (event.target == modal) {
        modal.style.display = 'none';
    }
}
//  ЗАВДАННЯ 4: Зміна теми (Денна/Нічна)
const themeToggleBtn = document.getElementById('theme-toggle');
const body = document.body;

function applyThemeBasedOnTime() {
    const currentHour = new Date().getHours();
    // Денна тема від 07:00 до 21:00. Інакше - нічна.
    if (currentHour >= 7 && currentHour < 21) {
        body.classList.remove('dark-theme');
        themeToggleBtn.textContent = 'Вимкнути світло (Нічний режим)';
    } else {
        body.classList.add('dark-theme');
        themeToggleBtn.textContent = 'Увімкнути світло (Денний режим)';
    }
}

// Запускаємо перевірку при завантаженні сторінки
applyThemeBasedOnTime();

// Ручне перемикання за допомогою кнопки
themeToggleBtn.addEventListener('click', () => {
    body.classList.toggle('dark-theme');
    
    if (body.classList.contains('dark-theme')) {
        themeToggleBtn.textContent = 'Увімкнути світло (Денний режим)';
    } else {
        themeToggleBtn.textContent = 'Вимкнути світло (Нічний режим)';
    }
});