const express = require('express')
const app = express()
const port = 3200;
const movies = [
    {
    id: 1,
    name: "Inception",
    year: 2010,
    author: "Christopher Nolan",
    link: "https://www.imdb.com/title/tt1375666/"
    },
    {
        id: 2,
        name: "The Godfather",
        year: 1972,
        author: "Francis Ford Coppola",
        link: "https://www.imdb.com/title/tt0068646/"
    },
    {
        id: 3,
        name: "The Dark Knight",
        year: 2008,
        author: "Christopher Nolan",
        link: "https://www.imdb.com/title/tt0468569/"
    },
    {
        id: 4,
        name: "Pulp Fiction",
        year: 1994,
        author: "Quentin Tarantino",
        link: "https://www.imdb.com/title/tt0110912/"
    },
    {
        id: 5,
        name: "The Lord of the Rings: The Return of the King",
        year: 2003,
        author: "Peter Jackson",
        link: "https://www.imdb.com/title/tt0167260/"
    },
    {
        id: 6,
        name: "Forrest Gump",
        year: 1994,
        author: "Robert Zemeckis",
        link: "https://www.imdb.com/title/tt0109830/"
    },
    {
        id: 7,
        name: "Inception",
        year: 2010,
        author: "Christopher Nolan",
        link: "https://www.imdb.com/title/tt1375666/"
    },
    { 
        id: 8,
        name: "The Matrix",
        year: 1999,
        author: "Lana Wachowski, Lilly Wachowski",
        link: "https://www.imdb.com/title/tt0133093/"
    },
    {
        id: 9,
        name: "Fight Club",
        year: 1999,
        author: "David Fincher",
        link: "https://www.imdb.com/title/tt0137523/"
    },
    {
        id: 10,
        name: "The Silence of the Lambs",
        year: 1991,
        author: "Jonathan Demme",
        link: "https://www.imdb.com/title/tt0102926/"
    },
    {
        id: 11,
        name: "The Green Mile",
        year: 1999,
        author: "Frank Darabont",
        link: "https://www.imdb.com/title/tt0117665/"
    },
    {
        id: 12,
        name: "The Prestige",
        year: 2006,
        author: "Christopher Nolan",
        link: "https://www.imdb.com/title/tt0482571/"
    },
    {
        id: 13,
        name: "The Departed",
        year: 2006,
        author: "Martin Scorsese",
        link: "https://www.imdb.com/title/tt0407887/"
    },
    {
        id: 14,
        name: "Gladiator",
        year: 2000,
        author: "Ridley Scott",
        link: "https://www.imdb.com/title/tt0172495/"
    },
    {
        id: 15,
        name: "The Lion King",
        year: 1994,
        author: "Roger Allers, Rob Minkoff",
        link: "https://www.imdb.com/title/tt0101414/"
    }
]




app.get('/movies', (req, res) => {
    res.json(movies);
})

app.listen(port, () => {7
    console.log(`Server running on port ${port}, okay`)
})