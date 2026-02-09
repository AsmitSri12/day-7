/* Schema tell db about the data format and its types */

const mongoose = require("mongoose")

/*schema is a structure which defines the format of data and its types in db*/
const noteSchema = new mongoose.Schema({
    title: String,
    description: String,
    totalpages: Number,
})

/*model is used to perform CRUD operations(like read, write, update or delete) in db*/

const noteModel = mongoose.model("notes", noteSchema)

module.exports = noteModel  