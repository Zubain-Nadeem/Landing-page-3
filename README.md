🛍️ LuxeCart – Fashion & Skincare Landing Page

LuxeCart is a luxury-inspired, light-themed eCommerce landing page built with React, Tailwind CSS, and Framer Motion.
It’s designed for high-end fashion and skincare brands, with a focus on elegance, smooth animations, and a bold modern look.

✨ Features

Fully responsive layout for all screen sizes

Modern, luxury-bold aesthetic (white theme with pink and gray tones)

Elegant hero section with animated visuals

Product showcase with motion hover effects

Stylish collections grid

Customer testimonials for social proof

Newsletter signup with gradient background

Reusable, modular React components

Framer Motion animations for smooth transitions

🧠 Tech Stack

React – Component-based UI

Tailwind CSS – Utility-first styling

Framer Motion – Animation and transitions

Lucide React – Icons (optional)


Install dependencies:

npm install


Install Framer Motion & Lucide React:

npm install framer-motion lucide-react


Start the development server:

npm run dev


Open your browser at http://localhost:5173
 (or the URL shown in your terminal).



Hero.jsx

📁 Project Structure
src/
 ├── components/
 │   ├── Navbar.jsx
 │   ├── Hero.jsx
 │   ├── FeaturedProducts.jsx
 │   ├── Collections.jsx
 │   ├── Testimonials.jsx
 │   ├── Newsletter.jsx
 │   └── Footer.jsx
 ├── App.jsx
 └── main.jsx


Each component is independent and fully responsive.

🎨 Customization

Update color accents in tailwind.config.js to change the theme.

Modify text or CTA labels in Hero.jsx and Navbar.jsx.

Replace product data inside FeaturedProducts.jsx.

Adjust animations via Framer Motion props.

📱 Responsiveness

Every section is optimized for mobile, tablet, and desktop layouts with Tailwind’s responsive utilities.
Framer Motion ensures animations adapt smoothly to smaller screens.

⚙️ Deployment

You can deploy LuxeCart easily on any static host:

For Vercel:
npm run build


Then drag the dist folder into your Vercel dashboard, or connect your repo directly.

💡 Inspiration

This project is part of a creative series of React landing pages exploring luxury, modern UI design, and motion-based user experiences.