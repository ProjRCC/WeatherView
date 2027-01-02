wXIView V3.89 — GitHub Pages PWA

Upload the contents of this ZIP to the root of the existing ProjRCC/WeatherView repository (the same directory as the current index.html). Replace index.html; keep unrelated repository files. Do not put these files inside another folder. Wait for GitHub Pages to finish deployment.

Existing address: https://projrcc.github.io/WeatherView/
Android Chrome: open the address, then menu > Install app / Add to Home screen.
iOS Safari: open the address, Share > Add to Home Screen (Open as Web App, if presented).
Desktop Chrome/Edge: use the browser install app action.

The app retains the same origin, existing preference/cache keys, forecast algorithm, and radar behavior. Installed storage sharing can vary by browser/platform. The service worker caches the app shell only; weather and map network requests are not intercepted. Internet is required for live forecasts and radar. On deployment, open the site once online to install the new shell. The new app name and icons are included; no in-app install setting is added.
