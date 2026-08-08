/* =========================================
   COSMIC LOVE ❤️
   script.js
========================================= */

const loveButton = document.getElementById("loveButton");
const message = document.getElementById("message");

/* =========================================
   TOMBOL LOVE
========================================= */

loveButton.addEventListener("click", () => {

    // Scroll ke pesan
    message.scrollIntoView({
        behavior: "smooth"
    });

    // Ledakan hati
    createHeartExplosion();

    // Ganti teks tombol
    loveButton.innerHTML = "I Love You ❤️";

    // Efek tambahan
    document.body.classList.add("love-mode");

    setTimeout(() => {
        document.body.classList.remove("love-mode");
    }, 1500);
});


/* =========================================
   HEART EXPLOSION
========================================= */

function createHeartExplosion() {

    const hearts = [
        "❤️",
        "💗",
        "💖",
        "💕",
        "💘",
        "💞",
        "💓",
        "💝"
    ];

    for (let i = 0; i < 35; i++) {

        const heart = document.createElement("div");

        heart.innerHTML =
            hearts[Math.floor(Math.random() * hearts.length)];

        heart.style.position = "fixed";
        heart.style.left = "50%";
        heart.style.top = "50%";
        heart.style.fontSize =
            Math.random() * 20 + 15 + "px";

        heart.style.pointerEvents = "none";
        heart.style.zIndex = "9999";

        const x =
            (Math.random() - 0.5) * 500;

        const y =
            (Math.random() - 0.5) * 500;

        heart.animate(
            [
                {
                    transform:
                        "translate(-50%, -50%) scale(0)",
                    opacity: 1
                },
                {
                    transform:
                        `translate(calc(-50% + ${x}px),
                         calc(-50% + ${y}px))
                         scale(1.4)`,
                    opacity: 0
                }
            ],
            {
                duration:
                    1000 + Math.random() * 1000,
                easing: "cubic-bezier(.17,.67,.3,1)"
            }
        );

        document.body.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 2200);
    }
}


/* =========================================
   HATI SAAT LAYAR DISENTUH
========================================= */

document.addEventListener("pointerdown", (event) => {

    // Jangan membuat efek ketika tombol ditekan
    if (event.target === loveButton) return;

    createTouchHeart(
        event.clientX,
        event.clientY
    );
});


function createTouchHeart(x, y) {

    const heart = document.createElement("div");

    const hearts = [
        "❤️",
        "💗",
        "💕",
        "💖"
    ];

    heart.innerHTML =
        hearts[Math.floor(Math.random() * hearts.length)];

    heart.style.position = "fixed";
    heart.style.left = x + "px";
    heart.style.top = y + "px";

    heart.style.fontSize =
        Math.random() * 15 + 18 + "px";

    heart.style.pointerEvents = "none";
    heart.style.zIndex = "9999";

    document.body.appendChild(heart);

    heart.animate(
        [
            {
                transform: "translate(-50%, -50%) scale(.5)",
                opacity: 0
            },
            {
                transform: "translate(-50%, -100px) scale(1)",
                opacity: 1
            },
            {
                transform: "translate(-50%, -170px) scale(.7)",
                opacity: 0
            }
        ],
        {
            duration: 1200,
            easing: "ease-out"
        }
    );

    setTimeout(() => {
        heart.remove();
    }, 1200);
}


/* =========================================
   TYPING EFFECT
========================================= */

const typingElement =
    document.querySelector(".typing");

const typingTexts = [

    "Kamu adalah alasan senyumku setiap hari. ❤️",

    "Dunia terasa lebih indah sejak ada kamu. ✨",

    "Kalau aku punya satu permintaan, aku ingin selalu melihatmu bahagia. 💗",

    "Di antara miliaran manusia, aku bersyukur bisa menemukanmu. 🌙",

    "Kamu bukan hanya bagian dari hariku... kamu adalah bagian dari ceritaku. 💖"

];

let textIndex = 0;
let charIndex = 0;
let deleting = false;


function typingAnimation() {

    const currentText =
        typingTexts[textIndex];

    if (!deleting) {

        typingElement.textContent =
            currentText.substring(
                0,
                charIndex++
            );

        if (charIndex > currentText.length) {

            deleting = true;

            setTimeout(
                typingAnimation,
                1800
            );

            return;
        }

    } else {

        typingElement.textContent =
            currentText.substring(
                0,
                charIndex--
            );

        if (charIndex < 0) {

            deleting = false;

            textIndex =
                (textIndex + 1)
                % typingTexts.length;

            charIndex = 0;
        }
    }

    setTimeout(
        typingAnimation,
        deleting ? 35 : 65
    );
}

typingAnimation();


/* =========================================
   PARALLAX BINTANG
========================================= */

document.addEventListener("mousemove", (event) => {

    const x =
        (event.clientX / window.innerWidth - .5);

    const y =
        (event.clientY / window.innerHeight - .5);

    const stars =
        document.querySelector(".stars");

    const stars2 =
        document.querySelector(".stars2");

    stars.style.transform =
        `translate(${x * 20}px, ${y * 20}px)`;

    stars2.style.transform =
        `translate(${x * -35}px, ${y * -35}px)`;
});


/* =========================================
   PARALLAX HP / SENSOR SENTUH
========================================= */

window.addEventListener("deviceorientation", (event) => {

    const stars =
        document.querySelector(".stars");

    if (!stars) return;

    const x =
        Math.max(
            -15,
            Math.min(15, event.gamma || 0)
        );

    const y =
        Math.max(
            -15,
            Math.min(15, event.beta || 0)
        );

    stars.style.transform =
        `translate(${x}px, ${y}px)`;
});


/* =========================================
   RANDOM MINI HEART
========================================= */

function createRandomHeart() {

    const heart =
        document.createElement("div");

    const hearts = [
        "❤️",
        "💗",
        "💖",
        "💕",
        "💞"
    ];

    heart.innerHTML =
        hearts[
            Math.floor(
                Math.random() * hearts.length
            )
        ];

    heart.style.position = "fixed";
    heart.style.left =
        Math.random() * 100 + "%";

    heart.style.bottom = "-30px";

    heart.style.fontSize =
        Math.random() * 15 + 12 + "px";

    heart.style.opacity =
        Math.random() * .5 + .3;

    heart.style.pointerEvents = "none";

    heart.style.zIndex = "3";

    document.body.appendChild(heart);

    heart.animate(
        [
            {
                transform:
                    "translateY(0) rotate(0deg)",
                opacity: 0
            },
            {
                transform:
                    `translateY(-${window.innerHeight + 100}px)
                     rotate(360deg)`,
                opacity: 1
            }
        ],
        {
            duration:
                5000 + Math.random() * 5000,
            easing: "linear"
        }
    );

    setTimeout(() => {
        heart.remove();
    }, 10000);
}


/* Membuat hati kecil secara berkala */

setInterval(
    createRandomHeart,
    900
);


/* =========================================
   KONFETI CINTA SAAT SCROLL
========================================= */

let lastScroll = 0;

window.addEventListener("scroll", () => {

    const currentScroll =
        window.scrollY;

    if (
        Math.abs(currentScroll - lastScroll)
        > 250
    ) {

        createTouchHeart(
            Math.random() * window.innerWidth,
            window.innerHeight - 50
        );

        lastScroll = currentScroll;
    }
});


/* =========================================
   DOUBLE CLICK = LOVE EXPLOSION
========================================= */

document.addEventListener(
    "dblclick",
    () => {

        createHeartExplosion();

    }
);


/* =========================================
   CONSOLE MESSAGE ❤️
========================================= */

console.log(
    "%c❤️ Cosmic Love ❤️",
    "font-size:25px;color:#ff4fa3;font-weight:bold;"
);

console.log(
    "%cWebsite ini dibuat dengan cinta ✨",
    "font-size:15px;color:#ffb7df;"
);