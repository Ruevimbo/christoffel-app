// dishesStore.ts
let dishes: any[] = [
  {
    id: "1",
    name: "Pizza",
    description: "Cheese & Tomato",
    course: "Main",
    price: "120",
    image: "https://i.pinimg.com/736x/76/ab/83/76ab8399fc3848c367486e1e77af0331.jpg",
  },
];

export const getDishes = () => dishes;

export const addDish = (dish: any) => {
  dishes.push(dish);
};

