// ==UserScript==
// @name         Reddit RecentClicks Obfuscator
// @namespace    http://tampermonkey.net/
// @version      1.0
// @description  Finds the 'recentclicks' cookie on Reddit and overwrites it with placeholder text.
// @author       Your Friendly AI Neighbor
// @match        *://*.reddit.com/*
// @run-at       document-start
// @grant        none
// ==/UserScript==

(function() {
    'use strict';

    /**
     * Function to find and overwrite the specific cookie
     */
    const clearRecentClicks = () => {
        const cookies = document.cookie.split(';');
        
        for (let i = 0; i < cookies.length; i++) {
            let cookie = cookies[i].trim();
            
            // Check if the cookie name contains "recentclicks"
            if (cookie.includes('recentclicks')) {
                let cookieName = cookie.split('=')[0];
                
                // Overwrite with placeholder text
                // We set the path to / and domain to .reddit.com to ensure it sticks
                document.cookie = `${cookieName}=nothing_to_see_here; path=/; domain=.reddit.com`;
                console.log(`[Userscript] Found and overwritten: ${cookieName}`);
            }
        }
    };

    // Execute immediately
    clearRecentClicks();

    // Since Reddit is a Single Page Application (SPA), it might rewrite 
    // or re-set cookies during navigation. We'll run a quick check 
    // every few seconds just to be thorough.
    setInterval(clearRecentClicks, 5000);
})();

