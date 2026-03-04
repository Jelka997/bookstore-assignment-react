import React from "react";
import { getAllBooks, deleteBook } from "../services/bookService";
import { useState, useEffect } from "react";
import "../styles/book.scss";
import {useNavigate} from "react-router-dom";

const Books = () => {
    const [books, setBooks] = useState([]);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    async function loadBooks() {
        try {
            const data = await getAllBooks();
            setBooks(data);
            setError('');
        } catch (err) {
            setError("Error while loading books");
        }
    }

    async function deleteOneBook(id) {
        try {
            if (id) {
                await deleteBook(id);
                setError('');
                loadBooks();
            }
        } catch (err) {
            setError("Error while trying to delete book.");
        }
    }
    useEffect(() => { loadBooks(); }, []);

    return (
        <div className="container">
            {error && <p style={{ color: 'red' }}>{error}</p>}
            <table>
                <thead>
                    <tr>
                        <th>Title</th>
                        <th>ISBN</th>
                        <th>Year</th>
                        <th>Author</th>
                        <th>Publisher</th>
                        <th></th>
                        <th></th>
                    </tr>
                </thead>
                <tbody>
                    {books.map(book => (
                        <tr key={book.id}>
                            <td>{book.title}</td>
                            <td>{book.isbn}</td>
                            <td>{book.yearCount}</td>
                            <td>{book.authorFullName}</td>
                            <td>{book.publisherName}</td>
                            <td className="no-padding"><button type="button" className="delete-button" onClick={() => deleteOneBook(book.id)}>Delete</button></td>
                            <td className="no-padding"><button className="update-button" onClick={() => navigate(`/edit-book/${book.id}`)}>Edit</button></td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default Books;