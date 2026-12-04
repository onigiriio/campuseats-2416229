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

- What I asked for: I asked Gemini how to do Step B4. That's where I had to refactor my "Recently Viewed" feature from Week 3 so it works with the new React Router and Context API setup.

- What I kept, changed or rejected, and why: I kept its idea of moving the recentlyViewed state into CartProvider.jsx and wrapping it with the useLocalStorage hook. The menu page updates the list but the Home page shows it, so it made sense to put it in global Context. Using localStorage also means the history is still there after a refresh.

- One thing the AI got wrong and how I fixed it: When it rewrote App.jsx in the step before, it just deleted my recentlyViewed state and my handleViewItem function. That broke the feature for a bit. I told it to move on to B4, and we rebuilt it there. This time I made an addViewedItem function inside the global Context and hooked it up to the onClick in MenuItemCard.jsx.

## Week 5
- Tool(s): Gemini

- What I asked for: Help with the Week 5 requirements for my special feature. Mine is Recently Viewed items, because the last digit of my matric number is 9. It had to save up to 5 items per user under ce-recent-<uid>, not let guests save history, and clear everything on logout.

- What I kept, changed or rejected, and why: I kept the user-specific localStorage key (ce-recent-${user.uid}) and the if (!user) return check for guests. I also kept the state reset when the key changes in useLocalStorage.js, and the localStorage.removeItem call inside handleLogout in Header.jsx. I didn't want a separate useRecentlyViewed hook, so I put the logic into CartProvider.jsx, which is how I'd done it in Week 4.

- One thing the AI got wrong and how I fixed it: Gemini thought my Recently Viewed feature tracked vendor pages in VendorPage.jsx with useParams(). That's not how mine works. recentlyViewed is in CartProvider.jsx and it updates when you click in MenuItemCard.jsx. So I pasted in my real CartProvider.jsx, MenuItemCard.jsx, and HomePage.jsx, and then it put the per-user key logic in the right places.

## Week 6
- Tool(s): Gemini

- What I asked for: I needed help moving my special feature (Recently Viewed) from localStorage to Cloud Firestore at recent/{uid}. I also needed help with the hook and import errors I got while doing it.

- What I kept, changed or rejected, and why: I kept the new functions in src/services/recent.js (onSnapshot, setDoc, deleteDoc) and the changes to CartProvider.jsx. That included removing undefined fields before setDoc so Firestore wouldn't reject the write, and clearing the state when the user signs out. I left HomePage.jsx and MenuItemCard.jsx alone. The context values (recentlyViewed, addViewedItem, clearViewedItems) stayed the same, so the UI worked with Firestore straight away.

- One thing the AI got wrong and how I fixed it: It assumed I already had two hook files, useVendor.js and useVendors.js. Then its partial import update for orders.js gave me duplicate declaration errors. I went through the errors in the browser console and Vite, made the separate useVendor.js file, and removed the duplicate imports. After that I opened the Firebase Console and checked that recent/{uid} and my orders updated live.

## Week 7
- Tool(s): Google Gemini

- What I asked for: Help setting up and taking the Rules Playground screenshots we needed (fig-2-1, fig-2-2, and fig-3-2). I also asked for help writing and testing the B6 Firestore security rule for my special feature (Recently Viewed).

- What I kept, changed or rejected, and why: I kept the match /recent/{uid} rule with isUser(uid) and the Rules Playground steps, since they matched what Lab 7 asked for. Gemini used generic placeholders, so I replaced all of them with my real Firestore IDs: Woodfire's ID, the menu item ID, and the UIDs of my test accounts. It also told me to commit B1–B5 before B6. I skipped that because I wanted to finish B6 and check the rule first.

- One thing the AI got wrong and how I fixed it: Its first instructions were really short and full of generic placeholders. It never said which account's UID goes in the Location path and which goes in the Firebase UID field for the recent/{uid} test. I fixed this by checking

## Week 8
- Tool(s): Gemini

- What I asked for: Step-by-step help for Week 8 (B1–B4). That covered the React DevTools Profiler, adding memo/useCallback/useMemo and lazy loading, setting up Vitest and React Testing Library, deploying to Firebase Hosting, and turning my personal feature (Recently Viewed) into a pure helper with unit tests.

- What I kept, changed or rejected, and why: I kept the CartProvider memoization, the React.lazy/Suspense setup, the Vitest config, and the pure addRecentItem helper with its unit tests. They all fit with my Firestore setup without any trouble. Gemini also wanted me to rewrite VendorPage.jsx with useMemo, but VendorPage didn't need any change for B1, so I said no. For the tests, I put the new files in the src/_tests_/ folder I already had.

- One thing the AI got wrong and how I fixed it: In B1, it assumed VendorPage.jsx renders MenuItemCard directly, so it told me to pass onAdd and onView there. I opened my actual VendorPage.jsx and it renders MenuList instead. So I left VendorPage.jsx as it was and moved useCart() and the prop passing into src/components/MenuList.jsx.