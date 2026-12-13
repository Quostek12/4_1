'use strict';

const express = require('express');
const app = express();

// define endpoint for exercise 1 here
app.get('/math/circle/:r', (req, res) => {
//TODO1  
  let r = req.params.r
  let circumference = `${2*3.14*r}`
  let area =`${3.14*r^2}`
  res.json(
    {
      "area": area,
      "circumference": circumference
    }
  );
});

app.get('/math/rectangle/:width/:height', (req, res) => {
//TODO1  
  let rwidth = req.params.width
  let rheight = req.params.height
  let perimeter = `${2*(rwidth + rheight)}`
  let area =`${rwidth * rheight}`
  res.json(
    {
      "area": area,
      "perimeter": perimeter
    }
  );
});

//TODO3


const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});