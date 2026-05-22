const express = require('express')
const cors = require('cors')
const bodyParser = require('body-parser')

const db = require('./db')

const app = express()

app.use(cors())
app.use(bodyParser.json())

/* GET ALL FARMERS */

app.get('/farmers', (req, res) => {

  const sql = 'SELECT * FROM farmers_report'

  db.query(sql, (err, result) => {

    if (err) {
      res.status(500).json(err)
    } else {
      res.json(result)
    }

  })
})

/* INSERT FARMER */

app.post('/farmers', (req, res) => {

  const {
    farmer_name,
    phone_number,
    crop,
    location,
    land_size,
    status,
  } = req.body

  const sql = `
    INSERT INTO farmers_report
    (
      farmer_name,
      phone_number,
      crop,
      location,
      land_size,
      status
    )
    VALUES (?, ?, ?, ?, ?, ?)
  `

  db.query(
    sql,
    [
      farmer_name,
      phone_number,
      crop,
      location,
      land_size,
      status,
    ],
    (err, result) => {

      if (err) {
        res.status(500).json(err)
      } else {
        res.json({
          message: 'Farmer Added',
          result,
        })
      }

    }
  )
})

/* DELETE FARMER */

app.delete('/farmers/:id', (req, res) => {

  const sql =
    'DELETE FROM farmers_report WHERE id=?'

  db.query(
    sql,
    [req.params.id],
    (err, result) => {

      if (err) {
        res.status(500).json(err)
      } else {
        res.json({
          message: 'Deleted Successfully',
        })
      }

    }
  )
})

/* UPDATE FARMER */

app.put('/farmers/:id', (req, res) => {

  const {
    farmer_name,
    phone_number,
    crop,
    location,
    land_size,
    status,
  } = req.body

  const sql = `
    UPDATE farmers_report
    SET
      farmer_name=?,
      phone_number=?,
      crop=?,
      location=?,
      land_size=?,
      status=?
    WHERE id=?
  `

  db.query(
    sql,
    [
      farmer_name,
      phone_number,
      crop,
      location,
      land_size,
      status,
      req.params.id,
    ],
    (err, result) => {

      if (err) {
        res.status(500).json(err)
      } else {
        res.json({
          message: 'Updated Successfully',
        })
      }

    }
  )
})

/* SERVER */

app.listen(5000, () => {
  console.log('Server Running on Port 5000')
})