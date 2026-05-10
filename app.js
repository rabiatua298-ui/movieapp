const express = require('express');
const app = express();
const path = require('path');
const request = require('request');

app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

app.use(express.static('public'));

app.get('/results', (req, res) => {
    let query = req.query.search;

    if (!query) {
        return res.render('movies', { data: { results: [] }, searchQuery: "" });
    }

    const url = `https://api.themoviedb.org/3/search/movie?api_key=cdbe534ce25fa7530326a3ebbb56bbd0&query=${query}`;

    request(url, (error, response, body) => {
        if (error) {
            console.log(error);
            return res.send("Error fetching data");
        }

        let data = JSON.parse(body);
        res.render('movies', { data: data, searchQuery: query });
    });
});

app.get('/search', (req, res) => {
    res.render('search');
});

const PORT = 5000;
app.listen(PORT, () => {
    console.log(`server running on http://localhost:${PORT}`);
});