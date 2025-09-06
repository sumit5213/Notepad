import React, { useState } from "react";


function NotepadPage( {user, handleLogout }) {
    const [note, setNote] = useState("");
     

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-6">
      <div className="bg-white w-full max-w-2xl p-6 rounded-2xl shadow-lg">
        <h2 className="text-2xl font-bold mb-4">Notepad</h2>
        <textarea
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Start writing your notes here..."
          className="w-full h-64 p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        <div className="flex justify-between mt-4">
          {/* <p className="text-sm text-gray-600">Logged in as: {user.email}</p> */}
          <button
            onClick={handleLogout}
            className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}

export default NotepadPage
