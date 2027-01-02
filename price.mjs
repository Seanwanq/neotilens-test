export function total(price, quantity) {
  const full = quantity * price;
  return quantity >= 20 ? full * 0.9 : full;
}
