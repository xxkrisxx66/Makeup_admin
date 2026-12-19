# Makeup Directory CMS

Vanilla JavaScript + Firebase Realtime Database + Firebase Email/Password Authentication. Designed for GitHub Pages.

## Files
- `index.html` — public makeup directory
- `login.html` — email/password sign-in
- `admin.html` — protected dashboard for makeup entries and publishers
- `css/style.css` — styling
- `js/firebase.js` — Firebase configuration
- `js/public.js` — public list
- `js/login.js` — sign-in logic
- `js/admin.js` — publisher and makeup CRUD

## 1. Configure Firebase
1. Create a Firebase project.
2. Add a Web App and copy its configuration.
3. Open `js/firebase.js` and replace every `YOUR_...` placeholder with your real Firebase config.
4. In Firebase Console, enable **Authentication → Sign-in method → Email/Password**.
5. Create admin user accounts in **Authentication → Users → Add user**. This project intentionally has no public sign-up form.

## 2. Realtime Database
1. Create a Realtime Database.
2. Copy its exact database URL into `databaseURL` in `js/firebase.js`.
3. Add the following rules in **Realtime Database → Rules**:

```json
{
  "rules": {
    "publishers": {
      ".read": true,
      ".write": "auth != null"
    },
    "makeup": {
      ".read": true,
      ".write": "auth != null"
    }
  }
}
```

These rules make the directory readable by the public and require a signed-in Firebase user to write. For a real production site, use an admin-claim/custom authorization rule so every authenticated account cannot edit the CMS.

## 3. Example database shape
Firebase generates the record IDs when you add entries.

```json
{
  "publishers": {
    "PUBLISHER_ID": {
      "name": "Velvet Bloom Beauty",
      "logo": "https://your-github-pages-site/images/velvet-bloom-logo.png",
      "url": "https://example.com"
    }
  },
  "makeup": {
    "MAKEUP_ID": {
      "title": "Petal Shine Lip Gloss",
      "rating": 4.6,
      "year": 2025,
      "image": "https://your-github-pages-site/images/petal-shine.jpg",
      "url": "https://example.com/product",
      "publisherId": "PUBLISHER_ID"
    }
  }
}
```

## 4. Images and GitHub Pages
Upload image files into your repository manually. In the CMS, paste the full public image URL into the Image URL or Logo image URL field. For a GitHub Pages project site, a URL commonly looks like:

`https://YOUR-USERNAME.github.io/YOUR-REPOSITORY/images/example.jpg`

Do not paste a local computer path such as `/Users/name/Desktop/image.jpg`.

## 5. Run and publish
- You can open the files with your local development preview tool.
- Push the folder contents to your GitHub repository.
- In GitHub, enable Pages for the branch/folder containing `index.html`.
- Firebase Authentication → Settings → Authorized domains: add your GitHub Pages host, such as `YOUR-USERNAME.github.io`.

## Notes
- The admin page redirects signed-out visitors to `login.html`.
- Add a publisher before adding a makeup entry.
- A publisher cannot be deleted while makeup entries still reference it. Reassign or delete those entries first.
- Firebase web config is visible in the browser by design. Database Security Rules are what protect your data.
