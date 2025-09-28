import React, { useState } from 'react'
import './Paste.css'
import { useDispatch, useSelector} from 'react-redux'
import { removeFromPaste } from '../Features/Counter';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom'


export const Paste = () => {
  let [searchTerm , setSearchTerm] = useState('');
  let paste = useSelector((state)=>//store then features
    state.counter.counter
  ) || [];
   let filteredData = paste.filter((paste)=>
    paste.title.toLowerCase().includes(searchTerm.toLowerCase())
  )
  let dispatch = useDispatch();
  function deletebtn(id){
    dispatch(removeFromPaste(id));
  }

  // navigation
  let nav = useNavigate();
 function editbtn(val){
  nav(`/?pasteId=${val._id}`)

 }

 function viewbtn(val){
  nav(`/paste/${val._id}`)
 }
  return (
    <div>
    <div className='paste'>
     <input type="text" placeholder='search here' value={searchTerm} onChange={(e)=>setSearchTerm(e.target.value)}/>
     <div>
      { filteredData.length>0 &&
      filteredData.map((val,indx)=>{
        return(
          <div key={indx} className='holder'>
            <div>
             <b>{val.title}</b>
             </div>
             <div>
             {val.content}
             </div>
             <div className='btns'>
        <button className='btn' onClick={()=>editbtn(val)} >
          Edit
        </button>
        <button className='btn' onClick={()=>viewbtn(val)}>View</button>
        <button className='btn' onClick={()=>deletebtn(val)}>Delete</button>
        <button className='btn' onClick={()=>{navigator.clipboard.writeText(val.content)
          toast.success("copied to clip board")}}>
            Copy
       </button>
        <button className='btn'>Share</button>
       
      </div>
      {val.createdAt}
          </div>
        )
      })}
      
     </div>
    </div>
    </div>
  )
}
