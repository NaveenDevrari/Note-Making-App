import ratelimit from "../config/upstach.js";

const rateLimiter =async (req, res, next) => {

    try{
        const {success} = await ratelimit.limit(req.ip);

        if(!success){
            return res.status(429).json({message:"Too many requests"});

        }
        next();

    }catch(error){

        console.error("Rate limiter error:", error);
        next(error); // Pass the error to the next middleware
    }



}

export default rateLimiter;
