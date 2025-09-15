import React from "react";

export default function UserCard({ user }) {
  const { avatar, name, email, phone, role } = user;

  return (
    <div className="max-w-sm mx-auto bg-white border rounded-lg shadow-md p-4 text-center border-black">
    <div className="mb-4">
      <img
        src={avatar || `https://ui-avatars.com/api/?name=${name}&background=random&size=128`}
        alt={name}
        className="w-20 h-20 rounded-full border-2 border-indigo-500 mx-auto"
      />
    </div>
    <h2 className="text-xl font-bold text-gray-800">{name}</h2>
    <p className="text-gray-600 mt-1">{email}</p>
    <p className="text-gray-500 mt-1">{phone}</p>
    {role && (
      <span className="inline-block mt-2 px-3 py-1 text-sm font-medium text-white bg-indigo-500 rounded-full">
        {role}
      </span>
    )}
    <div className="mt-4 flex justify-center gap-2">
      <button className="px-4 py-1 bg-green-500 text-white rounded hover:bg-green-600 transition">
        Message
      </button>
      <button className="px-4 py-1 bg-blue-500 text-white rounded hover:bg-blue-600 transition">
        Profile
      </button>
    </div>
  </div>
  
  );
}
