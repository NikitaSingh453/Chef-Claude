import Markdown from "react-markdown";

export default function ClaudeRecipe({ recipe, getRecipe, saveRecipe }) {
    
  return (
    <section className="Chef-Claude-Recommends">
      <h2>✦. Chef Claude Recommends .✦ </h2>
      <article className="suggested-recipe-container" aria-live="polite">
        <h3 className="recipe-title">{recipe.title}</h3>
        <p className="recipe-description">{recipe.description}</p>

        <div className="recipe-stats">
          <span className="stat-pill">⏱ {recipe.time}</span>
          <span className="stat-pill">📊 {recipe.difficulty}</span>
          <span className="stat-pill">🍽 {recipe.servings} servings</span>
        </div>

        <h3>Ingredients</h3>
        <ul className="ingredients-list">
          {recipe.ingredients.map((ing, i) => (
            <li key={i}>{ing}</li>
          ))}
        </ul>

        {/* STEPS */}
        <h3>Instructions</h3>
        <div className="steps-list">
          {recipe.steps.map((step, i) => (
            <div key={i} className="step-card">
              <div className="step-num">{i + 1}</div>
              <div>
                <p className="step-label">{step.title}</p>
                <p className="step-text">{step.instruction}</p>
              </div>
            </div>
          ))}
        </div>

        {/* TIP */}
        {recipe.tip && (
          <div className="tip-box">
            <p className="tip-header">💡 Chef's tip</p>
            <p className="tip-text">{recipe.tip}</p>
          </div>
      
        )}
      </article>
       <div className="Process-Buttons">
            <button className="Next-Recipe" onClick={getRecipe}> ⟳ Next Recipe</button>
            <button className="Save-Recipe" onClick={saveRecipe}> ♡  Save Recipe</button>
         </div>

    </section>
  );
}