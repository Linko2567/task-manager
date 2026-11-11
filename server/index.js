require('dotenv').config();
const express = require('express');
const tasksRouter = require('./routes/tasks');

const app = express();
app.use(express.json());
app.use('/tasks', tasksRouter);

app.listen(process.env.PORT, () =>
  console.log(`API: http://localhost:${process.env.PORT}`)
);
