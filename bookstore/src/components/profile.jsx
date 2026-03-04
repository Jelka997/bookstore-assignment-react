import React from "react";
import { useState, useEffect } from "react";
import { getUserProfile } from "../services/userService";

const Profile = () => {
    const [user, setUser] = useState(null);
    const [error, setError] = useState('');

    async function GetProfile() {
        try {
            const response = await getUserProfile();
            setUser(response);
            setError('');
        } catch (error) {
            setError("Error while trying to get user data.");
        }
    }
    useEffect(() => { GetProfile() }, []);

    return (
        <div>
            {error && <p style={{ color: 'red' }}>{error}</p>}
            {user ? (
                <div>
                    <p>Username: {user.username}</p>
                    <p>Email: {user.email}</p>
                </div>
            ) : (
                <p>Loading...</p>
            )}
        </div>
    )
}

export default Profile;