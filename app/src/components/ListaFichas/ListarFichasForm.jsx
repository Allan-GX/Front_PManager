import { useState } from 'react';

const ListarFichasForm = ({ onBuscar }) => {
    const [cpf, setCpf] = useState('');
    const [nome, setNome] = useState('');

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
        if (cpf) filtros.cpf = cpf;
        if (nome.trim()) filtros.nome = nome.trim();

        onBuscar(filtros);
    };

    return (
        <form className="filtros-ficha-form" onSubmit={handleSubmit}>
            <div className="filtro-group">
                <label htmlFor="busca_cpf" className="filtro-label">CPF</label>
                <input
                    type="text"
                    className="filtro-input"
                    id="busca_cpf"
                    name="cpf"
                    placeholder="000.000.000-00"
                    maxLength={14}
                    value={cpf}
                    onChange={(e) => setCpf(aplicarMascaraCPF(e.target.value))}
                />
            </div>

            <div className="filtro-group">
                <label htmlFor="busca_nome" className="filtro-label">Ou Nome Completo</label>
                <input
                    type="text"
                    className="filtro-input"
                    id="busca_nome"
                    name="nome"
                    placeholder="Digite o nome..."
                    value={nome}
                    onChange={(e) => setNome(e.target.value)}
                />
            </div>

            <div className="filtro-acao">
                <button type="submit" className="btn-custom-red">
                    Buscar
                </button>
            </div>
        </form>
    );
};

export default ListarFichasForm;