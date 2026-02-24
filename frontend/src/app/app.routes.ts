import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home';
import { CreateComponent } from './pages/create/create';
// import { UpdateComponent } from './pages/update/update';
// import { DeleteComponent } from './pages/delete/delete';

export const routes: Routes = [
  {
    path: '',
    component: HomeComponent
  },
  {
    path: 'create',
    component: CreateComponent
  },
//   {
//     path: 'update',
//     component: UpdateComponent
//   },
//   {
//     path: 'delete',
//     component: DeleteComponent
//   }
];