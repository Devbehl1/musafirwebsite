# Musafir Gateaways website

A responsive, frontend-only static website for GitHub Pages or any static hosting provider.

## Included
- `index.html` — all website sections and package detail dialog
- `styles.css` — responsive styling
- `script.js` — package filters, detail popups, and enquiry links
- `assets/musafir-gateaways-logo.jpeg` — supplied company logo

## Run locally
Open `index.html` in a browser. Internet access is needed for the Google font and remote destination photography.

## Publish with GitHub Pages
1. Create a new GitHub repository (for example `musafir-gateaways`).
2. Upload the contents of this folder to the repository root (not the ZIP itself).
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch **main** and folder **/(root)**, then Save.
6. GitHub will show the published website URL. Add your custom domain in the **Custom domain** field and follow GitHub's DNS instructions at your domain registrar.

## Important
This is frontend-only. There is no database, admin panel, payment gateway, booking engine or form storage. Visa content describes application guidance only; requirements and decisions are set by the relevant authorities, and approval is not guaranteed. Package cards show sample inspiration; clicking a card opens details and an enquiry button that sends the customer to WhatsApp with a pre-filled message. Email links open the visitor's email app. Prices and availability are not shown as fixed because they must be confirmed directly.

## SEO deployment
- Before publishing, ensure DNS for `musafirgateaways.in` points to the hosting provider.
- Keep `index.html`, `robots.txt`, `sitemap.xml`, and `manifest.json` in the website root.
- Submit `https://musafirgateaways.in/sitemap.xml` in Google Search Console.
- If the domain is also deployed with `www`, configure one canonical hostname and permanent redirects to `https://musafirgateaways.in/`.
