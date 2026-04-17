// ==UserScript==
// @name         IHO News Filter - Hide Utasellátó Blog
// @namespace    http://tampermonkey.net/
// @version      1.0
// @description  Hides articles on iho.hu/hirek that are tagged with both "Blog" and "Utasellátó"
// @author       Gemini
// @match        https://iho.hu/hirek*
// @grant        none
// ==/UserScript==

(function() {
    'use strict';

    const filterArticles = () => {
        // Select all article elements with the specific classes
        const articles = document.querySelectorAll('article.row.article-card');

        articles.forEach(article => {
            const links = Array.from(article.querySelectorAll('a'));
            
            // Check if both "Blog" and "Utasellátó" exist as link text within this article
            const hasBlog = links.some(a => a.textContent.trim() === 'Blog');
            const hasUtasellato = links.some(a => a.textContent.trim() === 'Utasellátó');

            if (hasBlog && hasUtasellato) {
                article.style.display = 'none';
            }
        });
    };

    // Run immediately on load
    filterArticles();

    // Since news sites often use lazy loading or pagination, 
    // we observe the body for changes to catch newly loaded articles.
    const observer = new MutationObserver(filterArticles);
    observer.observe(document.body, { childList: true, subtree: true });

})();
