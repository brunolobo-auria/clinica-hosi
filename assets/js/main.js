// main.js
import { initAccordion } from './modules/accordion.js';
import { initModal } from './modules/modal.js';
import { initAnimations } from './modules/animations.js';

document.addEventListener("DOMContentLoaded", () => {
    try {
        initAccordion();
    } catch (e) {
        console.error("Error initializing accordion:", e);
    }

    try {
        initModal();
    } catch (e) {
        console.error("Error initializing modal:", e);
    }

    try {
        initAnimations();
    } catch (e) {
        console.error("Error initializing animations:", e);
    }
});
