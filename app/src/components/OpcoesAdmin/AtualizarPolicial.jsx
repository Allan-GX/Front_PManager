import { useEffect, useState } from "react";
import axios from "axios";
import AtualizarPolicialForm from "./AtualizarPolicialForm";

const AtualizarPolicial = ({ perfilId, onVoltar, onSalvo }) => {
    const [policial, setPolicial] = useState(null);

    const buscarPolicial = async () => {
        const requestAPI = await axios.get(
            `http://localhost:5000/api/admin/upd_policial/${perfilId}`,
            {
                withCredentials: true
            }
        );

        setPolicial(requestAPI.data.policial || requestAPI.data || null);
    };

    useEffect(() => {
        if (perfilId) {
            buscarPolicial();
        }
    }, [perfilId]);

    const salvarAlteracoes = async (dadosAtualizacao) => {
        const requestAPI = await axios.put(
            `http://localhost:5000/api/admin/upd_policial/${perfilId}`,
            dadosAtualizacao,
            {
                withCredentials: true
            }
        );

        if (requestAPI.data.sucesso) {
            alert("Dados do policial atualizados com sucesso!");
            if (onSalvo) {
                onSalvo();
            } else {
                buscarPolicial();
            }
        } else {
            alert("Não foi possível atualizar os dados do policial.");
        }
    };

    return (
        <div className="upd-policial-page">
            <div className="top-bar">
                <span>PManager</span>
                <button type="button" className="nav-btn" onClick={onVoltar}>
                    Voltar
                </button>
            </div>

            <div className="upd-policial-wrapper">
                <div className="upd-policial-card">
                    <h3 className="upd-policial-title">
                        Perfil e Gerenciamento de Policial
                    </h3>
                    <p className="upd-policial-subtitle">
                        Visualize os dados cadastrais e atualize as informações de atribuição e acesso.
                    </p>

                    <div className="section-title">Dados Pessoais</div>

                    {policial ? (
                        <div className="profile-header-box">
                            <div className="profile-header-content">
                                <div className="avatar-placeholder">
                                    POL
                                </div>

                                <div className="profile-details">
                                    <h4 className="profile-name">
                                        {policial.nome_completo}
                                    </h4>

                                    <div className="profile-info-grid">
                                        <div>
                                            <div className="info-label">CPF</div>
                                            <div className="info-value">{policial.cpf}</div>
                                        </div>

                                        <div>
                                            <div className="info-label">Data de Nascimento</div>
                                            <div className="info-value">{policial.data_nascimento}</div>
                                        </div>

                                        <div>
                                            <div className="info-label">Sexo</div>
                                            <div className="info-value">{policial.sexo}</div>
                                        </div>

                                        <div>
                                            <div className="info-label">Matrícula</div>
                                            <div className="info-value">#POL-{policial.id}</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ) : (
                        <p className="upd-policial-loading">
                            Carregando dados do policial...
                        </p>
                    )}

                    <div className="section-title">Atribuições e Acesso (Editável)</div>

                    <AtualizarPolicialForm
                        policial={policial}
                        onSalvar={salvarAlteracoes}
                    />
                </div>
            </div>

            <div className="footer-bar">
                &copy; 2026 PManager. Todos os Direitos reservados a Miro Machado e Allan Gabryel.
            </div>
        </div>
    );
};

export default AtualizarPolicial;