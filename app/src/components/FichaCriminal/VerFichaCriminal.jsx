import { useEffect, useState } from "react";
import axios from "axios";
import FichaCriminalTable from "./FichaCriminalTable";

const VerFichaCriminal = ({ fichaCpf, onVoltar, onVerOcorrencia }) => {
    const [pessoa, setPessoa] = useState(null);
    const [ocorrencias, setOcorrencias] = useState([]);

    useEffect(() => {
        const buscarFicha = async () => {
            const requestAPI = await axios.get(`http://127.0.0.1:5000/api/view/${fichaCpf}`, {
                withCredentials: true
            });
            setPessoa(requestAPI.data.pessoa);
            setOcorrencias(requestAPI.data.ocorrencias || []);
        };

        if (fichaCpf) {
            buscarFicha();
        }
    }, [fichaCpf]);

    const formatarData = (data) => {
        if (!data) return "";
        if (/^\d{2}\/\d{2}\/\d{4}$/.test(data)) return data;
        const d = new Date(data);
        if (Number.isNaN(d.getTime())) return data;
        return d.toLocaleDateString("pt-BR", { timeZone: "UTC" });
    };

    if (!pessoa) return null;

    return (
        <div className="ficha-page">
            <div className="top-bar">
                <span>PManager</span>
                <button type="button" className="nav-btn" onClick={onVoltar}>
                    Voltar
                </button>
            </div>

            <div className="ficha-wrapper">
                <div className="content-card">
                    <h3 className="ficha-title">Ficha Criminal do Indivíduo</h3>
                    <p className="ficha-subtitle">
                        Registro unificado de antecedentes e histórico de passagens policiais.
                    </p>

                    <div className="section-title">Dados Pessoais</div>
                    <div className="profile-header-box">
                        <div className="profile-layout">
                            <div className="avatar-placeholder">BR</div>
                            <div className="profile-details">
                                <h4 className="pessoa-nome">{pessoa.nome}</h4>
                                <div className="info-grid">
                                    <div>
                                        <div className="info-label">CPF</div>
                                        <div className="info-value">{pessoa.cpf}</div>
                                    </div>
                                    <div>
                                        <div className="info-label">Data de Nascimento</div>
                                        <div className="info-value">{formatarData(pessoa.data_nasc)}</div>
                                    </div>
                                    <div>
                                        <div className="info-label">Sexo</div>
                                        <div className="info-value">{pessoa.sexo}</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="section-title">Histórico de Passagens e Ocorrências</div>
                    <FichaCriminalTable
                        ocorrencias={ocorrencias}
                        onVerOcorrencia={onVerOcorrencia}
                    />
                </div>
            </div>

            <div className="footer-bar">
                &copy; 2026 PManager. Todos os Direitos reservados a Miro Machado e Allan Gabryel.
            </div>
        </div>
    );
};

export default VerFichaCriminal;