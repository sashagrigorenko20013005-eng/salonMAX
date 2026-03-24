/**
 * Базовый класс для всех экранов приложения
 * Использует паттерн "Родительский класс" для переиспользования кода
 */
export class Screen {
    constructor(router) {
        this.router = router;
    }

    /**
     * Рендеринг экрана (будет переопределяться в дочерних классах)
     * @returns {string} HTML-разметка экрана
     */
    render() {
        return '<div>Screen not implemented</div>';
    }

    /**
     * Действия после рендеринга (будет переопределяться)
     */
    afterRender() {
        // Пустой метод для переопределения
    }

    /**
     * Очистка перед уходом со экрана (будет переопределяться)
     */
    beforeDestroy() {
        // Удаление обработчиков событий
        const buttons = document.querySelectorAll('button');
        buttons.forEach(btn => {
            btn.replaceWith(btn.cloneNode(true));
        });
    }
}