import express from 'express';
import bodyParser from 'body-parser';
import env from 'dotenv';
import pg from 'pg';

const app = express();
const port = 3000;
env.config();

const db = new pg.Client({
    user: PG_USER,
    host: PG_HOST,
    database: PG_DATABASE,
    password: PG_PASSWORD,
    port: PR_PORT,
});
db.connect();

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static('public'));

app.get('/', (req, res) => {
    res.render('index.html');
});

app.post('/submit', (req, res) => {
    console.log(req.body);
});

app.listen(port, () => {
    console.log(`Server listening on port ${port}`);
});
