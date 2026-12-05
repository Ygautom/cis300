/* Basic consent: Google Analytics loads only after the visitor opts in. */
(() => {
    'use strict';

    const measurementId = 'G-M42P32GVXG';
    const preferenceKey = 'cis300-analytics-consent';
    const banner = document.getElementById('analytics-consent');
    let loaded = false;

    function readPreference() {
        try {
            return localStorage.getItem(preferenceKey);
        } catch {
            return null;
        }
    }

    function savePreference(value) {
        try {
            localStorage.setItem(preferenceKey, value);
        } catch {
            // The choice still applies to this page if storage is unavailable.
        }
    }

    function startAnalytics() {
        window['ga-disable-' + measurementId] = false;
        if (loaded) {
            window.gtag('consent', 'update', { analytics_storage: 'granted' });
            return;
        }
        loaded = true;
        window.dataLayer = window.dataLayer || [];
        window.gtag = function () {
            window.dataLayer.push(arguments);
        };
        window.gtag('consent', 'default', {
            analytics_storage: 'granted',
            ad_storage: 'denied',
            ad_user_data: 'denied',
            ad_personalization: 'denied'
        });
        window.gtag('js', new Date());
        window.gtag('config', measurementId, {
            allow_google_signals: false,
            allow_ad_personalization_signals: false,
            page_location: window.location.origin + window.location.pathname,
            page_referrer: document.referrer ? new URL(document.referrer).origin : ''
        });
        const script = document.createElement('script');
        script.async = true;
        script.src = 'https://www.googletagmanager.com/gtag/js?id=' + measurementId;
        document.head.appendChild(script);
    }

    function choose(allow) {
        savePreference(allow ? 'granted' : 'denied');
        if (allow) {
            startAnalytics();
        } else {
            window['ga-disable-' + measurementId] = true;
            if (window.gtag) {
                window.gtag('consent', 'update', { analytics_storage: 'denied' });
            }
        }
        banner.hidden = true;
    }

    document.getElementById('analytics-allow').addEventListener('click', () => choose(true));
    document.getElementById('analytics-decline').addEventListener('click', () => choose(false));
    document.getElementById('analytics-choices').addEventListener('click', () => {
        banner.hidden = false;
        document.getElementById('analytics-allow').focus();
    });

    const preference = readPreference();
    banner.hidden = preference !== null;
    if (preference === 'granted') {
        startAnalytics();
    }

    const form = document.querySelector('form');
    if (form) {
        form.addEventListener('submit', (event) => {
            event.preventDefault();
            document.getElementById('form-status').textContent =
                'This is a demonstration. Your suggestion was not sent or saved.';
        });
    }
})();
