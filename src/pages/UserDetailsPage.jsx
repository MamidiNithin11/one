import React, { useEffect, useContext } from "react";
import { useParams, Link } from "react-router-dom";
import UserContext from "../context/UserContext";

export default function UserDetailsPage() {
  const { id } = useParams();
  const { selectedUser, fetchUserById, loading } = useContext(UserContext);

  useEffect(() => {
    fetchUserById(id);
  }, [id, fetchUserById]);

  if (loading)
    return (
      <div className="flex flex-col justify-center items-center h-screen space-y-4">
        <div className="w-16 h-16 rounded-full border-4 border-t-indigo-500 animate-spin"></div>
        <p className="text-gray-600 text-lg font-medium">Loading user details...</p>
      </div>
    );

  if (!selectedUser)
    return (
      <p className="text-center mt-20 text-lg text-red-500">
        User not found.
      </p>
    );

  return (
    <div className="min-h-screen bg-gradient-to-r from-indigo-50 via-purple-50 to-pink-50 p-4 sm:p-8 flex flex-col justify-center items-center">
    <h1 className="text-4xl sm:text-5xl font-extrabold mb-10 text-gray-800 text-center">
      User Details
    </h1>
  
    <div className="bg-white rounded-3xl shadow-2xl max-w-4xl w-full p-6 sm:p-10 space-y-8 transition-all duration-300">
      <Link
        to="/"
        className="text-indigo-500 font-medium hover:underline hover:text-indigo-600 transition-colors"
      >
        &larr; Back to Dashboard
      </Link>
  
      <div className="flex flex-col sm:flex-row items-center sm:items-start gap-8">
        <div className="relative">
          <img
            src={`https://ui-avatars.com/api/?name=${selectedUser.name}&background=random&size=128`}
            alt={selectedUser.name}
            className="w-32 h-32 sm:w-36 sm:h-36 rounded-full border-4 border-indigo-400 shadow-lg transition-transform hover:scale-105"
          />
          <div className="absolute -bottom-2 -right-2 w-6 h-6 bg-indigo-500 rounded-full border-2 border-white animate-pulse"></div>
        </div>
        <div className="text-center sm:text-left">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-800">{selectedUser.name}</h2>
          <p className="text-gray-500 mt-1">@{selectedUser.username}</p>
        </div>
      </div>
  
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {[
          { label: "Email", value: selectedUser.email, highlight: true },
          { label: "Phone", value: selectedUser.phone },
          { label: "Website", value: selectedUser.website },
          { label: "Company", value: selectedUser.company?.name },
          { label: "Address", value: `${selectedUser.address.street}, ${selectedUser.address.city}, ${selectedUser.address.zipcode}`, span: true },
        ].map((item, index) => (
          <div
            key={index}
            className={`p-5 rounded-2xl shadow-sm hover:shadow-lg transition-shadow bg-indigo-50 ${item.span ? 'sm:col-span-2 lg:col-span-3' : ''}`}
          >
            <p className="text-gray-600 font-medium mb-1">{item.label}</p>
            <p className={`${item.highlight ? 'text-indigo-600 font-semibold' : 'text-gray-800'}`}>{item.value}</p>
          </div>
        ))}
      </div>
    </div>
  </div>
  
  );
}
