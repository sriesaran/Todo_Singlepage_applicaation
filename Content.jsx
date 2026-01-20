import React from 'react'
import { useState } from 'react'
import Shop from './shop.jsx'
import { FaTrash } from "react-icons/fa6";
import { FaEdit } from "react-icons/fa";
import { FaSave } from "react-icons/fa";
import { IoMdAddCircle } from "react-icons/io";



const Content = () => {
  let [items,setItems]=useState([
    {id:1,label:"Htmland Css",checked:true},
    {id:2,label:"JavaScript",checked:true},
    {id:3,label:"React",checked:false},
    {id:4,label:"Node Js",checked:false},
  ]);

  let [newItem,setNewItem]=useState('');
  let[isEditing,setIsEditing]=useState(false);
  let[CurrentEleId,setCurrentEleId]=useState(null)

    let handleAddorSaveItem=()=>{
      if(isEditing){
        let newListItems = items.map((item)=>{
          return item.id  === CurrentEleId ? {...item,label:newItem} : item
        })
        setItems(newListItems)
        setCurrentEleId(null)
        setNewItem("")
        setIsEditing(false)


      }
      else{
        setItems([...items,{id:items.length+1,label:newItem,checked:false}])
        setNewItem('')
  }}
  let handleUpdate = (id)=>{
    let listItem = items.find(item => item.id === id);
    setNewItem(listItem.label)
    
    setIsEditing(true)
    setCurrentEleId(id)
  }
  let handleChecked=(id)=>{
    let newListItems = items.map((item)=>{return item.id===id ?{...item,checked:!item.checked }:item})
  setItems(newListItems);
  }

  
  let handleDelete=(id)=>{
    let newItems = items.filter((item)=>item.id !== id).map((item,index)=>{
      return {...item, id: index +1};
    })
    
    setItems(newItems);
  }

  return (
    <main>
      {/* <Shop/>  */}
      <div>
        <input
         type="text"
          value={newItem} 
          placeholder="Add new item" 
          onChange={(e)=>{setNewItem(e.target.value) }}
          />
        <button onClick={handleAddorSaveItem}>{isEditing ? <FaSave color="orange"/> : <IoMdAddCircle color="blue"/>}</button>
      </div>
      <ul>
        {items.map((item)=>{
          return(
            <li key={item.id} className='item'>
              <input type="checkbox" checked={item.checked } onChange={()=>handleChecked(item.id)}></input>
              <label>{item.label}</label>
              <FaEdit id="edit"role="button" tabIndex={0} onClick={()=>handleUpdate(item.id)}/>


              <FaTrash id="delete" role="button" tabIndex={0} onClick={()=>{handleDelete(item.id)}}/>
            </li>
          )

        })}
      </ul>
    </main>
  )
}

export default Content;
