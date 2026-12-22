import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Routes } from '@angular/router';
import { AuthLayout } from '../../layouts';
import { provideIcons } from '../../shared/ui/icons';

@Component({
  selector: 'app-sign-up-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="p-6">
      <h1 i18n="@@auth.signUp.title" class="text-2xl font-bold">Crear cuenta</h1>
    </section>
  `,
})
export class SignUpPage {}

@Component({
  selector: 'app-verify-email-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="p-6">
      <h1 i18n="@@auth.verifyEmail.title" class="text-2xl font-bold">Verificar correo</h1>
    </section>
  `,
})
export class VerifyEmailPage {}

@Component({
  selector: 'app-login-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="p-6">
      <h1 i18n="@@auth.login.title" class="text-2xl font-bold">Ingresar</h1>
    </section>
  `,
})
export class LoginPage {}

@Component({
  selector: 'app-reset-password-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="p-6">
      <h1 i18n="@@auth.resetPassword.title" class="text-2xl font-bold">Recuperar contraseña</h1>
    </section>
  `,
})
export class ResetPasswordPage {}

export const AUTH_ROUTES: Routes = [
  {
    path: '',
    component: AuthLayout,
    providers: [provideIcons()],
    children: [
      { path: 'registro', component: SignUpPage, title: $localize`:@@route.signUp:Crear cuenta` },
      {
        path: 'registro/verificar',
        component: VerifyEmailPage,
        title: $localize`:@@route.verifyEmail:Verificar correo`,
      },
      { path: 'login', component: LoginPage, title: $localize`:@@route.login:Ingresar` },
      {
        path: 'recuperar',
        component: ResetPasswordPage,
        title: $localize`:@@route.resetPassword:Recuperar contraseña`,
      },
    ],
  },
];
