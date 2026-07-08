# Chef Claude

A React web app that turns your available ingredients into creative recipes using Google's Gemini AI.

## What It Does

- Add ingredients you have on hand
- Chef Claude generates a unique recipe with title, description, cook time, difficulty, servings, step-by-step instructions, and a chef's tip
- Request a new recipe from the same ingredients — it avoids repeating previous suggestions
- Save recipes to a session drawer and re-open them any time
- Toast notification on save

## Tech Stack

- **React 19** — UI
- **Vite** — build tool and dev server
- **Google Gemini AI** (`@google/generative-ai`) — recipe generation via two-prompt chain
- **react-markdown** — renders formatted recipe output

## Getting Started

1. Clone the repo and install dependencies:
   ```bash
   npm install
   ```

2. Create a `.env` file in the project root:
   ```
   VITE_GEMINI_API_KEY=your_gemini_api_key_here
   ```

3. Start the dev server:
   ```bash
   npm run dev
   ```

## Project Structure

```
src/
├── App.jsx                     # Root component, drawer state
├── main.jsx                    # React entry point
├── index.css                   # Global styles
└── componenets/
    ├── Main.jsx                # Core logic — ingredient input, AI calls, recipe state
    ├── ClaudeRecipe.jsx        # Recipe display card
    ├── IngredientList.jsx      # Ingredient list + "Get Recipe" trigger
    ├── SavedRecipesDrawer.jsx  # Slide-in drawer for saved recipes
    ├── Toast.jsx               # Save confirmation toast
    ├── header.jsx              # Top navigation bar
    └── data.js                 # Static feature cards data
```

## Environment Variables

| Variable | Description |
|---|---|
| `VITE_GEMINI_API_KEY` | Google Gemini API key |

---

## TODO — Future Goals

### User Authentication
- [ ] Add sign-up / login with email and password (e.g. Firebase Auth or Supabase Auth)
- [ ] Support Google OAuth login
- [ ] Protect routes so only logged-in users can generate and save recipes
- [ ] Show user profile (avatar, name) in the header
- [ ] Allow users to log out and clear session state

### Database Integration
- [ ] Persist saved recipes to a database (e.g. Supabase, Firebase Firestore, or a REST API + PostgreSQL)
- [ ] Load a user's saved recipes on login instead of only keeping them in component state
- [ ] Add delete and rename actions for saved recipes
- [ ] Tag/categorize recipes (e.g. "Quick", "Vegetarian", "Dessert")
- [ ] Track which ingredients a user commonly uses to personalize suggestions
