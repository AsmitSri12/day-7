/* 
-server run/start krta hai
-database se connect krta hai
    -cluster- storage + processing
    -database- storing data

    database is stored in cluster
*/
require("dotenv").config()
const app  =require("./src/app")
const connectToDb = require("./src/config/database")

connectToDb();

app.listen(3000, () => {
    console.log("Server is running on port 3000")
}) 