import React from "react";
import { Link } from "react-router-dom";
import "../styles/header.scss";

const Header = () => {
    return(
        <div>
            <header>
                <h1>Bookstore</h1>
                <nav>
                    <Link to="/publishers" className="link">Publishers</Link>
                    <Link to="/books" className="link">Books</Link>
                    <Link to="/bookForm" className="link">Create book</Link>
                </nav>
            </header>
        </div>
    );
};

export default Header;