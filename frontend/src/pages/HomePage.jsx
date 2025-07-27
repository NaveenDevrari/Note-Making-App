import Navbar from '../componenets/Navbar.jsx';
import React, {  useEffect, useState } from 'react';
import RateLimitedUI from '../componenets/RateLimitedUI.jsx';
import api from '../lib/axios.js';
import { toast } from 'react-hot-toast';
import NoteCard from '../componenets/NoteCard.jsx';
import NoteNotFound from '../componenets/NoteNotFound.jsx';


const HomePage = () => {

  const[isRatelimited, setIsRatelimited] = useState(false);
   const [notes,setNotes] =useState([]);
   const[loading,setLoading] = useState(true);

    useEffect(()=>{
        const fetchNotes = async () =>{
            try{
                const res=await api.get('/notes');
                console.log(res.data);
                setNotes(res.data);
                setIsRatelimited(false);
                
            }catch(error){
                console.log('Error fetching notes:');
                console.log(error);
                // Check if the error is due to rate limiting
                // Assuming the backend sends a 429 status code for rate limiting
                if(error.response?.status ===429){
                    setIsRatelimited(true);
                }else{
                    toast.error("failed to Load notes")
                }
                
            }finally{
                setLoading(false);
            }
        };

        fetchNotes();

    },[]);
  return (
    <div className="min-h-screen">
        <Navbar />

        {isRatelimited && <RateLimitedUI />}

        <div className="max-w-9xl mx-auto p-4 mt-6">
            {loading && <div className="text-center text-success text-3xl py-16">Loading Notes....</div>}

            {notes.length === 0 && !isRatelimited && <NoteNotFound />}

            {notes.length > 0 && !isRatelimited && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3  gap-6">
                    {notes.map((note) =>(
                        <NoteCard key={note._id} note={note} setNotes={setNotes} />


                    
                   ))}
                </div>


            )};
                
            



        </div>
      
    </div>
  )
}

export default HomePage