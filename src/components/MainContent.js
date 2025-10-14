import React from "react";
import "./MainContent.css"

import Card from "./Card";

export default function MainContent(){
    return(
    <div className="MainContent">
        
        <Card content="image3"/>
        <Card content="iframe"/>

        <Card content="image1"/>
        
        <Card content="image2"/>

        <Card/>
        <Card/>
        

        
        

    </div>
     


    );
}
