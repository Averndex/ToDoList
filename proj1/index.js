const express = require('express')

const app = express()

app.set('view engine', 'ejs')

app.get('/', (req, res) =>{
    res.render('index2')
})


app.get('/user/:username', (req, res) =>{
    let data = {username: req.params.username, hobbies: ['sosat', 'lisat']}
    res.render('user', data)
})

app.get('/about', (req, res) =>{
    res.render('about')
})

const PORT = 3000

app.listen(PORT, () =>{
    console.log('сервер гудит')
})