// controllers/personController.js
const Person = require("../models/person");

exports.getPersons = async (req, res) => {
  const persons = await Person.find();
  res.json(persons);
};

exports.createPerson = async (req, res) => {
  const person = await Person.create(req.body);
  res.json(person);
};

exports.updatePerson = async (req, res) => {
  const person = await Person.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(person);
};

exports.deletePerson = async (req, res) => {
  await Person.findByIdAndDelete(req.params.id);
  res.json({ message: "Person Deleted" });
};
