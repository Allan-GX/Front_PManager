import LoginForm from './LoginForm';

const Login = ({ onLoginSuccess }) => {
    return (
        <div className="login-page-wrapper">
            <div className="top-bar">
                PManager
            </div>

            <main className="login-main">
                <div className="login-card">
                    <h2 className="login-title">PManager</h2>
                    <p className="login-subtitle">insira seus dados para entrar</p>

                    <LoginForm onLoginSuccess={onLoginSuccess} />
                </div>
            </main>

            <footer className="footer-bar">
                &copy; 2026 PManager. Todos os Direitos reservados a Miro Machado e Allan Gabryel.
            </footer>
        </div>
    );
};

export default Login;