export default function IngredientList({ ingredients, getRecipe }) {
  const listItems = ingredients.map((ingredient) => (
    <li key={ingredient}>{ingredient}</li>
  ));

  return (
    <section className="IngredientsTitle">
      <h2>Ingredients on hand:</h2>
      <ul className="ingredients-list" aria-live="polite">{listItems}</ul>
      {ingredients.length > 3 && (
        <div className="get-recipe-container">
          <div>
            <h3>Ready for a recipe?</h3>
            <p>Generate a recipe from your list of ingredients.</p>
          </div>
          <button onClick={getRecipe}>Get a recipe</button>
        </div>
      )}
    </section>
  );
}