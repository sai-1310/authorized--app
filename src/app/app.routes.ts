// import { Routes } from '@angular/router';
// import { LoginComponent } from './pages/login/login.component';
// import { RegisterComponent } from './pages/register/register.component';
// import { MainLayoutComponent } from './layout/main-layout/main-layout.component';
// // import { NotesComponent } from './pages/notes/notes.component';
// import { authGuard } from './services/authguard/auth.guard';

// export const routes: Routes = [

//   { path: '', redirectTo: 'login', pathMatch: 'full' },

//   { path: 'login', component: LoginComponent },
//   { path: 'register', component: RegisterComponent },

//   {
//     path: 'dashboard',
//     component: MainLayoutComponent,
//     // canActivate: [authGuard],
//     children: [
//     //   { path: 'notes', component: NotesComponent },
//       { path: '', redirectTo: 'notes', pathMatch: 'full' }
//     ]
//   }
// ];



import { Routes } from '@angular/router';
import { LoginComponent } from './pages/login/login.component';
import { RegisterComponent } from './pages/register/register.component';
import { MainLayoutComponent } from './layout/main-layout/main-layout.component';
import { authGuard } from './services/authguard/auth.guard';
import { TrashComponent } from './pages/trash/trash.component';
import { ArchiveComponent } from './pages/archive/archive.component';



export const routes: Routes = [

  { path: '', redirectTo: 'login', pathMatch: 'full' },

  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },

  {
    path: 'dashboard',
    component: MainLayoutComponent,
    canActivate: [authGuard],
   children: [
  {
    path: 'notes',
    loadComponent: () =>
      import('./pages/notes/notes.component')
        .then(m => m.NotesComponent)
  },
  {
    path: 'trash',
    loadComponent: () =>
      import('./pages/trash/trash.component')
        .then(m => m.TrashComponent)
  },
  {
        path: 'archive',
        loadComponent: () =>
          import('./pages/archive/archive.component').then(m => m.ArchiveComponent)
  },
  { path: '', redirectTo: 'notes', pathMatch: 'full' }
]

  },

  { path: '**', redirectTo: 'login' }
];
