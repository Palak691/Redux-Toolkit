import React, { useState , useEffect } from 'react'
import './Home.css'
import { useSearchParams  } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux'; 
import { updatePaste , addPaste } from '../Features/Counter';


export const Home = () => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [searchParams , setSearchParams] = useSearchParams();
  let pastId = searchParams.get('pasteId');
  
  const dispatch = useDispatch();

  function createMyPaste(){
    const paste = {
      title : title,
      content : content,
      _id : pastId || Date.now().toString(36),
      createdAt:new Date().toISOString(),

    }
    console.log(paste)

    if(pastId){
      dispatch(updatePaste(paste))

    }else{
      dispatch(addPaste(paste))
    }
    setContent('');
    setTitle('');
    setSearchParams('');
    
  }

  let allPaste = useSelector((state)=> state.counter.counter )
  useEffect(()=>{
  if(pastId){
    const paste = allPaste.find((p)=>
      p._id === pastId
    );
    setTitle(paste.title);
    setContent(paste.content)
  }

 },[pastId])
  return (
    <div className='home'>
      <div className='title'>
      <input type="text" value={title} onChange = {(e)=>setTitle(e.target.value)}placeholder='write title here' />
       <button onClick={createMyPaste} >
        {pastId ?  "Update Paste" : "Create Paste"}
       </button>
       </div>
       <textarea className='content'value={content} onChange = {(e)=>setContent(e.target.value)} name="" id="" placeholder='write content here...' cols={100} rows={38} >
      
       </textarea>
    </div>
  )
}
