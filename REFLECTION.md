# Week 1 reflection
 
1. What is the difference between building a UI imperatively (plain DOM code) and 
declaratively (React)?
 
 Imperative requires us to manually write every step to update the DOM code. Declarative programming lets us describe what the UI should look like and let React handle the other updates.

2. Why must a component name start with a capital letter?

React requires component names in order to start with a capital letter so it distinguish the custom components from the standard HTML elements.
 
3. What does a fragment <>...</> do, and why not just use a <div>?

Fragments group multiple elements together without adding any unnecessary wrapper tags to the HTML DOM that could mess up the layout.
 
4. Name one benefit of splitting the UI into small components.

the benefit of splitting the UI into small components allows you to easily reuse the pieces of the code across the entire coding in the application.

# Week 6 reflection

1. Explain, step by step, what happens from the moment you click 
Place order until the new order appears on your Orders page. 
Name the functions in your own code that run, and say why you 
never call setOrders yourself.

When I click Place order, handleSubmit in CheckoutForm runs first. It validates the inputs, then passes the values up to handlePlaceOrder in CartPage. That function awaits PlaceOrders in orders.js, which groups the cart by vendorId and saves one document per vendor in Firestore using writeBatch and batch.commit(). Once the save goes through, CartPage calls ClearCart() and navigate('/orders'). On the Orders page, useMyOrders calls subscribeToMyOrders, which attaches a live onSnapshot listener, and that's what loads and shows the new order. I never call setOrders myself because Firestore is what drives the page. The onSnapshot listener pushes every new, updated, or deleted order to the screen on its own.

2. Why is orders a top-level collection, and why does each order 
copy vendorName and each item’s name and price instead of storing only IDs?

orders is top-level because every order sits between two sides, the student (studentUid) and the vendor (vendorId). With one shared collection, students and vendors can both pull their orders with a simple where() filter, so I don't have to dig through nested subcollections. I copy vendorName, plus each item's name and price, so an old order works like a receipt. It stays correct even if a vendor changes a price or deletes an item later. It also saves extra reads, since Firestore has no SQL-style joins.

3. Your personal feature: which Firestore path and fields hold its 
data, and which line of your code reads it? Paste that line.

My Recently Viewed feature stores each signed-in user's history at recent/{uid}. The document has two fields: items, an array of up to five recently viewed menu items with their details, and updatedAt, a serverTimestamp() from the last change. In src/services/recent.js, subscribeToRecentlyViewed reads the document live with this code:

const ref = doc(db, 'recent', uid)
return onSnapshot(
  ref,
  (snapshot) => {
    if (snapshot.exists()) {
      onData(snapshot.data().items ?? [])
    } else {
      onData([])
    }
  },
  onError,
)


# Week 7 reflection

1. Copy one rule from your firestore.rules (the order or the 
menu rule) and explain it line by line: who is allowed, and which 
condition stops everyone else.

 ```javascript
match /menu/{itemId} {
  allow read: if true;
  allow write: if isAdmin()
    || (signedIn() && vendorOwner(vendorId) == request.auth.uid);
}

Line 1, match /menu/{itemId}, applies the rule to every item in a shop's menu. Line 2, allow read: if true, means anyone can view the menu, even without signing in. Line 3, allow write: if isAdmin(), lets an admin add, edit, or delete any menu item. Line 4, || (signedIn() && vendorOwner(vendorId) == request.auth.uid), lets a signed-in user edit items only if their UID matches that shop's ownerUid. Firestore denies everything by default, so anyone who fails both checks, like a student or a different vendor, can't change the menu.

2. For users, vendors, menu and orders: who can read and who 
can write each one, according to your rules?

users: only the owner or an admin can read a profile. A new user can only create their own account as a student, and users can edit their own profile as long as they don't touch role. Only admins can change roles or delete users.

vendors: anyone can read approved shops, while admins and owners can also read unapproved ones. Any signed-in user can submit an unapproved application. Owners can edit their own shop except for approved and ownerUid, and only admins can approve or delete shops.

menu: anyone can read items, but only admins or that shop's owner can write.

orders: only the student, the vendor owner, or an admin can read an order. Students can create orders with the Received status, and they can change pickupTime or cancel while the order is still Received. The vendor owner can only update status.

3.  Why is hiding the vendor buttons in React not enough to stop a 
student changing a menu price? What actually stops it?

Hiding buttons or routes in React only changes what shows up on screen. It doesn't change what the database accepts. React runs in the browser, so a student could open DevTools, or use our public Firebase config, and send an updateDoc request straight to Firestore. They could even skip the website and call the Firestore API with their own login token. What actually stops this is firestore.rules on the server side. Firebase checks every request against the user's verified request.auth.uid, so an edit from anyone who isn't an admin or the shop's owner gets rejected.

# Week 8 reflection

1. List your tests (at least 3). For each: what it checks, and what 
bug it would catch.

This week I wrote four test suites with 11 tests in total.

validation.test.js checks valid orders, missing fields, and opening hours (07:00–22:00). It would catch incomplete orders or checkouts made outside opening hours.
MenuItemCard.test.jsx checks that prices show with two decimals in RM, that the onAdd click handler fires, and that the button is disabled when an item is sold out. It would catch broken clicks, or users being able to order something unavailable.
ProtectedRoute.test.jsx checks that guests get redirected to /login and signed-in users can reach /orders. It would catch a broken auth guard.
features.test.js tests my addRecentItem helper for newest-first order, deduplication, and the five-item cap. It would catch duplicate cards or a history list that grows without limit.

2.  Your deployment: the steps you ran, your live URL, and one 
problem you hit (e.g. 404 on refresh) with its fix.

To deploy CampusEats, I ran firebase login and then firebase init hosting, with dist as the public folder and SPA rewrites turned on. After that I added a "deploy": "npm run build && firebase deploy" script to package.json and ran npm run deploy. The live site is at https://campuseats-2416229.web.app and Woodfire's menu and direct routes like /orders load without errors. One problem I ran into was that firebase init left my Firestore rules out of firebase.json, and it also created a .firebase/ cache folder that git add . staged by accident. I fixed it by adding the "firestore" rules path to firebase.json, running git reset, and adding .firebase/ to .gitignore.

3. One decision from Weeks 5–8 you would make differently now, 
and why.

If I could redo one decision, I'd keep pure logic and context hooks out of UI components like MenuItemCard from the start. Calling useCart() directly inside MenuItemCard and writing validation inline felt faster in the earlier labs. In Week 8 that coupling backfired. It defeated React.memo when I was profiling, and it made unit testing the component on its own much harder. Passing onAdd and onView in as props, and moving validateCheckout and addRecentItem into pure files, fixed both problems. If I'd built components with clear props and pure helpers from Week 5, I'd have avoided the extra re-renders and saved myself the refactoring.