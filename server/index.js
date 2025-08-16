const express = require('express');
const upload = require('express-fileupload');
const app = express();
const cors = require('cors');
const pool = require('./dbhandler');

// middleware
app.use(cors());
app.use(express.json()); // req.body
app.use(upload());
app.use(express.static('./public/uploads/'));

// routes

// create/add student
app.post('/student', async (req, res) => {
	try {
		const { roll, fullname, addr, phone } = req.body;
		const file = req.files.img;
		const filename = (file.name).split(" ").join('-');
		file.mv('./uploads/'+filename);
		const filepath = `${req.protocol}://${req.get('host')}/uploads/${filename}`;
		const query = `INSERT INTO student (roll, fullname, addr, phone, img) VALUES('${roll}', '${fullname}', '${addr}', '${phone}', '${filepath}') RETURNING *`;
		const newStudent = await pool.query(query);
		res.json(newStudent.rows[0]);		
	} catch (err) {
		console.error(err.message);
	}
});

// fetch student
app.get('/student/:roll', async (req, res) => {
	try {
		const { roll } = req.params;
		const query = `SELECT * FROM student WHERE roll = '${roll}'`;
		const studentData = await pool.query(query);
		res.json(studentData.rows[0]);
	} catch (err) {
		console.error(err.message);
	}
});

const port = 8080;
app.listen(port, () => console.log(`Server started at http://localhost:${port}`));