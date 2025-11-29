// import express from 'express'
// import cors from 'cors'
// import sql from 'mssql'
// const app = express()
// const PORT = 3000

// app.use(cors())
// app.use(express.json())

// const dbConfig = {
//   user: 'REY',
//   password: '',
//   server: 'localhost',
//   database: 'uasd_pensum',
//   options: {
//     encrypt: true,
//     trustServerCertificate: true
//   }
// }

// sql.connect(dbConfig)
//   .then(pool => {
//   // Create
//     app.post('/campus', async (req, res) => {
//       const { nombre, siglas } = req.body
//       try {
//         await pool.request()
//           .input('nombre', sql.VarChar, nombre)
//           .input('siglas', sql.VarChar, siglas)
//           .query('INSERT INTO campus VALUES (@nombre, @siglas)')
//         res.send('Agregado correctamente')
//       } catch (err) {
//         res.status(500).send(err.message)
//       }
//     })
//   })

// // Read
// app.get('/campus', async (req, res) => {
//   try {
//     const result = await pool.request().query('SELECT * FROM campus')
//     res.json(result.recordset)
//   } catch (err) {
//     res.status(500).send(err.message)
//   }
// })

// // Update
// app.put('/campus/:campusId', async (req, res) => {
//   const { campusId } = req.params
//   const { nombre, siglas } = req.body
//   try {
//     await pool.request()
//       .input('campusId', sql.Int, campusId)
//       .input('nombre', sql.VarChar, nombre)
//       .input('siglas', sql.VarChar, siglas)
//       .query('UPDATE campur SET nombre = @nombre, siglas = @siglas where campusId = @campusId')
//     res.send('Actualizado')
//   } catch (err) {
//     res.status(500).send(err.message)
//   }
// })
// // Delete
// app.delete('/campus/:campusId', async (req, res) => {
//   const { campusId } = req.params
//   try {
//     await pool.request()
//       .input('campusId', sql.Int, campusId)
//       .query('DELETE FROM campus WHERE campusId = @campusId')
//     res.send('Eliminado')
//   } catch (err) {
//     res.status(500).send(err.message)
//   }
// })

// app.listen(PORT, () => {
//   console.log(`Servidor corriendo en el puerto en el puerto ${PORT}`)
// })
