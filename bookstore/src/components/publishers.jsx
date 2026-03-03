import React from "react";
import { getAllPublishers } from "../services/publisherService";
import { useState, useEffect } from "react";
import "../styles/publisher.scss";

const Publishers = () => {
    const [publishers, setPublishers] = useState([]);
    const [error, setError] = useState('');

    async function loadPublishers() {
        try {
            const data = await getAllPublishers();
            setPublishers(data);
            setError('');
        } catch (err) {
            setError("Error while loading publishers");
        }
    }

    useEffect(() => { loadPublishers(); }, []);

    return (
        <div className="container">
            {error && <p style={{ color: 'red' }}>{error}</p>}
            <table>
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Address</th>
                        <th>Website</th>
                    </tr>
                </thead>
                <tbody>
                    {publishers.map(publisher => (
                        <tr key={publisher.id}>
                            <td>{publisher.name}</td>
                            <td>{publisher.address}</td>
                            <td>{publisher.website}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default Publishers;