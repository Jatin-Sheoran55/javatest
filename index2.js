const products = [
    {name: "Labtop", price: 50, offers: ["Card Discount", "Exchange Offer"]},
    {name: "Mouse", price: 15, offers: []},
    {name: "Monitor", price: 25, offers:["Festival Sale"]},
    {name:"Keyboard", price:100, offers:[]},
    {name: "Mobiles", price: 150, offers:["Crad Cashback"]},
];

//Discount
const discountProducts =products.map(p => ({
    ...p,
    discountProducts: p.price * 0.9
}));
console.log(discountProducts);


//one offer
const productOneoffer = products.filter(p => p.offers.length > 0);
console.log(productOneoffer);

//replace with no offer
const noOffer = products.map( p => ({...p,
    offers: p.offers.length > 0? p.offers : ["No Offer Avilable"]

})) ;
console.log(noOffer);


//product with highest price
const highest = products.reduce((max,p) => 
p.price > max.price ?p : max);
console.log(highest);


//products have price greater than or equal to 20.
const above20 = products.filter( p => p.price > 20 );
console.log(above20);

//product that has an offer related to “Card”.
const card = products.find( p => p.offers.some( o => o.includes("Card")));
console.log(card);

//Make a new list that shows only the product name and its final discounted price.
const nameanddiscount = products.map( p => ({
    name: p.name , discountProducts: (p.price * 0.9)
}));
console.log(nameanddiscount);

//Copy one product and add a new field called “inStock: true” without changing the original.


//summary
const summary = {
    totalProducts: products.length,
    totalPrice: products.reduce((sum , p) => sum + p.price, 0),
    sortNames: products.map(p => p.name).sort()
};
console.log(summary);

 