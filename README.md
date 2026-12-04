# Keith Golez: portfolio

## Put it online with GitHub Pages
1. On github.com, create a new **public** repository. Name it `YOURUSERNAME.github.io` for the shortest link (any other name works too).
2. Unzip this folder. In the repo, choose **Add file > Upload files** and drag in everything INSIDE the folder (`index.html` must be at the top level). Commit.
3. Go to **Settings > Pages**. Under "Build and deployment" pick **Deploy from a branch**, branch **main**, folder **/ (root)**, then Save.
4. Wait a few minutes. Your site is at `https://YOURUSERNAME.github.io/` (or `.../REPO-NAME/`).

## Add your work and email
Edit `projects.js` to add work. Each image project shows a thumbnail and a gallery. Its `driveLinks` array in `projects.js` holds one Google Drive share link per image, in the same order as the gallery. For video cards, set `image` to a thumbnail and `link` to its YouTube page, or set `video` to a direct MP4/WebM URL to play it in the card. Short-form videos use a looping vertical feed with 9:16 cards; long-form videos keep the regular project layout.
File names are case-sensitive. `.nojekyll` is a hidden file; the site works without it.

## Preview on your computer
Double-click `index.html`.

## Credits
Fonts: Anton and Anonymous Pro (SIL Open Font License, included in `assets/fonts`).
The cat image was cut out from the picture you supplied. Check that you have the right to publish it.
