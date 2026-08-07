import { useEffect, useState } from "react"
import axios from "axios"
import { useDispatch, useSelector } from "react-redux"
import { toast } from "react-toastify"
import { getAllUsers } from "../actions/UserAction"
import AddUser from "./AddUser"

function UserList(){

    const reduxUsers = useSelector(state=>state.userSlice.users)
    const dispatch = useDispatch()

    const [users, setUsers] = useState([])

    useEffect(()=>{
        dispatch(getAllUsers())
    },[])

    useEffect(()=>{
        setUsers(reduxUsers)
    },[reduxUsers])

    const onDelete = async (id)=>{
        try{
            await axios.delete(`https://jsonplaceholder.typicode.com/users/${id}`)
            setUsers(users.filter(u=>u.id !== id))
            toast.success('User deleted')
        }
        catch(err){
            console.log(err)
            toast.error('Failed to delete user')
        }
    }

    return(
        <div className="container mt-4">
            <div className="d-flex justify-content-between align-items-center">
                <h2>User List</h2>
                <button className="btn btn-primary" data-bs-toggle="modal" data-bs-target="#addUserModal">
                    Add User
                </button>
            </div>

            <table className="table table-bordered mt-3">
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Phone</th>
                        <th>Company Name</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                {
                    users.map((u, index)=>(
                        <tr key={index}>
                            <td>{u.name}</td>
                            <td>{u.email}</td>
                            <td>{u.phone}</td>
                            <td>{u.company?.name}</td>
                            <td>
                                <button className="btn btn-danger btn-sm" onClick={()=>onDelete(u.id)}>
                                   Delete  <i className="bi bi-trash"></i>
                                </button>
                            </td>
                        </tr>
                    ))
                }
                </tbody>
            </table>

            <AddUser />
        </div>
    )
}

export default UserList