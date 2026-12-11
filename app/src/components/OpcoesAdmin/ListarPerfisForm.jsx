const ListarPerfisForm = ({ policiais, onVerPerfil }) => {
    
    const formatarCPF = (cpf) => {
        if (!cpf) return '';
        const v = String(cpf).replace(/\D/g, '').slice(0, 11);
        return v.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4');
    };
    
    return (
        <div className="perfis-table-wrap">
            <table className="perfis-table">
                <thead>
                    <tr>
                        <th>Matrícula</th>
                        <th>Nome Completo</th>
                        <th>CPF</th>
                        <th>Cargo</th>
                        <th>Zona de Atuação</th>
                        <th className="col-acoes">Ações</th>
                    </tr>
                </thead>
                <tbody>
                    {policiais.length > 0 ? (
                        policiais.map((p) => (
                            <tr
                                key={p.id}
                                className="perfis-row"
                                onClick={() => onVerPerfil(p.id)}
                            >
                                <td className="col-matricula">#POL-{p.id}</td>
                                <td>{p.nome_completo}</td>
                                <td>{formatarCPF(p.cpf)}</td>
                                <td>{p.cargo}</td>
                                <td>{p.zona}</td>
                                <td
                                    className="col-acoes"
                                    onClick={(e) => e.stopPropagation()}
                                >
                                    <button
                                        type="button"
                                        className="btn-ver-perfil"
                                        onClick={() => onVerPerfil(p.id)}
                                    >
                                        Ver Perfil
                                    </button>
                                </td>
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td colSpan={6} className="perfis-empty">
                                Nenhum policial encontrado.
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
};

export default ListarPerfisForm;