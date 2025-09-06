import React, { useState } from "react";
import { getFirestore, setDoc, doc } from "firebase/firestore"
import { initializeApp } from "firebase/app";
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut } from "firebase/auth";
import { useNavigate } from "react-router-dom"


const firebaseConfig = {
    apiKey: "AIzaSyAhy8ohEcBtC5WatopektGyoItsRPcY6XQ",
    authDomain: "note-pad-35634.firebaseapp.com",
    projectId: "note-pad-35634",
    storageBucket: "note-pad-35634.firebasestorage.app",
    messagingSenderId: "1039754479299",
    appId: "1:1039754479299:web:8d46eec66eb75bd42e0476",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);




function Authentication() {
    const navigate = useNavigate()

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [user, setUser] = useState(null);
    const [isSignUp, setIsSignUp] = useState(false);
    const [error, setError] = useState("");

    const handleAuth = async () => {
        try {
            setError("");
            if (isSignUp) {
                const res = await createUserWithEmailAndPassword(auth, email, password);
                const user = res.user;
                setUser(res.user);

                await setDoc(doc(db, "users", user.uid), {
                    email: user.email,
                    createdAt: new Date()
                })

                navigate("/notepad" ) 
            } else {
                const res = await signInWithEmailAndPassword(auth, email, password);
                setUser(res.user);
                navigate("/notepad")
            }
        } catch (err) {
            setError(err.message);
        }
    };


     const handleLogout = async () => {
        await signOut(auth);
        setUser(null);
        navigate("/")
    };

    if (user) {
        return <Notepad user={user} handleLogout={handleLogout} />;
    }

    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-100">
            <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md">
                <h2 className="text-2xl font-bold mb-6 text-center">
                    {isSignUp ? "Sign Up" : "Sign In"}
                </h2>
                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full p-3 mb-4 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full p-3 mb-4 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
                {error && <p className="text-red-500 text-sm mb-4">{error}</p>}
                <button
                    onClick={handleAuth}
                    className="w-full py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
                >
                    {isSignUp ? "Sign Up" : "Sign In"}
                </button>
                <p className="mt-4 text-sm text-center">
                    {isSignUp ? "Already have an account?" : "Don't have an account?"}
                    <button
                        onClick={() => setIsSignUp(!isSignUp)}
                        className="ml-2 text-blue-500 hover:underline"
                    >
                        {isSignUp ? "Sign In" : "Sign Up"}
                    </button>
                </p>
            </div>
        </div>
    );
}

export default Authentication
