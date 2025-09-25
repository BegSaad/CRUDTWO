const express = require('express')
const app = express()
const port = 3000

app.use(function (req, res, next) {
    console.log("middle ware runing there can be multiple middle ware");
    next()
})
app.set('view engine', 'ejs');
app.get('/', (req, res) => {
  res.render('index',{Axom:"saad"})
})


app.get('/profile', (req, res) => {
  res.send('Hello World! from profile')
})
app.get('/profile/:username', (req, res) => {
  res.send(`Hello World! from profile of ${req.params.username}`)
})
app.get('/p', (req, res) => {
  res.send('Hel progile')
})
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
