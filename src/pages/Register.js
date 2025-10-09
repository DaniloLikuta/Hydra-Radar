import Form from "../components/RegisterForm"
export default function Register(){

    return(
       <div className="PanelLogin">
       
                   {/* Logo space*/}
                  
                   <div className="Logo-container">
                       <img src="/logoBlueGradient.svg" alt="Logo RDA"/>
                   </div>
                   <p>Crie uma conta:</p>
                   
                  <Form/>
                  
               
               </div>

    );
}