import { useEffect, useState } from 'react';
import axios from 'axios';
import ListarOcorrenciasForm from './ListarOcorrenciasForm';

const ListarOcorrencias = ({ onVoltar, onEditar }) => {
    const [ocorrencias, setOcorrencias] = useState([]);

    const buscarOcorrencias = async (filtros = {}) => {
        const requestAPI = await axios.get('http://localhost:5000/api/list_ocorrencia', {
            params: filtros,
            withCredentials: true
        });

        setOcorrencias(requestAPI.data.ocorrencias || []);
    };

    const formatarData = (dataValor) => {
        if (!dataValor) return '';
        const parteData = String(dataValor).split(' ')[0].split('T')[0];
        const [ano, mes, dia] = parteData.split('-');
        if (!ano || !mes || !dia) return dataValor;
        return `${dia}/${mes}/${ano}`;
    };

    const formatarCPF = (cpf) => {
        if (!cpf) return '';
        const v = String(cpf).replace(/\D/g, '').slice(0, 11);
        return v.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4');
    };

    useEffect(() => {
        buscarOcorrencias();
    }, []);

    return (
        <div className="lista-page">
            <header className="top-bar">
                <span>PManager</span>
                <button type="button" className="nav-btn" onClick={onVoltar}>
                    Voltar
                </button>
            </header>

            <main className="lista-container">
                <div className="content-card">
                    <h3 className="lista-title">Gerenciamento de Ocorrências</h3>
                    <p className="lista-subtitle">
                        Filtre ou visualize as ocorrências registradas no sistema (ordem padrão: mais recentes).
                    </p>

                    <ListarOcorrenciasForm onFiltrar={buscarOcorrencias} />

                    <div className="table-responsive">
                        <table className="ocorrencias-table">
                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Data/Hora</th>
                                    <th>Tipo de Crime</th>
                                    <th>CPF da Vítima</th>
                                    <th>Local (UF/Cidade)</th>
                                    <th className="text-center">Ações</th>
                                </tr>
                            </thead>
                            <tbody>
                                {ocorrencias.length > 0 ? (
                                    ocorrencias.map((oc) => (
                                        <tr
                                            key={oc.id}
                                            className="linha-clicavel"
                                            onClick={() => onEditar && onEditar(oc.id)}
                                        >
                                            <td className="fw-semibold">#{oc.id}</td>
                                            <td>{formatarData(oc.data_registro)}</td>
                                            <td>{oc.tipo_crime}</td>
                                            <td>{formatarCPF(oc.cpf_vitima)}</td>
                                            <td>{oc.uf} - {oc.cidade}</td>
                                            <td className="text-center">
                                                <button
                                                    type="button"
                                                    className="btn-editar"
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        onEditar && onEditar(oc.id);
                                                    }}
                                                >
                                                    Editar
                                                </button>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan={6} className="empty-state">
                                            Nenhuma ocorrência encontrada.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </main>

            <footer className="footer-bar">
                &copy; 2026 PManager. Todos os Direitos reservados a Miro Machado e Allan Gabryel.
            </footer>
        </div>
    );
};

export default ListarOcorrencias;