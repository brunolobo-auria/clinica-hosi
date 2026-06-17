// accordion.js
import { $$ } from '../utils/dom.js';

export function initAccordion() {
    const faqBtns = $$('.faq-btn');
    
    faqBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const content = btn.nextElementSibling;
            const icon = btn.querySelector('.faq-icon');
            const isOpen = content.style.height && content.style.height !== '0px';

            // Fecha todos os outros
            $$('.faq-content').forEach(c => {
                c.style.height = '0px';
                c.style.paddingTop = '0px';
                c.style.paddingBottom = '0px';
            });
            $$('.faq-icon').forEach(i => i.style.transform = 'rotate(0deg)');
            $$('.faq-item').forEach(item => item.classList.remove('border-burgundy/30'));

            if (!isOpen) {
                content.style.height = content.scrollHeight + 'px';
                icon.style.transform = 'rotate(45deg)'; // Transforma + em X
                btn.parentElement.classList.add('border-burgundy/30');
            }
        });
    });
}
