import { Component, OnInit } from '@angular/core';
import { MovieService } from '../movie.service';
import { Router } from '@angular/router';
import { Movie } from '../movie.model';


@Component({
  selector: 'app-display',
  templateUrl: './display.component.html',
  styleUrls: ['./display.component.css']
})
export class DisplayComponent implements OnInit {
  movies:Movie[]=[];

  constructor(private movieservice : MovieService,private router:Router){}

  ngOnInit():void{
    this.loadMovies();

  }

  loadMovies(){
    this.movieservice.getMovies().subscribe(data=>{this.movies=data;});
  }


  deleteMovie(id:number){
    if(confirm("Are you sure you want to delete this movie?")){
      this.movieservice.deleteMovie(id).subscribe(()=>{this.loadMovies();});

    }
  }
  
  updateMovie(id:number){
    this.router.navigate(['/update',id]);
  }
    
  }

