import { useState } from "react";

const CadastrarPolicialForm = ({ cargos, cidades, onCadastrar }) => {
    const [nomeCompleto, setNomeCompleto] = useState("");
    const [cpf, setCpf] = useState("");
    const [dataNascimento, setDataNascimento] = useState("");
    const [sexo, setSexo] = useState("");
    const [cargo, setCargo] = useState("");
    const [cidade, setCidade] = useState("");
    const [senhaProvisoria, setSenhaProvisoria] = useState("");

    const aplicarMascaraCPF = (valor) => {
        let v = valor.replace(/\D/g, "");
        if (v.length > 11) v = v.slice(0, 11);

        v = v.replace(/(\d{3})(\d)/, "$1.$2");
        v = v.replace(/(\d{3})(\d)/, "$1.$2");
        v = v.replace(/(\d{3})(\d{1,2})$/, "$1-$2");

        return v;
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        onCadastrar({
            nome_completo: nomeCompleto,
            cpf,
            data_nascimento: dataNascimento,
            sexo,
            cargo,
            cidade,
            senha_provisoria: senhaProvisoria
        });
    };

    return (
        <form onSubmit={handleSubmit}>
            <div className="section-title">Dados Pessoais</div>

            <div className="cad-policial-group">
                <label htmlFor="nome_completo" className="cad-policial-label">Nome Completo</label>
                <input
                    type="text"
                    id="nome_completo"
                    name="nome_completo"
                    className="cad-policial-input"
                    placeholder="Digite o nome completo"
                    value={nomeCompleto}
                    onChange={(e) => setNomeCompleto(e.target.value)}
                    required
                />
            </div>

            <div className="cad-policial-group">
                <label htmlFor="cpf" className="cad-policial-label">CPF</label>
                <input
                    type="text"
                    id="cpf"
                    name="cpf"
                    className="cad-policial-input"
                    placeholder="000.000.000-00"
                    maxLength={14}
                    value={cpf}
                    onChange={(e) => setCpf(aplicarMascaraCPF(e.target.value))}
                    required
                />
            </div>

            <div className="cad-policial-group">
                <label htmlFor="data_nascimento" className="cad-policial-label">Data de Nascimento</label>
                <input
                    type="date"
                    id="data_nascimento"
                    name="data_nascimento"
                    className="cad-policial-input"
                    value={dataNascimento}
                    onChange={(e) => setDataNascimento(e.target.value)}
                    required
                />
            </div>

            <div className="cad-policial-group">
                <label htmlFor="sexo" className="cad-policial-label">Sexo</label>
                <select
                    id="sexo"
                    name="sexo"
                    className="cad-policial-input"
                    value={sexo}
                    onChange={(e) => setSexo(e.target.value)}
                    required
                >
                    <option value="" disabled>Selecione uma opção</option>
                    <option value="Masculino">Masculino</option>
                    <option value="Feminino">Feminino</option>
                    <option value="Outro">Outro</option>
                </select>
            </div>

            <div className="section-title">Atribuições &amp; Acesso</div>

            <div className="cad-policial-grid">
                <div className="cad-policial-group">
                    <label htmlFor="cargo" className="cad-policial-label">Cargo Atual</label>
                    <input
                        type="text"
                        id="cargo"
                        name="cargo"
                        list="lista_cargos"
                        className="cad-policial-input"
                        placeholder="Ex: Soldado, Cabo, Tenente..."
                        value={cargo}
                        onChange={(e) => setCargo(e.target.value)}
                        autoComplete="off"
                        required
                    />
                    <datalist id="lista_cargos">
                        {cargos.map((item) => (
                            <option key={item.id} value={item.nome}>
                                {item.nome}
                            </option>
                        ))}
                    </datalist>
                    <div className="cad-policial-hint">
                        Comece a digitar para ver as sugestões de cargos já cadastrados.
                    </div>
                </div>

                <div className="cad-policial-group">
                    <label htmlFor="cidade" className="cad-policial-label">Cidade de Atuação</label>
                    <input
                        type="text"
                        id="cidade"
                        name="cidade"
                        list="lista_cidades"
                        className="cad-policial-input"
                        placeholder="Ex: Fortaleza, Sobral, Juazeiro do Norte..."
                        value={cidade}
                        onChange={(e) => setCidade(e.target.value)}
                        autoComplete="off"
                        required
                    />
                    <datalist id="lista_cidades">
                        {cidades.map((item) => (
                            <option key={item.id} value={item.nome}>
                                {item.nome}
                            </option>
                        ))}
                    </datalist>
                    <div className="cad-policial-hint">
                        Digite a cidade onde o oficial atua.
                    </div>
                </div>
            </div>

            <div className="cad-policial-group">
                <label htmlFor="senha_provisoria" className="cad-policial-label">Senha Provisória</label>
                <input
                    type="password"
                    id="senha_provisoria"
                    name="senha_provisoria"
                    className="cad-policial-input"
                    placeholder="Digite uma senha provisória"
                    value={senhaProvisoria}
                    onChange={(e) => setSenhaProvisoria(e.target.value)}
                    required
                />
                <div className="cad-policial-hint">
                    O oficial usará esta senha no primeiro acesso ao sistema.
                </div>
            </div>

            <button type="submit" className="btn-cad-policial">
                Cadastrar Policial
            </button>
        </form>
    );
};

export default CadastrarPolicialForm;