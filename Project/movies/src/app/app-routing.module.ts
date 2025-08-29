import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AddComponent } from './add/add.component';
import { DisplayComponent } from './display/display.component';
import { UpdateComponent } from './update/update.component';


const routes: Routes = [
  {path:'add',component: AddComponent},
  {path:'',component: DisplayComponent},
  {path:'display',component: DisplayComponent},
  {path:'update/:id',component: UpdateComponent}

  
 
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
