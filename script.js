"use strict";

/* =========================================
   ELEMENTS
========================================= */

const openBtn = document.getElementById("openBtn");

const introScreen =
    document.getElementById("introScreen");

const birthdayScreen =
    document.getElementById("birthdayScreen");

const typingText =
    document.getElementById("typingText");

const backgroundMusic =
    document.getElementById("backgroundMusic");

    const musicToggle =
    document.getElementById("musicToggle");

let musicPlaying = false;

musicToggle.addEventListener("click", () => {

    if (musicPlaying) {

        backgroundMusic.pause();

        musicToggle.textContent = "🔇";

        musicPlaying = false;

    } else {

        backgroundMusic.play().catch(() => {});

        musicToggle.textContent = "🎵";

        musicPlaying = true;

    }

});


/* =========================================
   OPEN SURPRISE
========================================= */

openBtn.addEventListener("click", () => {

    backgroundMusic.play().catch(() => {});

    introScreen.classList.add("opening");

    /* Fade out intro */

    introScreen.style.transition =
        "opacity 1.2s ease";

    introScreen.style.opacity = "0";


    /* Show birthday screen */

    setTimeout(() => {

        introScreen.classList.add("hidden");

        birthdayScreen.classList.remove("hidden");

        startTyping();

    }, 1200);

});


/* =========================================
   TYPING EFFECT
========================================= */

const message =
    "Today is not just your birthday... it's a celebration of you ❤️";

let typingIndex = 0;


function startTyping() {

    typingText.textContent = "";

    typingIndex = 0;

    typeNextCharacter();

}


function typeNextCharacter() {

    if (typingIndex < message.length) {

        typingText.textContent +=
            message.charAt(typingIndex);

        typingIndex++;

        setTimeout(
            typeNextCharacter,
            55
        );

    }

}

/* =========================================
   CINEMATIC SCROLL REVEAL
========================================= */

const revealElements =
    document.querySelectorAll(
        "#memoriesSection .sectionContent, " +
        "#videoSection .videoContent, " +
        "#voiceSection .voiceContent, " +
        "#letterSection .letterContent, " +
        "#awardSection .awardContent, " +
        "#countdownSection .countdownContent, " +
        "#finalSection .finalContent"
    );

revealElements.forEach((element) => {
    element.classList.add("reveal");
});

const revealObserver =
    new IntersectionObserver(
        (entries) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("show");

                }

            });

        },
        {
            threshold: 0.15
        }
    );

revealElements.forEach((element) => {
    revealObserver.observe(element);
});

/* =========================================
   VIDEO AUTO PLAY ON SCROLL
========================================= */

const memoryVideo =
    document.getElementById("memoryVideo");

const videoSection =
    document.getElementById("videoSection");

const videoObserver =
    new IntersectionObserver(
        (entries) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    memoryVideo.play().catch(() => {});

                } else {

                    memoryVideo.pause();

                }

            });

        },
        {
            threshold: 0.6
        }
    );

videoObserver.observe(videoSection);

/* =========================================
   VOICE AUTO PLAY ON SCROLL
========================================= */

const voiceMessage =
    document.getElementById("voiceMessage");

const voiceSection =
    document.getElementById("voiceSection");

const voiceObserver =
    new IntersectionObserver(
        (entries) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    voiceMessage.play().catch(() => {});

                } else {

                    voiceMessage.pause();

                }

            });

        },
        {
            threshold: 0.6
        }
    );

voiceObserver.observe(voiceSection);