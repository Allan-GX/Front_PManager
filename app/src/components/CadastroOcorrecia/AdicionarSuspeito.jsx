import { useState } from 'react';

const AdicionarSuspeito = ({ suspeitos, setSuspeitos, aplicarMascaraCPF, formatarCPF }) => {
    const [cpfSuspeito, setCpfSuspeito] = useState('');

    const adicionarSuspeito = () => {
        const cpfLimpo = cpfSuspeito.replace(/\D/g, '');

        if (cpfLimpo.length !== 11) {
            alert('CPF incompleto.');
            return;
        }

        if (suspeitos.includes(cpfLimpo)) {
            alert('Suspeito já adicionado.');
            return;
        }

        setSuspeitos([...suspeitos, cpfLimpo]);
        setCpfSuspeito('');
    };

    const removerSuspeito = (cpfParaRemover) => {
        setSuspeitos(suspeitos.filter((item) => item !== cpfParaRemover));
    };

    return (
        <>
            <div className="section-title">
                Possíveis Suspeitos <span className="section-title-muted">(opcional)</span>
            </div>
            <p className="section-hint">
                Informe o CPF de pessoas já cadastradas que possam estar relacionadas. Elas serão vinculadas à ficha criminal do BO.
            </p>

            <div className="input-row">
                <input
                    type="text"
                    className="form-input"
                    id="suspeito_cpf"
                    placeholder="000.000.000-00"
                    maxLength={14}
                    value={cpfSuspeito}
                    onChange={(e) => setCpfSuspeito(aplicarMascaraCPF(e.target.value))}
                />
                <button
                    type="button"
                    className="btn-outline-red"
                    onClick={adicionarSuspeito}
                >
                    Adicionar
                </button>
            </div>

            {suspeitos.length > 0 && (
                <ul className="suspeitos-list">
                    {suspeitos.map((cpfItem) => (
                        <li key={cpfItem} className="suspeito-item">
                            <span>{formatarCPF(cpfItem)}</span>
                            <button
                                type="button"
                                className="btn-remove-item"
                                onClick={() => removerSuspeito(cpfItem)}
                            >
                                &times;
                            </button>
                        </li>
                    ))}
                </ul>
            )}
        </>
    );
};

export default AdicionarSuspeito;