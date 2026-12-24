export const initialOrders = [
  {
    id: 1001,
    customer: "Ahmad",
    email: "ahmad@gmail.com",
    date: "2026-12-20",
    items: [
      {
        title: "Kids Summer T-Shirt",
        quantity: 2,
        price: 15,
      },
    ],
    total: 30,
    status: "Pending",
  },
  {
    id: 1002,
    customer: "Mohammad",
    email: "mohammad@gmail.com",
    date: "2026-12-21",
    items: [
      {
        title: "Wireless Headphones",
        quantity: 1,
        price: 45,
      },
      {
        title: "Smart Watch",
        quantity: 1,
        price: 60,
      },
    ],
    total: 105,
    status: "Processing",
  },
  {
    id: 1003,
    customer: "Ali",
    email: "ali@gmail.com",
    date: "2026-12-22",
    items: [
      {
        title: "Men Casual Outfit",
        quantity: 1,
        price: 35,
      },
    ],
    total: 35,
    status: "Delivered",
  },
];
