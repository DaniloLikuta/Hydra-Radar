import React from "react";
import { useState } from "react"; 

import Sidebar from "../components/Sidebar";
import MainContent from "../components/MainContent";

export default function Dashboard(){

    return (
        <>
        
        <Sidebar/>
        <div> Spacing </div>
        <MainContent/>
        </>
    )
};