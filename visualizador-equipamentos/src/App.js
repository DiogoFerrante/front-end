import "./App.css";
import equipamentos from "./data/equipamentos";
import EquipamentosCard from "./components/EquipamentosCard";

function App() {
  return (
    <div className="app-container">

      <h1 className="titulo">
        Painel de Equipamentos Inteligentes
      </h1>

      <div className="cards">

        {equipamentos.map((equipamento) => (
          <EquipamentosCard
            key={equipamento.id}
            equipamento={equipamento}
          />
        ))}

      </div>

    </div>
  );
}

export default App;