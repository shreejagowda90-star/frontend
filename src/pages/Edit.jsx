import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import React, { useEffect, useState } from 'react'
import { Button, FormControl, InputLabel, MenuItem, Paper,Select,TextField } from '@mui/material'
import { useNavigate, useParams } from 'react-router-dom'
import axios from 'axios'
import { host } from '../components/Api'
import { toast } from 'react-toastify'

export default function Edit() {
    const navigate=useNavigate()
    const{id}=useParams()
    const [formData,setformData]=useState({
         Title:'',
         Amount:'',
         Category:'',

    })
    useEffect(()=>{
    const singleData=async()=>{
        try{
      //  const{id}=useParams();
       const res=await axios.get(`${host}/singleView/${id}`)
       if(res.data.success){
        setformData(res.data.data);
       }

        } catch(error){
            console.log(error);

        }
    };
    singleData()
},[id]);
  

     const handleSubmit=async()=>{
      try{
            // const{id}=useParams()
         const res=await axios.put(`${host}/update/${id}`,formData);
        //  console.log(res)
        if(res.data.success){
          toast.success(res.data.message)
      
      } 
      navigate('/')
    }catch(error){
       
        console.log(error);

      }
           
     }

  return (
    <div>
        <Box>
            <Typography sx={{textAlign:"center"}}>Edit My Expense</Typography>
        </Box>
        <Box>
            <Paper>
                <TextField id="outlined-basic" label="Expense Title" variant="outlined" fullWidth  sx={{mb:2}}
                onChange={(e)=>setformData({...formData,Title:e.target.value})}
                value={formData.Title}
                />
         <TextField type="Number" id="outlined-basic" label="Expense Amount" variant="outlined" 
         fullWidth sx={{mb:2}}
               onChange={(e)=>setformData({...formData,Amount:e.target.value})}
                value={formData.Amount}
                />
 
      <FormControl fullWidth sx={{mb:2}}>
        <InputLabel id="demo-simple-select-label">Category</InputLabel>
        <Select
          labelId="demo-simple-select-label"
          id="demo-simple-select"
          label="Category"
           onChange={(e)=>setformData({...formData,Category:e.target.value})}
                value={formData.Category}
        >
          <MenuItem value='Food'>Food</MenuItem>
          <MenuItem value='Transport'>Transport</MenuItem>
          <MenuItem value='Other'>Other</MenuItem>
        </Select>
      </FormControl>
      <Button variant="contained" fullWidth sx={{mb:2}} onClick={handleSubmit}>Submit</Button>
      <Button variant="contained" fullWidth sx={{mb:2}} onClick={()=>navigate('/')}>Return to Expenses</Button>
  

            </Paper>
        </Box>
    </div>
  )
}
