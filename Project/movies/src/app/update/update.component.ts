import { Component, OnInit } from '@angular/core';
import { Movie } from '../movie.model';
import { MovieService } from '../movie.service';
import { Router } from '@angular/router';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-update',
  templateUrl: './update.component.html',
  styleUrls: ['./update.component.css']
})
export class UpdateComponent implements OnInit {

   movie : Movie = {
      id:0,
      name:'',
      director:'',
      ratings:0
     };

  constructor(private movieservice : MovieService,private router:Router,private route: ActivatedRoute){}

  ngOnInit(){
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.movieservice.getMovies().subscribe(movies=>{
      const found=movies.find(m => m.id===id);
      if (found){
      this.movie=found;}
    });
  }

  updateMovie(form: any){
    if (form.invalid){
      return;
    }
    this.movieservice.updateMovie(this.movie.id,this.movie).subscribe(()=>{
      alert('Movie updated successfully!');
      this.router.navigate(['/']);
        });
  }
}

