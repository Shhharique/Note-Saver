import { createSlice } from '@reduxjs/toolkit'
import toast from 'react-hot-toast'


// let parsedpastes = [];
// try{
  
  // parsedpastes =
// }
// catch(e)
// {
//   console.error("Invalid JSON in localStorage",e);
//   localStorage.removeItem('pastes');
// }
const initialState = {
  // pastes : parsedpastes,
   pastes : localStorage.getItem('pastes')
  ? JSON.parse(localStorage.getItem('pastes'))
  : []
}

export const pasteSlice = createSlice({
  name: 'paste',
  initialState,
  reducers: {
    addToPastes: (state, action) => {
      const paste = action.payload

      //validate for empty content or title
      if(!paste.title?.trim() || !paste.value?.trim())
      {
        toast.error("Title or content cannot be empty")
        return
      }
      state.pastes.push(paste)
      localStorage.setItem("pastes", JSON.stringify(state.pastes))
      toast.success('Note created successfully')
    },
    updateToPastes: (state, action) => {
      const paste = action.payload
      const index = state.pastes.findIndex((item) =>
      (item._id === paste._id)
      )

      if(index >= 0)
      {
        state.pastes[index] = paste;
        localStorage.setItem("pastes", JSON.stringify(state.pastes))
        toast.success("Note Upadated Successfully")
      }
    },
    resetAllPastes: (state, action) => {
      state.pastes = [];
      localStorage.removeItem('pastes')
    },
    removeFromPastes: (state, action) => {
      const pasteId = action.payload;

      console.log(pasteId)
      const index = state.pastes.findIndex((item) => 
      item._id === pasteId);

      if(index >= 0)
      {
        state.pastes.splice(index, 1)
        localStorage.setItem("pastes", JSON.stringify(state.pastes))
        toast.success("Notes Removed Succcessfully")
      }
      
    },
  },
})

// Action creators are generated for each case reducer function
export const { addToPastes, updateToPastes, resetAllPastes, removeFromPastes } = pasteSlice.actions

export default pasteSlice.reducer
