import { Routes } from '@angular/router';

import { Home } from './component/shared/home/home';
import { LoginComponent } from './component/shared/login/login.component';
import { Logout } from './component/shared/logout/logout';
//
import { RoutedAdminPlist } from './component/blog/routed-admin-plist/routed-admin-plist';
import { RoutedAdminView } from './component/blog/routed-admin-view/routed-admin-view';
import { RoutedUserPlist } from './component/blog/routed-user-plist/routed-user-plist';
import { RoutedUserView } from './component/blog/routed-user-view/routed-user-view';
import { RoutedAdminEdit } from './component/blog/routed-admin-edit/routed-admin-edit';
import { RoutedAdminNew } from './component/blog/routed-admin-new/routed-admin-new';
import { RoutedAdminRemove } from './component/blog/routed-admin-remove/routed-admin-remove';

import { SemperteguiRoutedUserView } from './component/sempertegui/routed-user-view/sempertegui-routed-user-view';
import { SemperteguiRoutedUserPlist } from './component/sempertegui/routed-user-plist/sempertegui-routed-user-plist';
import { SemperteguiRoutedAdminPlist } from './component/sempertegui/routed-admin-plist/sempertegui-routed-admin-plist';
import { SemperteguiRoutedAdminView } from './component/sempertegui/routed-admin-view/sempertegui-routed-admin-view';
import { SemperteguiRoutedAdminEdit } from './component/sempertegui/routed-admin-edit/sempertegui-routed-admin-edit';
import { SemperteguiRoutedAdminRemove } from './component/sempertegui/routed-admin-remove/sempertegui-routed-admin-remove';
import { SemperteguiRoutedAdminNew } from './component/sempertegui/routed-admin-new/sempertegui-routed-admin-new';

import { AdminGuard } from './guards/admin.guard';
import { PendingChangesGuard } from './guards/pending-changes.guard';

//
export const routes: Routes = [
  { path: '', component: Home },
  { path: 'login', component: LoginComponent },
  { path: 'logout', component: Logout },
  //
  { path: 'blog', component: RoutedUserPlist },
  { path: 'blog/post/:id', component: RoutedUserView },
  { path: 'blog/plist', component: RoutedAdminPlist, canActivate: [AdminGuard] },
  { path: 'blog/view/:id', component: RoutedAdminView, canActivate: [AdminGuard] },
  { path: 'blog/new', component: RoutedAdminNew, canActivate: [AdminGuard], canDeactivate: [PendingChangesGuard] },
  { path: 'blog/edit/:id', component: RoutedAdminEdit, canActivate: [AdminGuard], canDeactivate: [PendingChangesGuard] },
  { path: 'blog/remove/:id', component: RoutedAdminRemove, canActivate: [AdminGuard] },
  { path: 'sempertegui', component: SemperteguiRoutedUserPlist },
  { path: 'sempertegui/post/:id', component: SemperteguiRoutedUserView },
  { path: 'sempertegui/plist', component: SemperteguiRoutedAdminPlist, canActivate: [AdminGuard] },
  { path: 'sempertegui/view/:id', component: SemperteguiRoutedAdminView, canActivate: [AdminGuard] },
  { path: 'sempertegui/new', component: SemperteguiRoutedAdminNew, canActivate: [AdminGuard], canDeactivate: [PendingChangesGuard] },
  { path: 'sempertegui/edit/:id', component: SemperteguiRoutedAdminEdit, canActivate: [AdminGuard], canDeactivate: [PendingChangesGuard] },
  { path: 'sempertegui/remove/:id', component: SemperteguiRoutedAdminRemove, canActivate: [AdminGuard] },
];
