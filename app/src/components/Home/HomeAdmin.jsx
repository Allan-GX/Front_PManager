import axios from 'axios';
import MenuBotoes from '../Home/MenuBotoes';

const HomeAdmin = ({ onLogout, onSelecionarOpcao }) => {
    const desconectar = async () => {
        await axios.post('http://127.0.0.1:5000/api/logout', {}, { withCredentials: true });

        if (onLogout) {
            onLogout();
        }
    };

    return (
        <div className="page-wrapper">
            <div className="top-bar">
                <span>PManager</span>
                <button
                    type="button"
                    className="logout-btn"
                    onClick={desconectar}
                >
                    Desconectar
                </button>
            </div>

            <main className="home-main">
                <div className="home-card">
                    <h2 className="home-title">PManager</h2>
                    <p className="home-subtitle">Selecione a opção desejada</p>

                    <MenuBotoes
                        onSelecionarOpcao={onSelecionarOpcao}
                        isAdmin={true}
                    />
                </div>
            </main>

            <footer className="footer-bar">
                &copy; 2026 PManager. Todos os Direitos reservados a Miro Machado e Allan Gabryel.
            </footer>
        </div>
    );
};

export default HomeAdmin;