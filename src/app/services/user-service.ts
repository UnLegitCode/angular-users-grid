import {inject, Service} from '@angular/core';
import {HttpClient, HttpHeaders} from '@angular/common/http';
import {Observable} from 'rxjs';
import User from '../models/user';

@Service()
export class UserService {
  private readonly httpClient = inject(HttpClient);
  private readonly apiUrl = "http://localhost:3000/users";

  getUsers(): Observable<User[]> {
    return this.httpClient.get<User[]>(this.apiUrl);
  }

  createUser(user: User): Observable<User> {
    return this.httpClient.post<User>(this.apiUrl, JSON.stringify(user), {
      headers: this.createJsonHeaders()
    });
  }

  updateUser(user: User): Observable<User> {
    return this.httpClient.put<User>(`${this.apiUrl}/${user.id}`, JSON.stringify({
      name: user.name,
      age: user.age,
    }), {
      headers: this.createJsonHeaders()
    })
  }

  deleteUser(userId: string): Observable<User> {
    return this.httpClient.delete<User>(`${this.apiUrl}/${userId}`);
  }

  private createJsonHeaders(): HttpHeaders {
    return new HttpHeaders({
      "Content-Type": "application/json"
    });
  }
}
