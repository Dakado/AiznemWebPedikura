import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { CenikComponent } from './components/cenik/cenik.component';
import { CertifikaceComponent } from './components/certifikace/certifikace';
import { FotogalerieComponent } from './components/fotogalerie/fotogalerie';

export const routes: Routes = [
    { path: '', component: HomeComponent },
    { path: 'cenik', component: CenikComponent },
    { path: 'certifikace', component: CertifikaceComponent },
    { path: 'fotogalerie', component: FotogalerieComponent },
    { path: '**', redirectTo: '' }
];
