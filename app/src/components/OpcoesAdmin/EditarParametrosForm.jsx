import { useState } from "react";

const EditarParametrosForm = ({ aberto, onFechar, onSalvar }) => {
    const [categoria, setCategoria] = useState("");
    const [nome, setNome] = useState("");
    const [posicao, setPosicao] = useState("");

    if (!aberto) {
        return null;
    }

    const handleCategoriaChange = (e) => {
        const novaCategoria = e.target.value;
        setCategoria(novaCategoria);
        if (novaCategoria !== "cargo") {
            setPosicao("");
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const payload = {
            categoria,
            nome
        };

        if (categoria === "cargo") {
            payload.posicao = posicao;
        }

        onSalvar(payload);
        setCategoria("");
        setNome("");
        setPosicao("");
    };

    return (
        <div className="param-modal-backdrop">
            <div className="param-modal">
                <div className="param-modal-header">
                    <h5 className="param-modal-title">Cadastrar Novo Item</h5>
                    <button
                        type="button"
                        className="param-modal-close"
                        onClick={onFechar}
                    >
                        &times;
                    </button>
                </div>

                <form onSubmit={handleSubmit}>
                    <div className="param-modal-body">
                        <div className="param-group">
                            <label htmlFor="categoria" className="param-label">
                                Categoria da Lista
                            </label>
                            <select
                                id="categoria"
                                name="categoria"
                                className="param-input"
                                value={categoria}
                                onChange={handleCategoriaChange}
                                required
                            >
                                <option value="" disabled>
                                    Selecione onde deseja adicionar
                                </option>
                                <option value="tipo_crime">Tipo de Crime</option>
                                <option value="status_ocorrencia">Status de Ocorrência</option>
                                <option value="cargo">Cargo Policial</option>
                            </select>
                        </div>

                        <div className="param-group">
                            <label htmlFor="nome_item" className="param-label">
                                Nome / Descrição do Item
                            </label>
                            <input
                                type="text"
                                id="nome_item"
                                name="nome_item"
                                className="param-input"
                                placeholder="Ex: Homicídio, Tenente, Em Análise..."
                                value={nome}
                                onChange={(e) => setNome(e.target.value)}
                                required
                            />
                        </div>

                        {categoria === "cargo" && (
                            <div className="param-group">
                                <label htmlFor="posicao" className="param-label">
                                    Posição (hierarquia do cargo)
                                </label>
                                <input
                                    type="number"
                                    id="posicao"
                                    name="posicao"
                                    className="param-input"
                                    min="0"
                                    step="1"
                                    placeholder="Ex: 1, 2, 3..."
                                    value={posicao}
                                    onChange={(e) => setPosicao(e.target.value)}
                                    required
                                />
                            </div>
                        )}
                    </div>

                    <div className="param-modal-footer">
                        <button
                            type="button"
                            className="btn-param-cancelar"
                            onClick={onFechar}
                        >
                            Cancelar
                        </button>
                        <button type="submit" className="btn-param-salvar">
                            Salvar Item
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default EditarParametrosForm;