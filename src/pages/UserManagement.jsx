import React, { useEffect, useState, useMemo } from "react";
import CreateUserModal from "../components/CreateUserModal";
import { useDispatch, useSelector } from "react-redux";
import { fetchUsers } from "../store/usersSlice";

const UserManagement = () => {
  const dispatch = useDispatch();
  const [showModal, setShowModal] = useState(false);
  const { users, loading: usersLoading, error: usersError } = useSelector((state) => state.users);
  const { user: authUser, token } = useSelector((state) => state.auth);

  // Fetch users when component mounts (token will be available)
  useEffect(() => {
    if (token) {
      dispatch(fetchUsers());
    }
  }, [dispatch, token]);

  // Filter out current user from the list
  const filteredUsers = useMemo(() => {
    if (!users || users.length === 0) return [];
    if (!authUser || !authUser.id) return users;
    
    return users.filter((user) => user.id !== authUser.id);
  }, [users, authUser]);

  // Helper function to get role name
  const getRoleName = (roles) => {
    if (!roles || !Array.isArray(roles) || roles.length === 0) return "N/A";
    const role = roles[0];
    if (typeof role === 'object' && role.name) return role.name;
    // Map numeric values to role names
    if (role === 1 || (typeof role === 'object' && role.id === 1)) return "Admin";
    if (role === 2 || (typeof role === 'object' && role.id === 2)) return "Sales Agent";
    if (role === 3 || (typeof role === 'object' && role.id === 3)) return "Accountant";
    return "N/A";
  };

  // Helper function to get permission names
  const getPermissionNames = (permissions) => {
    if (!permissions || !Array.isArray(permissions) || permissions.length === 0) return "N/A";
    return permissions.map((perm) => {
      if (typeof perm === 'object' && perm.name) return perm.name;
      // Map numeric values to permission names
      if (perm === 1 || (typeof perm === 'object' && perm.id === 1)) return "View only";
      if (perm === 2 || (typeof perm === 'object' && perm.id === 2)) return "View & Edit";
      return "N/A";
    }).join(", ");
  };

  return (
    <>
      <div className="flex justify-between mb-4">
        <h1 className="text-2xl font-bold">User Management</h1>
        <button 
          onClick={() => setShowModal(true)} 
          className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition"
        >
          Add User
        </button>
      </div>

      {usersLoading ? (
        <div className="bg-white rounded-lg shadow p-8 text-center">
          <p className="text-gray-500">Loading users...</p>
        </div>
      ) : usersError ? (
        <div className="bg-red-50 border border-red-200 rounded-lg shadow p-8 text-center">
          <p className="text-red-600">{usersError}</p>
        </div>
      ) : filteredUsers.length === 0 ? (
        <div className="bg-white rounded-lg shadow p-8 text-center">
          <p className="text-gray-500">No users found.</p>
        </div>
      ) : (
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr className="border-b">
                <th className="p-4 text-left text-sm font-semibold text-gray-700">Name</th>
                <th className="p-4 text-left text-sm font-semibold text-gray-700">Email</th>
                <th className="p-4 text-left text-sm font-semibold text-gray-700">Role</th>
                <th className="p-4 text-left text-sm font-semibold text-gray-700">Permissions</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map((u) => (
                <tr key={u.id} className="border-b hover:bg-gray-50 transition">
                  <td className="p-4 text-sm text-gray-900">{u.name || "N/A"}</td>
                  <td className="p-4 text-sm text-gray-600">{u.email || "N/A"}</td>
                  <td className="p-4 text-sm text-gray-700">{getRoleName(u.roles)}</td>
                  <td className="p-4 text-sm text-gray-700">{getPermissionNames(u.permissions)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {showModal && <CreateUserModal onClose={() => setShowModal(false)} />}
    </>
  );
};
export default UserManagement;
