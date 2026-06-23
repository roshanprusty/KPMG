import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';

@Injectable({
    providedIn: 'root'
})
export class ProductService {

    constructor(
        private http: HttpClient
    ) { }

    getProducts() {

        return this.http.get(
            `${environment.apiUrl}/products/`
        );
    }

    getDepartments() {

        return this.http.get(
            `${environment.apiUrl}/departments/`
        );
    }

    addProduct(data: any) {

        return this.http.post(
            `${environment.apiUrl}/products/`,
            data
        );
    }
}