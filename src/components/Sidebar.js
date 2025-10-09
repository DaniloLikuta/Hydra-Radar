import React from "react";
import "./SidebarContent.css"

export default function Sidebar(){
    return(
    <div className="SidebarContent">
        <div className="TitleDiv">
            <h1>Teste SideBar</h1>
        </div>

        <div className="ToolbarContent">
            <button>Dashboard</button>
            <button>Alertas</button>
            <button>Sensores</button>
            
        </div>
        <div className="SettingsContent">
            Settings
        </div>
        
        

    </div>
     


    );
}
