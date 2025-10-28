/**
 * backend/router.js
 */


const router = require('express').Router()
const { checkPass } = require('./middleware')

const {
  addFilm,
  getFilm,
  findFilms,
  getSRT,
  getLanguages,
  sample
} = require('./controllers')


// Ensure that the call came from a client that has already
// connected and received a token.
router.use(checkPass)

router.post('/add', addFilm)
router.get('/get', getFilm)
router.get('/find', findFilms)
router.get('/srt', getSRT)
router.get('/lang', getLanguages)
router.get('/sample', sample)


module.exports = router