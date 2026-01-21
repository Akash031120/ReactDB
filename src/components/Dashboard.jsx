import { useEffect, useState } from 'react'
import { fetchUsers } from '../Sevices/userService'
import UserTable from '../components/UserTable'

const Dashboard = () => {
  const [users, setUsers] = useState([])

  useEffect(() => {
    fetch('http://localhost:5000/api/users')
    .then(res => res.json())
    .then(data => setUsers(data)); 
    fetchUsers().then(setUsers);   
  }, [])

  const handleDelete = (id) => {
    setUsers(users.filter(user => user.id !== id))
    
  }

  const handleUpdate = (updatedUser) => {
    setUsers(users.map(u => u.id === updatedUser.id ? updatedUser : u))
    alert("User updated successfully!")
  }

  return (
    <div className="dashboard-container">
      <h1>User Management</h1>
      <UserTable
        users={users}
        onDelete={handleDelete}
        onUpdate={handleUpdate}
      />
    </div>
  )
}

export default Dashboard
