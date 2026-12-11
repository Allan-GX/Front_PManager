const FichaCriminalTable = ({ ocorrencias, onVerOcorrencia }) => {
    const getBadgeClass = (status) => {
        if (status === "Em Validação") return "badge-status-validacao";
        if (status === "Emitido") return "badge-status-emitido";
        if (status === "Recusado") return "badge-status-recusado";
        if (status === "Concluido" || status === "Concluído") return "badge-status-concluido";
        return "badge-status-default";
    };

    const formatarData = (data) => {
        if (!data) return "";
        if (/^\d{2}\/\d{2}\/\d{4}$/.test(data)) return data;
        const d = new Date(data);
        if (Number.isNaN(d.getTime())) return data;
        return d.toLocaleDateString("pt-BR", { timeZone: "UTC" });
    };

    return (
        <div className="table-responsive-box">
            <table className="ficha-table">
                <thead>
                    <tr>
                        <th>Data</th>
                        <th>Tipo de Crime</th>
                        <th>Local (UF/Cidade)</th>
                        <th>Status da Ocorrência</th>
                        <th className="col-acoes">Ações</th>
                    </tr>
                </thead>
                <tbody>
                    {ocorrencias.length > 0 ? (
                        ocorrencias.map((oc) => (
                            <tr key={oc.id}>
                                <td>{formatarData(oc.data_registro)}</td>
                                <td>{oc.tipo_crime}</td>
                                <td>{oc.estado ? `${oc.estado} - ${oc.cidade}` : oc.cidade}</td>
                                <td>
                                    <span className={`badge-status ${getBadgeClass(oc.status)}`}>
                                        {oc.status}
                                    </span>
                                </td>
                                <td className="col-acoes">
                                    <button
                                        type="button"
                                        className="btn-ver-ocorrencia"
                                        onClick={() => onVerOcorrencia(oc.id)}
                                    >
                                        Ver Ocorrência
                                    </button>
                                </td>
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td colSpan={5} className="empty-row">
                                Nenhuma ocorrência registrada para este CPF.
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
};

export default FichaCriminalTable;