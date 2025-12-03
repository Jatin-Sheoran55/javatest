const Mobiles = [
    {name: "Samsung", Ram:["8GB"], Rom: ["64GB", "128GB"], colors:["Black","Gray","White"]},
    {name: "OnePlus",Ram:["9GB", "25GB"], Rom:["128GB"], colors:["Blue"] },
    {name: "IPhone", Ram:["6GB", "128GB"], Rom:["128GB", "256GB"], colors:[]},
    {name: "Vivo", Ram:["2GB", "4GB"], Rom:["32GB", "64GB"],colors:["Red","Green","White","Orange"]},
    {name: "Nokia", Ram: ["1GB"], Rom:["3GB"],colors:["Black","Gray"]},
];

//Names
const Names = Mobiles.map( m => m.name)
console.log(Names);


//Count the total number of RAM options across all mobiles.
const totalRam = Mobiles.reduce((sum,m) => sum + m.Ram.length, 0);
console.log(totalRam);


//support 6 gb 
const Ram = Mobiles.filter( m => m.Ram.includes("6GB"));
console.log(Ram);

//High Variety
const variety = Mobiles.map( m => ({...m,
variety: m.colors.length >= 3? "highVariety" : "Low Veritey"
}));
console.log(variety);


//“Unknown Colors”
const empty = Mobiles.map( m => ({...m,
colors: m.colors.length > 0 ? m.colors:["Unknown Colors"]   

}));
console.log(empty);

//Extract only name and RAM details from each mobile.
const nameandRam = Mobiles.map(m => ({
   name: m.name  , Ram: m.Ram
}));
console.log(nameandRam);


//



//combinations of RAM + ROM + Color 


//Sort mobiles based on how many colors they support (from highest to lowest).
const sorts = [...Mobiles].sort((a,b) => b.colors.length - a.colors.length);
console.log(sorts);



