# Restora — Full-Stack Hotel & Room Booking Platform

**Restora** is a full-stack, Airbnb-inspired hospitality and direct room-booking web application. Built with **Python (Flask)**, **SQLite**, **HTML**, **Tailwind CSS**, and **Vanilla JavaScript**, it delivers a synchronized dual-portal experience for both guests and hotel receptionists, complete with concurrency-safe booking logic.

---

## Key Features

### Guest Mode
* **Dynamic Room Discovery:** Browse curated room listings with live availability badges, responsive card layouts, and a full-bleed hero video banner.
* **Advanced Filtering & Sorting:** Filter and sort rooms by price range, amenities, location, bed types, and guest capacity (adults and children).
* **Localization & Currency Switching:** Full-text multi-language translation and real-time currency conversion (including INR).
* **Authentication & Profile Management:** Secure sign-up/login flow required before booking, with a dedicated **My Bookings** dashboard to view reservations and manage account details.
* **Smart Pricing:** Supports occasion-based discounts and transparent booking payment summaries.

### Receptionist / Staff Portal (`/staff`)
* **Role-Separated Access:** Dedicated, authenticated staff portal isolated from the public guest interface.
* **Real-Time Synchronization:** Live updates between Guest Mode and Receptionist Mode backed by a shared SQLite database.

### Engineering & Reliability
* **Double-Booking Prevention:** Uses atomic SQLite database transactions and `HTTP 409 Conflict` responses to safely handle concurrent booking attempts.
* **Security & Localization:** Built-in XSS sanitization, secure password hashing, and IST (Indian Standard Time) date handling.
* **Performance Optimized:** Audited and tuned using Google Chrome DevTools and Lighthouse.

---

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | HTML5, CSS3, Tailwind CSS, Vanilla JavaScript |
| **Backend** | Python 3, Flask (RESTful APIs) |
| **Database** | SQLite (`restora.db`) |
| **Tools** | VS Code, Git & GitHub, Node.js/npm (Tailwind build), Chrome DevTools (Lighthouse) |

---

## Project Structure

```text
restora/
├── app.py                  # Flask backend, REST API routes, auth & SQLite transaction logic
├── requirements.txt        # Python dependencies
├── package.json            # Tailwind CSS build scripts & npm dependencies
├── package-lock.json       # Locked npm dependency tree
├── .gitignore              # Excludes venv/, node_modules/, and restora.db
└── static/
    ├── index.html          # Guest Mode interface (room listings, filters, booking & profile)
    ├── staff.html          # Receptionist / Staff Portal (/staff)
    ├── script.js           # Frontend logic, API calls, filtering, translations & currency switcher
    ├── input.css           # Tailwind CSS source stylesheet
    ├── tailwind.min.css    # Compiled & minified Tailwind CSS bundle
    └── style.css           # Custom styling and layout overrides

Contributors
Aradhya Verma — Full-Stack Development (UI/UX, Guest Portal & Frontend Logic)

Suryaksh Agarwal — Full-Stack Development (Flask APIs, Database & Staff Portal)

License
This project was developed for academic and demonstration purposes.
