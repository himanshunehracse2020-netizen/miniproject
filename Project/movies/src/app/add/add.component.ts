import { Component } from '@angular/core';
import{MovieService} from'../movie.service';
import { Movie } from '../movie.model';
import { Router } from '@angular/router';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-add',
  templateUrl: './add.component.html',
  styleUrls: ['./add.component.css']
})
export class AddComponent {
 
   movie : Movie = {
    id:0,
    name:'',
    director:'',
    ratings:0
   };

   constructor(private movieservice : MovieService ,private router:Router,private route: ActivatedRoute){}

  addMovie(form: any){
    if (form.invalid){
      return;
    }
    this.movieservice.addMovie(this.movie).subscribe({
      next:(res)=>
        {alert("Movie added successfully!'");this.movie={id:0 , name:'',director:'', ratings:0 };this.router.navigate(['/'])},
      error:(err)=>
        {console.error(err);alert('Failed to add movie');}
      })


   }
  }




