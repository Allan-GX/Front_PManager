import { useEffect, useState } from "react";
import axios from "axios";
import EditarParametrosForm from "./EditarParametrosForm";

const EditarParametros = ({ onVoltar }) => {
    const [abaAtiva, setAbaAtiva] = useState("crimes");
    const [modalAberto, setModalAberto] = useState(false);
    const [tiposCrime, setTiposCrime] = useState([]);
    const [listaStatus, setListaStatus] = useState([]);
    const [cargos, setCargos] = useState([]);

    const buscarParametros = async () => {
        const requestAPI = await axios.get("http://localhost:5000/api/admin/upd_estados", {
            withCredentials: true
        });
        setTiposCrime(requestAPI.data.tipos_crime || []);
        setListaStatus(requestAPI.data.lista_status || []);
        setCargos(requestAPI.data.cargos || []);
    };

    useEffect(() => {
        buscarParametros();
    }, []);

    const salvarParametro = async (dadosItem) => {
        const requestAPI = await axios.patch(
            "http://localhost:5000/api/admin/upd_estados",
            dadosItem,
            {
                withCredentials: true
            }
        );

        if (requestAPI.data.sucesso) {
            alert("Item salvo com sucesso!");
            setModalAberto(false);
            buscarParametros();
        } else {
            alert("Não foi possível salvar o item.");
        }
    };

    return (
        <div className="param-page">
            <div className="top-bar">
                <span>PManager</span>
                <button type="button" className="nav-btn" onClick={onVoltar}>
                    Voltar
                </button>
            </div>

            <div className="param-wrapper">
                <div className="param-card">
                    <div className="param-header">
                        <h3 className="param-title">Gerenciar Listas e Parâmetros</h3>
                        <button
                            type="button"
                            className="btn-param-add"
                            onClick={() => setModalAberto(true)}
                        >
                            + Adicionar Item
                        </button>
                    </div>

                    <p className="param-subtitle">
                        Cadastre e visualize os valores disponíveis nas seleções do sistema.
                    </p>

                    <div className="param-tabs">
                        <button
                            type="button"
                            className={abaAtiva === "crimes" ? "param-tab active" : "param-tab"}
                            onClick={() => setAbaAtiva("crimes")}
                        >
                            Tipos de Crime
                        </button>
                        <button
                            type="button"
                            className={abaAtiva === "status" ? "param-tab active" : "param-tab"}
                            onClick={() => setAbaAtiva("status")}
                        >
                            Status de Ocorrência
                        </button>
                        <button
                            type="button"
                            className={abaAtiva === "cargos" ? "param-tab active" : "param-tab"}
                            onClick={() => setAbaAtiva("cargos")}
                        >
                            Cargos Policiais
                        </button>
                    </div>

                    {abaAtiva === "crimes" && (
                        <div className="param-table-wrap">
                            <table className="param-table">
                                <thead>
                                    <tr>
                                        <th className="col-id">ID</th>
                                        <th>Nome do Tipo de Crime</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {tiposCrime.length > 0 ? (
                                        tiposCrime.map((item) => (
                                            <tr key={item.id}>
                                                <td className="col-id">#{item.id}</td>
                                                <td>{item.nome}</td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan={2} className="param-empty">
                                                Nenhum tipo de crime cadastrado.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    )}

                    {abaAtiva === "status" && (
                        <div className="param-table-wrap">
                            <table className="param-table">
                                <thead>
                                    <tr>
                                        <th className="col-id">ID</th>
                                        <th>Nome do Status</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {listaStatus.length > 0 ? (
                                        listaStatus.map((item) => (
                                            <tr key={item.id}>
                                                <td className="col-id">#{item.id}</td>
                                                <td>{item.nome}</td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan={2} className="param-empty">
                                                Nenhum status cadastrado.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    )}

                    {abaAtiva === "cargos" && (
                        <div className="param-table-wrap">
                            <table className="param-table">
                                <thead>
                                    <tr>
                                        <th className="col-id">ID</th>
                                        <th>Nome do Cargo</th>
                                        <th>Posição</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {cargos.length > 0 ? (
                                        cargos.map((item) => (
                                            <tr key={item.id}>
                                                <td className="col-id">#{item.id}</td>
                                                <td>{item.nome}</td>
                                                <td>{item.posicao}</td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan={3} className="param-empty">
                                                Nenhum cargo cadastrado.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            </div>

            <EditarParametrosForm
                aberto={modalAberto}
                onFechar={() => setModalAberto(false)}
                onSalvar={salvarParametro}
            />

            <div className="footer-bar">
                &copy; 2026 PManager. Todos os Direitos reservados a Miro Machado e Allan Gabryel.
            </div>
        </div>
    );
};

export default EditarParametros;