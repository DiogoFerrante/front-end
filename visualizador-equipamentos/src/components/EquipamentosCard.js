import "../styles/visual.css";

function EquipamentosCard({ equipamento }) {

    const classeStatus = equipamento.status
        .toLowerCase()
        .replace(" ", "-");

    return (
        <div className="card">

            <img
                src={equipamento.imagem}
                alt={equipamento.nome}
                className="imagem"
            />

            <h2 className="nome-equipe">
                {equipamento.nome}
            </h2>

            <p className="funcao">
                {equipamento.funcao}
            </p>

            <p className={`status ${classeStatus}`}>
                Status: {equipamento.status}
            </p>

        </div>
    );
}

export default EquipamentosCard;