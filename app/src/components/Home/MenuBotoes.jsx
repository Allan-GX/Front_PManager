const MenuBotoes = ({ onSelecionarOpcao, isAdmin }) => {
    const handleClick = (rota) => {
        if (onSelecionarOpcao) {
            onSelecionarOpcao(rota);
        }
    };

    return (
        <div className="menu-options">
            <button
                type="button"
                className="btn-menu-option"
                onClick={() => handleClick('cadastrar-ocorrencia')}
            >
                Cadastrar Ocorrência
            </button>
            <button
                type="button"
                className="btn-menu-option"
                onClick={() => handleClick('ver-ocorrencias')}
            >
                Ver Ocorrências
            </button>
            <button
                type="button"
                className="btn-menu-option"
                onClick={() => handleClick('fichas-criminais')}
            >
                Consultar Ficha Criminal
            </button>
            <button
                type="button"
                className="btn-menu-option"
                onClick={() => handleClick('justificar-falta')}
            >
                Justificar Falta
            </button>

            {isAdmin && (
                <button
                    type="button"
                    className="btn-menu-admin"
                    onClick={() => handleClick('hub-admin')}
                >
                    Acessos de Administrador
                </button>
            )}
        </div>
    );
};

export default MenuBotoes;