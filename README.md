# Nebuli

Offline-capable paediatric nebuliser dose and volume calculator.

## Run locally

Serve this directory over HTTP on `localhost` (service workers do not work from a `file://` URL):

```sh
python3 -m http.server 8000
```

Open `http://localhost:8000`. For phone installation, deploy over HTTPS, open the URL in Safari, then choose **Share → Add to Home Screen**. After opening it once online, the app is cached for offline use.

## Deployment

The GitHub Actions workflow deploys the static app to GitHub Pages whenever changes are pushed to `main`, after Pages has been enabled. In repository **Settings → Pages**, choose **GitHub Actions** as the deployment source. The repository source stays private; the deployed site is public. GitHub Pages availability for a private repository depends on the account plan. The expected site URL is `https://mehrab4etc-cpu.github.io/Nebuli/`.

## Clinical use

The protocol data is a transcription of user-supplied text and has not been independently verified. It must be reviewed by a qualified clinician or pharmacist against the current local formulary before any clinical use. The tool calculates a volume from the supplied dose and product concentration; it does not prescribe treatment or account for dilution or total nebuliser fill volume. Ipratropium dosing for ages 12–17 is disabled because the supplied material contains conflicting intervals.