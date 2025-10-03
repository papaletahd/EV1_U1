import { Routes } from '@angular/router';
import { InicioComponent } from './inicio/inicio.component';
import { SobreMiComponent } from './sobre-mi/sobre-mi.component';
import { MisHabilidadesComponent } from './mis-habilidades/mis-habilidades.component';

export const routes: Routes = [
	{ path: '', component: InicioComponent },
	{ path: 'sobre-mi', component: SobreMiComponent },
	{ path: 'mis-habilidades', component: MisHabilidadesComponent },
	{ path: '**', redirectTo: '' }
];
