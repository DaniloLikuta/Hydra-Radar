import "./Searchbar.css"
import "./UserInfo.css"
import perfilImage from "./img/Bird-Profile-Square.jpg"

export default function Searchbar(){
    return(
    <div className="Searchbar">

      <div className="Title">Dashboard</div>

      <input
          type="text"
          placeholder="Santa casa ..."
         
      />  
      <div className="UserInfo"> 

        <img className="imgPerfil" src={perfilImage}   alt="User avatar"></img>
        <div className="InfoContent">

        <h3 style={{ color: "#000d" }}>Danilo</h3>  
        <span>Admin</span>

        </div>
        
        
       </div>
      

    
      
    </div>
    
    )

};