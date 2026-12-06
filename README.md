# Nitesh & Mrunal — Maharashtrian Wedding Invitation Website

A responsive English-language Maharashtrian Hindu wedding invitation website built with plain HTML, CSS and JavaScript. Includes family- and blessing-centred invitation wording, traditional Indian-inspired colours and ornamentation, animated hero entrance, gentle scroll reveals and subtle hover motion.

## Files
- `index.html` — page content and sections
- `style.css` — colours, typography, layout and mobile styling
- `script.js` — live countdown, WhatsApp sharing, mobile navigation and scroll-reveal animations
- `images/` — the Ganesha emblem used in the opening section

## Preview on your computer
1. Extract this ZIP file.
2. Open the `nitesh_mrunal_wedding` folder.
3. Double-click `index.html` to open it in your browser.
4. Internet access is needed for the Google Fonts to load. The site itself works without a build step.

## Personalise before publishing
Open `index.html` in a text editor (VS Code is recommended):
- Search for `Venue name and full address` and replace the placeholder.
- Event time and venue have been filled in: 11:35 AM at Le Vivanta, Virar East. The venue section includes your Google Maps directions link.
- Add your real story by editing the paragraphs in the `Our story` section.
- Your three supplied photos are already included in `images/` and displayed in the gallery. To replace them, keep the same filenames or update the image paths in `index.html`. For example:
  `<img class="gallery-photo" src="images/our-photo-1.jpg" alt="Nitesh and Mrunal">`
  Then add this CSS rule to `style.css`:
  `.gallery-photo { width: 100%; height: 100%; object-fit: cover; display: block; }`
- For Google Maps, replace the venue placeholder link with a Google Maps URL:
  `<a class="text-link" href="YOUR_GOOGLE_MAPS_LINK" target="_blank" rel="noopener">Get directions</a>`
- The countdown date is set in `script.js` as `new Date(2027, 0, 4, 0, 0, 0)`. JavaScript months start at zero, so January is `0`.
- WhatsApp sharing automatically uses the current page URL. After publishing, it shares your GitHub Pages address.

## Publish free with GitHub Pages
1. Sign in or create an account at https://github.com/.
2. Click **New repository**.
3. Name it `wedding-invitation`. For the simplest setup, choose **Public**.
4. Create the repository.
5. In the repository, choose **Add file → Upload files**.
6. Upload `index.html`, `style.css`, `script.js` (and your `images` folder if you have added photos).
7. Click **Commit changes**.
8. Open **Settings → Pages**.
9. Under **Build and deployment**, choose **Deploy from a branch**.
10. Select branch `main` and folder `/ (root)`, then click **Save**.
11. Wait a minute or two. The Pages section will show your public website URL, usually:
    `https://YOUR-USERNAME.github.io/wedding-invitation/`

## Updating the site later
Edit the relevant file on your computer, then upload the changed file to the same repository and commit the changes. GitHub Pages republishes the site automatically.

## Before sharing with guests
- Test the website on a phone.
- Check the wedding date and event timings.
- Add the correct venue and Google Maps directions.
- Use photos you have permission to share.
- Remember that a public GitHub Pages site can be viewed by anyone with the link (and may be discoverable).


### Gallery crop adjustment
The beach photograph uses `object-position: center 8%` so the crop favours the top of the portrait and keeps both faces visible in the wide gallery tile. Adjust this value in `style.css` if you want to fine-tune the crop.


### Gallery layout (Version 7)
The gallery order is engagement photo, couple illustration, then beach selfie. All images use their natural aspect ratio with `object-fit: contain` and no fixed-height crop, so both faces and the full photographs remain visible. Desktop shows three columns, tablet two, and mobile one.


### Ganesh photograph (Version 8)
The repeated top line about Ganesha and family has been removed. The text-only Ganesha label has been replaced with a locally stored devotional photograph of a traditional Ganesh idol at `images/ganesh-idol.png`. Keep the complete `images` folder when uploading to GitHub Pages.


### Ganesha emblem (Version 9)
The photographic Ganesh idol in the hero has been replaced with a clean, transparent-background Ganesha line-art emblem based on the image supplied by the user. The red artwork has been recoloured deep maroon to match the ivory, maroon and antique-gold wedding palette. Keep `images/ganesha-logo.png` when publishing.


### Clean Ganesha artwork (Version 10)
The emblem asset is a cleaned transparent PNG containing only the maroon Ganesha line-art. The screenshot's resolution label and Google Lens icon are not included. Use `images/ganesha-logo.png` in the published website.


### Version 11
The couple photo gallery and its Gallery navigation link have been removed as requested. The `images` folder is still required only for `ganesha-logo.png`, which appears in the opening invitation. You do not need to upload the couple photographs or the unused Ganesh idol photo.
