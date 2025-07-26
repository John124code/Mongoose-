// Import required modules
require('dotenv').config();
const mongoose = require('mongoose');

// Connect to MongoDB Atlas database
mongoose.connect(process.env.MONGO_URI, { 
  useNewUrlParser: true, 
  useUnifiedTopology: true 
});

// Define Person Schema with required fields and validators
const personSchema = new mongoose.Schema({
  name: { type: String, required: true },
  age: Number,
  favoriteFoods: [String]
});

// Create Person model from schema
const Person = mongoose.model('Person', personSchema);

// Create and save a single person record using async/await
const createAndSavePerson = async (done) => {
  try {
    // Create new person instance with required data
    const person = new Person({
      name: "idowu timothy",
      age: 25,
      favoriteFoods: ["pizza", "burgers"]
    });
    
    // Save person to database using await
    const data = await person.save();
    done(null, data);
  } catch (err) {
    done(err);
  }
};

// Create multiple people using Model.create()
const createManyPeople = async (arrayOfPeople, done) => {
  try {
    // Use Model.create to save multiple documents at once
    const people = await Person.create(arrayOfPeople);
    done(null, people);
  } catch (err) {
    done(err);
  }
};

// Find all people with a given name
const findPeopleByName = async (personName, done) => {
  try {
    // Use Model.find() to search for all matching documents
    const people = await Person.find({ name: personName });
    done(null, people);
  } catch (err) {
    done(err);
  }
};

// Find one person who likes a specific food
const findOneByFood = async (food, done) => {
  try {
    // Use Model.findOne() to return single matching document
    const person = await Person.findOne({ favoriteFoods: food });
    done(null, person);
  } catch (err) {
    done(err);
  }
};

// Find person by their unique _id
const findPersonById = async (personId, done) => {
  try {
    // Use Model.findById() to search by _id field
    const person = await Person.findById(personId);
    done(null, person);
  } catch (err) {
    done(err);
  }
};

// Classic update: find, edit, then save
const findEditThenSave = async (personId, done) => {
  try {
    // Find person by _id first
    const person = await Person.findById(personId);
    if (!person) {
      return done(new Error('Person not found'));
    }
    
    // Add "hamburger" to favoriteFoods array
    person.favoriteFoods.push("hamburger");
    
    // Save the modified document
    const updatedPerson = await person.save();
    done(null, updatedPerson);
  } catch (err) {
    done(err);
  }
};

// Update document using findOneAndUpdate
const findAndUpdate = async (personName, done) => {
  try {
    // Find by name and update age to 20, return updated document
    const updatedPerson = await Person.findOneAndUpdate(
      { name: personName },
      { age: 20 },
      { new: true } // Return updated document
    );
    done(null, updatedPerson);
  } catch (err) {
    done(err);
  }
};

// Delete one document by _id
const removeById = async (personId, done) => {
  try {
    // Use findByIdAndDelete (updated method name)
    const removedPerson = await Person.findByIdAndDelete(personId);
    done(null, removedPerson);
  } catch (err) {
    done(err);
  }
};

// Delete multiple documents matching criteria
const removeManyPeople = async (done) => {
  try {
    // Use deleteMany instead of remove (deprecated)
    const result = await Person.deleteMany({ name: "Mary" });
    done(null, result);
  } catch (err) {
    done(err);
  }
};

// Chain query helpers for complex search
const queryChain = async (done) => {
  try {
    // Find people who like burritos, sort by name, limit to 2, hide age
    const data = await Person.find({ favoriteFoods: "burrito" })
      .sort({ name: 1 }) // Sort by name ascending
      .limit(2) // Limit results to 2 documents
      .select('-age'); // Hide age field (exclude with -)
    
    done(null, data);
  } catch (err) {
    done(err);
  }
};

// Export functions for testing
module.exports = {
  Person,
  createAndSavePerson,
  createManyPeople,
  findPeopleByName,
  findOneByFood,
  findPersonById,
  findEditThenSave,
  findAndUpdate,
  removeById,
  removeManyPeople,
  queryChain
};
