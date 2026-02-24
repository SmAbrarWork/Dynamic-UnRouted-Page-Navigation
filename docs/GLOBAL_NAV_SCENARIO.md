# Global Navigation – How It Would Work

## The scenario

1. **Two kinds of pages**
   - **Routed pages**: In `App.jsx`, shown in the main nav (e.g. Home, About, Contact). Reachable by URL and by the top nav.
   - **Unrouted pages**: Page components that exist in the app but are **not** in `App.jsx` and **not** in the main nav. You can’t open them by URL or from the top bar.

2. **Global Navigation page**
   - A special page (e.g. at `/global-nav` or “Manage pages”) that:
     - Lists **all pages that exist in the app but are not in the main routing**.
     - Lets you **select** one or more of these pages.
     - Lets you **“Add as tab group”** (or similar). After that:
       - Those pages get **routes in `App.jsx`** (so they become reachable by URL).
       - Each of those pages gets **tab navigation** on it so you can switch between them without going back to the main nav.

3. **Tab navigation**
   - When you open any page that was added via Global Nav, that page shows a **tab bar** (e.g. “Dashboard | Settings | Profile”). Clicking a tab routes to that page. The routes for these tabs are the same ones that were added to `App.jsx`.

---

## Flow (step by step)

1. You open the **Global Navigation** page (e.g. from main nav: “Manage pages” or by going to `/global-nav`).
2. You see a list: **“Pages not in main navigation”** with e.g. Dashboard, Settings, Profile, Reports.
3. You **select** the pages you want (e.g. Dashboard + Settings + Profile).
4. You click **“Add as tab group”** (or “Add to app and show as tabs”).
5. The app:
   - **Adds routes** in `App.jsx` for those pages (e.g. `/dashboard`, `/settings`, `/profile`).
   - **Marks** these pages as belonging to one “tab group,” so they all render the same **tab bar**.
6. You can now:
   - Go to `/dashboard` (or click a link). The page shows **tabs**: [Dashboard] [Settings] [Profile]. You can switch between them with the tabs.
   - Same for `/settings` and `/profile`: same tab bar, same routing between them.

So: **Global Nav** = “discover unrouted pages → select → add to app + add tab navigation between them.” The routes that appear in the tabs are exactly the ones that get added to `App.jsx`.

---

## What the Global Navigation UI would look like

### 1. Entry

- **Option A**: A link in the **main nav**: e.g. “Manage pages” or “Global Nav”. Always visible so you can open the list of unrouted pages.
- **Option B**: A fixed route (e.g. `/global-nav`) you open by URL or a small “Admin” / “Setup” link in the footer or header.

### 2. Main screen: “Pages not in main navigation”

- **Title**: e.g. “Pages not in main navigation” or “Add pages to the app”.
- **Short description**: “These pages exist in the app but are not in the main menu or routing. Select pages and add them as a tab group to make them reachable and switchable via tabs.”
- **List of unrouted pages** (cards or list rows), e.g.:
  - **Dashboard** – [ ] Select  
  - **Settings** – [ ] Select  
  - **Profile** – [ ] Select  
  - **Reports** – [ ] Select  
- Each row has a **checkbox** (or “Add to group”) so you can select one or more.
- **Primary action**: **“Add selected as tab group”** (or “Add to app with tab navigation”).
  - When clicked: the selected pages get routes in `App.jsx` and become one tab group; user is maybe redirected to the first of those pages or sees a success message with links.

### 3. After adding a tab group

- **Success message**: e.g. “Tab group added. Routes: /dashboard, /settings, /profile. These pages now have tab navigation.”
- **Links**: “Open Dashboard” / “Open Settings” / “Open Profile” so you can try the new tabs immediately.

### 4. How it looks on a “tabbed” page

- When you’re on e.g. `/dashboard`, the page has:
  - **Same main layout** (e.g. same top nav with Home, About, Contact, Manage pages).
  - **Below that**, a **second nav**: tabs like `[ Dashboard ] [ Settings ] [ Profile ]` (Dashboard active).
- Clicking “Settings” goes to `/settings` and shows the same tab bar with Settings active. No need to use the main nav to switch between Dashboard / Settings / Profile.

So the **Global Navigation UI** is: one screen that lists unrouted pages, lets you select several, and one button that adds them to `App.jsx` and gives them shared tab navigation. No code changes needed from you for that flow—only the description above.

---

## Summary

| Concept | Meaning |
|--------|---------|
| **Unrouted page** | A page component that exists in the app but is not in `App.jsx` and not in the main nav. |
| **Global Navigation page** | A special page that lists those unrouted pages and lets you “Add as tab group.” |
| **After “Add as tab group”** | Selected pages get routes in `App.jsx` and a shared tab bar; you can open them by URL and switch between them with tabs. |
| **Global Nav UI** | Single screen: list of unrouted pages → checkboxes → “Add selected as tab group” → done. |

I’ve added a few **unrouted** page components (Dashboard, Settings, Profile) in `src/pages/` so you have concrete examples; they are **not** in `App.jsx` yet. When we implement Global Nav, we’ll use a registry of “all pages” and this list will be “all pages minus the ones already in App.jsx.”
