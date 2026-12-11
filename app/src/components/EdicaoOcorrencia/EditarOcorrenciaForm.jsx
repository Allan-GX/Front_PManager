import { useEffect, useState } from 'react';

const EditarOcorrenciaForm = ({ ocorrencia, tipos, statusList, onSalvar }) => {
    const [cidade, setCidade] = useState('');
    const [tipoCrime, setTipoCrime] = useState('');
    const [cpfVitima, setCpfVitima] = useState('');
    const [conteudo, setConteudo] = useState('');
    const [status, setStatus] = useState('');

    const aplicarMascaraCPF = (valor) => {
        let v = valor.replace(/\D/g, '');
        if (v.length > 11) v = v.slice(0, 11);

        v = v.replace(/(\d{3})(\d)/, '$1.$2');
        v = v.replace(/(\d{3})(\d)/, '$1.$2');
        v = v.replace(/(\d{3})(\d{1,2})$/, '$1-$2');

        return v;
    };

    useEffect(() => {
        if (!ocorrencia) return;

        setCidade(ocorrencia.cidade || '');
        setTipoCrime(ocorrencia.tipo_crime || '');
        setCpfVitima(aplicarMascaraCPF(ocorrencia.cpf_vitima || ''));
        setConteudo(ocorrencia.conteudo || '');
        setStatus(ocorrencia.status || '');
    }, [ocorrencia]);

    const handleSubmit = (e) => {
        e.preventDefault();

        const cpfVitimaLimpo = cpfVitima.replace(/\D/g, '');
        if (cpfVitimaLimpo.length !== 11) {
            alert('CPF da vítima inválido ou incompleto.');
            return;
        }

        onSalvar({
            cidade,
            tipo_crime: tipoCrime,
            cpf_vitima: cpfVitima,
            conteudo,
            status
        });
    };

    if (!ocorrencia) return null;

    return (
        <form className="editar-ocorrencia-form" onSubmit={handleSubmit}>
            <div className="section-title">Informações de Auditoria</div>
            <div className="readonly-box">
                <div className="auditoria-grid">
                    <div className="auditoria-item">
                        <span className="auditoria-label">Nº Registro</span>
                        <div className="auditoria-valor">#{ocorrencia.id}</div>
                    </div>

                    <div className="auditoria-item">
                        <span className="auditoria-label">Policial Responsável</span>
                        <div className="auditoria-valor">{ocorrencia.policial_responsavel}</div>
                    </div>

                    <div className="auditoria-item">
                        <span className="auditoria-label">Data de Abertura</span>
                        <div className="auditoria-valor">{ocorrencia.created_at}</div>
                    </div>

                    <div className="auditoria-item auditoria-full">
                        <span className="auditoria-label">Última Edição</span>
                        {ocorrencia.updated_at ? (
                            <div className="auditoria-obs">
                                Editado em {ocorrencia.updated_at} pelo(a) agente {ocorrencia.policial_editor}.
                            </div>
                        ) : (
                            <div className="auditoria-obs">
                                Nenhuma edição registrada.
                            </div>
                        )}
                    </div>
                </div>
            </div>

            <div className="section-title">Localização</div>
            <div className="form-group">
                <label htmlFor="cidade" className="form-label">Cidade</label>
                <input
                    type="text"
                    className="form-input"
                    id="cidade"
                    name="cidade"
                    value={cidade}
                    onChange={(e) => setCidade(e.target.value)}
                    placeholder="Ex: Fortaleza, Sousa..."
                    autoComplete="off"
                    required
                />
                <span className="form-hint">Cidade onde o fato ocorreu.</span>
            </div>

            <div className="section-title">Dados da Ocorrência</div>
            <div className="form-group">
                <label htmlFor="tipo_crime" className="form-label">Tipo do Crime</label>
                <input
                    type="text"
                    className="form-input"
                    id="tipo_crime"
                    name="tipo_crime"
                    list="lista_tipos"
                    value={tipoCrime}
                    onChange={(e) => setTipoCrime(e.target.value)}
                    autoComplete="off"
                    required
                />
                <datalist id="lista_tipos">
                    {tipos.map((tipo) => (
                        <option key={tipo.id || tipo.nome} value={tipo.nome}>
                            {tipo.nome}
                        </option>
                    ))}
                </datalist>
                <span className="form-hint">Comece a digitar para ver sugestões de tipos já cadastrados.</span>
            </div>

            <div className="form-group">
                <label htmlFor="cpf_vitima" className="form-label">CPF da Vítima</label>
                <input
                    type="text"
                    className="form-input"
                    id="cpf_vitima"
                    name="cpf_vitima"
                    value={cpfVitima}
                    onChange={(e) => setCpfVitima(aplicarMascaraCPF(e.target.value))}
                    placeholder="000.000.000-00"
                    maxLength={14}
                    required
                />
            </div>

            <div className="form-group">
                <label htmlFor="descricao" className="form-label">Descrição do Acontecimento</label>
                <textarea
                    className="form-textarea"
                    id="descricao"
                    name="descricao"
                    rows={5}
                    value={conteudo}
                    onChange={(e) => setConteudo(e.target.value)}
                    required
                />
            </div>

            <div className="section-title">Status da Ocorrência</div>
            <div className="form-group">
                <label htmlFor="status" className="form-label">Atualizar Status</label>
                <select
                    className="form-input"
                    id="status"
                    name="status"
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                    required
                >
                    <option value="" disabled>Selecione o status</option>
                    {statusList.map((st) => (
                        <option key={st.id || st.nome} value={st.nome}>
                            {st.nome}
                        </option>
                    ))}
                </select>
                <span className="form-hint">Os status vêm da lista de parâmetros (aba Status de Ocorrência).</span>
            </div>

            <button type="submit" className="btn-submit">
                Salvar Alterações
            </button>
        </form>
    );
};

export default EditarOcorrenciaForm;