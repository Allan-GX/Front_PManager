import { useState } from 'react';

const ListarOcorrenciasForm = ({ onFiltrar }) => {
    const [cpf, setCpf] = useState('');
    const [crime, setCrime] = useState('');
    const [data, setData] = useState('');

    const aplicarMascaraCPF = (valor) => {
        let v = valor.replace(/\D/g, '');
        if (v.length > 11) v = v.slice(0, 11);

        v = v.replace(/(\d{3})(\d)/, '$1.$2');
        v = v.replace(/(\d{3})(\d)/, '$1.$2');
        v = v.replace(/(\d{3})(\d{1,2})$/, '$1-$2');

        return v;
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const filtros = {};
        if (cpf.trim()) filtros.cpf = cpf;
        if (crime.trim()) filtros.crime = crime;
        if (data) filtros.data = data;

        onFiltrar(filtros);
    };

    return (
        <form className="filtros-form" onSubmit={handleSubmit}>
            <div className="filtro-group">
                <label htmlFor="filtro_cpf" className="filtro-label">CPF da Vítima</label>
                <input
                    type="text"
                    className="filtro-input"
                    id="filtro_cpf"
                    name="cpf"
                    placeholder="000.000.000-00"
                    maxLength={14}
                    value={cpf}
                    onChange={(e) => setCpf(aplicarMascaraCPF(e.target.value))}
                />
            </div>

            <div className="filtro-group">
                <label htmlFor="filtro_crime" className="filtro-label">Tipo do Crime</label>
                <input
                    type="text"
                    className="filtro-input"
                    id="filtro_crime"
                    name="crime"
                    placeholder="Ex: Furto, Roubo..."
                    value={crime}
                    onChange={(e) => setCrime(e.target.value)}
                />
            </div>

            <div className="filtro-group">
                <label htmlFor="filtro_data" className="filtro-label">Data</label>
                <input
                    type="date"
                    className="filtro-input"
                    id="filtro_data"
                    name="data"
                    value={data}
                    onChange={(e) => setData(e.target.value)}
                />
            </div>

            <div className="filtro-acao">
                <button type="submit" className="btn-custom-red">
                    Filtrar
                </button>
            </div>
        </form>
    );
};

export default ListarOcorrenciasForm;