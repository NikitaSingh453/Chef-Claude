export default function SavedRecipesDrawer({ savedRecipes, isOpen, onClose, onSelectRecipe }) {
  return (
    <>
      {/* Overlay behind drawer */}
      {isOpen && <div className="drawer-overlay" onClick={onClose} />}

      <div className={`drawer ${isOpen ? "drawer-open" : ""}`}>
        <div className="drawer-header">
          <h2>♡ Saved Recipes</h2>
          <button className="drawer-close" onClick={onClose}>✕</button>
        </div>

        {savedRecipes.length === 0 ? (
          <p className="drawer-empty">No saved recipes yet!</p>
        ) : (
          <div className="drawer-list">
            {savedRecipes.map((recipe, i) => (
              <div key={i} className="drawer-card" onClick={() => onSelectRecipe(recipe)}>
                <h3 className="drawer-card-title">{recipe.title}</h3>
                <p className="drawer-card-desc">{recipe.description}</p>
                <div className="drawer-card-stats">
                  <span>⏱ {recipe.time}</span>
                  <span>📊 {recipe.difficulty}</span>
                  <span>🍽 {recipe.servings} servings</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}