import { useEffect, useState } from "react";
import UserForm from "./components/UserForm";
import UserList from "./components/UserList";
import type { User } from "./types/user";
import {
  getUsers,
  createUser,
  updateUser,
  deleteUser,
} from "./services/userService";

function App() {
  const [users, setUsers] = useState<User[]>([]);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);

  const loadUsers = async () => {
    const res = await getUsers();
    setUsers(res.data);
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const handleSubmit = async (data: User) => {
    if (selectedUser) {
      await updateUser(selectedUser.id!, data);
      setSelectedUser(null);
    } else {
      await createUser(data);
    }
    loadUsers();
  };

  const handleDelete = async (id: number) => {
    await deleteUser(id);
    loadUsers();
  };

  return (
    <div style={{ padding: "20px" }}>
      <UserForm onSubmit={handleSubmit} selectedUser={selectedUser} />
      <hr />
      <UserList
        users={users}
        onEdit={setSelectedUser}
        onDelete={handleDelete}
      />
    </div>
  );
}

export default App;
