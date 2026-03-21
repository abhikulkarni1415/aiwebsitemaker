# AI Website Maker (React + Firebase)

This project is a SaaS starter app where each user can:

- Register or log in with Firebase Authentication.
- Access a protected dashboard.
- Submit business details in a form.
- Click Create Now to generate a complete React website component using AI.
- Save generated output to Firestore under their own user path.

## Features Implemented

- Auth flow: email/password register + login.
- Protected route: only authenticated users can open dashboard.
- Dashboard form fields:
	- Business Name
	- Industry
	- Address
	- Contact Email
	- Phone
	- Temporary API Key
- AI output contract:

```json
{
	"componentName": "String",
	"code": "String (Full JSX)",
	"styles": "Tailwind Classes"
}
```

- Prompt rules enforce:
	- React functional component
	- Tailwind CSS classes
	- useState form state
	- handleSubmit with Firestore call style: `db.collection('submissions').add(...)`

## 1) Install Dependencies

```powershell
npm install
```

## 2) Configure Firebase (Temporary Config)

Create a `.env` file in the project root (or copy from `.env.example`) and fill values from your Firebase project settings.

Required keys:

- `VITE_FIREBASE_API_KEY`
- `VITE_FIREBASE_AUTH_DOMAIN`
- `VITE_FIREBASE_PROJECT_ID`
- `VITE_FIREBASE_STORAGE_BUCKET`
- `VITE_FIREBASE_MESSAGING_SENDER_ID`
- `VITE_FIREBASE_APP_ID`

## 3) Run the App

```powershell
npm run dev
```

Open the URL shown in terminal (normally http://localhost:5173).

## Firestore Data Path

Generated websites are saved at:

- `users/{uid}/generatedSites/{docId}`

## Notes

- Temporary API key is used for live AI generation and is not saved to Firestore.
- For production, move AI calls to a secure backend proxy with rate limiting and logging.
- For production, move AI calls to a secure backend proxy with rate limiting and logging.

## Public Pages & Contact Form

The application includes three public information pages and a contact modal available without authentication:

- **Landing Page** (`/`) – Hero, features, testimonials, CTA, navbar with contact link
- **About Us** (`/about`) – Mission, company story, tech stack, and core values
- **Privacy Policy** (`/privacy`) – Complete GDPR-compliant privacy policy
- **Contact Modal** – Available on all public pages (name, email, country code, phone, message)

Contact submissions saved to Firestore `contactSubmissions` collection. Contact form supports 19 countries: US, Canada, UK, Australia, India, China, Japan, France, Germany, Italy, Spain, Netherlands, Sweden, Russia, Brazil, South Africa, Singapore, Malaysia, Thailand.

## Collections & Data Paths

User websites: `users/{uid}/generatedSites/{docId}`
Contact submissions: `contactSubmissions/{docId}`
