document.getElementById('accept').addEventListener('click', function() {
    // Показ гифки
    document.getElementById('gif-container').style.display = 'block';

    // Воспроизведение звука
    document.getElementById('sound').play();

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

document.getElementById('decline').addEventListener('click', function() {
    // Переход на сайт Google
    window.location.href = 'https://www.google.com';
});
