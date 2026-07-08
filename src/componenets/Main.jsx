import React from "react";
import { GoogleGenerativeAI } from "@google/generative-ai";
import IngredientList from "./IngredientList";
import ClaudeRecipe from "./ClaudeRecipe";
import data from "./data"
import Header from "./Header";
import Toast from "./Toast";
import SavedRecipesDrawer from "./SavedRecipesDrawer";

const genAI = new GoogleGenerativeAI(import.meta.env.VITE_GEMINI_API_KEY);


export default function Main({ isDrawerOpen, setIsDrawerOpen }) {
  const [ingredients, setIngredients] = React.useState([]);
  const [recipe, setRecipe] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const recipeRef = React.useRef(null)
  const ingredientsRef = React.useRef(null)
  const loadingRef = React.useRef(null)
  const [savedRecipes, setSavedRecipes] = React.useState([]);
  const [previousRecipes, setPreviousRecipes] = React.useState([]);
  const [toastVisible, setToastVisible] = React.useState(false);
  const [selectedSavedRecipe, setSelectedSavedRecipe] = React.useState(null);
  const [fading, setFading] = React.useState(false);

  function Body(props) {
  return (
    <div className={props.className}>
      <div className="symbol-image">
        <img className="main-image" src={props.img.src} alt={props.img.alt} />
      </div>
      <h5 className="title">{props.title}</h5>
      <p className="smalltext">{props.smalltext}</p>
    </div>
  );
}

  async function getRecipe() {
    setLoading(true);
    setTimeout(() => {
  loadingRef.current?.scrollIntoView({
    behavior: "smooth",
    block: "center"
  })
}, 100)
    try {
      const model = genAI.getGenerativeModel({ model: "gemini-3.1-flash-lite" });
      const ideaPrompt = `Given these ingredients: ${ingredients.join(', ')},
suggest a creative recipe title that is NOT any of these: ${previousRecipes.join(', ') || 'none yet'}.
Reply with ONLY the recipe title, nothing else.`;

      const ideaResult = await model.generateContent(ideaPrompt);
      const recipeTitle = ideaResult.response.text().trim();

      // SECOND PROMPT — generates full recipe based on that title
      const fullPrompt = `You are Chef. Generate the full recipe for "${recipeTitle}" using these ingredients: ${ingredients.join(', ')}.
Respond ONLY in this JSON format, no other text:
{
  "title": "Recipe Name",
  "description": "One line description",
  "time": "25 mins",
  "difficulty": "Easy",
  "servings": "2",
  "ingredients": ["item 1", "item 2"],
  "steps": [
    { "title": "Step name", "instruction": "What to do" }
  ],
  "tip": "Chef tip here"
}`;

      const result = await model.generateContent(fullPrompt);;
      const text = result.response.text();
      const clean = text.replace(/```json|```/g, "").trim();
      const parsed = JSON.parse(clean);
      setPreviousRecipes(prev => [...prev, parsed.title]);
      setRecipe(parsed);
      setFading(false);
      setTimeout(() => {
        recipeRef.current?.scrollIntoView({ behavior: "smooth" })  
      }, 100)
    } catch (error) {
      console.error(error);
      setRecipe("Sorry, something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  function addIngredient(formData) {
  const newIngredient = formData.get("ingredient");

  if (!newIngredient.trim()) return;

  setIngredients(prev => [...prev, newIngredient]);

  setTimeout(() => {
    ingredientsRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start"
    })
  }, 100)
}

function saveRecipe() {
  if (!recipe) return;
  setSavedRecipes(prev => [...prev, recipe]);
  setToastVisible(true);
  setTimeout(() => setToastVisible(false), 2500); // auto-hides after 2.5s
}

function handleSelectSavedRecipe(recipe) {
  setSelectedSavedRecipe(recipe);
  setIsDrawerOpen(false); // close drawer when recipe opens
}

function handleNextRecipe() {
  setFading(true); // start fade out
  setTimeout(() => {
    setFading(true); // fade out immediately
  getRecipe(); 
  }, 300); // matches the CSS transition duration
}

  return (
    <>
    <SavedRecipesDrawer
      savedRecipes={savedRecipes}
      isOpen={isDrawerOpen}
      onClose={() => setIsDrawerOpen(false)}
      onSelectRecipe={handleSelectSavedRecipe}
    />

    {/* Modal for selected saved recipe */}
    {selectedSavedRecipe && (
      <div className="modal-overlay" onClick={() => setSelectedSavedRecipe(null)}>
        <div className="modal-content" onClick={e => e.stopPropagation()}>
          <button className="modal-close" onClick={() => setSelectedSavedRecipe(null)}>✕</button>
          <ClaudeRecipe recipe={selectedSavedRecipe} />
        </div>
      </div>
    )}
    <main>
      <div>
        <h2 className="typewriter-delayed">
              Let's Cook Something
        </h2>
        <h3 className="typewriter-delayed2">
            Delicious Today!
        </h3>
        <small>Add ingredients you have, and I'll help you discover amazing recipes.</small>
        <img className="Heart" src="/src/assets/Heart.png" alt="Heart" />
      </div>

     <div>
        <img className="leftImage" src="/src/assets/chef claude model.png" alt="Image" />
      </div>
    
    <div>
        <img className="rightImage" src="/src/assets/Background_1.png" alt="Image" />
    </div>

    <div>
        <img className="MiddleImage" src="/src/assets/middleImage.png" alt="Image" />
    </div>

      <form action={addIngredient}>
        <input
          type="text"
          aria-label="Add ingredient"
          placeholder="e.g: Milk"
          name="ingredient"
        />
        <button>+   Add Ingredient</button>
      </form>

      <div className="boxes-container">
          {data.map(item => (
            <Body className="text-Boxes"
              key={item.id}
              img={item.img}
              title={item.title}
              smalltext={item.smalltext}
            />
          ))}
        </div>

      {ingredients.length > 0 && (
        <section
         ref={ingredientsRef}
          className="ingredients-section">
          <IngredientList
            ingredients={ingredients}
            getRecipe={getRecipe}
            
          />
        </section>
      )}
      {ingredients.length > 0 && ingredients.length <= 3 && (
        <p className="ingredient-hint">
          Add at least {4 - ingredients.length} more ingredient(s) to get a recipe
        </p>
      )}

      {loading && <p 
      ref={loadingRef} className="loading" >👨‍🍳 Chef Claude is cooking up a recipe...</p>
      }

    </main>

      {recipe && (
        <div ref={recipeRef} className={`recipe-fullscreen ${fading ? "fading" : ""}`}>
          <ClaudeRecipe recipe={recipe} getRecipe={handleNextRecipe}  saveRecipe={saveRecipe} /> 
        </div>
        )}
<Toast message={recipe ? `"${recipe.title}" saved!` : ""} visible={toastVisible} />
    </>
  );
}