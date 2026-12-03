import { Component } from '@angular/core';
import { Order } from '../models/order';
import { ItemOrder } from '../models/orderModel';
import { Item } from '../models/itemModel';

@Component({
  imports: [],
  selector: 'app-pedidos',
  styleUrl: './pedidos.css',
  templateUrl: './pedidos.html',
})
export class Pedidos {
  public orders: ItemOrder[];
  public itemsInSelectedOrders: Item[];

  constructor(){
    this.orders = orders;
  }
  public viewDetails(order: Order){
    this.itemsInSelectedOrders = order.getItemsOrdered();
  }
}
