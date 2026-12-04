import { Component } from '@angular/core';
import { DatePipe } from '@angular/common';
import { Order } from '../models/order';
import { Item } from '../models/itemModel';
import { orders } from '../models/matrizPedidos'; // Ajusta la ruta a donde tengas tu array `orders`
import { items } from '../models/matrizElementos';  // Ajusta la ruta a donde tengas tu array `items`

@Component({
  imports: [DatePipe],
  selector: 'app-pedidos',
  styleUrl: './pedidos.css',
  templateUrl: './pedidos.html',
})
export class Pedidos {
  public orders: Order[] = orders;
  public catalog: Item[] = items;
  public itemsInSelectedOrders: Item[] | null = null;

  public viewDetails(order: Order): void {
    this.itemsInSelectedOrders = order.getItemsOrdered(this.catalog);
  }
}