import { useEffect, useState } from 'react';
import axios from 'axios';
import ListarFichasForm from './ListarFichasForm';

const ListarFichas = ({ onVoltar, onVerFicha }) => {
    const [individuos, setIndividuos] = useState([]);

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

    const buscarFichas = async (filtros = {}) => {
        const requestAPI = await axios.get('http://localhost:5000/api/list_fichas', {
            params: filtros,
            withCredentials: true
        });

        setIndividuos(requestAPI.data.fichas || []);
    };

    useEffect(() => {
        buscarFichas();
    }, []);

    return (
        <div className="fichas-page">
            <header className="top-bar">
                <span>PManager</span>
                <button type="button" className="nav-btn" onClick={onVoltar}>
                    Voltar
                </button>
            </header>

            <main className="fichas-container">
                <div className="content-card">
                    <h3 className="fichas-title">Consultar Ficha Criminal</h3>
                    <p className="fichas-subtitle">
                        Insira o CPF ou o Nome Completo para buscar os indivíduos correspondentes.
                    </p>

                    <ListarFichasForm onBuscar={buscarFichas} />

                    <div className="section-title">Resultados da Pesquisa</div>

                    <div className="table-responsive">
                        <table className="fichas-table">
                            <thead>
                                <tr>
                                    <th>Nome Completo</th>
                                    <th>CPF</th>
                                    <th>Data de Nascimento</th>
                                    <th className="text-center">Ações</th>
                                </tr>
                            </thead>
                            <tbody>
                                {individuos.length > 0 ? (
                                    individuos.map((ind) => (
                                        <tr
                                            key={ind.id || ind.cpf}
                                            className="clickable-row"
                                            onClick={() => onVerFicha && onVerFicha(ind.cpf)}
                                        >
                                            <td className="fw-semibold">{ind.nome}</td>
                                            <td>{formatarCPF(ind.cpf)}</td>
                                            <td>{formatarData(ind.data_nascimento)}</td>
                                            <td
                                                className="text-center"
                                                onClick={(e) => e.stopPropagation()}
                                            >
                                                <button
                                                    type="button"
                                                    className="btn-ver-ficha"
                                                    onClick={() => onVerFicha && onVerFicha(ind.cpf)}
                                                >
                                                    Ver Ficha
                                                </button>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan={4} className="empty-state">
                                            Nenhum indivíduo encontrado com os dados informados.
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

export default ListarFichas;