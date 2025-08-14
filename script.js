document.addEventListener('DOMContentLoaded', () => {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const menuItems = document.querySelectorAll('.menu-item');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remover clase 'active' de todos los botones
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Agregar clase 'active' al botón clicado
            button.classList.add('active');

            const category = button.getAttribute('data-category');

            // Mostrar u ocultar ítems según la categoría
            menuItems.forEach(item => {
                if (category === 'all' || item.getAttribute('data-category') === category) {
                    item.style.display = 'block';
                    item.style.opacity = '0';
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transition = 'opacity 0.3s';
                    }, 100);
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });
});
document.addEventListener('DOMContentLoaded', () => {
    const video = document.getElementById('background-video');

    // Oculta el overlay al hacer clic
    overlay.addEventListener('click', () => {
        overlay.classList.add('hidden');
        // Forzar reproducción del vídeo en móviles
        if (video) {
            video.play().catch(error => {
                console.log('Error al reproducir el vídeo:', error);
            });
        }
    });
});