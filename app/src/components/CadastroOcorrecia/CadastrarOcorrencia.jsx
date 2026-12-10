import CadastrarOcorrenciaForm from './CadastrarOcorrenciaForm';

const CadastrarOcorrencia = ({ onVoltar, onOcorrenciaCriada }) => {
    return (
        <div className="page-wrapper">
            <div className="top-bar">
                <span>PManager</span>
                <button
                    type="button"
                    className="logout-btn"
                    onClick={onVoltar}
                >
                    Voltar
                </button>
            </div>

            <main className="cad-main">
                <div className="form-card">
                    <div className="form-header-center">
                        <h3 className="form-title">Cadastrar Ocorrência</h3>
                        <p className="form-subtitle">Preencha os dados abaixo para registrar a ocorrência no sistema.</p>
                    </div>

                    <CadastrarOcorrenciaForm onOcorrenciaCriada={onOcorrenciaCriada} />
                </div>
            </main>

            <footer className="footer-bar">
                &copy; 2026 PManager. Todos os Direitos reservados a Miro Machado e Allan Gabryel.
            </footer>
        </div>
    );
};

export default CadastrarOcorrencia;