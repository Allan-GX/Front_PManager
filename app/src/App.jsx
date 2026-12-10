import { useState } from 'react'
import './App.css'
import Login from './components/Login/Login'
import Home from './components/Home/Home'
import HomeAdmin from './components/Home/HomeAdmin'
import CadastrarOcorrencia from './components/CadastroOcorrecia/CadastrarOcorrencia'

function App() {
const [tela, setTela] = useState('login');
    const [usuario, setUsuario] = useState(null);

    const handleLoginSuccess = (dadosUsuario) => {
        setUsuario(dadosUsuario.user);

        if (dadosUsuario.user.admin) {
            setTela('admin');
        } else {
            setTela('home');
        }
    };

    const handleLogout = () => {
        setUsuario(null);
        setTela('login');
    };

    const voltarParaInicio = () => {
        if (usuario && usuario.admin) {
            setTela('admin');
        } else {
            setTela('home');
        }
    };

    return (
        <>
            {tela === 'login' && (
                <Login onLoginSuccess={handleLoginSuccess} />
            )}

            {tela === 'home' && (
                <Home
                    usuario={usuario}
                    onLogout={handleLogout}
                    onSelecionarOpcao={setTela}
                />
            )}

            {tela === 'admin' && (
                <HomeAdmin
                    usuario={usuario}
                    onLogout={handleLogout}
                    onSelecionarOpcao={setTela}
                />
            )}

            {tela === 'cadastrar-ocorrencia' && (
                <CadastrarOcorrencia
                    onVoltar={voltarParaInicio}
                    onOcorrenciaCriada={voltarParaInicio}
                />
            )}
        </>
    );
};

export default App
