import { useEffect, useState } from "react";
import axios from "axios";
import ListarPerfisForm from "./ListarPerfisForm";

const ListarPerfis = ({ onVoltar, onVerPerfil }) => {
    const [policiais, setPoliciais] = useState([]);
    const [nome, setNome] = useState("");
    const [cpf, setCpf] = useState("");
    const [zona, setZona] = useState("");

    const aplicarMascaraCPF = (valor) => {
        let v = valor.replace(/\D/g, "");
        if (v.length > 11) v = v.slice(0, 11);

        v = v.replace(/(\d{3})(\d)/, "$1.$2");
        v = v.replace(/(\d{3})(\d)/, "$1.$2");
        v = v.replace(/(\d{3})(\d{1,2})$/, "$1-$2");

        return v;
    };

    const buscarPerfis = async (filtros = {}) => {
        const params = {};
        if (filtros.nome) params.nome = filtros.nome;
        if (filtros.cpf) params.cpf = filtros.cpf;
        if (filtros.zona) params.cidade = filtros.zona;

        const requestAPI = await axios.get("http://localhost:5000/api/admin/list_perfis", {
            params,
            withCredentials: true
        });

        setPoliciais(requestAPI.data.policiais || []);
    };



    useEffect(() => {
        buscarPerfis();
    }, []);

    const handleFiltrar = (e) => {
        e.preventDefault();
        buscarPerfis({ nome, cpf, zona });
    };

    return (
        <div className="perfis-page">
            <div className="top-bar">
                <span>PManager</span>
                <button type="button" className="nav-btn" onClick={onVoltar}>
                    Voltar
                </button>
            </div>

            <div className="perfis-wrapper">
                <div className="perfis-card">
                    <h3 className="perfis-title">Perfis de Policiais</h3>
                    <p className="perfis-subtitle">
                        Filtre ou gerencie os perfis dos oficiais cadastrados no sistema.
                    </p>

                    <form onSubmit={handleFiltrar} className="perfis-filtros">
                        <div className="perfis-filtro-campo">
                            <label htmlFor="filtro_nome" className="perfis-filtro-label">
                                Nome
                            </label>
                            <input
                                type="text"
                                id="filtro_nome"
                                name="nome"
                                className="perfis-filtro-input"
                                placeholder="Digite o nome..."
                                value={nome}
                                onChange={(e) => setNome(e.target.value)}
                            />
                        </div>

                        <div className="perfis-filtro-campo">
                            <label htmlFor="filtro_cpf" className="perfis-filtro-label">
                                CPF
                            </label>
                            <input
                                type="text"
                                id="filtro_cpf"
                                name="cpf"
                                className="perfis-filtro-input"
                                placeholder="000.000.000-00"
                                maxLength={14}
                                value={cpf}
                                onChange={(e) => setCpf(aplicarMascaraCPF(e.target.value))}
                            />
                        </div>

                        <div className="perfis-filtro-campo">
                            <label htmlFor="filtro_zona" className="perfis-filtro-label">
                                Zona de Atuação
                            </label>
                            <input
                                type="text"
                                id="filtro_zona"
                                name="zona"
                                className="perfis-filtro-input"
                                placeholder="Ex: Zona Norte..."
                                value={zona}
                                onChange={(e) => setZona(e.target.value)}
                            />
                        </div>

                        <div className="perfis-filtro-acao">
                            <button type="submit" className="btn-perfis-filtrar">
                                Filtrar
                            </button>
                        </div>
                    </form>

                    <ListarPerfisForm
                        policiais={policiais}
                        onVerPerfil={onVerPerfil}
                    />
                </div>
            </div>

            <div className="footer-bar">
                &copy; 2026 PManager. Todos os Direitos reservados a Miro Machado e Allan Gabryel.
            </div>
        </div>
    );
};

export default ListarPerfis;