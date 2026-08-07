import axios from "axios"

const baseUrl = 'https://jsonplaceholder.typicode.com/users'

export const getAllUsers = () => async (dispatch)=>{
    try{
        const response = await axios.get(baseUrl)
        dispatch({
            type: 'GET_ALL_USERS',
            payload: response.data
        })
    }
    catch(err){
        console.log(err)
    }
}