import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import { Loader } from 'lucide-react';
import api from '../lib/axios.js';
import { Link } from 'react-router-dom';
import { ArrowLeftIcon, Trash2Icon } from 'lucide-react';

const NodeDetailPage = () => {

   const [note,setNotes] =useState(null);
   const [loading,setLoading] = useState(true);
   const [saving,setSaving] = useState(false);


   const navigate = useNavigate()

   const {id} = useParams();


   useEffect(() => { 
          
        const fetchNote = async () => {

          try{
            const res=await api.get(`/notes/${id}`);
            setNotes(res.data);
          }catch(error){
            console.log("Error in fetching note detail", error);
            toast.error("failed to Load note");
          } finally{
            setLoading(false);
          }
        };
        fetchNote();
   }, [id]);

   const handleDelete = async () =>{
    if( !window.confirm("Are you sure you want to delete this note?")) return;

    try{
      await api.delete(`/notes/${id}`);
      toast.success("Note deleted successfully");
      navigate('/');  
    }catch(error){
      console.log("Error deleting note", error);
      toast.error("Failed to delete note");

    }


   };
   const handleSave=async () =>{
    if(!window.confirm("Are you sure you want to save changes?")) return;

    if(!note.title.trim() || !note.content.trim()){
      toast.error("Title and content cannot be empty");
      return;
    }
    setSaving(true);
    try{
        await api.put(`/notes/${id}`,note)
        toast.success("Note updated successfully");
        navigate('/');
    }catch(error){
        console.log("Error saving note", error);
        toast.error("Failed to save note");

    }finally{
        setSaving(false);
    }

   };


   if(loading){
    return (
      <div className="min-h-screen bg-base-200 flex items-center justify-center">
        <Loader className="animate-spin size-10" />
      </div>
    );
   }
   
   

  return (
    <div className="min-h-screen bg-base-200">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto ">
         <div className="flex items-center justify-between">
          <Link to="/" className="btn btn-ghost">
              <ArrowLeftIcon className="h-5 w-5" />
              Back to Notes
            </Link>
            <button onClick={handleDelete} className="btn btn-error btn-outline">
              <Trash2Icon className="h-5 w-5" />
              Delete Note
            </button>

         </div>

         <div className="card bg-base-100 my-4">
          <div className="card-body">
            <div className="form-control mb-4">
              <label className="label">
                  <span className="label-text">Title</span>
                </label>
                <input
                  type="text"
                  placeholder="Note title"
                  className="input input-bordered"
                  value={note.title}
                  onChange={(e) => setNotes({ ...note, title: e.target.value })}
                />
            </div>

            <div className="form-control mb-4">
                <label className="label">
                  <span className="label-text">Content</span>
                </label>
                <textarea
                  placeholder="Write your note here..."
                  className="textarea textarea-bordered h-32"
                  value={note.content}
                  onChange={(e) => setNotes({ ...note, content: e.target.value })}
                />
              </div>

              <div className="card-actions justify-end">
                <button className="btn btn-success" disabled={saving} onClick={handleSave}>
                  {saving ? "Saving..." : "Save Changes"}
                </button>
              </div>

          </div>
         </div>
        </div>
      </div>
    </div>
  )
}

export default NodeDetailPage
