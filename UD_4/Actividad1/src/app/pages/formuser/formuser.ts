import { Component, inject, OnInit, signal, Signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Usuarios } from '../../services/usuarios';
import { ActivatedRoute, Router} from '@angular/router';
import { IUser } from '../../interfaces/iuser';
import { toObservable } from '@angular/core/rxjs-interop';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-formuser',
  styleUrl: './formuser.css',
  templateUrl: './formuser.html',
})

// Una extension muy pesadad me indicaba que implemnete el OnInit para el ngOnInit
export class Formuser {

  private formulario :FormGroup;
  private editando: boolean;
  private usuarios = inject(Usuarios);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  private usuario !: Signal<IUser | undefined>;
  private idParam !: number;
  private cargando : Signal<boolean>;


  constructor(){
    this.editando = false;
    this.cargando = signal(false);

    this.formulario = new FormGroup({
      _id: new FormControl(''),
      id: new FormControl(''),
      first_name: new FormControl('', [Validators.required, Validators.nullValidator]),
      last_name: new FormControl('', [Validators.required, Validators.nullValidator]),
      username: new FormControl('', [Validators.required, Validators.nullValidator]),
      email: new FormControl('', [Validators.required, Validators.nullValidator, Validators.email]),
      image: new FormControl(''),
      password: new FormControl('', [Validators.required, Validators.nullValidator])
    });

    this.formulario.controls["image"].disable()

    // Esto lo hubiera separado a ngInit preo no se puede por usar httpResource
    this.route.params.subscribe(
      (params) => {
          this.idParam = params['id'];
          if (this.idParam != undefined) {
            this.editando = true
            let ref = this.usuarios.getUsuario(this.idParam);
            this.usuario = ref.value;
            this.cargando = ref.isLoading;

            console.log(this.usuario());
          }
        }
      );

      // No entiendo porque pero con dos clics 
      // el formulario carga el contenido.
      this.cargarForm();
  }

  cargarForm() {

    if (this.idParam != undefined) {
      toObservable(this.usuario).subscribe(
        (usuario) => {

          if (usuario == undefined && !this.cargando()){
            // Enviar fuera del formulario
            this.router.navigate(['home']);

          } else if (usuario != undefined){

            this.formulario = new FormGroup({
                _id: new FormControl(usuario._id),
                id: new FormControl(usuario.id),
                first_name: new FormControl(usuario.first_name, [Validators.required, Validators.nullValidator]),
                last_name: new FormControl(usuario.last_name),
                username: new FormControl(usuario.username, [Validators.required, Validators.nullValidator]),
                email: new FormControl(usuario.email),
                image: new FormControl(usuario.image),
                password: new FormControl(usuario.password)
              }
            );

            this.formulario.controls["last_name"].disable();
            this.formulario.controls["email"].disable();
            this.formulario.controls["image"].disable();
            this.formulario.controls["password"].disable();
          }

        }
      );
    }
    
  }

  submit() {
    console.log(this.formulario.value);
    if (!this.editando) {
      let response = this.usuarios.postUsuario(this.formulario.value as IUser)
      response.subscribe((e: any) => {console.log(e)
        if (e?.error != undefined){
          alert(e?.error);
        }
      })
      this.formulario.reset();
    } else {
      let response = this.usuarios.putUsuario(this.formulario.value as IUser);
      response.subscribe((e: any) => {console.log(e)
        if (e?.error != undefined){
          alert(e?.error);
        }
      })
      this.formulario.reset();
      this.router.navigate(['user', this.idParam]);
    }

  }
}
