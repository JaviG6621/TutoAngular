import { Order } from './order';

export const orders: Order[] = [];

orders.push(new Order(1, new Date("2016-04-20"), true, new Date("2016-04-22"), [
  { itemId: "I001", count: 1 },
  { itemId: "I005", count: 2 },
  { itemId: "I013", count: 1 },
  { itemId: "I015", count: 4 },
]));

orders.push(new Order(2, new Date("2016-04-21"), true, new Date("2016-04-24"), [
  { itemId: "I002", count: 1 },
  { itemId: "I006", count: 1 },
]));

orders.push(new Order(3, new Date("2016-04-22"), false, new Date("2016-04-26"), [
  { itemId: "I003", count: 3 },
  { itemId: "I004", count: 2 },
  { itemId: "I011", count: 1 },
]));

orders.push(new Order(4, new Date("2016-04-23"), true, new Date("2016-04-25"), [
  { itemId: "I007", count: 1 },
  { itemId: "I008", count: 1 },
]));

orders.push(new Order(5, new Date("2016-04-25"), true, new Date("2016-04-28"), [
  { itemId: "I009", count: 1 },
  { itemId: "I010", count: 2 },
]));

orders.push(new Order(6, new Date("2016-04-26"), false, new Date("2016-04-30"), [
  { itemId: "I012", count: 1 },
  { itemId: "I014", count: 1 },
  { itemId: "I018", count: 2 },
]));

orders.push(new Order(7, new Date("2016-04-27"), true, new Date("2016-04-29"), [
  { itemId: "I015", count: 1 },
  { itemId: "I016", count: 2 },
  { itemId: "I017", count: 1 },
]));

orders.push(new Order(8, new Date("2016-04-28"), true, new Date("2016-05-01"), [
  { itemId: "I019", count: 3 },
  { itemId: "I020", count: 1 },
]));

orders.push(new Order(9, new Date("2016-04-29"), false, new Date("2016-05-03"), [
  { itemId: "I001", count: 2 },
  { itemId: "I011", count: 4 },
]));

orders.push(new Order(10, new Date("2016-05-01"), true, new Date("2016-05-04"), [
  { itemId: "I006", count: 2 },
  { itemId: "I018", count: 1 },
  { itemId: "I019", count: 1 },
]));

orders.push(new Order(11, new Date("2016-05-02"), true, new Date("2016-05-05"), [
  { itemId: "I002", count: 1 },
  { itemId: "I003", count: 1 },
  { itemId: "I004", count: 1 },
]));

orders.push(new Order(12, new Date("2016-05-03"), false, new Date("2016-05-07"), [
  { itemId: "I007", count: 1 },
  { itemId: "I009", count: 1 },
]));

orders.push(new Order(13, new Date("2016-05-04"), true, new Date("2016-05-06"), [
  { itemId: "I012", count: 2 },
  { itemId: "I013", count: 1 },
]));

orders.push(new Order(14, new Date("2016-05-05"), true, new Date("2016-05-08"), [
  { itemId: "I010", count: 1 },
  { itemId: "I014", count: 2 },
  { itemId: "I020", count: 1 },
]));

orders.push(new Order(15, new Date("2016-05-06"), false, new Date("2016-05-10"), [
  { itemId: "I016", count: 1 },
  { itemId: "I017", count: 2 },
]));

orders.push(new Order(16, new Date("2016-05-07"), true, new Date("2016-05-09"), [
  { itemId: "I005", count: 1 },
  { itemId: "I008", count: 2 },
]));

orders.push(new Order(17, new Date("2016-05-08"), true, new Date("2016-05-11"), [
  { itemId: "I001", count: 1 },
  { itemId: "I011", count: 2 },
  { itemId: "I018", count: 3 },
]));

orders.push(new Order(18, new Date("2016-05-09"), false, new Date("2016-05-13"), [
  { itemId: "I013", count: 1 },
  { itemId: "I014", count: 1 },
  { itemId: "I015", count: 1 },
]));

orders.push(new Order(19, new Date("2016-05-10"), true, new Date("2016-05-12"), [
  { itemId: "I004", count: 2 },
  { itemId: "I009", count: 1 },
  { itemId: "I019", count: 2 },
]));

orders.push(new Order(20, new Date("2016-05-11"), true, new Date("2016-05-14"), [
  { itemId: "I006", count: 1 },
  { itemId: "I007", count: 1 },
  { itemId: "I017", count: 1 },
  { itemId: "I020", count: 1 },
]));