import Chennai from "./assets/chennai";
import Karnataka from "./assets/karnataka";
import Kerala from "./assets/kerala";
import "./App.css";

const App = () => {
  return (
    <>
      <div className="nav"
        
      >
        <header>
          <h1>INDIAN TOURISM</h1>
        </header>
      </div>
      <div >
        <img src="./architecture-4738618_1920.jpg" width="2000" height="200" alt="img" />
      </div>
    

      <div
        style={{
          backgroundColor: "grey",
          color: "white",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "10px",
        }}
      >
        <h2>Chennai</h2>
        <h2>Karnataka</h2>
        <h2>Kerala</h2>
      </div>

      <Chennai />
      <Kerala />
      <Karnataka />
    </>
  );
};

export default App;
