const mongoose = require('mongoose');

const personSchema = new mongoose.Schema({
    name: {
        type: String,   
        required: true,
        trim: true,
    },
    age: {  
        type: Number,
        required: true,
        min: 5,
    },
    favoriteFoods: {
        type: [String],
        default: ["Couscous"],
    },
});

const Person = mongoose.model('personCollection', personSchema);

module.exports = Person;