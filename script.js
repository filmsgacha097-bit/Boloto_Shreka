
// ==============================
// АНИМАЦИЯ И ГОЛОС ШРЕКА ПО КЛИКУ
// ==============================

const shrekModel = document.querySelector('#shrekModel');
const shrekPrompt = document.querySelector('.shrek-prompt');

let shrekAnimation = null;
let shrekIsPlaying = false;

// Все восемь голосовых записей
const shrekVoices = [
    new Audio('audio/shrek-1.mp3'),
    new Audio('audio/shrek-2.mp3'),
    new Audio('audio/shrek-3.mp3'),
    new Audio('audio/shrek-4.mp3'),
    new Audio('audio/shrek-5.mp3'),
    new Audio('audio/shrek-6.mp3'),
    new Audio('audio/shrek-7.mp3'),
    new Audio('audio/shrek-8.mp3')
];

let lastVoiceIndex = -1;

// ==============================
// ПЕРВОЕ ПАДЕНИЕ ТАБЛИЧКИ
// ==============================

let firstShrekClick = true;
let firstVoiceFinished = false;
let firstAnimationFinished = false;
let signHasFallen = false;

const warningSign = document.querySelector('.warning-sign');
const signCreak = new Audio('audio/sign-creak.mp3');

function checkFirstShrekSequence() {

    if (
        !firstShrekClick &&
        firstVoiceFinished &&
        firstAnimationFinished &&
        !signHasFallen
    ) {
        signHasFallen = true;

        if (warningSign) {
            warningSign.classList.add('fallen');
        }

        signCreak.currentTime = 0;
        signCreak.play().catch(error => {
            console.error('Не удалось воспроизвести скрип:', error);
        });
    }
}

// ==============================
// СЛУЧАЙНАЯ ФРАЗА ШРЕКА
// ==============================

function playRandomShrekVoice() {

    let randomIndex;

    do {
        randomIndex = Math.floor(Math.random() * shrekVoices.length);
    } while (randomIndex === lastVoiceIndex);

    lastVoiceIndex = randomIndex;

    const voice = shrekVoices[randomIndex];

    voice.currentTime = 0;

    voice.play().catch(error => {
        console.error('Не удалось воспроизвести голос Шрека:', error);
    });

    return voice;
}

// ==============================
// ЗАГРУЗКА И АНИМАЦИЯ ШРЕКА
// ==============================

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

    function activateShrek() {

        if (!shrekAnimation || shrekIsPlaying) {
            return;
        }

        shrekIsPlaying = true;

        shrekModel.currentTime = 0;

        const isFirstClick = firstShrekClick;

        // Запускаем случайную реплику
        const voice = playRandomShrekVoice();

        if (isFirstClick) {

            firstShrekClick = false;

            voice.addEventListener('ended', () => {

                firstVoiceFinished = true;
                checkFirstShrekSequence();

            }, { once: true });

        }

        // Запускаем анимацию
        shrekModel.play({ repetitions: 1 });
    }

    // Нажатие на Шрека
    shrekModel.addEventListener('click', activateShrek);

    // Нажатие на подсказку
    if (shrekPrompt) {
        shrekPrompt.addEventListener('click', activateShrek);
    }

    // Окончание анимации
    shrekModel.addEventListener('finished', () => {

        shrekModel.pause();
        shrekModel.currentTime = 0;

        shrekIsPlaying = false;

        if (!firstShrekClick && !firstAnimationFinished) {

            firstAnimationFinished = true;
            checkFirstShrekSequence();

        }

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

// Падение печати на досье
const dossier = document.querySelector('.dossier');
const dossierStamp = document.querySelector('.dossier-stamp');

const stampObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            dossierStamp.classList.add('stamp-visible');
            stampObserver.unobserve(dossier);
        }
    });
}, {
    threshold: 0.3
});

stampObserver.observe(dossier);
// Шрек следит за курсором начиная с перехода к досье
const shrekHero = document.querySelector('.hero');
const shrekDossier = document.querySelector('.dossier');
const shrekPupils = document.querySelectorAll('.shrek-pupil');

if (shrekHero && shrekDossier && shrekPupils.length) {
    document.addEventListener('mousemove', (event) => {
        const heroBottom = shrekHero.getBoundingClientRect().bottom + window.scrollY;
        const dossierBottom = shrekDossier.getBoundingClientRect().bottom + window.scrollY;

        const mouseY = event.clientY + window.scrollY;

        if (mouseY >= heroBottom - 200 && mouseY <= dossierBottom) {
            const x = event.clientX / window.innerWidth - 0.5;
            const y = (mouseY - (heroBottom - 200)) / (dossierBottom - heroBottom + 200) - 0.5;

            const moveX = x * 5;
            const moveY = y * 4;

            shrekPupils.forEach(pupil => {
                pupil.style.transform = `translate(${moveX}px, ${moveY}px)`;
            });
        } else {
            shrekPupils.forEach(pupil => {
                pupil.style.transform = 'translate(0, 0)';
            });
        }
    });
}

// Фонарик в разделе правил болота
const rulesSection = document.querySelector('.rules');

if (rulesSection) {
    // Устанавливаем радиус фонарика через CSS-переменную, чтобы можно было менять
    rulesSection.style.setProperty('--radius', '220px');

    rulesSection.addEventListener('pointermove', (event) => {
        const rect = rulesSection.getBoundingClientRect();

        rulesSection.style.setProperty(
            '--light-x',
            `${event.clientX - rect.left}px`
        );

        rulesSection.style.setProperty(
            '--light-y',
            `${event.clientY - rect.top}px`
        );
    });

    // Когда мышка уходит, убираем фонарик в угол
    rulesSection.addEventListener('pointerleave', () => {
        rulesSection.style.setProperty('--light-x', '-1000px');
        rulesSection.style.setProperty('--light-y', '-1000px');
    });
}