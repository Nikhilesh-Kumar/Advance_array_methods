// shift

// let a = [2,4,3,7,5]
// let b = a.shift();
// console.log(b);
// console.log(a.shift());

// unshift

// let a = [2,4,3,7,5]
// // a.unshift(9)
// // console.log(a);
// console.log(a.unshift(9));



// let a = [1,3,6,5]
// let b = [4,2,7,9]
// // let newArr = [...a,...b]
// // console.log(newArr)


// let a = [1,3,6,5]
// let b = [4,2,7,9]
// console.log(a.concat(b));


// slice - array.slice(start, end) - returns a shallow copy of a portion of an array into a new array object selected from start to end (end not included). 
// The original array will not be modified.

// slice(start, end)

// let a = [1,3,6,5,4,2,7,9]
// let b = a.slice(3,7);
// console.log(b);
// console.log(a);


// find() - returns the value of the first element in the array that satisfies the provided testing function. Otherwise undefined is returned.


// const astronauts = [
//   { id: 1, name: "Elena Rostova", role: "Commander", missions: 3, active: true },
//   { id: 2, name: "Marcus Vance", role: "Biologist", missions: 1, active: false },
//   { id: 3, name: "Aiko Tanaka", role: "Engineer", missions: 5, active: true },
//   { id: 4, name: "Jax Sterling", role: "Pilot", missions: 0, active: true },
//   { id: 5, name: "Dr. Kenji Sato", role: "Doctor", missions: 2, active: false }
// ];


// let a = astronauts.find(astronaut => astronaut.role == "Engineer")

// console.log(a);


// reference data type, when we assign an array to another variable, it does not create a new copy of the array, instead it creates a reference to the original array. 
// Therefore, if we modify the new variable, it will also modify the original array.

// let a = [1,4,3,5,2,7,6,8]
// let b = a
// b.pop();
// console.log(a,b);

// below is an example of shallow copy

// let a = [1,4,3,5,2,7,6,8]
// let b = [...a]
// b.shift();
// console.log(a,b);


// below is an example of deep copy

// let user = {
//     name: 'yash',
//     email: 'yash@gmail.com',
//     address: {
//         city: 'allahabad',
//         pin: 211001
//     }
// }

// // let newUser = {...user}
// // newUser.address.city = 'delhi'
// // console.log(user.address.city, newUser.address.city)



// let newUser = JSON.parse(JSON.stringify(user))

// newUser.address.city = 'delhi'
// console.log(user.address.city, newUser.address.city)

// below is copy by value

// let a = 5;
// let b = a;
// b = b/b;
// console.log(a,b)


// splice - array.splice(start, deleteCount, item1, item2, item3, ...itemN)

// let arr = [1,2,5,6,3,9,4,7,8,10]
// let newArr = arr.splice(3)
// console.log(arr, newArr)


// let arr = [1,2,5,6,3,9,4,7,8,10]
// let newArr = arr.splice(0)
// console.log(arr, newArr)


// let arr = [1,2,5,6,3,9,4,7,8,10]
// let newArr = arr.splice(3,4,11,13,17,15,19)
// console.log(arr, newArr)

// let fruits = ['apple','mango','banana']
// let newFruits = fruits.splice(0,2,'kiwi','watermelon','papaya','orange')
// console.log(fruits);
// console.log(newFruits);



// toSpliced - is a new method introduced in ES2023 that allows you to create a new array by removing or replacing elements from an existing array 
// without modifying the original array. It works similarly to splice, but it returns a new array instead of modifying the original one.


// let arr = [1,2,5,6,3,9,4,7,8,10]
// let newArr = arr.toSpliced(3,4,11,13,17,15,19)
// console.log(arr, newArr)



// includes - true/false, true if the array contains the specified element, otherwise false.

// let arr = [1,2,5,6,3,9,4,7,8,10]
// let newArr = arr.includes(5)
// console.log(newArr);


// let color = ['red','green','blue','yellow','orange']
// console.log(color.includes('green'));



// some() - true/false, true if at least one element in the array passes the test implemented by the provided function, otherwise false.

// let arr = [1,2,5,6,3,9,4,7,8,10]
// let newArr = arr.some((num)=>num>10)
// console.log(newArr);

// let users = [
//   { name: 'yash', city: 'allahabad' },
//   { name: 'amit', city: 'delhi' },
//   { name: 'rahul', city: 'mumbai' },
//   { name: 'sachin', city: 'kolkata' },
//   { name: 'rohit', city: 'bangalore' }
// ];

// let userAtMumbai =users.some(user => user.city === 'mumbai')
// console.log(userAtMumbai);

