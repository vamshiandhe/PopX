# PopX Mobile App Mockup - Educase India Qualifier Task

This project is a React JS mobile web mockup built as a qualifier task for the **React JS - Intern/Fresher** position at **Educase India**.

It implements the pixel-perfect design specified in the Adobe XD layout link, centering the mobile application interface on the desktop web page, using a clean rounded border wrapper for a modern presentation.

## Tech Stack & Libraries Used
The project is built using modern web development practices:

- **React 19**: Core framework for constructing component-based UI.
- **Vite**: Rapid development server and bundler.
- **Tailwind CSS**: Utility-first CSS framework for clean, rapid, responsive styling.
- **React Router DOM v7**: Seamless single-page routing and navigation between pages.
- **Lucide React**: Sleek, modern vector icons for the user profile page.
- **LocalStorage API**: Acting as a client-side local database for persistent user creation, registration registry, and active session management.

---

## Codebase Explanation & File Structure

```
Vamshi/
├── src/
│   ├── components/
│   │   ├── InputField.jsx     # Reusable animated label input component
│   │   ├── PrimaryButton.jsx  # Reusable styled button component
│   │   └── RadioGroup.jsx     # Custom styled Radio selector (Agency Yes/No)
│   ├── layouts/
│   │   └── MobileLayout.jsx   # Screen centering wrapper that renders a responsive frame
│   ├── pages/
│   │   ├── Welcome.jsx        # Landing / Onboarding page (Create Account or Sign In)
│   │   ├── Register.jsx       # Register account page (populates localStorage database)
│   │   ├── Login.jsx          # Sign In page (authenticates against localStorage database)
│   │   └── Account.jsx        # Profile view displaying authenticated user details
│   ├── routes/
│   │   └── AppRoutes.jsx      # Navigation routing definition
│   ├── App.jsx                # App entry point importing routing configuration
│   ├── main.jsx               # React DOM bootstrapping with HashRouter support
│   ├── index.css              # Global styles including tailwind directives and fonts
│   └── ...
├── package.json               # Project dependencies and script commands
├── tailwind.config.js         # Tailwind configuration rules
└── vite.config.js             # Vite compiler config rules
```

### Key Logic Features implemented:
1. **Dynamic Local Database (LocalStorage)**:
   - When a user fills in the form on the **Register** page (`Full Name`, `Phone`, `Email`, `Password`, `Company`, `Agency Option`) and clicks "Create Account", the system saves their details to a `popx_users` database array in `localStorage`.
   - Checks are done to verify if the email address is already registered, rendering errors immediately.
   - The user session is stored under `popx_current_user`.
2. **Seamless Session Logins**:
   - The **Login** page cross-references user credentials with the registered users array. It handles validation and login errors directly on the screen.
3. **Responsive Centering Wrapper**:
   - Built to perfectly match the Adobe XD design. The layout wraps components inside `MobileLayout.jsx` which displays as a centered rounded-border card on desktops/tablets, and stretches smoothly to cover the entire width and height on mobile screens.

---

## How to Run Locally

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed on your computer.

### Steps to Run:
1. **Clone the Repository**:
   ```bash
   git clone <repository-url>
   cd <repository-folder>
   ```

2. **Install Dependencies**:
   ```bash
   npm install
   ```

3. **Start Development Server**:
   ```bash
   npm run dev
   ```
   Open your browser and navigate to the address shown in the terminal (usually `http://localhost:5173`).

4. **Build for Production**:
   ```bash
   npm run build
   ```
   The compiled distribution bundle will be outputted into the `dist` directory, ready to be hosted on platforms like Netlify, Vercel, or GitHub Pages.
