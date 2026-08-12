import OrdemCard from "./components/OrdemCard";
import { ordensDeProdecao } from "./data/ordens";

function App() {
  return(
    <div style={{ padding: "32px" }}>
      <h1>Painel de Ordens de Produção</h1>
      {ordensDeProdecao.map(ordem => (
        <OrdemCard key={OrdemCard.id} ordem={ordem}/>
      ))}
    </div>

  );
};

export default App;