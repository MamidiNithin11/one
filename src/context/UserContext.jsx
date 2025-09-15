import React from "react";

const UserContext = React.createContext({
  users: [],
  loading: true,
  selectedUser: null,
  fetchAllUsers: () => {},
  fetchUserById: () => {},
});

export default UserContext;
