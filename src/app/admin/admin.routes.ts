import { Routes } from '@angular/router';
import { Panel } from './panel/panel';

const adminRoutes: Routes = [{ path: '', component: Panel, title: 'Panel de guías' }];

// export default: loadChildren puede devolver import() directo.
export default adminRoutes;
