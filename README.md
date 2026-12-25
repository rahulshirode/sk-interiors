# Skinteriors

A small five-page website in plain HTML, CSS and JavaScript. There is no build step.

- **View it:** open `site/index.html` in a browser.
- **Contact details:** set `PHONE`, `EMAIL` and `INSTAGRAM` at the top of `site/js/main.js`.
- **Colours and fonts:** edit the variables at the top of `site/css/style.css`.
- **Images:** the files in `site/images/` are placeholder illustrations. Replace them with real photos and update the file names in the HTML.
- **Header and footer:** these are repeated in each HTML file, so change all five.

## Deploy

Upload only the contents of `site/` to S3, with `index.html` as the index document:

    aws s3 sync site/ s3://YOUR-BUCKET-NAME --delete

`--delete` removes files in the bucket that are not in `site/`, so use a bucket that holds only this website.
