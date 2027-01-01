export function total(price, quantity) {
  if (quantity >= 20) return quantity * price * 0.9;
  return quantity * price;
}
