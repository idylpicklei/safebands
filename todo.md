You are an expert frontend developer and UI/UX designer. I want you to build a modern, high-converting product landing page for a new kids' safety wearable called "SafeBand". 

SafeBand is a durable, fun, child-friendly bracelet/toy equipped with a built-in GPS tracker, giving parents real-time location tracking and peace of mind.

### Tech Stack & Architecture
- **Framework:** Next.js (App Router) with React, TypeScript, and Tailwind CSS.
- **Icons:** Lucide React.
- **Database/Auth:** Supabase (for handling user authentication and tracker management data structures). 

Please generate clean, modular code across appropriate component files. Ensure the UI feels trustworthy, modern, secure, and appealing to parents.

---

### Page Structure & Sections Required:

1. **Navbar:**
   - Logo/Branding ("SafeBand").
   - Navigation Links: Features, Geo-Fencing, Pricing, FAQ.
   - Call to Action (CTA) Buttons: "Order Now" and "Login / Sign Up".

2. **Hero Section:**
   - Bold, emotional headline focusing on peace of mind and child safety.
   - Subheadline describing the tracker hidden inside a fun, durable toy/bracelet.
   - Primary CTA button ("Protect Your Child Today") and a secondary video-demo placeholder.
   - Visually engaging hero layout (right side placeholder for a product image).

3. **Core Features Section (Grid Layout):**
   - **Real-Time Tracking:** High-accuracy GPS with zero lag.
   - **Kid-Proof Durability:** Waterproof, shockproof, and made from hypoallergenic materials.
   - **Long Battery Life:** Up to 7 days on a single charge.
   - **SOS Panic Button:** A hidden button kids can press to instantly alert parents.

4. **Dedicated Geo-Fencing Spotlight Section:**
   - Highlight the "Safe Zones" feature. Explain how parents can draw virtual boundaries (like school, home, or the park) on a map and get instant push notifications if their child enters or leaves that area.
   - Create a beautiful UI mockup component representing a map with a circular radius highlighting a "Safe Zone" and an overlapping mock phone alert saying "Notification: Lily arrived safely at School".

5. **Supabase-Ready Auth & Portal Section:**
   - Create a clean Login/Signup UI component or modal.
   - Stub out the Supabase auth logic (`@supabase/supabase-js`) using standard email/password authentication placeholder functions so I can easily drop in my environment variables.
   - **Mock Dashboard View:** Once "logged in," show a mock parent dashboard interface that includes:
     - A map placeholder.
     - A "Manage Bands" sidebar displaying active trackers (e.g., "Max's Band - 82% Battery", "Chloe's Band - Charging").
     - An "Add New Tracker" button that opens a form requesting a Device Serial Number and Child's Name.

6. **Footer:**
   - Standard links (Privacy Policy, Terms of Service, Support), copyright, and social media icons.

---

### Design & Coding Instructions:
- **Color Palette:** Trustworthy blues/teals blended with playful but soft pastel accents (unmistakably a kids' safety product, but premium and secure).
- **Responsiveness:** Fully optimized for mobile, tablet, and desktop viewports.
- **Code Quality:** Use semantic HTML tags, clean Tailwind classes, and ensure React components are structured cleanly with proper TypeScript interfaces for data objects (like a `Tracker` type).
- **Data Hookups:** For the dashboard tracker management and authentication, leave detailed inline code comments showing exactly where the Supabase `insert`, `select`, and `auth.signUp()` calls should go.