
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
// ==============================
// ИНТЕРАКТИВ С ОСЛОМ (3D)
// ==============================

const donkeyModel = document.querySelector('#donkeyModel');

let donkeyAnimation = null;
let donkeyIsPlaying = false;

// Подключаем звуки (если у тебя один звук, оставь только первый элемент в массиве)
const donkeyVoices = [
    new Audio('audio/donkey-1.mp3'),
];

let lastDonkeyVoiceIndex = -1;

if (donkeyModel) {
    
    // 1. Загружаем анимацию
    donkeyModel.addEventListener('load', () => {
        const animations = donkeyModel.availableAnimations;
        if (animations.length > 0) {
            donkeyAnimation = animations[0]; 
            donkeyModel.animationName = donkeyAnimation;
            donkeyModel.currentTime = 0;
            donkeyModel.pause();
        }
    });

    // 2. Функция активации
    function activateDonkey() {
        if (donkeyIsPlaying) return;

        donkeyIsPlaying = true;
        donkeyModel.currentTime = 0;
        
        // --- ИГРАЕМ ЗВУК ---
        let randomIndex;
        do {
            randomIndex = Math.floor(Math.random() * donkeyVoices.length);
        } while (randomIndex === lastDonkeyVoiceIndex && donkeyVoices.length > 1);
        
        lastDonkeyVoiceIndex = randomIndex;
        const voice = donkeyVoices[randomIndex];
        
        voice.currentTime = 0;
        voice.play().catch(error => {
            console.error('Не удалось воспроизвести голос Осла:', error);
        });
        // -------------------

        // Меняем фразу на свитке
        const donkeyPhrase = document.querySelector('.donkey-phrase');
        if (donkeyPhrase) {
            const phrases = [
                "ЭЙ! ТЫ! ДА, ТЫ!",
                "А ШРЕК ЗНАЕТ, ЧТО ТЫ ТУТ?",
                "У МЕНЯ ЕСТЬ ВАФЛИ!",
                "Я ТАКОЙ ГОЛОДНЫЙ...",
                "ПОЕХАЛИ В ДАЛЁКИЕ КРАЯ!",
                "МЫ УЖЕ ПРИЕХАЛИ?"
            ];
            const randomPhrase = phrases[Math.floor(Math.random() * phrases.length)];
            donkeyPhrase.textContent = randomPhrase;
            
            donkeyPhrase.style.transform = 'scale(1.2) rotate(2deg)';
            setTimeout(() => {
                donkeyPhrase.style.transform = 'scale(1) rotate(-3deg)';
            }, 200);
        }
        
        // Запускаем анимацию
        if (donkeyAnimation) {
            donkeyModel.play({ repetitions: 1 });
        } else {
            // Если анимации нет, просто сбрасываем флаг через секунду
            setTimeout(() => { donkeyIsPlaying = false; }, 1000);
        }
    }

    donkeyModel.addEventListener('click', activateDonkey);

    donkeyModel.addEventListener('finished', () => {
        donkeyModel.pause();
        donkeyModel.currentTime = 0;
        donkeyIsPlaying = false;
    });
}
// ==============================
// ПЕРЕКЛЮЧАТЕЛЬ ОБЛИКА ФИОНЫ (3D)
// ==============================

const fionaHumanModel = document.querySelector('#fionaHumanModel');
const fionaOgressModel = document.querySelector('#fionaOgressModel');
const switchThumb = document.querySelector('#switchThumb');
const switchTrack = document.querySelector('#switchTrack');
const humanBtn = document.querySelector('#humanBtn');
const ogressBtn = document.querySelector('#ogressBtn');
const fionaTextContainer = document.querySelector('#fionaTextContainer');

const fionaTexts = {
    human: `
        <h3>ФИОНА</h3>
        <p><strong>Имя:</strong> Фиона</p>
        <p><strong>Вид:</strong> Принцесса</p>
        <p><strong>Характер:</strong> Добрая, смелая, упрямая</p>
        <p><strong>Особые приметы:</strong> Огромная сила и зелёная кожа</p>
        <p><strong>Любит:</strong> Семью, свободу и приключения</p>
        <div class="fiona-quote">НЕ СУДИ КНИГУ<br>ПО ОБЛОЖКЕ.</div>
    `,
    ogress: `
        <h3>ФИОНА (ОГР)</h3>
        <p><strong>Имя:</strong> Фиона</p>
        <p><strong>Вид:</strong> Огр</p>
        <p><strong>Характер:</strong> Решительная, весёлая, сильная</p>
        <p><strong>Особые приметы:</strong> Зелёная кожа, огромный рост</p>
        <p><strong>Любит:</strong> Шрека, болото и вафли</p>
        <div class="fiona-quote">Я НЕ ПРИНЦЕССА.<br>Я ОГР!</div>
    `
};

function setFionaForm(form) {
    if (!fionaHumanModel || !fionaOgressModel) return;

    if (form === 'ogress') {
        fionaHumanModel.classList.add('fiona-hidden');
        fionaOgressModel.classList.remove('fiona-hidden');

        switchThumb.classList.add('ogress-active');
        ogressBtn.classList.add('active');
        humanBtn.classList.remove('active');

        if (fionaTextContainer) {
            fionaTextContainer.innerHTML = fionaTexts.ogress;
        }
    } else {
        fionaOgressModel.classList.add('fiona-hidden');
        fionaHumanModel.classList.remove('fiona-hidden');

        switchThumb.classList.remove('ogress-active');
        humanBtn.classList.add('active');
        ogressBtn.classList.remove('active');

        if (fionaTextContainer) {
            fionaTextContainer.innerHTML = fionaTexts.human;
        }
    }
}

if (humanBtn && ogressBtn && switchTrack) {

    humanBtn.addEventListener('click', () => {
        setFionaForm('human');
    });

    ogressBtn.addEventListener('click', () => {
        setFionaForm('ogress');
    });

    switchTrack.addEventListener('click', () => {

        if (switchThumb.classList.contains('ogress-active')) {
            setFionaForm('human');
        } else {
            setFionaForm('ogress');
        }

    });
}
// ==============================
// ПЕРЕКЛЮЧЕНИЕ ОБРАЗОВ КОТА
// ==============================

const pussImage = document.querySelector('#pussImage');
const pussQuote = document.querySelector('#pussQuote');

const pussButtons = {
    sword: document.querySelector('#pussSword'),
    hat: document.querySelector('#pussHat'),
    guitar: document.querySelector('#pussGuitar'),
    claws: document.querySelector('#pussClaws')
};

const pussLooks = {
    sword: {
        image: 'images/puss-sword.png',
        quote: 'ШПАГА В МОИХ ЛАПАХ — И ПОБЕДА УЖЕ БЛИЗКО!'
    },

    hat: {
        image: 'images/puss-hat.png',
        quote: 'Я НЕ КОТ. Я ЛЕГЕНДА!'
    },

    guitar: {
        image: 'images/puss-guitar.png',
        quote: 'МУЗЫКА — МОЁ ВТОРОЕ ПРЕДНАЗНАЧЕНИЕ!'
    },

    claws: {
        image: 'images/puss-claws.png',
        quote: 'НЕ ЗАСТАВЛЯЙ МЕНЯ ПОКАЗЫВАТЬ КОГТИ!'
    }
};

function changePussLook(look) {
    if (!pussImage || !pussQuote) return;

    const selected = pussLooks[look];

    if (!selected) return;

    pussImage.classList.add('changing');

    setTimeout(() => {
        pussImage.src = selected.image;
        pussQuote.textContent = selected.quote;

        pussImage.classList.remove('changing');
    }, 250);

    Object.entries(pussButtons).forEach(([name, button]) => {
        if (button) {
            button.classList.toggle('active', name === look);
        }
    });
}

Object.entries(pussButtons).forEach(([look, button]) => {
    if (button) {
        button.addEventListener('click', () => {
            changePussLook(look);
        });
    }
});
// ==============================
// ДЫХАНИЕ ДРАКОНИХИ
// ==============================

const dragonSmoke = document.querySelector('#dragonSmoke');
const dragonFlame = document.querySelector('#dragonFlame');

const dragonFireButton = document.querySelector('#dragonFireButton');
const dragonSmokeButton = document.querySelector('#dragonSmokeButton');

const dragonRageFill = document.querySelector('#dragonRageFill');

function changeDragonBreath(type) {
    if (!dragonSmoke || !dragonFlame) return;

    const isFire = type === 'fire';

    dragonSmoke.style.opacity = isFire ? '0' : '1';
    dragonFlame.style.opacity = isFire ? '1' : '0';

    dragonFireButton.classList.toggle('active', isFire);
    dragonSmokeButton.classList.toggle('active', !isFire);

    if (dragonRageFill) {
        dragonRageFill.style.width = isFire ? '100%' : '20%';
    }
}

if (dragonFireButton) {
    dragonFireButton.addEventListener('click', () => {
        changeDragonBreath('fire');
    });
}

if (dragonSmokeButton) {
    dragonSmokeButton.addEventListener('click', () => {
        changeDragonBreath('smoke');
    });
}

// Начальное состояние — розовый дым
dragonSmoke.style.opacity = '0';
dragonFlame.style.opacity = '0';

dragonFireButton.classList.remove('active');
dragonSmokeButton.classList.remove('active');

if (dragonRageFill) {
    dragonRageFill.style.width = '0%';
}
// ==============================
// ФИНАЛЬНЫЙ БЛОК ШРЕКА
// ==============================

const shrekFinal = document.querySelector('#shrekFinal');
const shrekSpeech = document.querySelector('#shrekSpeech');

const shrekFinalPhrases = [
    'НУ ЧТО, ОЗНАКОМИЛИСЬ С ЭТИМИ ОСТОЛОПАМИ?',
    'ОНИ ТУТ ТАК, МИМО ПРОХОДИЛИ.',
    'А ГЛАВНЫЙ ТО ТУТ — Я!'
];

let shrekPhraseIndex = 0;

if (shrekFinal && shrekSpeech) {
    shrekFinal.addEventListener('click', (event) => {

        // Кнопка перехода не переключает реплики
        if (event.target.closest('.btn-about-me')) return;

        shrekPhraseIndex =
            (shrekPhraseIndex + 1) % shrekFinalPhrases.length;

        shrekSpeech.style.opacity = '0';

        setTimeout(() => {
            shrekSpeech.textContent =
                shrekFinalPhrases[shrekPhraseIndex];

            shrekSpeech.style.opacity = '1';
        }, 250);
    });
}

/* ==============================
   БОЛОТНОЕ КИНО
============================== */

// Пути к шести видео.
// Позже заменишь названия на свои.

const cinemaVideos = [
    'videos/video1.mp4',
    'videos/video2.mp4',
    'videos/video3.mp4',
    'videos/video4.mp4',
    'videos/video5.mp4',
    'videos/video6.mp4'
];

const cinemaPauseButton = document.querySelector('#cinemaPauseButton');
const cinemaVideo = document.querySelector('#cinemaVideo');
const cinemaLaughButton = document.querySelector('#cinemaLaughButton');
const cinemaFrames = document.querySelectorAll('.cinema-frame');

// Запуск выбранного видео

function playCinemaVideo(index) {
    if (!cinemaVideo || !cinemaLaughButton) return;

    const videoPath = cinemaVideos[index];

    if (!videoPath) return;

    // Скрываем кнопку
    cinemaLaughButton.style.display = 'none';

    // Показываем видео
    cinemaVideo.style.display = 'block';
    cinemaPauseButton.style.display = 'block';
    cinemaPauseButton.textContent = 'ПАУЗА';

    // Загружаем выбранный файл
    cinemaVideo.src = videoPath;
    cinemaVideo.load();

    // Запускаем воспроизведение
    const playPromise = cinemaVideo.play();

    if (playPromise !== undefined) {
        playPromise.catch(error => {
            console.error('Не удалось запустить видео:', error);
            resetCinema();
        });
    }
}

// Возвращение к кнопке после окончания видео

function resetCinema() {
    if (!cinemaVideo || !cinemaLaughButton) return;

    cinemaVideo.pause();
    cinemaVideo.removeAttribute('src');
    cinemaVideo.load();

    cinemaVideo.style.display = 'none';
    cinemaLaughButton.style.display = 'block';
    cinemaPauseButton.style.display = 'none';
}

// Клик по центральной кнопке — случайное видео

if (cinemaLaughButton) {
    cinemaLaughButton.addEventListener('click', () => {
        const randomIndex = Math.floor(
            Math.random() * cinemaVideos.length
        );

        playCinemaVideo(randomIndex);
    });
}

// Клик по кадрам киноплёнки

cinemaFrames.forEach(frame => {
    frame.addEventListener('click', () => {
        const videoIndex = Number(frame.dataset.video);
        playCinemaVideo(videoIndex);
    });
});

// Видео закончилось — возвращаем кнопку

if (cinemaVideo) {
    cinemaVideo.addEventListener('ended', resetCinema);
}
if (cinemaPauseButton && cinemaVideo) {
    cinemaPauseButton.addEventListener('click', () => {
        if (cinemaVideo.paused) {
            cinemaVideo.play();
            cinemaPauseButton.textContent = 'ПАУЗА';
        } else {
            cinemaVideo.pause();
            cinemaPauseButton.textContent = 'ПРОДОЛЖИТЬ';
        }
    });
}
// ==============================
// МОБИЛЬНОЕ БУРГЕР-МЕНЮ
// ==============================

const menuToggle = document.querySelector('#menuToggle');
const navigation = document.querySelector('.navigation');

if (menuToggle && navigation) {

    menuToggle.addEventListener('click', () => {

        const isOpen = navigation.classList.toggle('menu-open');

        menuToggle.textContent = isOpen ? '✕' : '☰';
        menuToggle.setAttribute('aria-expanded', isOpen);
    });

    navigation.querySelectorAll('a').forEach(link => {

        link.addEventListener('click', () => {
            navigation.classList.remove('menu-open');
            menuToggle.textContent = '☰';
            menuToggle.setAttribute('aria-expanded', 'false');
        });

    });

}