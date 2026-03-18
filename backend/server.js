const express = require('express');
const cors = require('cors')
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const mysql = require('mysql')
const app = express();
app.use(express.json());
app.use(cors());
require('dotenv').config()

const con = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    database: 'auths'
});
app.post('/api/register-admin', async (req, res) => {

    const { names, email, address, password } = req.body;

    con.query('show tables', async (err, results) => {

        if (err) return res.send({ message: 'server error' })

        const admin = results[0].Tables_in_auths === 'admin'

        if (!admin) {

            const hashed_password = await bcrypt.hash(password, 10)

            con.query('create table if not exists admin(id int primary key auto_increment, name varchar(255) , email varchar(255) , address varchar(255) , password varchar(255))', err => {
                if (err) return res.status(500).send({ message: 'internal server error' })
                con.query('insert into admin (name, email, address , password) values (?,?,?,?)', [names, email, address, hashed_password], err => {
                    if (err) return res.status(500).send({ message: err.message })
                    const token = jwt.sign({ name: names }, process.env.access_key, { expiresIn: '1s' })
                    return res.send({ message: 'registered', token })
                })

            })


        } else {
            const hashed_password = await bcrypt.hash(password, 10)

            con.query('insert into admin (names, emails, address , passwords) values (?,?,?,?)', [names, email, address, hashed_password], err => {
                if (err) return res.status(500).send({ message: err.message })
                const token = jwt.sign({ name: names }, process.env.access_key, { expiresIn: '1s' })
                return res.send({ message: 'registered', token })
            })

        }
    })
    
})

app.get('/api/verify-admin', (req, res) => {
    con.query('show tables', (err, results) => {
        if (err) return res.send({ message: 'server error' });

        if (results[0].Tables_in_auths === 'admin') {

            con.query('select * from admin', (err, results) => {
                if (err) return res.status(500).send({ message: 'database error' })
                if (results.length > 0) {
                    return res.send({ message: 'admin exists' })
                } else {
                    res.send({ message: 'no admin' })
                }
            })
        }

    })

})

app.post('/api/login', (req, res) => {
    const { name, email, password } = req.body;
    con.query('SELECT names , emails , passwords from admin WHERE (emails = ? AND names = ?)', [email, name], async (err, results) => {
        if (!results[0]) return res.send({ message: 'invalid credentials' })
        const valid = await bcrypt.compare(password, results[0].passwords)
        if (!valid) return res.send({ message: 'password incorrect' })

        const token = jwt.sign({ name: results[0].names }, process.env.access_key, { expiresIn: '1s' })

        res.json({ message: 'successfully logged in', token });

    })
})

const middleware = (req, res, next) => {
    const authHeaders = req.headers['authorization'];
    const token = authHeaders && authHeaders.split(' ')[1]

    if (token == null) return res.status(403).send({ message: 'token not available' })
    jwt.verify(token, process.env.access_key, (err, user) => {
        if (err) return res.status(401).send({ message: 'token expired or invalid' })
        req.user = user
        next()
    })
}

app.get('/api/check-token', middleware, (req, res) => {

})


app.listen(2000, () => {
    console.log('✔ server is running')
    con.connect((err) => {
        if (err) throw err;
        console.log('☑ database connected')
    })
})