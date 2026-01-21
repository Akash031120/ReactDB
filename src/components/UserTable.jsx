import { Edit, Save, X, Trash2 } from 'lucide-react'
import { useState } from 'react'

const emptyUser = {
  name: "",
  age: "",
  email: "",
  address: "",
  streetNo: "",
  city: "",
  pincode: "",
  latitude: "",
  longitude: "",
  companyName: "",
  companyEmail: "",
  mobile: ""
}

const UserTable = ({ users, onDelete, onUpdate }) => {
  const [editingId, setEditingId] = useState(null)
  const [tempData, setTempData] = useState(emptyUser)

  const startEdit = (user) => {
    setEditingId(user.id)
    setTempData({ ...user })
  }

  const handleSave = () => {
    onUpdate(tempData)
    setEditingId(null)
  }

  const handleChange = (field, value) => {
    setTempData({ ...tempData, [field]: value })
  }

  const renderInput = (user, field) => (
    editingId === user.id
      ? <input value={tempData[field]} onChange={(e) => handleChange(field, e.target.value)} />
      : user[field]
  )

  return (
    <div className="table-wrapper">
      <table className="user-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Age</th>
            <th>Email</th>
            <th>Address</th>
            <th>Street No</th>
            <th>City</th>
            <th>Pincode</th>
            <th>Lat</th>
            <th>Long</th>
            <th>Company</th>
            <th>Company Email</th>
            <th>Mobile</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {users.map(user => (
            <tr key={user.id}>
              <td>{renderInput(user, "name")}</td>
              <td>{renderInput(user, "age")}</td>
              <td>{renderInput(user, "email")}</td>
              <td>{renderInput(user, "address")}</td>
              <td>{renderInput(user, "streetNo")}</td>
              <td>{renderInput(user, "city")}</td>
              <td>{renderInput(user, "pincode")}</td>
              <td>{renderInput(user, "latitude")}</td>
              <td>{renderInput(user, "longitude")}</td>
              <td>{renderInput(user, "companyName")}</td>
              <td>{renderInput(user, "companyEmail")}</td>
              <td>{renderInput(user, "mobile")}</td>

              <td className="actions">
                {editingId === user.id ? (
                  <>
                    <button className="btn-save" onClick={handleSave}>
                      <Save size={16} />
                    </button>
                    <button className="btn-cancel" onClick={() => setEditingId(null)}>
                      <X size={16} />
                    </button>
                  </>
                ) : (
                  <>
                    <button className="btn-edit" onClick={() => startEdit(user)}>
                      <Edit size={16} />
                    </button>
                    <button className="btn-delete" onClick={() => onDelete(user.id)}>
                      <Trash2 size={16} />
                    </button>
                  </>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default UserTable
