# Event Registration Form

**GitHub Pages:** https://satyaveerarahul-glitch.github.io/event-registration-form/

An accessible, responsive college-event registration form built with HTML, CSS, and vanilla JavaScript. The form validates all required fields, displays field-level errors, and replaces the form with a confirmation summary after valid submission.

## Run locally

Open `index.html` in a browser. No packages or build step are required.

## GitHub Pages

This site is published from the repository's `main` branch at the root. In GitHub, open **Settings → Pages**, choose **Deploy from a branch**, select **main** and **/(root)**, then save. GitHub Pages may take a few minutes to publish the first deployment.

## Notes

- Errors are announced through `aria-live` and associated to the relevant controls with `aria-describedby`.
- The page can be completed with a keyboard and provides visible focus indicators.
- This is a front-end demonstration. A valid submission is summarized in the browser; no details are transmitted or stored.
- Event date, venue, and workshop descriptions are sample copy and can be customized in `index.html`.
