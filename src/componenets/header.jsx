export default function Header({ onOpenDrawer }) {
  return (
    <header>
        <svg
            viewBox="0 0 1440 320"
            preserveAspectRatio="none"
        >
        <path
            d="M0,224L120,208C240,192,480,160,720,160C960,160,1200,192,1320,208L1440,224L1440,0L0,0Z"
            fill="#C96B3B"
        />
        </svg>
        <div className="logoGroup">
            <img src="/src/assets/Chef Claude logo.png" alt="chef claude logo" />
            <h1>Chef Claude</h1>
        </div>

        <div className="navActions">
            <button className="SavedRecipes" onClick={onOpenDrawer}> ♡ Saved recipes </button>
            <button className="Profile"> Profile </button>

        </div>

           <span className="typewriter" style={{ display: "inline-block" }}>
            👋 Hello, Chef!
           </span>
        
    </header>
  );
}