import { createSlice } from '@reduxjs/toolkit'
import toast,  { Toaster } from 'react-hot-toast';

const initialState = {
    counter : localStorage.getItem("pastes") ? JSON.parse(localStorage.getItem("pastes")) : []
}

export const counterSlice = createSlice({
  name: 'counter',
  initialState,
  reducers: {
    addPaste: (state , action) => {
      const paste = action.payload
      state.counter.push(paste);
      localStorage.setItem("pastes" , JSON.stringify(state.counter));
      toast("Paste created Succesfully");
    },
    updatePaste: (state , action) => {
       const paste = action.payload
       const index = state.counter.findIndex((item)=>
        item._id == paste._id
      )
    if(index>=0){
      state.counter[index] = paste
      localStorage.setItem("pastes",JSON.stringify(state.counter));
      toast("Paste updated");
    }
      
    },
    resetAllPaste: (state,action) => {
      state.counter = [];
      localStorage.removeItem("pastes");
      toast("All Paste Deleted");
      
    },
    removeFromPaste: (state, action) => {
      const paste = action.payload;
      let index = state.counter.findIndex((item)=>
        item._id == paste._id
      )
      if(index >= 0){
      state.counter.splice(index , 1);
      localStorage.setItem("pastes",JSON.stringify(state.counter));
      toast("Paste deleted");

      }
      
    },
  },
})


export const { addPaste, updatePaste, removeFromPaste,resetAllPaste } = counterSlice.actions

export default counterSlice.reducer





