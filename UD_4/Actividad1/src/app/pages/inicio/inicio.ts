import { Component, EnvironmentInjector, inject, OnInit, runInInjectionContext } from '@angular/core';
import { Usuarios } from '../../services/usuarios';
import { UserCard } from '../../components/user-card/user-card';
import { IUser } from '../../interfaces/iuser';
import Swal from 'sweetalert2';
import { subscribeOn } from 'rxjs';
import { toObservable } from '@angular/core/rxjs-interop';

@Component({
  imports: [UserCard],
  selector: 'app-inicio',
  styleUrl: './inicio.css',
  templateUrl: './inicio.html',
})
export class Inicio implements OnInit {

  private usuarios = inject(Usuarios);

  private pagina: number;

  private usuariosPage;

  private maxPaginas;

  private injector = inject(EnvironmentInjector);


  constructor(){
    this.pagina = 1;
    this.maxPaginas = this.pagina

    this.usuariosPage = this.usuarios.getPagina(this.pagina);
    console.log(this.usuariosPage.value()?.results);
  }
  ngOnInit(): void {
    let paginas = this.usuariosPage.value()?.total_pages;

    if (paginas != undefined) {
      toObservable(this.usuariosPage.value).subscribe(
        (page) => {this.maxPaginas = page?.total_pages as number}
      );
    }
  }

  /* Para la version con flechas */

  paginaSiguiente() {
    this.pagina += 1
    runInInjectionContext(this.injector, () => {
      this.usuariosPage = this.usuarios.getPagina(this.pagina);
    });
  }

  paginaAnetrior() {
    this.pagina -= 1
    runInInjectionContext(this.injector, () => {
      this.usuariosPage = this.usuarios.getPagina(this.pagina);
    });
  }

    /* Comentado ya que no se usa por 
    el aparatado en html que no funciona */

/*   listarPaginas(): Array<number> {
    let lista: Array<number> = new Array();
    for(let i = 1; i < this.maxPaginas; i++){
      lista.push(i);
    }

    return lista;
  }

  irPagina(pagina: number) {
    this.pagina = pagina
    runInInjectionContext(this.injector, () => {
      this.usuariosPage = this.usuarios.getPagina(pagina);
    });
  } */

  borrarUsuario(uBorrar: IUser) {
    //   let index = this.usuarios.lista().indexOf(uBorrar);
    //   this.usuarios.lista().splice(index, 1);
    const swalWithBootstrapButtons = Swal.mixin({
      customClass: {
        confirmButton: "btn btn-success",
        cancelButton: "btn btn-danger"
      },
      buttonsStyling: false
    }
    );
    swalWithBootstrapButtons.fire({
      title: "¿Estas seguro?",
      text: "Deseas destruir a" + uBorrar.first_name + uBorrar.last_name,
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
        console.log(this.usuarios.deleteUsuario(uBorrar));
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
