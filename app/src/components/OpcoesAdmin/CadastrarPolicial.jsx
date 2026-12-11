import { useEffect, useState } from "react";
import axios from "axios";
import CadastrarPolicialForm from "./CadastrarPolicialForm";

const CadastrarPolicial = ({ onVoltar, onCadastrado }) => {
    const [cargos, setCargos] = useState([]);
    const [cidades, setCidades] = useState([]);

    useEffect(() => {
        const buscarDados = async () => {
            const requestAPI = await axios.get("http://localhost:5000/api/admin/cad_policial", {
                withCredentials: true
            });
            setCargos(requestAPI.data.cargos || []);
            setCidades(requestAPI.data.cidades || []);
        };

        buscarDados();
    }, []);

    const cadastrarPolicial = async (dadosPolicial) => {
        const requestAPI = await axios.post(
            "http://localhost:5000/api/admin/cad_policial",
            dadosPolicial,
            {
                withCredentials: true
            }
        );

        if (requestAPI.data.sucesso) {
            alert("Policial cadastrado com sucesso!");
            onCadastrado();
        } else {
            alert("Não foi possível cadastrar o policial. Verifique os dados informados.");
        }
    };

    return (
        <div className="cad-policial-page">
            <div className="top-bar">
                <span>PManager</span>
                <button type="button" className="nav-btn" onClick={onVoltar}>
                    Voltar
                </button>
            </div>

            <div className="cad-policial-wrapper">
                <div className="cad-policial-card">
                    <h3 className="cad-policial-title">Cadastrar Novo Policial</h3>
                    <p className="cad-policial-subtitle">
                        Insira as credenciais e dados para criar um novo perfil de acesso.
                    </p>

                    <CadastrarPolicialForm
                        cargos={cargos}
                        cidades={cidades}
                        onCadastrar={cadastrarPolicial}
                    />
                </div>
            </div>

            <div className="footer-bar">
                &copy; 2026 PManager. Todos os Direitos reservados a Miro Machado e Allan Gabryel.
            </div>
        </div>
    );
};

export default CadastrarPolicial;