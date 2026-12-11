import axios from "axios";
import JustificarFaltaForm from "./JustificarFaltaForm";

const JustificarFalta = ({ onVoltar, onEnviado }) => {
    const enviarJustificativa = async (formData) => {
        const requestAPI = await axios.post(
            "http://localhost:5000/api/cad_falta",
            formData,
            {
                withCredentials: true
            }
        );

        if (requestAPI.data.sucess) {
            alert("Justificativa de falta enviada com sucesso!");
            onEnviado();
        } else {
            alert("Não foi possível enviar a justificativa. Verifique o arquivo e as datas.");
        }
    };

    return (
        <div className="falta-page">
            <div className="top-bar">
                <span>PManager</span>
                <button type="button" className="nav-btn" onClick={onVoltar}>
                    Voltar
                </button>
            </div>

            <div className="falta-wrapper">
                <div className="falta-card">
                    <h3 className="falta-title">Justificar Falta</h3>
                    <p className="falta-subtitle">
                        Preencha o período e envie o documento comprovatório.
                    </p>

                    <JustificarFaltaForm onEnviar={enviarJustificativa} />
                </div>
            </div>

            <div className="footer-bar">
                &copy; 2026 PManager. Todos os Direitos reservados a Miro Machado e Allan Gabryel.
            </div>
        </div>
    );
};

export default JustificarFalta;