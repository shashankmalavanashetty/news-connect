import React from "react";
import { Link } from "react-router-dom";
import "../styles/navbar.css";

function Navbar() {
    return (
        <nav
            style={{
                backgroundColor: "#2563EB",
                color: "white",
                padding: "15px"
            }}
        >
            <h2>📰 NewsTrack</h2>
        </nav>
    );
}


export default Navbar;