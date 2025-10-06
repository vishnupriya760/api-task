import axios from 'axios'
import { Button } from 'bootstrap'
import React, { useEffect } from 'react'
import { useState } from 'react'

import { useNavigate } from 'react-router-dom'

const crud = () => {
  let[user,setUser]=useState()
  let navigate=useNavigate();

  function getAllApi(){
    axios.get('http://92.205.109.210:8116/item/getall')
    .then(res=>{
    console.log(res);
  setUser(res.data.data)
console.log(user);
      }
      )
    }
        function deleteUser(id){
     console.log(id);
       axios.post(`http://92.205.109.210:8116/item/deletebyId/${id}`)
           alert('deleted user successfully')
        
          getAllApi()
  }
  useEffect(()=>{
    getAllApi()
  },[])

  function EditUser(userdetails){
    console.log(userdetails);
    
navigate('/Userform',{state:{userdetails}})
  }
  return (
   <div>
      <button onClick={()=>navigate('/Userform')}>Add new</button>
      {user && user.map(res=> (
        <div className='card'>
        <p>{res.name} 
        </p>
        <p>{res.price}</p>
       <p>{res.quantity}</p>

       
       <p>{res.image}</p>
       <p>{res.userId}</p>
      <button onClick={()=>deleteUser(res.Id)}>delete</button>
      <button onClick={()=>EditUser(res)}>Edit</button>

       
         </div>
         
      ))}
    </div>
  )
}

export default crud