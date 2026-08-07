import { useState } from "react"
import axios from "axios"
import { toast } from "react-toastify"

function AddUser(){

    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [phone, setPhone] = useState('')
    const [companyName, setCompanyName] = useState('')

    const handleAddUser = async ()=>{
        const newUser = {
            name: name,
            email: email,
            phone: phone,
            company: { name: companyName }
        }
        try{
            const response = await axios.post('https://jsonplaceholder.typicode.com/users', newUser)
            console.log(response.data)
            toast.success('User added successfully!')
            setName('')
            setEmail('')
            setPhone('')
            setCompanyName('')
        }
        catch(err){
            console.log(err)
            toast.error('Failed to add user')
        }
    }

    return(
        <div className="modal" id="addUserModal" tabIndex="-1">
            <div className="modal-dialog">
                <div className="modal-content">
                    <div className="modal-header">
                        <h5 className="modal-title">Add User</h5>
                        <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                    
                    </div>
                    <div className="modal-body">
                        <div className="mb-3">
                            <label className="form-label">Name</label>
                            <input type="text" className="form-control"
                                value={name} onChange={(e)=>setName(e.target.value)} />
                        </div>
                        <div className="mb-3">
                            <label className="form-label">Email</label>
                            <input type="email" className="form-control"
                                value={email} onChange={(e)=>setEmail(e.target.value)} />
                        </div>
                        <div className="mb-3">
                            <label className="form-label">Phone</label>
                            <input type="text" className="form-control"
                                value={phone} onChange={(e)=>setPhone(e.target.value)} />
                        </div>
                        <div className="mb-3">
                            <label className="form-label">Company Name</label>
                            <input type="text" className="form-control"
                                value={companyName} onChange={(e)=>setCompanyName(e.target.value)} />
                        </div>
                    </div>
                    <div className="modal-footer">
                        <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                        <button type="button" className="btn btn-primary" data-bs-dismiss="modal" onClick={handleAddUser}>Save</button>
                        
                    </div>
                </div>
            </div>
        </div>
    )
}

export default AddUser