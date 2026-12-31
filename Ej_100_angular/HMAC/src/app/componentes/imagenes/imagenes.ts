import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, ParamMap } from '@angular/router';


@Component({
  imports: [],
  selector: 'app-imagenes',
  styleUrl: './imagenes.css',
  templateUrl: './imagenes.html',
})
export class Imagenes implements OnInit {
  idLibro: number;
  constructor(private route: ActivatedRoute){}

  ngOnInit(){
    this.route.parent.paramMap.subscribe((params: ParamMap) => {
      this.idLibro = +params.get('id');
    });
  }
}
