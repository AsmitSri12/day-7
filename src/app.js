const express = require("express")
const noteModel = require("./models/notes.model.js")

const app = express();

app.use(express.json())

app.post("/notes", async (req, res) => {
    const {title, description, totalpages} = req.body   

    const note = await noteModel.create({
        title, description, totalpages
    })

    res.status(201).json({
        message: "Notes saved successfully",
        note
    })
})


module.exports = app;