// ==UserScript==
// @name         444.hu - Toggle "Kör" Articles
// @namespace    http://tampermonkey.net/
// @version      1.1
// @description  Hides articles with data-icon="kor" and adds a toggle button.
// @author       Gemini
// @match        https://444.hu/
// @grant        none
// @run-at       document-idle
// ==/UserScript==

(function() {
    'use strict';

    let isHidden = true;

    // Core logic to process articles based on the toggle state
    const processArticles = () => {
        const articles = document.querySelectorAll('article');
        articles.forEach(article => {
            const hasKorIcon = article.querySelector('span[data-icon="kor"]');
            if (hasKorIcon) {
                article.style.display = isHidden ? 'none' : '';
            }
        });
    };

    // Create the toggle button
    const createToggleButton = () => {
        const btn = document.createElement('button');
        btn.id = 'kor-toggle-btn';
        btn.innerText = 'Kör cikkek: Rejtve';
        
        // Styling for bottom-left fixed position
        Object.assign(btn.style, {
            position: 'fixed',
            bottom: '20px',
            left: '20px',
            zIndex: '9999',
            padding: '10px 15px',
            backgroundColor: '#222',
            color: '#fff',
            border: '1px solid #444',
            borderRadius: '5px',
            cursor: 'pointer',
            fontSize: '12px',
            fontFamily: 'sans-serif',
            boxShadow: '0 2px 5px rgba(0,0,0,0.3)'
        });

        btn.addEventListener('click', () => {
            isHidden = !isHidden;
            btn.innerText = isHidden ? 'Kör cikkek: Rejtve' : 'Kör cikkek: Látható';
            btn.style.backgroundColor = isHidden ? '#222' : '#007bff';
            processArticles();
        });

        document.body.appendChild(btn);
    };

    // Initialize
    createToggleButton();
    processArticles();

    // Watch for new articles (infinite scroll)
    const observer = new MutationObserver(() => {
        processArticles();
    });

    observer.observe(document.body, {
        childList: true,
        subtree: true
    });
})();
