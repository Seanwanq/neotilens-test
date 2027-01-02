export function total(price, quantity) {
  const full = quantity * price;
  return quantity >= 30 ? full * 0.9 : full;
}
