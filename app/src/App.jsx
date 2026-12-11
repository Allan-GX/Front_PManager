import { useState } from 'react'
import './App.css'
import Login from './components/Login/Login'
import Home from './components/Home/Home'
import HomeAdmin from './components/Home/HomeAdmin'
import CadastrarOcorrencia from './components/CadastroOcorrecia/CadastrarOcorrencia'
import ListarOcorrencias from './components/ListaOcorrencias/ListarOcorrencias'
import ListarFichas from './components/ListaFichas/ListarFichas'
import EditarOcorrencia from './components/EdicaoOcorrencia/EditarOcorrencia'
import VerFichaCriminal from './components/FichaCriminal/VerFichaCriminal'

function App() {
    const [tela, setTela] = useState('login');
    const [usuario, setUsuario] = useState(null);
    const [ocorrenciaId, setOcorrenciaId] = useState(null);
    const [fichaCpf, setFichaCpf] = useState(null);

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

    const AbrirOcorrencia = (id) => {
        setOcorrenciaId(id);
        setTela('editar-ocorrencia')
    }

    const AbrirFicha = (cpf) => {
        setFichaCpf(cpf);
        setTela('ver-ficha')
    }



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

            {tela === 'ver-ocorrencias' && (
                <ListarOcorrencias
                    onVoltar={voltarParaInicio}
                    onEditar={AbrirOcorrencia}
                />
            )}

            {tela === 'editar-ocorrencia' && (
                <EditarOcorrencia
                    ocorrenciaId={ocorrenciaId}
                    onSalvo={() => setTela('ver-ocorrencias')}
                    onVoltar={() => setTela('ver-ocorrencias')}
                />
            )}

            {tela === 'fichas-criminais' && (
                <ListarFichas
                    onVoltar={voltarParaInicio}
                    onVerFicha={AbrirFicha}
                />
            )}

            {tela === 'ver-ficha' && (
                <VerFichaCriminal
                    fichaCpf={fichaCpf}
                    onVoltar={() => setTela('fichas-criminais')}
                    onVerOcorrencia={AbrirOcorrencia}
                />
            )}
        </>
    );
};

export default App
