# EVX Advisory

This is an implementation and deployment handoff for Flynn O’Shaughnessy. The owner approved the design through the final FAQ motion fix. Preserve that version. Do not bring back earlier Eighty20 branding, a pinned floating banner or old copy. Use the existing static HTML, CSS and JavaScript unless a specific project requirement calls for a change.

## Source map

- src/index.html contains all public copy, layout, inline SVG icons, logo, navigation, pricing terms, service examples, FAQ and assessment dialog. The page title, meta description and favicon are included.
- src/site.css preserves the cascade from the approved prototype. Later blocks override earlier ones. Avoid reordering them or changing global selectors without visual checks.
- src/js/navigation-hero.js controls the menu, scroll direction and logo particle canvas.
- src/js/scroll-reveals.js handles the section entrances and contour sweep.
- src/js/assessment.js contains the question tree, recommendations, second copy of offer pricing, particle animation, booking destination, email draft, printing and pricing comparison.
- src/js/services.js controls the rotating examples, sample booking, workflow and simulated dashboard chat.
- src/js/faq.js handles reversible expansion. Preserve the answer bottom padding inside the measured area. A collapsing bottom margin caused a visible 20–24px jump at the end.
- src/assets/ includes vector marks, backgrounds, demo illustration, original portrait, transparent generated jacket extension and portrait mask. The face uses the original image. Keep these layers aligned. The public build removes the prototype portrait upload control. Fonts use local system stacks, including Times New Roman and Franklin Gothic Book with Helvetica Neue and Arial fallbacks. Check macOS and iOS wrapping. No commercial font binaries are provided.

## Visual and interaction requirements

1. Keep the white space, dark ink, teal italic emphasis and cyan palette (#00BFDF, #00EAF3, #75E5F7). Keep the hero subtext balanced on two desktop lines. Maintain the company voice.
2. The borderless header disappears on scroll down and returns shorter with glass blur on scroll up. The snapshot is primary at the top. Booking is primary at the end. Mobile keeps the snapshot visible and booking in the menu.
3. Hero particles form the logo clockwise in three seconds and continue orbiting without a pause. Keep the completed mark stationary. Preserve offscreen pause, reduced motion and the symmetric particle field.
4. The three service tabs rotate every five seconds in view. A manual selection or demo interaction pauses rotation. Earlier tabs reverse the slide. Preserve keyboard access, touch navigation, the automatic document example, sample dashboard and chat. Keep the linked case studies and illustrative labels.
5. Keep pricing collapsed behind the small link. Header Pricing opens the comparison. The commitment link opens Guarantees mode. Maintain upright EVX | Name typography, teal names, both comparison modes, expandable details, optional Care and the snapshot recommendation highlight.
6. Keep the founder section, three icon bullets, two-column desktop layout, original face and aqua detail. The commitment section and fine print must remain consistent with pricing. Preserve the smooth FAQ and compact final CTA.
7. Keep the fullscreen assessment. Three paths, three follow-ups per path, 240 combinations. Keep the floating particle formation on answer selection, no cursor tracking, no email gate, Back, Escape, Edit, Start over and print-to-PDF. Test desktop, narrow mobile, keyboard and reduced motion.

## Launch decisions and integrations

- The page is static. The free assessment is rule-based. Its Email my snapshot option opens a prefilled mailto draft addressed to the visitor. It does not automatically send or store anything. EVX receives no lead. Keep that transparent unless a real integration is provided.
- If automatic delivery is required, implement a server-side endpoint using the confirmed email provider and verified sending domain. Reconstruct results from validated answer IDs. Protect against abuse, limit requests, avoid storing personal data unnecessarily, keep keys in deployment environment settings and add explicit error and success states. Keep the on-screen result and PDF available if delivery fails. Test to a controlled address with permission. Never silently add visitors to a mailing list.
- Calendar links currently point to https://calendly.com/flynn-oshaughnessy/30min in index.html and assessment.js. Verify destination, account, time zone and availability before representing scheduling as live. No calendar API is required for an outbound link.
- The law firm booking mockup, intake workflow timing and July–December Context Agent data are illustrations. The chat uses simple local matching. Do not connect real client records, present sample data as actual EVX outcomes or turn the mock booking into a second calendar.
- The visible prices and guarantees in index.html are the business terms to preserve. Audit $2,499 fixed. Blueprint $4,999 including Audit. Build from $7,499. Advisor $1,499/month with the month-one opt-out. Project $250/hour with a 10-hour minimum. Optional Care $999/month with first month free and three paid months minimum if continued. Check assessment.js whenever prices change.
- Flag for owner review before launch the $10K Audit threshold, Blueprint credit window, 90-day Build targets, Advisor cancellation and Care exclusions, particularly the scope of “Every engagement” and “No lock-in.” Do not invent contractual definitions or change fees silently. Confirm public biography, employer description and source links.
- No analytics, CRM, automatic email service, public privacy page, custom domain, production credentials or deployment account are bundled. Confirm the final domain before setting canonical and social URLs. Confirm any needed legal copy and data handling with the owner. Keep private material outside the publish folder.

## Acceptance

Run the README steps. Verify keyboard focus, menu dismissal, sticky header, anchor offsets, pricing rows, per-package guarantees, print layout, form behavior, scroll animation and the last frame of FAQ expansion. Compare the screenshots at desktop and mobile sizes. Validate motion separately since the reference PNGs show reduced-motion mode. Check browser console and network for failures. Never place credentials in HTML, JavaScript or committed files.
