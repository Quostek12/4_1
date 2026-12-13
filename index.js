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
app.get('/math/power/:base/:exponent', (req, res) => {
//TODO1  
  let base = req.params.base
  let exponent = req.params.exponent
  let isRoot = req.query.root

  let result = `${Math.pow(base, exponent)}`
  res.json(
    isRoot ? 
    {
      "result": result,
      "root": `${Math.pow(result, 1/exponent)}`
    } :
    {
      "result": result
    }
  );
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});