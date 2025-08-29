import { Injectable } from "@angular/core";
import {HttpClient} from '@angular/common/http'
import {Observable } from 'rxjs';
import { Movie } from "./movie.model";


@Injectable({
    providedIn: 'root'
})

export class MovieService {
    private url = "http://localhost:5000/movies";

    constructor(private http:HttpClient) { }

    getMovies() : Observable<Movie[]>{
    return this.http.get<Movie[]>(this.url);}

    addMovie(movie: Movie) : Observable<any>{
    return this.http.post<any>(this.url,movie);}

    deleteMovie(id:number) : Observable<any>{
    return this.http.delete<any>(`${this.url}/${id}`);}
    
    updateMovie(id:number,movie:Movie) : Observable<any>{
    return this.http.put<any>(`${this.url}/${id}`,movie);}
    


    }




