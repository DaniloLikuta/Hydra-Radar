import { useState } from "react"; 
import "./LoginForm.css";

export default function LoginForm(){

    // estados para controlar os inputs
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [name, setName]= useState("");
    

    // função chamada ao enviar o formulário
    const handleSubmit = (e) => {
        e.preventDefault(); // evita recarregar a página
        console.log("Email:", email);
        console.log("Senha:", password);
        // aqui você pode chamar uma API ou lógica de autenticação
    };

    return(
        <form  onSubmit={handleSubmit}  className="LoginForm">
        <input
        type="text"
        id="name"
        value={name}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Nome"
        required
        />

        {/*<label htmlFor="email">Email</label>*/}
        <input
        type="email"
        id="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Email"
        required
        />

        {/*<label htmlFor="password">Senha</label>*/}
        <input
        type="password"
        id="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="Senha"
        required
        />
          <input
        type="password"
        id="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="Repita sua senha"
        required
        />


        <button type="submit">CRIAR CONTA</button>


        </form>

    );
}