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
import JustificarFalta from './components/Faltas/JustificarFalta'
import OpcoesAdmin from './components/OpcoesAdmin/OpcoesAdmin'
import CadastrarPolicial from './components/OpcoesAdmin/CadastrarPolicial'
import EditarParametros from './components/OpcoesAdmin/EditarParametros'
import ListarPerfis from './components/OpcoesAdmin/ListarPerfis'
import AtualizarPolicial from './components/OpcoesAdmin/AtualizarPolicial'

function App() {
    const [tela, setTela] = useState('login');
    const [usuario, setUsuario] = useState(null);
    const [ocorrenciaId, setOcorrenciaId] = useState(null);
    const [perfilId, setPerfilId] = useState(null);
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

            {tela === 'justificar-falta' && (
                <JustificarFalta
                    onVoltar={voltarParaInicio}
                    onEnviado={voltarParaInicio}
                />
            )}

            {tela === 'hub-admin' && (
                <OpcoesAdmin
                    onVoltar={voltarParaInicio}
                    onSelecionarOpcao={setTela}
                />
            )}

            {tela === 'cad-policial' && (
                <CadastrarPolicial
                    onVoltar={() => setTela('hub-admin')}
                    onCadastrado={() => setTela('hub-admin')}
                />
            )}

            {tela === 'editar-parametros' && (
                <EditarParametros
                    onVoltar={() => setTela('hub-admin')}
                />
            )}

            {tela === 'ver-perfis' && (
                <ListarPerfis
                    onVoltar={() => setTela('hub-admin')}
                    onVerPerfil={(id) => {
                        setPerfilId(id);
                        setTela('upd-policial');
                    }}
                />
            )}

            {tela === 'upd-policial' && (
                <AtualizarPolicial
                    perfilId={perfilId}
                    onVoltar={() => setTela('ver-perfis')}
                    onSalvo={() => setTela('ver-perfis')}
                />
            )}
        </>
    );
};

export default App
