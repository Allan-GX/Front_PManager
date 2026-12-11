const OpcoesAdmin = ({ onVoltar, onSelecionarOpcao }) => {
    return (
        <div className="opcoes-admin-page">
            <div className="top-bar">
                <span>PManager</span>
                <button type="button" className="nav-btn" onClick={onVoltar}>
                    Voltar
                </button>
            </div>

            <div className="opcoes-admin-wrapper">
                <div className="opcoes-admin-card">
                    <h2 className="opcoes-admin-title">Acessos de Administrador</h2>
                    <p className="opcoes-admin-subtitle">
                        Selecione a ação administrativa que deseja realizar
                    </p>

                    <div className="opcoes-admin-menu">
                        <button
                            type="button"
                            className="btn-opcao-admin"
                            onClick={() => onSelecionarOpcao("cad-policial")}
                        >
                            Cadastrar Novo Policial
                        </button>

                        <button
                            type="button"
                            className="btn-opcao-admin"
                            onClick={() => onSelecionarOpcao("ver-perfis")}
                        >
                            Ver Perfis
                        </button>

                        <button
                            type="button"
                            className="btn-opcao-admin"
                            onClick={() => onSelecionarOpcao("editar-parametros")}
                        >
                            Editar Parametros
                        </button>
                    </div>
                </div>
            </div>

            <div className="footer-bar">
                &copy; 2026 PManager. Todos os Direitos reservados a Miro Machado e Allan Gabryel.
            </div>
        </div>
    );
};

export default OpcoesAdmin;