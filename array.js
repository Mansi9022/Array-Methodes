//============ 1. Creating and accesing an array============================

// let arr = [1, 2, 3];  
// console.log(arr);

//=========== 2. Adding/Removing Elements from array========================
    
//1] Push()
// let fruits = ['apple','pomegranate','blackberry'];
// array.push('dragon fruit');
// console.log(fruits);         //['apple','pomegranate','blackberry','dragon fruit']

// 2] Pop()
// let array = [6,16,20,23,24,30];
// array.pop();
// console.log(array);         //[6,16,20,23,24,]

// 3] unshift()
// let arr = [4,5,6];
// arr.unshift(2);
// console.log(arr);          //[2,4,5,6]

// 4] shift()
// let arr = [3,2,4,2,0];
// arr.shift();
// console.log(arr);          //[2,4,2,0]

// 5] splice(start, deleteCount, ...items) – Add/remove anywhere 
//  let arr = [1,2,4];
//  arr.splice(1,5,9);
//  console.log(arr);              //[1,9] , [1,2,4]
// arr.splice( 6,7,6);  

// 6] slice(start, end) – Copy portion 
// let arr = [1,2,4];
// let sliced = arr.slice(0, 2); 
// console.log(sliced);             //[1,2]

//=========== 3. Searching and Finding Elements in array====================

// 1] includes() – Check existence
// let birds = ['dog','flamingo','cat','penguin'];
// console.log(birds.includes('flamingo'));          //true

// 2] indexof() – Find index of value 
// let flowers = ["rose","merigold","lotus","lily"];
// console.log(flowers.lastIndexOf("lotus"));          //2

// 3] find() – First match by condition
// let arr = [1,2,4,9];
// let found = arr.find(x => x > 2); 
// console.log(found);                    // 4

// 4] findIndex() – Index of first match
// let arr = [1,2,4,9];
// let index = arr.findIndex(x => x > 2); 
// console.log(index);         // 2

// =========== 4. Sorting and Reversing Elements in an array================

// 1] sort() – Sort the array 
// let sorted = ["o","r","a","n","g","e"].sort();  
// console.log(sorted);            //['a', 'e', 'g', 'n', 'o', 'r']

// 2] reverse() – Reverse order 
// let sorted = [18,20,11,24];
// sorted.reverse(); 
// console.log(sorted);            //[24, 11, 20, 18]

// ===========5. Conversion and String Operations on array =================

// 1] join() – Combine into string 
// let array = [9,2,4,9];
// console.log(array.join('+'));    //9+2+4+9

// 2] toString() – Convert to string 
// let array = [9,2,4,9];
// console.log(array.toString());        //9,2,4,9

// ===========6. Fill method in array ======================================

// 1] fill() – Fill with static value 
// let filled = [1, 2, 3].fill(0);
// console.log(filled)                      //[0, 0, 0]