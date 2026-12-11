import { useEffect, useState } from 'react';
import axios from 'axios';
import EditarOcorrenciaForm from './EditarOcorrenciaForm';

const EditarOcorrencia = ({ ocorrenciaId, onVoltar, onSalvo }) => {
    const [ocorrencia, setOcorrencia] = useState(null);
    const [tipos, setTipos] = useState([]);
    const [statusList, setStatusList] = useState([]);

    const buscarDadosOcorrencia = async () => {
        const requestAPI = await axios.get(
            `http://localhost:5000/api/upd_ocorrencia/${ocorrenciaId}`,
            { withCredentials: true }
        );

        setOcorrencia(requestAPI.data.ocorrencia || null);
        setTipos(requestAPI.data.tipos || []);
        setStatusList(requestAPI.data.status_list || []);
    };

    useEffect(() => {
        if (ocorrenciaId) {
            buscarDadosOcorrencia();
        }
    }, [ocorrenciaId]);

    const salvarAlteracoes = async (dadosAtualizados) => {
        try {
            const requestAPI = await axios.put(
                `http://localhost:5000/api/upd_ocorrencia/${ocorrenciaId}`,
                dadosAtualizados,
                { withCredentials: true }
            );

            if (requestAPI.data && requestAPI.data.sucesso === false) {
                alert(requestAPI.data.mensagem || 'Não foi possível atualizar a ocorrência.');
                return;
            }

            alert('Ocorrência atualizada com sucesso!');

            if (onSalvo) {
                onSalvo(requestAPI.data);
            }
        } catch (error) {
            const mensagemBackend = error.response && error.response.data && error.response.data.mensagem;
            alert(mensagemBackend || 'Erro ao atualizar a ocorrência.');
        }
    };

    return (
        <div className="editar-page">
            <header className="top-bar">
                <span>PManager</span>
                <button type="button" className="nav-btn" onClick={onVoltar}>
                    Voltar
                </button>
            </header>

            <main className="editar-container">
                <div className="form-card">
                    <div className="editar-header">
                        <h3 className="editar-title">Editar Ocorrência</h3>
                        {ocorrencia && (
                            <span className="status-badge">
                                {ocorrencia.status}
                            </span>
                        )}
                    </div>
                    <p className="editar-subtitle">
                        Atualize os detalhes ou o status do registro policial.
                    </p>

                    <EditarOcorrenciaForm
                        ocorrencia={ocorrencia}
                        tipos={tipos}
                        statusList={statusList}
                        onSalvar={salvarAlteracoes}
                    />
                </div>
            </main>

            <footer className="footer-bar">
                &copy; 2026 PManager. Todos os Direitos reservados a Miro Machado e Allan Gabryel.
            </footer>
        </div>
    );
};

export default EditarOcorrencia;