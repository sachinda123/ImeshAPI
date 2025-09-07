const express = require('express')
const router = express.Router()

//...........create route..........

router.get("/", (req, res)=>{
    res.send("User List")
})

router.get("/new", (req, res)=>{
   res.send("New User form")
})

router.post("/", (req, res)=>{
   res.send("create user")
})

//...............get/put/delete access individual user...........

router.get('/:id', (req, res) => {
    res.send(`get user with ID ${req.params.id}`)
})

router.put('/:id', (req, res) => {
    res.send(`update user with id ${req.params.id}`)
})

router.delete('/:id', (req, res) => {
    res.send(`delete user with ID ${req.params.id}`)
})

//................get/put/delete access individual user smart method...........

router.route("/:id")
 .get((req, res) => {
    res.send(`get user with id ${req.params.id}`)
 })

 .put((req, res) => {
    res.send(`update user with id ${req.params.id}`)
 })

 .delete((req, res) => {
    res.send(`delete user with id ${req.params.id}`)
 })

module.exports = router