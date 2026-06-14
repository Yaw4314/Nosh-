export interface MenuItem {
  id: number;
  name: string;
  category: "smash" | "zing" | "chicken" | "wraps" | "fries" | "drinks";
  price: number;
  description: string;
  popular: boolean;
  image?: string;
}

export const menuData: MenuItem[] = [
  // SMASH BURGERS
  { id: 1, name: "Nosh Smash Burger", category: "smash", price: 544, description: "Classic double smash, secret sauce, pickles, caramelized onion", popular: false, image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd" },
  { id: 2, name: "Shroomer Smash Burger", category: "smash", price: 544, description: "Double smash with grilled mushrooms, Swiss-style sauce", popular: true, image: "https://images.unsplash.com/photo-1550547660-d9450f859349" },
  { id: 3, name: "Jalapeno Smash Burger", category: "smash", price: 544, description: "Double smash with fresh jalapeños, fiery kick sauce", popular: false, image: "https://images.unsplash.com/photo-1571091718767-18b5b1457add" },
  { id: 4, name: "BBQ Smash Burger", category: "smash", price: 664, description: "Double smash, smoky BBQ sauce, crispy onion strings", popular: false, image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd" },
  { id: 5, name: "Oklahoma Onion Smash", category: "smash", price: 544, description: "Oklahoma-style smash cooked into caramelized onions", popular: false, image: "https://images.unsplash.com/photo-1550547660-d9450f859349" },
  // ZING BURGERS
  { id: 6, name: "Nosh Zing Burger", category: "zing", price: 520, description: "Crispy fried chicken fillet, special zing sauce", popular: false, image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d" },
  { id: 7, name: "Flamin Zing Burger", category: "zing", price: 520, description: "Extra hot fried chicken with atomic sauce", popular: true, image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d" },
  // FRIED CHICKEN
  { id: 8, name: "4 Pc Family Bucket + Fries", category: "chicken", price: 1032, description: "4 pieces crispy fried chicken with large fries", popular: true, image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d" },
  { id: 9, name: "2 Pc Thigh & Wing", category: "chicken", price: 400, description: "Two pieces — thigh + wing, crispy fried", popular: false, image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d" },
  { id: 10, name: "2 Pc Breast & Leg", category: "chicken", price: 464, description: "Two pieces — breast + leg, perfectly seasoned", popular: false, image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d" },
  // WRAPS
  { id: 11, name: "Grilled Chicken Wrap", category: "wraps", price: 560, description: "Tender grilled chicken, fresh veggies, garlic sauce", popular: false, image: "https://images.unsplash.com/photo-1571091718767-18b5b1457add" },
  { id: 12, name: "Nosh Zing Wrap", category: "wraps", price: 520, description: "Crispy zing chicken wrapped with crunch and sauce", popular: false, image: "https://images.unsplash.com/photo-1571091718767-18b5b1457add" },
  { id: 13, name: "Flamin Zing Wrap", category: "wraps", price: 520, description: "Flamin hot version of our signature wrap", popular: false, image: "https://images.unsplash.com/photo-1571091718767-18b5b1457add" },
  // FRIES
  { id: 14, name: "Plain Fries", category: "fries", price: 190, description: "Perfectly salted, golden fried", popular: false, image: "https://images.unsplash.com/photo-1553979459-d2229ba7433a" },
  { id: 15, name: "Nosh Signature Tender Fries", category: "fries", price: 536, description: "Fries loaded with crispy chicken tenders", popular: true, image: "https://images.unsplash.com/photo-1553979459-d2229ba7433a" },
  { id: 16, name: "Curly Fries", category: "fries", price: 350, description: "Spiral-cut, seasoned curly fries", popular: false, image: "https://images.unsplash.com/photo-1553979459-d2229ba7433a" },
  { id: 17, name: "Waffle Fries", category: "fries", price: 350, description: "Grid-cut thick waffle fries, golden crisp", popular: false, image: "https://images.unsplash.com/photo-1553979459-d2229ba7433a" },
  { id: 18, name: "Crispy Wings 6pc", category: "chicken", price: 384, description: "Six crispy chicken wings, signature seasoning", popular: false, image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d" },
  { id: 19, name: "Crispy BBQ Wings 6pc", category: "chicken", price: 480, description: "Six BBQ-glazed crispy chicken wings", popular: false, image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d" },
  { id: 20, name: "Chicken Strips 3pc", category: "chicken", price: 448, description: "Three golden chicken tenders", popular: false, image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d" },
  // DRINKS
  { id: 21, name: "Pepsi", category: "drinks", price: 120, description: "Ice cold Pepsi", popular: false, image: "https://images.unsplash.com/photo-1553979459-d2229ba7433a" },
  { id: 22, name: "7-Up", category: "drinks", price: 120, description: "Ice cold 7-Up", popular: false, image: "https://images.unsplash.com/photo-1553979459-d2229ba7433a" },
  { id: 23, name: "Peach Iced Tea", category: "drinks", price: 176, description: "House-made peach iced tea — refreshing and sweet", popular: true, image: "https://images.unsplash.com/photo-1553979459-d2229ba7433a" },
];
