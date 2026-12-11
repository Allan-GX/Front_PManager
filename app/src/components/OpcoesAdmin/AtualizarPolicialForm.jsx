import { useEffect, useState } from "react";

const AtualizarPolicialForm = ({ policial, onSalvar }) => {
    const [cargo, setCargo] = useState("");
    const [cidade, setCidade] = useState("");
    const [senha, setSenha] = useState("");

    useEffect(() => {
        if (policial) {
            setCargo(policial.cargo || "");
            setCidade(policial.cidade || "");
            setSenha("");
        }
    }, [policial]);

    const handleSubmit = (e) => {
        e.preventDefault();

        const dadosAtualizacao = {
            cargo,
            cidade
        };

        if (senha.trim() !== "") {
            dadosAtualizacao.senha = senha;
        }

        onSalvar(dadosAtualizacao);
        setSenha("");
    };

    return (
        <form onSubmit={handleSubmit}>
            <div className="upd-policial-grid">
                <div className="upd-policial-group">
                    <label htmlFor="cargo" className="upd-policial-label">
                        Cargo Atual
                    </label>
                    <input
                        type="text"
                        id="cargo"
                        name="cargo"
                        className="upd-policial-input"
                        value={cargo}
                        onChange={(e) => setCargo(e.target.value)}
                        required
                    />
                </div>

                <div className="upd-policial-group">
                    <label htmlFor="cidade" className="upd-policial-label">
                        Cidade de Atuação
                    </label>
                    <input
                        type="text"
                        id="cidade"
                        name="cidade"
                        className="upd-policial-input"
                        value={cidade}
                        onChange={(e) => setCidade(e.target.value)}
                        required
                    />
                </div>
            </div>

            <div className="upd-policial-group">
                <label htmlFor="senha" className="upd-policial-label">
                    Nova Senha / Senha do Perfil
                </label>
                <input
                    type="password"
                    id="senha"
                    name="senha"
                    className="upd-policial-input"
                    placeholder="Digite para alterar a senha (deixe em branco para manter)"
                    value={senha}
                    onChange={(e) => setSenha(e.target.value)}
                />
                <div className="upd-policial-hint">
                    Insira uma nova senha apenas se desejar redefinir o acesso do oficial.
                </div>
            </div>

            <button type="submit" className="btn-upd-policial">
                Salvar Alterações
            </button>
        </form>
    );
};

export default AtualizarPolicialForm;