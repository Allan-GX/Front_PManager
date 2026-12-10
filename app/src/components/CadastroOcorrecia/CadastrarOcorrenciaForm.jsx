import { useEffect, useState } from 'react';
import axios from 'axios';
import AdicionarSuspeito from './AdicionarSuspeito';

const CadastrarOcorrenciaForm = ({ onOcorrenciaCriada }) => {
    const [cidade, setCidade] = useState('');
    const [tipoCrime, setTipoCrime] = useState('');
    const [status, setStatus] = useState('');
    const [cpfVitima, setCpfVitima] = useState('');
    const [conteudo, setConteudo] = useState('');
    const [suspeitos, setSuspeitos] = useState([]);

    const [tipos, setTipos] = useState([]);
    const [statusList, setStatusList] = useState([]);

    useEffect(() => {
        const buscarDadosIniciais = async () => {
            const requestAPI = await axios.get('http://localhost:5000/api/admin/upd_estados', {
                withCredentials: true
            });

            setTipos(requestAPI.data.tipos_crime);
            setStatusList(requestAPI.data.lista_status);
        };

        buscarDadosIniciais();
    }, []);

    const aplicarMascaraCPF = (valor) => {
        let v = valor.replace(/\D/g, '');
        if (v.length > 11) v = v.slice(0, 11);

        v = v.replace(/(\d{3})(\d)/, '$1.$2');
        v = v.replace(/(\d{3})(\d)/, '$1.$2');
        v = v.replace(/(\d{3})(\d{1,2})$/, '$1-$2');

        return v;
    };

    const formatarCPF = (cpfLimpo) => {
        return cpfLimpo.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4');
    };

    const cadastrarOcorrencia = async (e) => {
        e.preventDefault();

        const requestAPI = await axios.post(
            'http://localhost:5000/api/cad_ocorrencia',
            {
                cidade: cidade,
                tipo_crime: tipoCrime,
                status: status,
                cpf_vitima: cpfVitima,
                conteudo: conteudo,
                suspeitos: suspeitos
            },
            { withCredentials: true }
        );

        alert('Ocorrência cadastrada com sucesso!');

        setCidade('');
        setTipoCrime('');
        setStatus('');
        setCpfVitima('');
        setConteudo('');
        setSuspeitos([]);

        if (onOcorrenciaCriada) {
            onOcorrenciaCriada(requestAPI.data);
        }
    };

    return (
        <form className="login-form" onSubmit={cadastrarOcorrencia}>
            <div className="section-title">Localização</div>
            <div className="form-group">
                <label htmlFor="cidade" className="form-label">Cidade</label>
                <input
                    type="text"
                    className="form-input"
                    id="cidade"
                    name="cidade"
                    placeholder="Ex: Fortaleza, Sobral, Juazeiro do Norte..."
                    value={cidade}
                    onChange={(e) => setCidade(e.target.value)}
                    autoComplete="off"
                    required
                />
                <span className="form-hint">Cidade onde o fato ocorreu.</span>
            </div>

            <div className="section-title">Dados da Ocorrência</div>

            <div className="form-group">
                <label htmlFor="tipo_crime" className="form-label">Tipo do Crime</label>
                <select
                    className="form-input"
                    id="tipo_crime"
                    name="tipo_crime"
                    value={tipoCrime}
                    onChange={(e) => setTipoCrime(e.target.value)}
                    required
                >
                    <option value="" disabled>Selecione o tipo do crime</option>
                    {tipos.map((tipo) => (
                        <option key={tipo.id || tipo.nome} value={tipo.nome}>
                            {tipo.nome}
                        </option>
                    ))}
                </select>
                <span className="form-hint">Selecione um dos tipos cadastrados no sistema.</span>
            </div>

            <div className="form-group">
                <label htmlFor="status" className="form-label">Situação da Ocorrência</label>
                <select
                    className="form-input"
                    id="status"
                    name="status"
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                    required
                >
                    <option value="" disabled>Selecione a situação inicial</option>
                    {statusList.map((st) => (
                        <option key={st.id || st.nome} value={st.nome}>
                            {st.nome}
                        </option>
                    ))}
                </select>
                <span className="form-hint">Situação inicial do registro (ex: Em Validação). Pode ser alterada depois na edição da ocorrência.</span>
            </div>

            <div className="form-group">
                <label htmlFor="cpf_vitima" className="form-label">CPF da Vítima</label>
                <input
                    type="text"
                    className="form-input"
                    id="cpf_vitima"
                    name="cpf_vitima"
                    placeholder="000.000.000-00"
                    maxLength={14}
                    value={cpfVitima}
                    onChange={(e) => setCpfVitima(aplicarMascaraCPF(e.target.value))}
                    required
                />
                <span className="form-hint">A vítima já deve estar cadastrada no sistema (Pessoa).</span>
            </div>

            <div className="form-group">
                <label htmlFor="descricao" className="form-label">Descrição do Acontecimento</label>
                <textarea
                    className="form-textarea"
                    id="descricao"
                    name="conteudo"
                    rows={5}
                    placeholder="Descreva os detalhes do ocorrido..."
                    value={conteudo}
                    onChange={(e) => setConteudo(e.target.value)}
                    required
                />
            </div>

            <AdicionarSuspeito
                suspeitos={suspeitos}
                setSuspeitos={setSuspeitos}
                aplicarMascaraCPF={aplicarMascaraCPF}
                formatarCPF={formatarCPF}
            />

            <button type="submit" className="btn-submit">Abrir Ocorrência</button>
        </form>
    );
};

export default CadastrarOcorrenciaForm;