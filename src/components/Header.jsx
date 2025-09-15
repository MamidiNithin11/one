import React from "react";
import { Link } from "react-router-dom";

export default function Header() {
  return (
    <div className="bg-white shadow-md rounded-lg p-4 text-center flex justify-between border border-b-5 border-b  border-b-black">
    <Link to='/'>
    <h1 className="text-2xl font-bold text-gray-800 ">User Dashboard</h1>
    </Link>
      <Link
        to="/"
        className="px-4 py-2 bg-blue-600 text-white font-medium rounded hover:bg-blue-700 transition"
      >
        + Add New User
      </Link>
    </div>
  );
}

