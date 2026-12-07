=== SoftSquare Parcel Tracking for TCS ===
Contributors: izhan47
Tags: tcs, tracking, parcel tracking, shipment tracking, pakistan
Requires at least: 6.0
Tested up to: 7.2
Requires PHP: 7.4
Stable tag: 1.0.4
License: GPL-2.0-or-later
License URI: https://www.gnu.org/licenses/gpl-2.0.html

Add a TCS parcel tracking page to your site. Customers enter their TCS consignment number and see live status, a progress bar and delivery history.

== Description ==

SoftSquare Parcel Tracking for TCS adds a branded TCS tracking page to your WordPress site, so customers can track their TCS Pakistan parcel without leaving your store or calling you.

Your customer types the consignment number from their shipping SMS or email and sees, straight from TCS:

* A plain-language status: Booked with TCS, On its way, Out for delivery, Delivered, Delivery attempted, or Returning to sender
* A four-step progress bar, from booked to delivered
* The consignment number, booking date, origin and destination
* The latest three tracking updates, with the full history one tap away

It works with any WordPress site and any theme: WooCommerce is not required. Add the `[tcs_parcel_tracking]` shortcode to a page, or let the plugin create the page for you.

**This is an independent plugin developed and maintained by SoftSquare. It is not affiliated with, endorsed by, or supported by TCS.** TCS is a trademark of its respective owner and is used only to describe the courier service this plugin tracks.

= Features =

* TCS tracking page via the `[tcs_parcel_tracking]` shortcode, or created in one click from the settings screen
* Live TCS shipment tracking by consignment number, using your own TCS API bearer token
* Clear status headline, stage icon and colour, and a progress bar
* Latest updates first, with older updates folded away
* Shareable tracking links: `/your-tracking-page/?cn=123456789012` opens the page and tracks straight away
* Works on mobile, and inherits your theme's fonts
* Accent colours to match your brand
* Results cached for a few minutes, to stay fast and keep calls to TCS down
* A per-visitor limit on lookups, so the page cannot be used to hammer TCS
* Privacy first: the recipient's name is hidden unless you turn it on, and the raw TCS reply never reaches the visitor's browser
* A test box in Settings that shows exactly what a customer would see
* No jQuery and no external scripts on your pages

= Requirements =

You need a TCS API account (TCS ECOM / OCI Connect) and its bearer token. TCS issues this to business customers; ask your TCS account manager if you do not have one.

== External services ==

This plugin connects to one external service.

= TCS tracking API =

To show a tracking result, the plugin sends the consignment number the visitor entered, with your TCS bearer token, to the TCS tracking API at `https://ociconnect.tcscourier.com` (or `https://devconnect.tcscourier.com` when Sandbox is selected). This happens each time a visitor searches, unless the same number was looked up within the cache time you set. Nothing else is sent.

* TCS: https://www.tcsexpress.com/
* TCS terms of use: https://www.tcsexpress.com/terms-of-use
* TCS privacy policy: https://www.tcsexpress.com/privacy-policy

== Installation ==

1. Install the plugin from Plugins > Add New, or upload the zip under Plugins > Add New > Upload Plugin, and activate it.
2. Go to Settings > TCS Tracking and paste your TCS bearer token. Choose Live, and save.
3. Type a consignment number into Test tracking to check the connection.
4. Click Create tracking page, or add `[tcs_parcel_tracking]` to any page.
5. Link the page from your menu, footer, and shipping emails.

== Frequently Asked Questions ==

= Do I need WooCommerce? =

No. The tracking page works on any WordPress site.

= Where do I get the bearer token? =

From TCS, with your TCS API (ECOM / OCI Connect) account. The plugin cannot work without it, because TCS only answers tracking requests from its account holders.

= Can I change the heading and text above the form? =

Yes: `[tcs_parcel_tracking title="Where is my order?" intro="Enter your tracking number" button="Track"]`. Use `title=""` and `intro=""` to hide them.

= Can I link straight to a parcel's tracking? =

Yes. Add `?cn=` and the consignment number to your tracking page address, for example in a shipping SMS or email. The page opens and shows that parcel's tracking straight away.

= A customer says their number is not found. Why? =

TCS only shows tracking after it scans the parcel, which can take up to a day after booking. Also check the number for typos: it is usually 12 digits.

= Does it show the customer's name or address? =

No. Only the consignment number, booking date, origin and destination cities, and status are shown. The name of the person who received the parcel is hidden unless you turn on "Show who received the parcel".

= Is my TCS token safe? =

It is stored in your WordPress database, never shown again after you save it, and only ever sent to TCS. Visitors never see it.

= Does it work with page caching? =

Yes. The tracking page can be cached by your caching plugin or CDN: lookups still work when visitors open a cached copy.

= Does it slow down my site? =

No. Its styles and script load only on the page with the tracking shortcode, and results are cached for a few minutes.

= For developers =

Filters: `ptft_api_base_url` (TCS API address), `ptft_rate_limit` (lookups per visitor per 10 minutes, default 30), and `ptft_stage` (the stage shown on the card).

== Screenshots ==

1. The tracking page with a parcel on its way.
2. The tracking page on a phone.
3. Settings > TCS Tracking.

== Changelog ==

= 1.0.4 =
* Renamed to SoftSquare Parcel Tracking for TCS, with the matching slug and text domain.
* Fix: the first time the settings are saved, "Show who received the parcel" stays off unless you tick it.
* Tested with WordPress 7.2.

= 1.0.3 =
* The plugin header no longer repeats the author's website as the plugin website.

= 1.0.2 =
* Fix: tracking keeps working on cached pages. A page cache could serve an expired security token, so lookups failed after about a day.
* Removed the optional SoftSquare check-in for now. The plugin only ever contacts TCS.
* The settings test result is filtered through an allow-list of tags before it is printed.

= 1.0.1 =
* Fix: a parcel still on its way no longer shows a "Received by" line. TCS puts the scanning city there; the receiver's name now shows only once the parcel is delivered, and only if you turn it on.
* Fix: the card shows the number the customer searched for. If TCS answers with a linked consignment, such as a return, that number is shown too.

= 1.0.0 =
* First release.

== Upgrade Notice ==

= 1.0.4 =
New name: SoftSquare Parcel Tracking for TCS. No change in behaviour.

= 1.0.3 =
Header tidy-up for WordPress.org. No change in behaviour.

= 1.0.2 =
Tracking now keeps working when the page is cached.

= 1.0.1 =
Fixes a city showing as "Received by" on parcels still on their way.

= 1.0.0 =
First release.
