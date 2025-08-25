const app = require('express')(); 
const express = require('express');
const PORT = 8080; 


app.use(express.json());

// Sample dino data (acts like a database for now)
let dinos = [
    { id: 1, name: "T-Rex", diet: "Carnivore", size: "12m", period: "Late Cretaceous" },
    { id: 2, name: "Triceratops", diet: "Herbivore", size: "9m", period: "Late Cretaceous" }
];


app.get("/dinos", (req, res) =>
     res.json(dinos));

app.get("/dinos/:id", (req, res) => {
    res.json(dinos.find(d => d.id == req.params.id));
});

app.post("/dinos", (req, res) => {
    const dino = { id: dinos.length + 1, ...req.body };
    dinos.push(dino);
    res.json(dino);
});

app.put("/dinos/:id", (req, res) => {
    let dino = dinos.find(d => d.id == req.params.id);
    Object.assign(dino, req.body);
    res.json(dino);
});

app.delete("/dinos/:id", (req, res) => {
    dinos = dinos.filter(d => d.id != req.params.id);
    res.json({ message: "Deleted" });
});

app.listen(PORT, () => console.log(`http://localhost:${PORT}`));