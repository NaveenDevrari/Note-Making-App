import express from 'express';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { connectDB } from './config/db.js';
import notesRoutes from './routes/notesRoutes.js';
import rateLimiter from './middleware/rateLimiter.js';
import cors from 'cors';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// ✅ Load environment variables
dotenv.config({ path: path.resolve(__dirname, '../.env') });

// ✅ Confirm MONGO_URI is loaded
console.log("MONGO_URI from .env:", process.env.MONGO_URI);


//middelware 
const app = express();

app.use(cors(
 {
  origin:"http://localhost:5173", // Allow requests from this origin
 }

));


app.use(express.json()); // Middleware to parse JSON bodies
app.use(rateLimiter);

app.use((req,res,next)=>{
  console.log(`Req method i s${req.method} & Req URL is ${req.url}`)
  next();
});


app.use(express.json());
app.use('/api/notes', notesRoutes);

// ✅ Connect to MongoDB
connectDB().then(()=>{
    const PORT = process.env.PORT || 5001;
    app.listen(PORT, () => {
       console.log(`🚀 Server running on port ${PORT}`);
    });

})



