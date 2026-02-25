# Handling Unrouted Pages with Nested Routes

## Scenario

An **unrouted page** (e.g. Dashboard) is added via "Manage pages", and that page **has nested routes** (e.g. `/dashboard`, `/dashboard/settings`, `/dashboard/analytics`).

## Solution

### 1. Register parent + children when adding the page

When the user adds "Dashboard" to the nav, don't only add a single route for `/dashboard`. Also register its nested routes (e.g. `dashboard/settings`, `dashboard/analytics`) as **child routes** in the router. So "adding Dashboard" means "add this parent route and its children." The router already supports nested routes; the missing piece is **data + logic** that says "this page has children" and then creates the parent + child routes when the page is turned on.

### 2. Data model for "page with nested routes"

You need a place to describe that a page has nested routes and what they are. For example in the registry (or equivalent config): "Dashboard has path `/dashboard` and children: Settings, Analytics" with their paths and components. When you dynamically add routes, you use this to render a **parent route** (with the main Dashboard component that renders an `<Outlet />`) and **child routes** under it. So the "unrouted page" is really "unrouted parent + unrouted children" that get added together.

### 3. Who defines the nested routes

Either:
- The **registry/config** lists parent and child pages and paths, and the code that adds routes reads that and creates the full tree, or
- The **page component** (e.g. Dashboard) exports or declares its nested routes, and the dynamic-route logic uses that when mounting the parent.

So "how we handle it" is: when we add an unrouted page that has nested routes, we **also** add those nested routes under it, using either a central config or the page's own declaration.

### 4. Tabs vs nested routes

Current "tab group" (e.g. Dashboard / Settings / Profile as tabs) is about **sibling** routes. Nested routes are **parent/child** (e.g. everything under `/dashboard`). They can coexist: you can have a tab group for top-level pages, and some of those pages (e.g. Dashboard) can have their own nested routes and optionally their own sub-tabs. Handling "unrouted page with nested routes" doesn't change that; it just means when you "add" that page, you add the parent and all its nested routes in one go.

### 5. Order of operations

When the user adds an unrouted page that has nested routes:

1. Add the parent route (e.g. `dashboard`) and its element (e.g. `<Dashboard />`).
2. Add each nested route as a child of that parent (e.g. `settings`, `analytics` with the right components).

The parent component must render `<Outlet />` so the nested segments show up.

### Summary

Handle it by: when adding an unrouted page that has nested routes, **register the parent route and all of its nested child routes together** (using either a registry that lists children or the page's own nested-route config), and make the parent component render an `<Outlet />`. The router already supports nested routes; the work is in the data model and in the code that builds the dynamic route tree so it creates parent + children in one go. No change to the idea of "unrouted until added"—you just add a whole subtree instead of a single route.
