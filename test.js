// Import the functions from myApp.js
const {
  createAndSavePerson,
  createManyPeople,
  findPeopleByName,
  queryChain,
  Person
} = require('./myApp');

// Test function to run some operations
async function testApp() {
  try {
    console.log('Testing Mongoose operations...\n');

    // Test creating a person
    createAndSavePerson((err, data) => {
      if (err) console.error('Error creating person:', err);
      else console.log('Person created:', data);
    });

    // Wait a bit then test creating multiple people
    setTimeout(() => {
      const people = [
        { name: "Alice", age: 30, favoriteFoods: ["burrito", "pizza"] },
        { name: "Bob", age: 25, favoriteFoods: ["burrito", "pasta"] },
        { name: "Mary", age: 28, favoriteFoods: ["salad"] }
      ];
      
      createManyPeople(people, (err, data) => {
        if (err) console.error('Error creating people:', err);
        else console.log('People created:', data);
        
        // Test query chain
        setTimeout(() => {
          queryChain((err, data) => {
            if (err) console.error('Error in query chain:', err);
            else console.log('Query chain result:', data);
          });
        }, 1000);
      });
    }, 1000);

  } catch (error) {
    console.error('Error:', error);
  }
}

// Run the test
testApp();
