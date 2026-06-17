// modal.js
import { $, $$, createElement } from '../utils/dom.js';
import { serviceDetails } from '../data/services.js';

export function initModal() {
    const serviceModal = $('#serviceModal');
    const modalContent = $('#modalContent');
    const modalTitle = $('#modalTitle');
    const modalDesc = $('#modalDescription');
    const modalIcon = $('#modalIcon');
    const modalIconContainer = $('#modalIconContainer');
    const modalBenefits = $('#modalBenefits');

    if (!serviceModal || !modalContent) return;

    $$('.bg-white.rounded-3xl.p-8').forEach(card => {
        const titleEl = card.querySelector('h3');
        const btnEl = card.querySelector('button');
        
        if (titleEl && btnEl && btnEl.textContent.includes('Detalhes')) {
            btnEl.classList.add('cursor-pointer');
            
            btnEl.addEventListener('click', () => {
                const title = titleEl.textContent.trim();
                const data = serviceDetails[title];
                if (!data) return;

                modalTitle.textContent = title;
                modalDesc.textContent = data.desc;
                modalIcon.className = `ph-fill ${data.icon}`;
                modalIconContainer.className = `w-12 h-12 rounded-2xl flex items-center justify-center text-2xl shadow-sm border border-charcoal/5 ${data.colorClass}`;

                // Safe DOM manipulation instead of innerHTML
                modalBenefits.innerHTML = ''; // Clear old benefits
                data.benefits.forEach(benefit => {
                    const li = createElement('li', 'flex items-start gap-2 text-sm text-charcoal/80');
                    
                    const iconEl = createElement('i', 'ph-bold ph-check text-burgundy mt-1 flex-shrink-0');
                    const textSpan = createElement('span', '', benefit);
                    
                    li.appendChild(iconEl);
                    li.appendChild(textSpan);
                    modalBenefits.appendChild(li);
                });
                
                serviceModal.classList.remove('opacity-0', 'pointer-events-none');
                setTimeout(() => {
                    modalContent.classList.remove('translate-y-8');
                }, 10);
            });
        }
    });

    // We expose closeModal globally since it's called via onclick="closeModal()" in HTML
    // Alternatively, we could attach event listeners to the backdrop and close button.
    // Let's do the event listener approach for better practice.
    
    const closeBtn = serviceModal.querySelector('button');
    const backdrop = serviceModal.querySelector('.absolute.inset-0');
    
    const closeModal = () => {
        modalContent.classList.add('translate-y-8');
        setTimeout(() => {
            serviceModal.classList.add('opacity-0', 'pointer-events-none');
        }, 300);
    };

    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    if (backdrop) backdrop.addEventListener('click', closeModal);
}
