/* ============================================================
   SATYA COMPUTERS — Paper-Cut Swirl Transition JS
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Setup the Transition Elements
    const overlay = document.createElement('div');
    overlay.className = 'ag-transition-overlay';
    overlay.innerHTML = `
        <div class="ag-blur-bg"></div>
        <div class="ag-loading-text">LOADING...</div>
        <div class="ag-swirl-container">
            <div class="swirl-layer layer-1" style="mask-image: url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22 preserveAspectRatio=%22none%22><path d=%22M0,0 Q50,0 100,0 T100,100 T0,100 Z%22/></svg>'); -webkit-mask-image: url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22 preserveAspectRatio=%22none%22><path d=%22M0,0 Q50,0 100,0 T100,100 T0,100 Z%22/></svg>');"></div>
            <div class="swirl-layer layer-2" style="mask-image: url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22 preserveAspectRatio=%22none%22><path d=%22M0,10 Q40,30 60,10 T100,20 T100,100 T0,100 Z%22/></svg>'); -webkit-mask-image: url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22 preserveAspectRatio=%22none%22><path d=%22M0,10 Q40,30 60,10 T100,20 T100,100 T0,100 Z%22/></svg>');"></div>
            <div class="swirl-layer layer-3" style="mask-image: url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22 preserveAspectRatio=%22none%22><path d=%22M20,0 Q60,40 20,80 T30,100 T0,100 Z%22/></svg>'); -webkit-mask-image: url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22 preserveAspectRatio=%22none%22><path d=%22M20,0 Q60,40 20,80 T30,100 T0,100 Z%22/></svg>');"></div>
            <div class="swirl-layer layer-4" style="mask-image: url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22 preserveAspectRatio=%22none%22><path d=%22M0,0 Q20,50 0,100 L100,100 L100,0 Z%22/></svg>'); -webkit-mask-image: url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22 preserveAspectRatio=%22none%22><path d=%22M0,0 Q20,50 0,100 L100,100 L100,0 Z%22/></svg>');"></div>
        </div>
    `;
    document.body.appendChild(overlay);

    // 2. Intercept Navigation
    const navLinks = document.querySelectorAll('a.nav-link, a.btn-primary[href], a.btn-purple-solid[href], a.browse-all-btn, .footer-col ul li a');

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            
            // Ignore anchor links on the same page and external links
            if (href.startsWith('#') || href.startsWith('http') || link.target === '_blank') return;
            
            e.preventDefault();
            startPaperCutTransition(href);
        });
    });

    function startPaperCutTransition(targetUrl) {
        // Trigger the swirl animation
        overlay.classList.add('active');

        // Wait for ~10 seconds as requested before navigating
        // 10s is a very long time for user feedback, so we ensure visibility is clear
        setTimeout(() => {
            // Signal transition to next page
            overlay.classList.add('exiting');
            
            // Navigate after 1s exit time
            setTimeout(() => {
                window.location.href = targetUrl;
            }, 1000);
            
        }, 10000); // 10-second duration for the swirl effect
    }

    // 3. Handle Page Load (Clear on enter)
    // When a page loads, if it was opened from a link, we might want a "swirl out" from center
    // but for now, we just ensure overlay is hidden.
    window.addEventListener('pageshow', (event) => {
        if (event.persisted || window.performance && window.performance.navigation.type === 2) {
            overlay.classList.remove('active', 'exiting');
        }
    });

    // Handle back/forward etc.
    window.onpopstate = () => {
        overlay.classList.remove('active', 'exiting');
    };
});
