import { Service } from '@angular/core';

@Service()
export class AuthService {

  private _isAuthenticated = false;

  authenticate(username: string, password: string) {
    if (username === "admin" && password === "admin123") {
      this._isAuthenticated = true;

      return true;
    }

    return false;
  }

  get isAuthenticated() {
    return this._isAuthenticated;
  }
}
