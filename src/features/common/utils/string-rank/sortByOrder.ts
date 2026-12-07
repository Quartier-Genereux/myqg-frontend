interface OrderObject {
  order: string;
}

export function sortByOrder(a: OrderObject, b: OrderObject) {
  if (a.order > b.order) return 1;
  if (a.order < b.order) return -1;
  return 0;
}
