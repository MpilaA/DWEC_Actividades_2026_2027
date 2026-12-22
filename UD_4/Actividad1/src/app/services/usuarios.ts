import { inject, Service, signal, Signal } from '@angular/core';
import { IUser } from '../interfaces/iuser';
import { IPageDto } from '../interfaces/ipagedto';
import { HttpClient, httpResource, HttpResourceRef } from '@angular/common/http';

@Service()
export class Usuarios {
    
    private http = inject(HttpClient);
    private urlBase = "https://peticiones.online/api/"

    constructor(){
        
    }

    getPagina(pagina: number): HttpResourceRef<IPageDto | undefined>{
        let url = this.urlBase + `users?page=${pagina}`;

        return httpResource<IPageDto>(() => url);
    }

    getUsuario(id: number): HttpResourceRef<IUser | undefined>{
        let url = this.urlBase + `users/${id}`;

        let ref : HttpResourceRef<IUser | undefined> = httpResource<IUser>(() => url)

        console.log(ref.status());
        return ref;
    }

    postUsuario(usuarioNuevo: IUser) {
        
        let url = this.urlBase + "users";

        return this.http.post(url, {
            first_name: usuarioNuevo.first_name,
            last_name: usuarioNuevo.last_name,
            email: usuarioNuevo.email,
            username: usuarioNuevo.username,
            password: usuarioNuevo.password
        }
        );
        
    }

    putUsuario(usuario: IUser) {
        let url = this.urlBase + `users/${usuario._id}`;

        return this.http.put(url, {
            first_name: usuario.first_name,
            username: usuario.username,
        });

        
    }


    deleteUsuario(usuario: IUser) {
        let url = this.urlBase + `users/${usuario.id}`;
        this.http.delete(url);
    }
}
