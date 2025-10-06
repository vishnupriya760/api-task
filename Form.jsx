import axios from 'axios';
import React, {  useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom';
const Bookform = () => {

  let navigate=useNavigate()
    let[value,setValue]=useState(
    {
      name:'',
      price:'',
      quantity:'',
      image:''
     

  }
  )
  let [isEdit,setIsEdit]=useState(false)
  let location =useLocation()

  let editableuser=location.state?.userdetails

  useEffect(()=>{
    if (editableuser){
      setIsEdit(true)
      console.log(editableuser);
      setValue(editableuser)
      
    }

    // console.log(editableBook);
    

  },[])
 
  

  function getuserdetails(e){
    setValue({...value,[e.target.name]:e.target.value})
    console.log(value); 
  }
  function togetuserdetails(e){
    e.preventDefault()
    console.log(value);
 
    if(isEdit){
       axios.post(` http://92.205.109.210:8116/item/update/6830531a228ad4c0a14edd4f/update/${editableuser.userId}`,
        {title:value.name,price:value.quantity,genre:value.image})
    .then(
      alert('user updated  sucessfully')
     
    )
    .catch(error=>
    {
      console.log(error); 
    }
    ) 
     setIsEdit(false)

    }else{
         axios.post('http://92.205.109.210:8116/item/create',value)
    .then(
      alert('user created sucessfully')
    )
    .catch(error=>
    {
      console.log(error); 
    }
    ) 
    }

    navigate('/Crud')
  }
  return (
    <div>

          <form on onSubmit={togetuserdetails}>
          <input placeholder='name' name="name"onChange={getuserdetails} value={value.name}></input><br></br><br></br>
          <input placeholder='price' name="price"onChange={getuserdetails} value={value.price}></input><br></br><br></br>
          <input placeholder='quantity' name='quantity'onChange={getuserdetails} value={value.quantity}></input><br></br><br></br>
           <input placeholder='image' name='image'onChange={getuserdetails} value={value.image}></input>
         
<button>{isEdit ? 'Update' :'create'}</button>
</form>
</div>


  )}


export default Bookform
