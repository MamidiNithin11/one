import React, { useState, useEffect, useCallback } from "react";
import { HashRouter as Router, Routes, Route } from "react-router-dom";
import UserContext from "./context/UserContext";
import { getUsers, getUserById } from "./api/userService";
import DashboardPage from "./pages/DashboardPage";
import UserDetailsPage from "./pages/UserDetailsPage";
import Header from './components/Header'
export default function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedUser, setSelectedUser] = useState(null);

  const fetchAllUsers = useCallback(async () => {
    setLoading(true);
    try {
      const data = await getUsers();
      setUsers(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchUserById = useCallback(async (id) => {
    setLoading(true);
    try {
      const user = await getUserById(id);
      setSelectedUser(user);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAllUsers();
  }, [fetchAllUsers]);

  return (
    <>
     <UserContext.Provider value={{ users, loading, selectedUser, fetchAllUsers, fetchUserById }}>
      <Router>
       <Header/>
        <Routes>
          <Route path="/" element={<DashboardPage />} />
          <Route path="/user/:id" element={<UserDetailsPage />} />
        </Routes>
      </Router>
    </UserContext.Provider>
    </>
    
  );
}