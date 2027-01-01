import { Injectable } from '@angular/core';
import { CanActivate, Router, UrlTree } from '@angular/router';

// Paginas de cliente so' com login feito
@Injectable({
  providedIn: 'root'
})
export class LoginGuard implements CanActivate {

  constructor(private router: Router) { }

  canActivate(): boolean | UrlTree {
    return localStorage.getItem('userAtual') ? true : this.router.parseUrl('/hoteisPSI/login-registo');
  }
}
