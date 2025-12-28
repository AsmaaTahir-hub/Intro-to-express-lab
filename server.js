
const express = require('express');
const path = require('path');


const app = express();


app.use(express.static("public"));

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "views", "index.html"));
});

app.get("/about", (req, res) => {
  res.sendFile(path.join(__dirname, "views", "about.html"));
});

app.get("/test", (req,re) =>{
    res.send("<p>Success!</p>");
});

app.listen(3000, () => {
  console.log('Listening on port 3000')
});