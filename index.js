import connectDB from './dataBase/db.js'
import dotenv from 'dotenv'
import { app } from './app.js';

dotenv.config({
  path: "./.env",
});

connectDB()
  .then(()=>{
    app.listen(process.env.MONGO_URL || 3000 , () => {
      console.log(`servver is running, ${process.env.MONGO_URL}` );
    })
  })
  .catch((error) => {
    console.log("server is failed")
  })
