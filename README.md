# DaitchPro Login Page - React + Tailwind CSS

This is the converted **DaitchPro** administrator login page built with **React**, **Vite**, and **Tailwind CSS**.

## Project Features
- **Tailwind Utility CSS**: Pure layout styling mapped precisely to Figma CSS parameters.
- **Vite Server Allow Paths**: Configured to serve the logo and left panel images directly from the parent `/assets` folder, meaning you don't have to copy files around to test it.
- **Dynamic React States**: Interactive password show/hide button and custom stateful checkboxes.

## Setup Instructions

### 1. Install Node.js Dependencies
Navigate to the directory and run:
```bash
npm install
```

### 2. Start the Development Server
```bash
npm run dev
```

The app will compile and become accessible at the default Vite dev address (typically `http://localhost:5173`).

---

## File Structure
- `src/App.jsx` - Core React layout structure containing the login card and Tailwind styling rules.
- `tailwind.config.js` - Configuration sheet specifying custom branding colors and the radial submit button gradients.
- `vite.config.js` - Server configuration allowing access to assets in the parent workspace directory.
