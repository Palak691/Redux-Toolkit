import React, { useState} from 'react'
import './ViewPaste.css'
import { useSelector  } from 'react-redux'
import { useParams, useSearchParams } from 'react-router-dom';


export const ViewPaste = () => {
  const {id} = useParams();

   let allPaste = useSelector((state)=> state.counter.counter);
    let paste = allPaste.filter((paste)=>
      paste._id == id
    )[0]

  if (!paste) {
    return <h2>Paste not found</h2>;
  }

  return (
    <div>
     <div className='viewPaste'>
      <div className='title'>
      <input type="text" value={paste.title}  onChange={(e)=>setTitle(e.target.value)} disabled placeholder='write title here' />
       <button >Create Paste</button>
       </div>
       <textarea className='content'value={paste.content}  onChange={(e)=>setContent(e.target.value)} disabled  name="" id="" placeholder='write content here...' cols={100} rows={38} >
      
       </textarea>
    </div>
    </div>
  )
}
