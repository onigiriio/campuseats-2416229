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

When I click place order, it triggers `handleSubmit` in the `CheckoutForm` where it checks the inputs using validation and passes the values to `handlePlaceOrder` in the `CartPage`. Then `handlePlaceOrder` awaits `PlaceOrders` in the `orders.js`, which groups the cart by using vendorId and saves one documentper vendor in firestore using `writeBatch` and `batch.commit()`. Once it already saved, the `CartPage` runs the `ClearCart()` and `navigate('/orders')`, where the useMyOrders calls subscribeToMyOrders to attach a live onSnapshot listener that loads and displays the new order. I never call `set0rders` because firestore drives the page, and the `onSnapshot` listener automatically pushes every new, updated, or deleted order straight to the screen.

2. Why is orders a top-level collection, and why does each order 
copy vendorName and each item’s name and price instead of storing only IDs?

`orders` is a top-level collection because every order connects two sides: the student (`studentUid`) and the vendor (`vendorId`). Keeping it at the top level lets both students and vendors query the same collection with a simple `where()` filter instead of searching across nested subcollections. Each order copies `vendorName` along with every item's `name` and `price` so past orders work like a real receipt and stay accurate even if a vendor edits prices or deletes an item later. Storing those fields directly also avoids extra database reads since Firestore does not support SQL-style joins.

3. Your personal feature: which Firestore path and fields hold its 
data, and which line of your code reads it? Paste that line.

My Recently Viewed feature saves each signed-in user's history at the Firestore path `recent/{uid}`. Each document holds two fields: `items` (an array of up to five recently viewed menu items with their details) and `updatedAt (a`serverTimestamp()` of the last change). In `src/services/recent.js`, `subscribeToRecentlyViewed` reads that document live with these lines:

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
