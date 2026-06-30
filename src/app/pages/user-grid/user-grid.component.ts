import {Component, signal, TemplateRef, ViewChild} from '@angular/core';
import {FormsModule} from "@angular/forms";
import {NgTemplateOutlet} from '@angular/common';
import User from '../../models/user';
import {UserService} from '../../services/user-service';

@Component({
  selector: 'app-user-grid',
  imports: [FormsModule, NgTemplateOutlet],
  templateUrl: './user-grid.component.html',
  styleUrl: './user-grid.component.css',
})
export class UserGridComponent {
  @ViewChild("readOnlyTemplate", { static: false })
  readOnlyTemplate: TemplateRef<any> | undefined;
  @ViewChild("editTemplate", { static: false })
  editTemplate: TemplateRef<any> | undefined;

  editedUser: User | null = null;
  users = signal<User[]>([]);
  isNewRecord: boolean = false;
  statusMessage: string = "";

  constructor(private readonly userService: UserService) {}

  ngOnInit() {
    this.loadUsers();
  }

  private loadUsers() {
    this.userService.getUsers().subscribe(users => {
      this.users.set(users);
    });
  }

  addUser() {
    this.editedUser = new User("", "", 0);
    this.users.update(prev => [...prev, this.editedUser!]);
    this.isNewRecord = true;
  }

  editUser(user: User) {
    this.editedUser = new User(user.id, user.name, user.age);
  }

  loadTemplate(user: User) {
    if (this.editedUser && this.editedUser.id === user.id) {
      return this.editTemplate;
    }
    return this.readOnlyTemplate;
  }

  saveUser() {
    if (this.isNewRecord) {
      this.userService.createUser(this.editedUser!).subscribe(_ => {
        this.statusMessage = "Данные успешно добавлены";
        this.loadUsers();
      });

      this.isNewRecord = false;
      this.editedUser = null;
    } else {
      this.userService.updateUser(this.editedUser!).subscribe(_ => {
        this.statusMessage = "Данные успешно обновлены";
        this.loadUsers();
      });

      this.editedUser = null;
    }
  }

  cancel() {
    if (this.isNewRecord) {
      this.users.update(prev => prev.slice(0, prev.length - 1));
      this.isNewRecord = false;
    }
    this.editedUser = null;
  }

  deleteUser(user: User) {
    this.userService.deleteUser(user.id).subscribe(_ => {
      this.statusMessage = "Данные успешно удалены";
      this.users.update(prev => prev.filter(us => us.id !== user.id));
    });
  }
}
