import RegisterButton from "./RegisterButton"
import LoginForm from "./LoginForm"

export default function PanelLogin(){

    return(
        <div className="PanelLogin">

            {/* Logo space*/}
           
            <div className="Logo-container">
                <img src="/logoBlueGradient.svg" alt="Logo RDA"/>
            </div>
            <p>olá, faça login para continuar</p>
            <LoginForm/>
            <RegisterButton/>
        
        </div>
    )
}
