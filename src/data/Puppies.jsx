// Poodle images
import poodleToyFemale from "../assets/puppies/poodle-toy-female.jpg";
import poodleMiniatureMale from "../assets/puppies/poodle-miniature-male.jpg";

// Cavapoo images
import cavapooFemale from "../assets/puppies/cavapoo-female.jpg";
import cavapooMale from "../assets/puppies/cavapoo-male.jpg";

// Maltipoo images
import maltipooFemale from "../assets/puppies/maltipoo-female.jpg";
import maltipooMale from "../assets/puppies/maltipoo-male.jpg";

// Other breeds
import shihTzuFemale from "../assets/puppies/shih-tzu-female.jpg";
import pomeranianMale from "../assets/puppies/pomeranian-male.jpg";
import frenchBulldogFemale from "../assets/puppies/french-bulldog-female.jpg";
import cockerSpanielFemale from "../assets/puppies/cocker-spaniel-female.jpg";


const puppies = [
    {
        id: 1,
        name: "Bella",
        breed: "Toy Poodle",
        gender: "Female",
        age: "10 weeks",
        price: "$450",
        image: poodleToyFemale,
        featured: true,
    },

    {
        id: 2,
        name: "Charlie",
        breed: "Miniature Poodle",
        gender: "Male",
        age: "12 weeks",
        price: "$400",
        image: poodleMiniatureMale,
        featured: true,
    },

    {
        id: 3,
        name: "Daisy",
        breed: "Toy Poodle",
        gender: "Female",
        age: "9 weeks",
        price: "$475",
        image: poodleToyFemale,
        featured: true,
    },

    {
        id: 4,
        name: "Ruby",
        breed: "Cavapoo",
        gender: "Female",
        age: "11 weeks",
        price: "$425",
        image: cavapooFemale,
        featured: true,
    },

    {
        id: 5,
        name: "Teddy",
        breed: "Cavapoo",
        gender: "Male",
        age: "10 weeks",
        price: "$400",
        image: cavapooMale,
        featured: false,
    },

    {
        id: 6,
        name: "Luna",
        breed: "Maltipoo",
        gender: "Female",
        age: "9 weeks",
        price: "$450",
        image: maltipooFemale,
        featured: true,
    },

    {
        id: 7,
        name: "Milo",
        breed: "Maltipoo",
        gender: "Male",
        age: "12 weeks",
        price: "$375",
        image: maltipooMale,
        featured: false,
    },

    {
        id: 8,
        name: "Sophie",
        breed: "Shih Tzu",
        gender: "Female",
        age: "10 weeks",
        price: "$350",
        image: shihTzuFemale,
        featured: false,
    },

    {
        id: 9,
        name: "Max",
        breed: "Pomeranian",
        gender: "Male",
        age: "11 weeks",
        price: "$450",
        image: pomeranianMale,
        featured: false,
    },

    {
        id: 10,
        name: "Rosie",
        breed: "French Bulldog",
        gender: "Female",
        age: "12 weeks",
        price: "$500",
        image: frenchBulldogFemale,
        featured: false,
    },

    {
        id: 11,
        name: "Coco",
        breed: "Cocker Spaniel",
        gender: "Female",
        age: "10 weeks",
        price: "$425",
        image: cockerSpanielFemale,
        featured: false,
    },
];

export default puppies;