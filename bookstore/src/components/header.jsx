import React, { useContext } from "react";
import { Link } from "react-router-dom";
import "../styles/header.scss";
import UserContext from "./userContext";
import LogoutButton from './logout';


const Header = () => {
    const { user } = useContext(UserContext);

    return (
        <div>
            <header>
                <h1>Bookstore</h1>
                <nav>
                    {!user && (
                        <>
                            <Link to="/login" className="link">Login</Link>
                            <Link to="/publishers" className="link">Publishers</Link>
                            <Link to="/books" className="link">Books</Link>
                        </>)}
                    {user && (
                        <>
                            <Link to="/publishers" className="link">Publishers</Link>
                            <Link to="/books" className="link">Books</Link>
                            <Link to="/bookForm" className="link">Create book</Link>
                            <Link to="/profile" className="link">Profile</Link>
                            <LogoutButton />
                        </>
                    )}
                </nav>
            </header>
        </div>
    );
};

export default Header;