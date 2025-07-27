import Note from '../models/Note.js';
import mongoose from 'mongoose';

//get controller

export async function  getAllNotes (req,res) {
    try{
        const notes =await Note.find().sort({ createdAt: -1 }); // Sort by creation date, newest first
        res.status(200).json(notes);

    }catch(error){
        console.log("error in getAll controller",error.message);
          res.status(500).json({message: "internal server error"});

    }
}; 

//getById controller

export async function getNoteById (req,res){

    try{
        const note= await Note.findById(req.params.id)
        if (!note) {
            return res.status(404).json({ message: "Note not found" });
        }
        res.status(200).json(note);

    }catch(error){
        console.log("error in getById  controller",error.message);
          res.status(500).json({message: "internal server error"});


    }
}

//create controller
export async function  createNote (req,res) {
     try{
        const {title,content}=req.body
        const note=new Note({title,content});
      const savedNote=  await note.save();
        res.status(201).json(savedNote)
     }catch(error){
        console.log("error in createNote controller",error.message);
          res.status(500).json({message: "internal server error"});

     }
     
};

//update controller

export async function  updateNote  (req,res) {
    try{
        const { id } = req.params;
        const{title,content}=req.body;
        const existingNote = await Note.findById(id);
    if (!existingNote) {
      return res.status(404).json({ message: "Note not found" });
    }
       const updatedNote= await Note.findByIdAndUpdate(req.params.id,{title,content});
       if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid note ID format" });
    }
        res.status(200).json({updatedNote})

    }catch(error){
        console.log("error in updateNote controller",error.message);
          res.status(500).json({message: "internal server error"});

    }
    
};



//delete controller


export function  deleteNote  (req,res) {
    try{
        const {id}=req.params;
        if (!mongoose.Types.ObjectId.isValid(id)){
            return res.status(400).json({message:"Invalid note ID format"});
        }
      const deleteNote=  Note.findByIdAndDelete(id)
        .then(()=>{
            res.status(200).json({message:"Note deleted successfully"});
        })

    }catch(error){
        console.log("error in deleteNote controller",error.message);
        res.status(500).json({mesage:"internal server error"})
    }
};
