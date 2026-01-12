const express = require("express");
const router = express.Router();
const personCtrl = require("../controllers/personController");

router.get("/", personCtrl.getPersons);
router.post("/", personCtrl.createPerson);
router.put("/:id", personCtrl.updatePerson);
router.delete("/:id", personCtrl.deletePerson);

module.exports = router;
