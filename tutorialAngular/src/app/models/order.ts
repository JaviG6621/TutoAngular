import { ItemOrder }  from './orderModel';
import { Item } from './itemModel'; // Ajusta la ruta y el nombre de exportación según tu modelo Item

export class Order {
  constructor(
    public orderId: number,
    public orderDate: Date,
    public delivered: boolean,
    public deliveryDate: Date,
    public items: ItemOrder[]
  ) {}

  getDeliveryStatus(): string {
    return this.delivered ? 'Yes' : 'No';
  }

  totalPrice(catalog: Item[]): number {
    let total: number = 0;

    for (const itemOrdered of this.items) {
      for (const item of catalog) {
        if (item.itemId === itemOrdered.itemId) {
          total += item.unitPrice * itemOrdered.count;
          break;
        }
      }
    }

    return total;
  }

  getItemsOrdered(catalog: Item[]): Item[] {
    const orderedItems: Item[] = [];

    for (const itemOrdered of this.items) {
      for (const item of catalog) {
        if (item.itemId === itemOrdered.itemId) {
          orderedItems.push(item);
          break;
        }
      }
    }

    return orderedItems;
  }
}