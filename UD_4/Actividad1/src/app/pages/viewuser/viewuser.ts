import { Component, inject, signal, Signal, WritableSignal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Usuarios } from '../../services/usuarios';
import { IUser } from '../../interfaces/iuser';
import { toObservable } from '@angular/core/rxjs-interop';
import Swal from 'sweetalert2';

@Component({
  imports: [RouterLink],
  selector: 'app-viewuser',
  styleUrl: './viewuser.css',
  templateUrl: './viewuser.html',
})
export class Viewuser {

  private route = inject(ActivatedRoute);

  private router = inject(Router);
  
  private usuarios = inject(Usuarios);

  private usuario !: Signal<IUser>;
  /* private usuario : IUser; */
  private idParam !: number;
  private cargando : Signal<boolean>;

  constructor() {
    this.cargando = signal(false);

    let usuarioBlank : Signal<IUser> = signal({
      first_name:"",
      last_name:"",
      username:"",
      email:"",
      image:"",
      password:""
    });

    this.usuario = usuarioBlank;
    
    this.route.params.subscribe(
      (params) => {
        this.idParam = params['id'];
          let ref = this.usuarios.getUsuario(this.idParam);
          this.usuario = ref.value as WritableSignal<IUser>;
          this.cargando = ref.isLoading;

          console.log(this.usuario());
      }
    );

    if (this.idParam != undefined) {
      toObservable(this.cargando).subscribe(
        (cargando) => {

          if (this.usuario == usuarioBlank && !cargando){
            // Enviar fuera
            this.router.navigate(['404']);
          }
        }
      );
    } else {
      this.router.navigate(['404']);
    }
  }

  borrar() {
    const swalWithBootstrapButtons = Swal.mixin({
      customClass: {
        confirmButton: "btn btn-success",
        cancelButton: "btn btn-danger"
      },
      buttonsStyling: false
    });
    swalWithBootstrapButtons.fire({
      title: "¿Estas seguro?",
      text: "Deseas destruir a"+ this.usuario().first_name + this.usuario().last_name,
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Si, quiero borrar",
      cancelButtonText: "No, queiro conservarlo",
      reverseButtons: true
    }).then((result) => {
      if (result.isConfirmed) {
        swalWithBootstrapButtons.fire({
          title: "Borrado",
          text: "Quitaste un usuario.",
          icon: "success"
        });
        console.log(this.usuarios.deleteUsuario(this.usuario()));
      }
      else if (result.dismiss === Swal.DismissReason.cancel)
        /* Read more about handling dismissals below */
        swalWithBootstrapButtons.fire({
          title: "No lo borraste",
          text: "Sigue estando en la lista",
          icon: "error"
        });
    });
  }
}
