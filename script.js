// Обработка нажатия на кнопку "Accept"
document.getElementById('accept').addEventListener('click', function() {
    // Показ гифки
    document.getElementById('gif-container').classList.remove('hidden');

    // Получаем элемент аудио
    const acceptSound = document.getElementById('accept-sound');

    // Воспроизведение звука
    acceptSound.play();

    // Полноэкранный режим
    if (document.documentElement.requestFullscreen) {
        document.documentElement.requestFullscreen();
    } else if (document.documentElement.mozRequestFullScreen) { // Firefox
        document.documentElement.mozRequestFullScreen();
    } else if (document.documentElement.webkitRequestFullscreen) { // Chrome, Safari и Opera
        document.documentElement.webkitRequestFullscreen();
    } else if (document.documentElement.msRequestFullscreen) { // IE/Edge
        document.documentElement.msRequestFullscreen();
    }
});

// Обработка нажатия на кнопку "Decline"
document.getElementById('decline').addEventListener('click', function() {
    // Показ изображения
    document.getElementById('image-container').classList.remove('hidden');

    // Получаем элемент аудио
    const declineSound = document.getElementById('decline-sound');

    // Воспроизведение звука
    declineSound.play();
});
