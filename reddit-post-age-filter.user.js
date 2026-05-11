// ==UserScript==
// @name         Reddit Post Age Filter (36 Hours)
// @namespace    http://tampermonkey.net/
// @version      1.0
// @description  Hides Reddit articles older than 36 hours based on the datetime attribute.
// @author       Gemini
// @match        https://www.reddit.com/*
// @match        https://reddit.com/*
// @grant        none
// @run-at       document-idle
// ==/UserScript==

(function() {
    'use strict';

    // Configuration
    const MAX_AGE_HOURS = 36;
    const MAX_AGE_MS = MAX_AGE_HOURS * 60 * 60 * 1000;

    /**
     * Scans the page for articles and hides them if they are too old.
     */
    function filterOldPosts() {
        // Target articles with the specific classes provided
        const articles = document.querySelectorAll('article.w-full.m-0');

        articles.forEach(article => {
            // Find the <time> element inside the article
            const timeElement = article.querySelector('time');
            
            if (timeElement) {
                const datetimeAttr = timeElement.getAttribute('datetime');
                
                if (datetimeAttr) {
                    const postDate = new Date(datetimeAttr).getTime();
                    const now = new Date().getTime();

                    // Check if the difference exceeds 36 hours
                    if (now - postDate > MAX_AGE_MS) {
                        // Using display: none to completely remove it from the layout
                        article.style.display = 'none';
                    }
                }
            }
        });
    }

    // 1. Run immediately on page load
    filterOldPosts();

    // 2. Use MutationObserver to handle infinite scrolling/dynamic loading
    const observer = new MutationObserver((mutations) => {
        // We use a small debounce or simple check to avoid performance hits
        // but since Reddit loads posts in chunks, this is generally efficient.
        filterOldPosts();
    });

    // Start observing the body for added nodes (new posts)
    observer.observe(document.body, {
        childList: true,
        subtree: true
    });

})();