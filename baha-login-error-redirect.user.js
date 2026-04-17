// ==UserScript==
// @name         Baha Login Redirector
// @namespace    GeminiScripts
// @match        https://www.baha.com/user/auth/OpenId/google*
// @grant        none
// @version      1.2
// @author       Gemini
// @description  Redirects back to login on General Error.
// @run-at       document-start
// ==/UserScript==

(function() {
    'use strict';

    const checkAndRedirect = () => {
        // Using .includes() is safer in case there's hidden whitespace in the title
        if (document.title.includes("General error occurred")) {
            window.location.replace("https://www.baha.com/user/login");
        }
    };

    // Initial check
    checkAndRedirect();

    // Monitor for title changes in case the error loads via AJAX/SPA
    const observer = new MutationObserver(() => checkAndRedirect());
    observer.observe(document.querySelector('title') || document.documentElement, {
        subtree: true,
        characterData: true,
        childList: true
    });
})();
