import React from "react";
import { useState } from "react"; 

import Sidebar from "../components/Sidebar";
import MainContent from "../components/MainContent";
import Searchbar from "../components/Searchbar";

export default function Dashboard(){

    return (
        <>
        
        <Sidebar/>
        <div style={{display:'flex', flexDirection:'column'}}>
            <Searchbar/>
            <MainContent/>
            
        </div>
            

        
        
        </>
    )
};