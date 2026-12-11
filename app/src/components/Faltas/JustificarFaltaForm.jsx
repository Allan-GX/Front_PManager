import { useState } from "react";

const JustificarFaltaForm = ({ onEnviar }) => {
    const [dataInicio, setDataInicio] = useState("");
    const [dataFim, setDataFim] = useState("");
    const [arquivo, setArquivo] = useState(null);

    const handleDataInicioChange = (valor) => {
        setDataInicio(valor);
        if (valor && dataFim && dataFim < valor) {
            setDataFim(valor);
        }
    };

    const handleArquivoChange = (e) => {
        if (e.target.files && e.target.files.length > 0) {
            setArquivo(e.target.files[0]);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (dataInicio && dataFim && dataFim < dataInicio) {
            alert("A data de fim não pode ser anterior à data de início.");
            return;
        }

        const formData = new FormData();
        formData.append("data_inicio", dataInicio);
        formData.append("data_fim", dataFim);
        formData.append("arquivo_comprovante", arquivo);

        onEnviar(formData);
    };

    return (
        <form onSubmit={handleSubmit}>
            <div className="section-title">Período da Ausência</div>
            <div className="periodo-grid">
                <div className="form-group">
                    <label htmlFor="data_inicio" className="falta-label">Data de Início</label>
                    <input
                        type="date"
                        id="data_inicio"
                        name="data_inicio"
                        className="falta-input"
                        value={dataInicio}
                        onChange={(e) => handleDataInicioChange(e.target.value)}
                        required
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="data_fim" className="falta-label">Data de Fim</label>
                    <input
                        type="date"
                        id="data_fim"
                        name="data_fim"
                        className="falta-input"
                        min={dataInicio || undefined}
                        value={dataFim}
                        onChange={(e) => setDataFim(e.target.value)}
                        required
                    />
                </div>
            </div>

            <div className="section-title">Comprovação</div>
            <div className="form-group">
                <label className="falta-label">Anexar Documento / Atestado</label>
                <div className={`upload-dropzone ${arquivo ? "upload-dropzone-selecionado" : ""}`}>
                    <button
                        type="button"
                        className={arquivo ? "btn-upload-ok" : "btn-custom-red"}
                    >
                        {arquivo ? "Arquivo Selecionado" : "Procurar"}
                    </button>
                    <div className={arquivo ? "upload-subtext-ok" : "upload-subtext"}>
                        {arquivo ? arquivo.name : "ou arraste o arquivo até aqui"}
                    </div>
                    <input
                        type="file"
                        id="arquivo_comprovante"
                        name="arquivo_comprovante"
                        onChange={handleArquivoChange}
                        required
                    />
                </div>
            </div>

            <button type="submit" className="btn-custom-red btn-enviar-falta">
                Enviar
            </button>
        </form>
    );
};

export default JustificarFaltaForm;