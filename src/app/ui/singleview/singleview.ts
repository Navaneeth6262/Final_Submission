import { Component } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Apiservice } from '../../apiservice';

@Component({
  selector: 'app-singleview',
  imports: [RouterLink],
  templateUrl: './singleview.html',
  styleUrl: './singleview.css',
})
export class Singleview {
  singleproduct:any;
  constructor(private route:ActivatedRoute,private apiservice:Apiservice){}
  ngOnInit(){
    //parameter Mapping
    const productid=this.route.snapshot.paramMap.get('titleid');
    if(productid){
      this.apiservice.getsingleProducts(productid).subscribe((data)=>{
        this.singleproduct=data;
        //console.log(data);
      });
    }
  }

}
