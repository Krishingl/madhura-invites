# Deploying Madhura Invites to Northwest Registered Agent Hosting

Your website has been compiled into static production files ready for Northwest's cPanel / File Manager.

## Quick Upload Steps

1. Log in to your **Northwest Registered Agent** account and open your **Web Hosting / cPanel File Manager**.
2. Open the **`public_html`** folder (this is your website's live root directory).
3. Remove any default placeholder files inside `public_html` (such as a default `index.html` or `default.html`).
4. Upload **`madhura-invites-upload.zip`** (located in this folder) into `public_html`.
5. Right-click **`madhura-invites-upload.zip`** in File Manager and click **Extract** into `/public_html`.
   - Confirm that **`index.html`**, **`.htaccess`**, **`assets/`**, and your favicon files sit directly inside `public_html/`.
   - Note: In cPanel File Manager, click **Settings** (top right) and check **Show Hidden Files (dotfiles)** if you want to verify `.htaccess` is present.
6. Delete `madhura-invites-upload.zip` from `public_html` after extraction to keep the server tidy.

## Rebuilding After Future Code Changes

```bash
npm install
npm run build
```

Then upload the contents of the **`dist/`** folder into `public_html/`.
