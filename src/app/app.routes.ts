import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { ProjectDetail } from './components/project-detail/project-detail';
import { Photography } from './components/photography/photography';
import { AboutMe } from './components/about-me/about-me';
import { Resume } from './components/resume/resume';

export const routes: Routes = [
  { path: 'home', component: Home, title: 'Ethan Huber | Personal Website' },
  { path: 'projects', redirectTo: '/home', pathMatch: 'full' },
  { path: 'projects/:title', component: ProjectDetail, title: 'Projects | Ethan Huber' },
  { path: 'photography', component: Photography, title: 'Photography | Ethan Huber' },
  { path: 'about-me', component: AboutMe, title: 'About Me | Ethan Huber' },
  { path: 'resume', component: Resume, title: 'Resume | Ethan Huber' },
  { path: '', redirectTo: '/home', pathMatch: 'full' },
  { path: '**', redirectTo: '/home' },
];
