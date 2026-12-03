# AI usage log

Using AI never costs marks; a vague or missing log does.
Add a new section every week, before you tag. Did not use AI? Write "None" under Tool(s).

## Week 1
- Tool(s): None
- What I asked for:
- What I kept, changed or rejected, and why:
- One thing the AI got wrong and how I fixed it:

## Week 2
- Tool(s):None
- What I asked for:
- What I kept, changed or rejected, and why:
- One thing the AI got wrong and how I fixed it:

## Week 3
- Tool(s):None
- What I asked for:
- What I kept, changed or rejected, and why:
- One thing the AI got wrong and how I fixed it:

## Week 4
- Tool(s): yes, Gemini

- What I asked for: I asked the AI how to complete Step B4, which is how to refactor my custom "Recently Viewed" feature from Week 3 so that it works with the new React Router and Context API structure.

- What I kept, changed or rejected, and why: I kept the AI's approach to move the recentlyViewed state into the CartProvider.jsx and wrap it in the useLocalStorage hook. I accepted this because the feature needs to be updated from the menu page but displayed on the Home page, making global Context the most efficient solution and also a local storage to ensure the history survives a page refresh.

- One thing the AI got wrong and how I fixed it: When rewriting App.jsx in the previous step, the AI entirely deleted my recentlyViewed state and handleViewItem function, temporarily breaking the feature. I fixed this by instructing the AI to proceed to B4, where we reconstructed the feature by creating an addViewedItem function inside the global Context and attaching it to the onClick event in MenuItemCard.jsx.

## Week 5
- Tool(s): Gemini

- What I asked for: Help implementing the Week 5 requirements for my special feature based on the last digit of my matric number (digit 9: Recently Viewed items), including saving up to 5 items per user under `ce-recent-<uid>`, preventing guests from saving history, and clearing the data on logout.

- What I kept, changed or rejected, and why: I kept the user-scoped `localStorage` key (`ce-recent-${user.uid}`), the `if (!user) return` guest guard, the key-change state reset in `useLocalStorage.js`, and the `localStorage.removeItem` cleanup inside `handleLogout` in `Header.jsx`. I rejected creating a separate `useRecentlyViewed` hook and instead integrated the logic directly into `CartProvider.jsx` to match my existing Week 4 setup.

- One thing the AI got wrong and how I fixed it: The AI initially assumed my Recently Viewed feature tracked vendor pages inside `VendorPage.jsx` using `useParams()`, whereas my codebase stored `recentlyViewed` in `CartProvider.jsx` and triggered updates on click in `MenuItemCard.jsx`. I fixed this by sharing my actual `CartProvider.jsx`, `MenuItemCard.jsx`, and `HomePage.jsx` files so the per-user key logic could be wired into the right components.

## Week 6
- Tool(s): Gemini

- What I asked for: Help migrating my special feature (Recently Viewed) from `localStorage` to Cloud Firestore at `recent/{uid}`, plus debugging hook and import errors during the Firestore integration.

- What I kept, changed or rejected, and why: I kept the new `src/services/recent.js` functions (`onSnapshot`, `setDoc`, `deleteDoc`) and the `CartProvider.jsx` refactor, including stripping `undefined` fields before calling `setDoc` so Firestore would not reject writes and clearing the state on sign-out. I avoided rewriting `HomePage.jsx` and `MenuItemCard.jsx` because keeping the same context values (`recentlyViewed`, `addViewedItem`, `clearViewedItems`) let the existing UI work immediately with Firestore.

- One thing the AI got wrong and how I fixed it: The AI initially assumed I already had two separate hook files (`useVendor.js` and `useVendors.js`) and gave a partial import update for `orders.js` that caused duplicate declaration errors. I read the browser console and Vite errors, created the separate `useVendor.js` file, cleaned up the duplicate imports, and verified in the Firebase Console that `recent/{uid}` and my orders updated live.

## Week 7
- Tool(s): Google Gemini

- What I asked for: Help with setting up and capturing the required Rules Playground screenshots (`fig-2-1`, `fig-2-2`, and `fig-3-2`), and writing and testing the B6 Firestore security rule for my special feature (Recently Viewed).

- What I kept, changed or rejected, and why: I kept the `match /recent/{uid}` rule using `isUser(uid)` and the Rules Playground simulation steps because they matched the Lab 7 requirements. I changed all generic placeholders to my real Firestore document IDs (Woodfire's ID, menu item ID, and my test accounts' UIDs), and I skipped the AI's suggestion to commit B1–B5 before doing B6 so I could finish and verify the B6 rule first.

- One thing the AI got wrong and how I fixed it: At first, the AI gave overly brief instructions with generic placeholders and did not clearly specify which account's UID to place in the Location path versus the Firebase UID field for the `recent/{uid}` Rules Playground test. I fixed this by checking