  const employees = [
      { name: "Jatin",age: 24, salary:48000, experience: 1 },
      { name: "Sahil", age: 28, salary: 52000,experience: 2 },
      { name: "Mohit",age: 32, salary: 75000, experience: 5 },
      { name: "Ankur", age: 22, salary: 30000, experience: 0 }
    ];

    //employee older 25<
    const older25 = employees.filter( e => e.age > 25);
    console.log(older25);

    //experience with label
    const labels = employees.map ( e=> {
        let label;
        if ( e.experience <= 1) label = "Beginer";
        else if (e.experience <= 3) label = 'intermidited';
        else label = 'senior';
        return{ ... e, experiencelabel: label};
    });
    console.log(labels);
    

    //employee experience group
    const counts = labels.reduce((acc, e) => {
        acc[e.experiencelabel] = (acc[e.experiencelabel] ||  0) +1;
        return acc;
    },{});
    console.log(counts);

    //list of employees names and experience
    const namesandlabels = labels.map(e => ({name: e.name, labels: e.experiencelabel}));
    console.log(namesandlabels);

    //employee heighestsalary
  const highestsalary = Math.max(...employees.map(e => e.salary));
console.log(highestsalary)
    
    
    //more than 50000
    const more = employees.filter(e => e.salary >= 50000)
    console.log(more);
    
// summary age employee age
const summary = {
    totalEmployees: employees.length,
    salary: employees.reduce((sum, e) => sum + e.salary, 0)/ employees.length,
    youngestAge: Math.min(...employees.map(e => e.age))
};
console.log(summary);

//copy and update salary
const Employee = {...employees[0], salary:60000};
console.log(employees[0]);
console.log(Employee);

//sore employee
const byAge = [...employees].sort((a,b) => a.age - b.age);
console.log(byAge);
const bySalary = [...employees].sort((a,b) => b.salary = a.salary);
console.log(bySalary);




