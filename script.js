// ==============================
// АНИМАЦИЯ ШРЕКА ПО КЛИКУ
// ==============================

const shrekModel = document.querySelector('#shrekModel');

let shrekAnimation = null;
let shrekIsPlaying = false;

if (shrekModel) {

    shrekModel.addEventListener('load', () => {

        const animations = shrekModel.availableAnimations;

        if (animations.length > 0) {
            shrekAnimation = animations[0];

            shrekModel.animationName = shrekAnimation;
            shrekModel.currentTime = 0;
            shrekModel.pause();
        }

    });

    shrekModel.addEventListener('click', () => {

        if (!shrekAnimation || shrekIsPlaying) {
            return;
        }

        shrekIsPlaying = true;

        shrekModel.currentTime = 0;
        shrekModel.play({ repetitions: 1 });

    });

    shrekModel.addEventListener('finished', () => {

        shrekModel.pause();
        shrekModel.currentTime = 0;

        shrekIsPlaying = false;

    });

}


// ==============================
// ПЕРЕКЛЮЧАТЕЛЬ ТЕМЫ
// ==============================

const themeToggle = document.querySelector('#themeToggle');

if (themeToggle) {

    themeToggle.addEventListener('click', () => {

        document.body.classList.toggle('light-theme');

        if (document.body.classList.contains('light-theme')) {
            themeToggle.textContent = '☀';
        } else {
            themeToggle.textContent = '☾';
        }

    });

}