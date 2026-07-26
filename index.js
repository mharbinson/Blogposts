
const bodyParser = require('body-parser');
const express = require('express');
const db = require('./db');

const app = express();
const port = 3000;

let posts = [];

app.use(express.static('public'));
app.use(bodyParser.urlencoded({ extended: true }));



app.get('/', (req, res) => {
    db.all('SELECT * FROM posts', [], (err, rows) => {
        res.render('index.ejs', {posts: rows})
    });
    //res.render('index.ejs', {posts: posts});
});

app.post('/newpost', (req, res) => {
    // const newpost = {
    //     id: posts.length + 1, 
    //     name: req.body.name,
    //     content: req.body.content
    // };
    db.run('INSERT INTO posts (name, content) VALUES (?, ?)', [req.body.name, req.body.content]);
    //posts.push(newpost);

    res.redirect("/");
});

app.post('/delete/:id', (req, res) => {
    const postId = parseInt(req.params.id);
    db.run('DELETE FROM posts WHERE id = ?', [postId], () =>{
        res.redirect('/');
    });
    
});


app.get('/newpost/:id', (req, res) => {
    const postId = parseInt(req.params.id);
    db.get('SELECT * FROM posts WHERE id =?', [postId] , (err, row) =>{
        res.render('blurb.ejs', {post: row});
    });
    //const post = posts.find(p => p.id === postId);
    
});

app.get('/update/:id', (req, res) => {
    const postId = parseInt(req.params.id);
    //const post = posts.find(p => p.id === postId);
    db.get('SELECT * FROM posts WHERE id =?', [postId], (err, row) =>{
        res.render('edit.ejs', { post: row });
    });
})

app.post('/update/:id', (req, res) => {
    const postId = parseInt(req.params.id);
    //const post = posts.find(p => p.id === postId);
    let name = req.body.name; 
    let content = req.body.content;
    db.run('UPDATE posts SET name = ?, content = ? WHERE id =?', [name, content, postId], () =>{
        res.redirect('/');
    });
    

});

app.listen(port, () =>{
    console.log(`Listening on port ${port}`);
});