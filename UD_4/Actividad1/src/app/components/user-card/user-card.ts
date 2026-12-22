import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { IUser } from '../../interfaces/iuser';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-user-card',
  styleUrl: './user-card.css',
  templateUrl: './user-card.html',
})
export class UserCard implements OnInit {

  @Input() usuario !: IUser;
  @Output() borrarEmit = new EventEmitter<IUser>();

  ngOnInit(){
    console.log(this.usuario)
  }

  getNombreCompleto(): string {
    return this.usuario.first_name + " " + this.usuario.last_name;
  }
  
  borrar() {
    this.borrarEmit.emit(this.usuario);
  }
}
