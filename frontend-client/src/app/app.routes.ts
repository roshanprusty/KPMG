import { Routes } from '@angular/router';

import { LoginComponent }
    from './auth/login/login.component';

import { ProductListComponent }
    from './products/product-list/product-list.component';

import { AddProductComponent }
    from './products/add-product/add-product.component';

export const routes: Routes = [

    {
        path: '',
        redirectTo: 'login',
        pathMatch: 'full'
    },

    {
        path: 'login',
        component: LoginComponent
    },

    {
        path: 'products',
        component: ProductListComponent
    },

    {
        path: 'products/add',
        component: AddProductComponent
    }
];