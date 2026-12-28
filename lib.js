// type writer
const typewriter = new Typewriter('#typewriter', {

    loop: true,

    delay: 65,

    deleteSpeed: 35

});

typewriter

    .typeString('Welcome to RGUKT Canteen!')

    .pauseFor(1500)

    .deleteAll()

    .typeString('Interactive JsLab')

    .pauseFor(1500)

    .deleteAll()

    .typeString('Fresh Food, Happy Campus')

    .pauseFor(1500)

    .deleteAll()

    .start();
    // ==================================
// LIBRARY 2: VANTA.JS
// FULL PAGE BACKGROUND
// ==================================

// ========================================
// VANTA.JS - ANIMATED TYPEWRITER BACKGROUND
// ========================================

document.addEventListener("DOMContentLoaded", function () {

    const typewriterSection = document.querySelector("#typewriter");

    if (typewriterSection && window.VANTA && window.THREE) {

        VANTA.BIRDS({
    el: "#typewriter",
    mouseControls: true,
    touchControls: true,
    backgroundColor: 0x101b2b,
    color1: 0xff0000,
    color2: 0x49d6ce,
    birdSize: 1.5,
    wingSpan: 25,
    speedLimit: 4,
    separation: 50,
    alignment: 50,
    cohesion: 50,
    quantity: 3
});
      

    } else {
        console.error("Vanta.js or Three.js could not be loaded.");
    }

});


// ========================================
// GSAP - HEADING ANIMATIONS
// ========================================

document.addEventListener("DOMContentLoaded", function () {

    if (typeof gsap === "undefined") {
        console.error("GSAP library could not be loaded.");
        return;
    }

    // 1. Animate website main heading
    gsap.from("header h1", {
        y: -50,
        opacity: 0,
        duration: 1.5,
        ease: "power3.out"
    });

    // 2. Animate header description
    gsap.from("header p", {
        y: 30,
        opacity: 0,
        duration: 1.2,
        delay: 0.3
    });

    // 3. Animate all section headings
    gsap.from("section h2", {
        y: 40,
        opacity: 0,
        duration: 1.2,
        stagger: 0.3,
        ease: "power2.out"
    });

});