import { app } from "./src/app.js";
import { connectDb } from "./src/config/db.js";

const port = process.env.PORT || 3000

const startServer = async () => {
    try {
        await connectDb()
        app.listen(port, ()=>{
            console.log(`Server is running at ${port}`);
            
        })
    } 
    
    catch (error) {
        console.error(error);

    }
}

startServer()