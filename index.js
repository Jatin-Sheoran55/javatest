const students = [
    {name: "Jatin",js:70, react: 73, node:80},
    {name: "Sahil", js: 42, react: 60, node: 64},
    {name: "Mohit", js: 25, react:40, node:35},
    {name:"Ankur" , js: 90, react: 78, node: 93},
];

//1 Total Marks
 students.forEach(s => s.total = s.js + s.react + s.node);
console.log(students);

// //Heighest Marks Student
 const total = Math.max(...students.map(s=> s.total));
 console.log(total);

// //Above 60 students
 const above = students.filter( s=> s.js >60 && s.react>60 &&s.node > 60);
 console.log(above);

// //passed in js
 const passinjs = students.filter(s => s.js >= 40);
 console.log(passinjs);

// //Grade List
const grade = students.map( s=> {
    let grade = s.total > 200 ? "A" : s.total >= 150? "B" : "C";return {...s, grade};
});
console.log(grade);

//js and react ke marks
const {js, react} = students[0];
console.log(js,react);

// //Copy one student and modify js marks
const newStudent = {...students[0], js: 95};
console.log("original Student", students[0]);
console.log(newStudent);

// //Student start with A and M
const filterNames = students.filter(s => s.name.startsWith("A") || s.name.startsWith("M"));
console.log(filterNames);


const summary = {
  totalStudents: students.length,
  highestMarks: total,
  avgJs: students.reduce((sum,s)=>sum+s.js,0)/students.length
};








