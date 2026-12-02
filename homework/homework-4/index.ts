type DeliveryMethod = "pickup" | "courier";

interface Order {
  title: string;
  price: number;
  count: number;
  delivery: DeliveryMethod;
  urgency: boolean;
}

function calculateOrder(order: Order): string {
  const deliveryPrice = order.delivery === "pickup" ? 0 : 300;
  const urgencyPrice = order.urgency ? 500 : 0;
  const result = order.price * order.count + deliveryPrice + urgencyPrice;

  return `подытог: ${order.price} | доставка: ${deliveryPrice} | срочность: ${urgencyPrice} | итого: ${result}`;
}

/**
 *
 * @param order
 * @returns  null для корректного заказа и текст причины ошибки (ошибок) для некорректного
 */
function validateOrder(order: Order): string | null {
  const orderCount = order.count;
  const orderPrice = order.price;
  const orderTitle = order.title;
  // Массив для сбора причин ошибок
  const errors = [];
  // Проверка количества (целое число больше 0)
  if (!Number.isInteger(orderCount) || orderCount <= 0) {
    errors.push("количество должно быть целым числом больше 0")
  }
  // Number.isFinite() отсеет NaN, Infinity, -Infinity и не-числа
  if (!Number.isFinite(orderPrice) || orderPrice < 0) {
    errors.push("цена должна быть неотрицательным конечным числом");
  }
  // Проверка корректности названия
  if (typeof orderTitle !== "string" || orderTitle.trim() === "") {
     errors.push("название не может быть пустым или состоять из пробелов")
  }
  // Если ошибки есть — собираем их в одну строку
  if (errors.length > 0) {
    return `Ошибка заказа «${orderTitle}»: ${errors.join(", ")}.`;
  }
  return null;
}

function printOrder(order: Order): void {
  const validOrder = validateOrder(order);
  if (typeof validOrder === "string") {
    console.log(validOrder);
    return
  }
  console.log(`${order.title} | ${calculateOrder(order)}`);
}

const orders: Order[] = [
  {
    title: "Набор стикеров",
    price: 250,
    count: 4,
    delivery: "pickup",
    urgency: false,
  },
  {
    title: "Футболка",
    price: 1200,
    count: 2,
    delivery: "courier",
    urgency: true,
  },
  { 
    title: "Значок", 
    price: 150, 
    count: 0, 
    delivery: "pickup", 
    urgency: false 
  },
  {
    title: "Плакат",
    price: -100,
    count: 1,
    delivery: "courier",
    urgency: false,
  },
];

orders.forEach((o) => printOrder(o));
