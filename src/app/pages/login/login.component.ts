import {Component, signal} from '@angular/core';
import {AuthService} from '../../services/auth-service';
import {Router} from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})
export class LoginComponent {
  errorMessage = signal<string | undefined>(undefined);

  constructor(private readonly authService: AuthService, private readonly router: Router) {}

  authenticate(username: string, password: string) {
    if (this.authService.authenticate(username, password)) {
      this.router.navigate(['/users/grid']).then();
    } else {
      this.errorMessage.set("Invalid credentials");
    }
  }
}
