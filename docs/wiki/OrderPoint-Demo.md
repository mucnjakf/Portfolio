# OrderPoint demo

[OrderPoint](https://github.com/mucnjakf/OrderPoint), the main project, isn't shown with pictures but at work. Six slides place its apps on a laptop, a tablet, a phone and a till. The components are in `src/components/orderpoint`.

## The slides

| Slide | Devices | What runs on them |
| --- | --- | --- |
| Overview | Laptop, tablet, phone | The owner's dashboard, the bar's queue and the guest's menu, all on one order |
| Customer app | Three phones | The guest's app; the phones beside it show the menu before the order and the way of the order after it |
| Bar app | Tablet | The bar's queue |
| Bartender & Register | Till, phone | Recorded screens |
| Admin · Orders | Laptop | Recorded screens |
| Admin · Management | Laptop | Recorded screens |

The slides take turns, each for its `seconds`, while the demo is on screen. A line runs along the top of the current tab and shows how much is left. As soon as a visitor picks a tab or touches a device, the turns stop.

## The working models

`CustomerApp`, `BarApp` and `AdminApp` are React components at the size of a real screen (390 × 844 and 1280 × 800), scaled down to the device. They look like OrderPoint, with its own colours, font and icons, but there is no server: the data is made up and comes from `orderDemo.json`.

All of them show one state, held by `useOrderDemo`:

| Step | The guest sees | The bar sees |
| --- | --- | --- |
| 0 | Sent to the bar | Pending |
| 1 | Accepted | Accepted |
| 2 | Being prepared | Active |
| 3 | Served | Completed |

- **By itself:** the model orders an Aperol Spritz and a Mojito, pays, and lets the bar accept, prepare and complete the order. A drawn finger shows what it presses. Then it starts over.
- **With a visitor:** the first press hands the model over. The visitor can fill the cart, pay, and press the bar's buttons. If nobody presses them, the bar goes on by itself every three seconds. 14 seconds after the last press the model starts from the beginning.
- **The rules** are in `OrderDemoService`: functions that take a state and return the next one.

## The recorded screens

The other apps show real screenshots in both themes, from `src/assets/projects/orderpoint/screens`. `reels.json` lists the screens of a reel and the point that is pressed on each to get to the next. `ScreenReel` plays them with a mouse pointer, `TouchReel` with a finger. The screenshots of the next slide are loaded before it's shown.

## Keyboard and screen readers

- The tabs are a `tablist`: arrow keys, Home and End move between the slides.
- The demo is the tabs' panel, and the buttons of the working models are real buttons with labels.
- The two phones beside the guest's app are only pictures: they are `inert`, so they can't get the focus.

## Without motion

With reduced motion the models show an order that is being prepared, the recorded screens stand still and the slides don't take turns. Everything can still be used. "Pause motion" stops them where they are.

## Changing it

| Change | Where |
| --- | --- |
| Titles, captions, hints and how long a slide is shown | `gallery` in `projects.json` |
| Drinks, prices, waiting orders and sales | `orderDemo.json`; a drink needs a picture in `src/assets/projects/orderpoint/food/<id>.webp` |
| A recorded screen | Replace `screens/<screen>-light.webp` and `<screen>-dark.webp`. If its layout changed, also the point in `reels.json`, in the pixels of the screenshot. |
| A new slide | A case for its `id` in `OrderPointSlide.tsx`, and an entry in `gallery` |
