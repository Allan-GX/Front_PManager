import { useState } from 'react';
import axios from 'axios';

const LoginForm = ({ onLoginSuccess }) => {
    const [cpf, setCpf] = useState('');
    const [senha, setSenha] = useState('');

    const aplicarMascaraCPF = (valor) => {
        let v = valor.replace(/\D/g, '');
        if (v.length > 11) v = v.slice(0, 11);

        v = v.replace(/(\d{3})(\d)/, '$1.$2');
        v = v.replace(/(\d{3})(\d)/, '$1.$2');
        v = v.replace(/(\d{3})(\d{1,2})$/, '$1-$2');

        return v;
    };

    const fazerLogin = async (e) => {
        e.preventDefault();

        const requestAPI = await axios.post(
            'http://localhost:5000/api/login',
            {
                cpf: cpf,
                senha: senha
            },
            { withCredentials: true }
        );

        setCpf('');
        setSenha('');

        if (onLoginSuccess) {
            onLoginSuccess(requestAPI.data);
        }
    };

    return (
        <form className="login-form" onSubmit={fazerLogin}>
            <div className="form-group">
                <label htmlFor="cpf" className="form-label">CPF</label>
                <input
                    type="text"
                    className="form-input"
                    id="cpf"
                    name="cpf"
                    placeholder="000.000.000-00"
                    maxLength={14}
                    value={cpf}
                    onChange={(e) => setCpf(aplicarMascaraCPF(e.target.value))}
                    required
                />
            </div>

            <div className="form-group">
                <label htmlFor="senha" className="form-label">Senha</label>
                <input
                    type="password"
                    className="form-input"
                    id="senha"
                    name="senha"
                    placeholder="Digite sua senha"
                    value={senha}
                    onChange={(e) => setSenha(e.target.value)}
                    required
                />
            </div>

            <button type="submit" className="btn-submit">Entrar</button>
        </form>
    );
};

export default LoginForm;