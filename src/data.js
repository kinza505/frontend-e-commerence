// ====== CATEGORY IMAGES ======

import boys_necklace1 from "./assets/by-1.jpg";
import boys_necklace2 from "./assets/by-4.jpg";
import boys_necklace3 from "./assets/by-5.jpg";
import boys_necklace4 from "./assets/by-9.jpg";
import boys_necklace5 from "./assets/by-10.jpg";
import boys_necklace6 from "./assets/by-12.jpg";
import boys_necklace7 from "./assets/by-17.jpg";
import boys_necklace8 from "./assets/by-18.jpg";

import boys_bracelet1 from "./assets/by-2.jpg";
import boys_bracelet2 from "./assets/by-3.jpg";
import boys_bracelet3 from "./assets/by-6.jpg";
import boys_bracelet4 from "./assets/by-7.jpg";
import boys_bracelet5 from "./assets/by-8.jpg";
import boys_bracelet6 from "./assets/by-13.jpg";
import boys_bracelet7 from "./assets/by-14.jpg";
import boys_bracelet8 from "./assets/by-15.jpg";
import boys_bracelet9 from "./assets/by-16.jpg";

import boys_wallet1 from "./assets/by-19.jpg";
import boys_wallet2 from "./assets/by-20.jpg";
import boys_wallet3 from "./assets/by-21.jpg";
import boys_wallet4 from "./assets/by-22.jpg";
import boys_wallet5 from "./assets/by-23.jpg";


import girls_bracelet1 from "./assets/b-grl-1.jpg";
import girls_bracelet2 from "./assets/b-grl-2.jpg";
import girls_bracelet3 from "./assets/b-grl-3.jpg";
import girls_bracelet4 from "./assets/b-grl-4.jpg";
import girls_bracelet5 from "./assets/b-grl-6.jpg";

import girls_bracelet6 from "./assets/b-grl-11.jpg";
import girls_bracelet7 from "./assets/b-grl-12.jpg";
import girls_bracelet8 from "./assets/b-grl-15.jpg";
import girls_bracelet9 from "./assets/b-grl.jpg";


import girls_pyal1 from "./assets/p-grl-7.jpg";
import girls_pyal2 from "./assets/p-grl-11.jpg";
import girls_pyal3 from "./assets/p-grl-13.jpg";
import girls_pyal4 from "./assets/b-grl-10.jpg";

import girls_earrings1 from "./assets/e-grl-2.jpg";
import girls_earrings2 from "./assets/e-grl1.jpg";

import girls_necklace1 from "./assets/bn-grl-5.jpg";
import girls_necklace2 from "./assets/n-grl-8.jpg";
import girls_necklace3 from "./assets/n-grl-16.jpg";
import girls_necklace4 from "./assets/n-grl.jpg";

import kids_hairband1 from "./assets/kd-13.jpg";
import kids_hairband2 from "./assets/kd-7grl.jpg";
import kids_hairband3 from "./assets/kd-8grl.jpg";
import kids_hairband4 from "./assets/kd-5grl.jpg";
import kids_hairband5 from "./assets/kd-1.jpg";
import kids_hairband6 from "./assets/kd-3.jpg";

import kids_fider1 from "./assets/kd-10.jpg";
import kids_fider2 from "./assets/kd-4.jpg";

// ====== PRODUCT IMAGES ======
// import pro1 from "./assets/by-1.jpg";
// import pro2 from "./assets/by-4.jpg";
// import pro3 from "./assets/by-5.jpg";
// import pro4 from "./assets/by-9.jpg";
// import pro5 from "./assets/by-10.jpg";
// import pro6 from "./assets/by-11.jpg";
// import pro7 from "./assets/by-12.jpg";
// import pro8 from "./assets/by-17.jpg";
// import pro9 from "./assets/by-18.jpg";
// import pro10 from "./assets/by-2.jpg";
// import pro11 from "./assets/by-3.jpg";
// import pro12 from "./assets/by-6.jpg";
// import pro13 from "./assets/by-7.jpg";
// import pro14 from "./assets/by-8.jpg";
// import pro15 from "./assets/by-13.jpg";
// import pro16 from "./assets/by-14.jpg";
// import pro17 from "./assets/by-15.jpg";
// import pro18 from "./assets/by-16.jpg";
// import pro19 from "./assets/by-19.jpg";
// import pro20 from "./assets/by-20.jpg";
// import pro21 from "./assets/by-21.jpg";
// import pro22 from "./assets/by-22.jpg";
// import pro23 from "./assets/by-23.jpg";


// import pro24 from "./assets/grl-12.jpg";
// import pro25 from "./assets/grl-13.jpg";
// import pro26 from "./assets/grl-3.jpg";

// import pro27 from "./assets/kd-3.jpg";
// import pro28 from "./assets/kd-4.jpg";

// ====== CATEGORIES ======
export const boysCategories = [
  { id: 1, name: "Necklace", image: boys_necklace1 },
  { id: 2, name: "Bracelet", image: boys_bracelet1 },
  { id: 3, name: "Wallet", image: boys_wallet1 },
];

export const girlsCategories = [
  { id: 1, name: "Bracelet", image: girls_bracelet1 },
  { id: 2, name: "Paypal", image: girls_pyal3 },
  { id: 3, name: "Earrings", image: girls_earrings1 },
  { id: 4, name: "Necklace", image: girls_necklace1 },
];

export const kidsCategories = [
  { id: 1, name: "Hair Bands", image: kids_hairband1 },
  { id: 2, name: "Fider", image: kids_fider1 },
];



// ====== PRODUCTS (Unique IDs are must) ======
export const boysProducts = [

{
  id: 101,
  name: "5 Sliver Box Necklace",
  images: [boys_necklace1],
  price: 1000,
  category: "Necklace",
  desc: 
    "Handmade black stone necklace"
  
},
{
  id: 102,
  name: "Ludo Necklace",
  images: [boys_necklace2],
  price:  600,
  category: "Necklace",
  desc:
    "Classic boys necklace"
},
{
  id: 103,
  name: "Christian Sign Necklace",
  images:  boys_necklace3,
  price: 1500,
  category: "Necklace",
  desc:
    "Elegant handmade necklace"
},
{
  id: 104,
  name: "Golden & Black Necklace",
  images: boys_necklace4,
  price:900,
  category: "Necklace",
  desc:
    "Elegant handmade necklace"
},
{
  id: 105,
  name: "6 Silver cylinder Necklace",
  images: boys_necklace5,
  price: 2000,
  category: "Necklace",
  desc:
    "Handcrafted wooden beads necklace"
},
{
  id: 106,
  name: "Shell Necklace & Bracelet Set",
  images:  boys_necklace6,
  price: 1500,
  category: "Necklace",
  desc: 
    "Elegant handmade necklace"
},
{
  id: 107,
  name: "Black Stone Necklace",
  images:  boys_necklace7,
  price:1300,
  category: "Necklace",
  desc:
    "Modern design necklace for boys"
},
{
  id: 108,
  name: "White Shell with Brown & White pearl Necklace",
  images: boys_necklace8,
  price: 300,
  category: "Necklace",
  desc: 
    "Classic boys necklace",
},

{
  id: 201,
  name: "One Silver Stone Bracelet",
  images: boys_bracelet1,
  price:  300,
  category: "Bracelet",
  desc:
    "Premium wrist bracelet"
},

{
  id: 202,
  name: "Infinity Bracelet",
  images:  boys_bracelet2,
  price:  350,
  category: "Bracelet",
  desc: 
    "Casual boys bracelet"
},

{
  id: 203,
  name: "Name Bracelet",
  images:  boys_bracelet3,
  price:   300,
  category: "Bracelet",
  desc: 
    "Casual boys bracelet"
},
{
  id: 204,
  name: "Half Wing Bracelet",
  images:  boys_bracelet4,
  price: 350,
  category: "Bracelet",
  desc: 
    "Premium wrist bracelet"
},
{
  id: 205,
  name: "Black & White Bracelet",
  images:  boys_bracelet5,
  price: 450,
  category: "Bracelet",
  desc: 
    "Casual boys bracelet"
},
{
  id: 206,
  name: "Christian Sign Bracelet",
  images:  boys_bracelet6,
  price: 300,
  category: "Bracelet",
  desc: 
    "Premium wrist bracelet"
},

{
  id: 207,
  name: "Black Poony Style Bracelet",
  images:  boys_bracelet7,
  price:  300,
  category: "Bracelet",
  desc: 
    "Leather bracelet"
},

{
  id: 208,
  name: "Triple Color Poony Style Bracelet",
  images:   boys_bracelet8,
  price:  300,
  category: "Bracelet",
  desc: 
    "Leather bracelet"
},

{
  id: 209,
  name: "Black & Golden Bracelet & Necklace Set",
  images:   boys_bracelet9,
  price:  950,
  category: "Bracelet",
  desc: 
    "Leather bracelet"
},

{
  id: 301,
  name: "Stylish Leather Wallet",
  images: boys_wallet1,
  price: 1200,
  category: "Wallet",
  desc: 
    "Stylish slim wallet"
},
{
  id: 302,
  name: "Zip Leather Wallet",
  images:  boys_wallet2,
  price:  1000,
  category: "Wallet",
  desc: 
    "Stylish slim wallet"
},
{
  id: 303,
  name: "Karoshiya Wallet",
  images:  boys_wallet3,
  price: 1500,
  category: "Wallet",
  desc: 
    "Stylish slim wallet"
},
{
  id: 304,
  name: "Single Button Wallet",
  images:  boys_wallet4,
  price:  900,
  category: "Wallet",
  desc: 
    "Classic men's wallet"
},
{
  id: 305,
  name: "Simple Leather Wallet",
  images:  boys_wallet5,
  price:  800,
  category: "Wallet",
  desc: 
    "Classic men's wallet"
}

];


export const girlsProducts = [

{
  id: 1001,
  name: "Shell & Pearl Bracelet",
  images: girls_bracelet1,
  price: 500,
  category: "Bracelet",
  desc: "Elegant pearl necklace for girls"
},

{
  id: 1002,
  name: "Bracelet",
  images: girls_bracelet2,
  price: 600,
  category: "Bracelet",
  desc: "Beautiful golden earrings"
},

{
  id: 1003,
  name: "Shell, Stone & Pearl Bracelet",
  images: girls_bracelet3,
  price: 800,
  category: "Bracelet",
  desc: "Colorful girls bracelet"
},

{
  id: 1004,
  name: "Shell, Star and Heart Pearl Bracelet",
  images: girls_bracelet4,
  price: 650,
  category: "Bracelet",
  desc: "Cute hair clip for girls"
},

{
  id: 1005,
  name: "Stylish Folower & Pearl Bracelet",
  images: girls_bracelet5,
  price: 400,
  category: "Bracelet",
  desc: "Elegant pearl necklace for girls"
},

{
  id: 1006,
  name: "Single Shell Bracelet",
  images: girls_bracelet6,
  price: 400,
  category: "Bracelet",
  desc: "Beautiful golden earrings"
},

{
  id: 1007,
  name: "Karoshiya Sun Flower Bracelet",
  images: girls_bracelet7,
  price: 400,
  category: "Bracelet",
  desc: "Colorful girls bracelet"
},

{
  id: 1008,
  name: "Red Flower Karoshiya Bracelet",
  images: girls_bracelet8,
  price: 450,
  category: "Bracelet",
  desc: "Cute hair clip for girls"
},

{
  id: 1009,
  name: "Pinkish & White shade of Bracelet",
  images: girls_bracelet9,
  price: 450,
  category: "Bracelet",
  desc: "Stylish hair band"
},

{
  id: 2001,
  name: "2 Layers of Pearl with Shell and Star Paypal",
  images: girls_pyal1,
  price: 700,
  category: "Paypal",
  desc: "Elegant pearl necklace for girls"
},

{
  id: 202,
  name: "4 Layers of Pearl with Heart shape Paypal",
  images: girls_pyal2,
  price: 900,
  category: "Paypal",
  desc: "Beautiful golden earrings"
},
{
  id: 2003,
  name: "7 Layers of Pearl with Shell and Star Paypal",
  images: girls_pyal3,
  price: 1000,
  category: "Paypal",
  desc: "Elegant pearl necklace for girls"
},
{
  id: 2004,
  name: "3 Layers of Pearl with Heart and Flower Paypal",
  images: girls_pyal4,
  price: 1300,
  category: "Paypal",
  desc: "Elegant pearl necklace for girls"
},

{
  id: 3001,
  name: "Shell & Pearl Earrings",
  images: girls_earrings1,
  price: 700,
  category: "Earrings",
  desc: "Elegant pearl necklace for girls"
},

{
  id: 3002,
  name: "Almost Shell & Pearl Earrings",
  images: girls_earrings2,
  price: 900,
  category: "Earrings",
  desc: "Beautiful golden earrings"
},

{
  id: 4001,
  name: "Necklace & Bracelet Set",
  images: girls_necklace1,
  price: 1400,
  category: "Necklace",
  desc: "Elegant pearl necklace for girls"
},

{
  id: 4002,
  name: "1st Shell & 2nd Pearl and Star Necklace",
  images: girls_necklace2,
  price: 800,
  category: "Necklace",
  desc: "Beautiful golden earrings"
},

{
  id: 4003,
  name: "One Side Pearl & One Side Shell Necklace",
  images: girls_necklace3,
  price: 700,
  category: "Necklace",
  desc: "Colorful girls bracelet"
},

{
  id: 4004,
  name: "Big Shell & Pearl Necklace",
  images: girls_necklace4,
  price: 1500,
  category: "Necklace",
  desc: "Cute hair clip for girls"
},


];


export const kidsProducts = [

{
  id: 10001,
  name: "Colorful Ribbon Hair Pins",
  images: kids_hairband1,
  price:  310,
  category: "Hair Bands",
  desc: 
    "Comfortable hair band"
},

{
  id: 10002,
  name: "Sun Flower Hair Pins",
  images: kids_hairband2,
  price: 310,
  category: "Hair Bands",
  desc: 
    "Colorful kids hair band"
},

{
  id: 10003,
  name: "Classic Daisies Hair Bands & Pins",
  images:  kids_hairband3,
  price: 350,
  category: "Hair Bands",
  desc: 
    "Comfortable hair band"
},

{
  id: 10004,
  name: "Classic Daisies Colorful Hair Bands",
  images: kids_hairband4,
  price:  2000,
  category: "Hair Bands",
  desc: 
    "Comfortable hair band"
},

{
  id: 10005,
  name: "Read Heart Hair Pins",
  images: kids_hairband5,
  price: 340,
  category: "Hair Bands",
  desc: 
    "Comfortable hair band"
},

{
  id: 10006,
  name: "Classic Daisies Hair Bands",
  images:kids_hairband6,
  price: 320,
  category: "Hair Bands",
  desc: 
    "Comfortable hair band"
},

{
  id: 20001,
  name: "Pearl & Karoshiya Fider",
  images: kids_fider1,
  price: 1500,
  category: "Fider",
  desc:
    "Beautiful kids hair clips"
},

{
  id: 20002,
  name: "Classic Daisies & Karoshiya Fider",
  images:  kids_fider2,
  price: 1700,
  category: "Fider",
  desc: 
    "Beautiful kids hair clips"
},
];

export const allProducts = [
  ...boysProducts,
  ...girlsProducts,
  ...kidsProducts
];