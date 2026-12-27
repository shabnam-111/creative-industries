# Header "Track Order" Link Backup

The **Track Order** navigation link was removed from the header in `index.html` while keeping **Track Orders** in the footer **Quick Links** section (line 114 after removal) and leaving the `#/track` route and page untouched.

## `index.html`

### Header Navigation Link (originally line 42)
To restore it, insert inside `<nav class="nav-links" id="nav-links">` between `Clients` and `About Us`:

```html
          <a href="#/track" class="nav-link">Track Order</a>
```

## Notes
- Footer **Quick Links** already contains:
  ```html
            <li><a href="#/track"><i class="fas fa-angle-right"></i> Track Orders</a></li>
  ```
- No changes were made to `app.js` or `style.css` — the `/track` route and view remain active.
