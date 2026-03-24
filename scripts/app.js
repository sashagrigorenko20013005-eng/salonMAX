// Главный файл приложения
const app = document.getElementById('app');

// Определяем платформу
function detectPlatform() {
    if (window.MAX) {
        return 'MAX';
    } else if (window.Telegram?.WebApp) {
        return 'Telegram';
    } else {
        return 'Web';
    }
}

const platform = detectPlatform();

// Рендерим приложение
app.innerHTML = `
    <h1>Салон Рея</h1>
    <p>Приложение успешно запущено!</p>
    <div class="platform-badge">
        Платформа: ${platform}
    </div>
    <p style="margin-top: 20px; color: #666; font-size: 14px;">
        Версия: 1.0.0 (тестовая)
    </p>
`;

console.log(`✅ Приложение запущено на платформе: ${platform}`);