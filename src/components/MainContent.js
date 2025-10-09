import React from "react";
import "./MainContent.css"

import Card from "./Card";

export default function MainContent(){
    return(
    <div className="MainContent">
        
        <Card content="image"/>
        <Card content="iframe"/>

        <Card content="image"/>
        <Card/>

        <Card/>
        <Card/>
        

        
        

    </div>
     


    );
}
