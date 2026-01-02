//1
const express = require("express");
//2
require("dotenv").config();
//3
const app = express();

//middlewares
app.use(express.json());

//import connectDB function
const connectDB = require("./config/connectDB");
const Person = require("./models/Person");
//connect to database
connectDB();

//create and save a person document to the database
const insertPerson = async (newPerson) => {
  try {
    const personToAdd = new Person(newPerson);
    await personToAdd.save();
    console.log("Person added successfully : ", personToAdd);
  } catch (error) {
    console.error("Error adding person : ", error);
  }
};

//insertPerson({ name: 'Alice', age: 30, favoriteFoods: ['Pizza', 'Pasta'] });
//insertPerson({ name: '   Walid Embeya     ', age: 42, favoriteFoods: ['Fruit sec', 'Fruit de mer', 'Couscous'] });

//insert multiple persons
const insertManyPersons = async (arrayOfPersons) => {
  try {
    const personsToInsert = await Person.insertMany(arrayOfPersons);
    console.log("Persons added successfully ");
  } catch (error) {
    console.error("Error adding persons : ", error);
  }
};

//insertManyPersons([
//  { name: 'Bob', age: 25, favoriteFoods: ['Burgers', 'Frites'] },
//  { name: 'Charlie', age: 35 }, // favoriteFoods will take default value
//  { name: 'David', age: 28, favoriteFoods: ['Sushi', 'Ramen'] },
//]);

//read persons from the database
const getAllPersons = async () => {
  try {
    const listPersons = await Person.find();
    console.log("Success All persons : ", listPersons);
  } catch (error) {
    console.error("Error getting persons : ", error);
  }
};

//getAllPersons();

//get persons by ID
const getPersonById = async (personId) => {
  try {
    const personToFind = await Person.findById(personId);
    if (personToFind) {
      console.log("Person found : ", personToFind);
    } else {
      console.log("Person not found with ID : ", personId);
    }
  } catch (error) {
    console.error("Error getting person by ID : ", error);
  }
};

//getPersonById('693053de9a7c16f6b8e0f8c5');

//get persons by name
const getPersonsByName = async (personName) => {
  try {
    const personsToFind = await Person.find({ name: personName });
    if (personsToFind.length > 0) {
      console.log(`Persons found with name ${personName} : `, personsToFind);
    } else {
      console.log(`No persons found with name ${personName}`);
    }
  } catch (error) {
    console.error("Error getting persons by name : ", error);
  }
};

//getPersonsByName('Alice');

// miseajour des person
const miseAjour = async (id, age) => {
  try {
    const personToFind = await Person.findByIdAndUpdate(
      id,
      { $set: { age: age } },
      { new: true }
    );

    console.log("Person found", personToFind);
  } catch (error) {
    console.log(error);
  }
};
// miseAjour("693053d97cae0b58ae962bf0", 15);
const miseAjourFood = async (id, food) => {
  try {
    const personToFind = await Person.findByIdAndUpdate(
      id,
      { $push: { favoriteFoods: food } },
      { new: true }
    );
    console.log("Person found", personToFind);
  } catch (error) {
    console.log(error);
  }
};
// miseAjourFood("693053d97cae0b58ae962bf0", "Ras alouche");

//delete person by ID
const deletePersonById = async (personId) => {
  try {
    const deletedPerson = await Person.findByIdAndDelete(personId);
    if (deletedPerson) {
      console.log("Person deleted successfully : ", deletedPerson);
    } else {
      console.log("Person not found with ID : ", personId);
    }
  } catch (error) {
    console.error("Error deleting person : ", error);
  }
};

//deletePersonById('693053de9a7c16f6b8e0f8c5');

// fonction de recherche avec chainage de query helpers (agregation)
const chaineDeRecherche = async () => {
  try {
    const results = await Person.find({ favoriteFoods: "Frites" })
      .sort({ name: 1 })
      .limit(2)
      .select({ age: 0 })
      .exec();
    console.log("Search results : ", results);
  } catch (error) {
    console.error("Error in search chain : ", error);
  }
};

chaineDeRecherche();

//------------------------------- fin de page -------------------------------///
//4
const PORT = process.env.PORT;

//5
app.listen(PORT, (err) => {
  err
    ? console.log(err)
    : console.log(
        `👌👌👌 Server is running on http://localhost:${PORT} 👌👌👌`
      );
});
