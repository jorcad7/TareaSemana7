import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Observable } from 'rxjs/internal/Observable';

@Service()
export class Facturas {
    ruta = 'http://localhost/tareaSemana7/backend/api.php'
    
    private readonly http = inject(HttpClient)
    listarEmpresas() : Observable<any[]>{
        return this.http.get<any[]>(this.ruta+'?accion=listarEmpresas')
    }
     listarFacturas() : Observable<any[]>{
        return this.http.get<any[]>(this.ruta+'?accion=listarFacturas')
    }

    obtenerFactura(id: number): Observable<any> {
    return this.http.get<any>(
      this.ruta + '?accion=obtenerFactura&id=' + id
    );
    }
}
