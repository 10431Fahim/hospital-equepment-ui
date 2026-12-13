import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import {
  FilterProductPayload,
  FilterProductVariantPayload,
  ProductItem,
  ProductVariantItem,
  SaveProductPayload,
  SaveProductVariantPayload,
  UpdateProductVariantPayload,
} from '../../interfaces/common/product.interface';
import { ResponsePayload } from '../../interfaces/core/response-payload.interface';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  private readonly http = inject(HttpClient);
  private readonly apiBase = `${environment.apiBaseLink}/api/product`;

  getAllProducts(
    filter: FilterProductPayload = {},
  ): Observable<ResponsePayload<ProductItem[]>> {
    return this.http.post<ResponsePayload<ProductItem[]>>(
      `${this.apiBase}/get-all`,
      filter,
    );
  }

  getProductById(id: string): Observable<ResponsePayload<ProductItem>> {
    return this.http.get<ResponsePayload<ProductItem>>(
      `${this.apiBase}/get-by-id/${id}`,
    );
  }

  createProduct(
    payload: SaveProductPayload,
  ): Observable<ResponsePayload<ProductItem>> {
    return this.http.post<ResponsePayload<ProductItem>>(
      `${this.apiBase}/add`,
      payload,
    );
  }

  updateProduct(
    id: string,
    payload: Partial<SaveProductPayload>,
  ): Observable<ResponsePayload<ProductItem>> {
    return this.http.put<ResponsePayload<ProductItem>>(
      `${this.apiBase}/update/${id}`,
      payload,
    );
  }

  setProductActive(
    id: string,
    isActive: boolean,
    reason?: string,
  ): Observable<ResponsePayload<ProductItem>> {
    return this.http.put<ResponsePayload<ProductItem>>(
      `${this.apiBase}/set-active/${id}`,
      reason ? { isActive, reason } : { isActive },
    );
  }

  getVariantsByProduct(
    productId: string,
    filter: FilterProductVariantPayload = {},
  ): Observable<ResponsePayload<ProductVariantItem[]>> {
    return this.http.post<ResponsePayload<ProductVariantItem[]>>(
      `${this.apiBase}/variant/get-by-product/${productId}`,
      filter,
    );
  }

  createVariant(
    payload: SaveProductVariantPayload,
  ): Observable<ResponsePayload<ProductVariantItem>> {
    return this.http.post<ResponsePayload<ProductVariantItem>>(
      `${this.apiBase}/variant/add`,
      payload,
    );
  }

  getOrCreateVariant(
    payload: SaveProductVariantPayload,
  ): Observable<ResponsePayload<ProductVariantItem>> {
    return this.http.post<ResponsePayload<ProductVariantItem>>(
      `${this.apiBase}/variant/get-or-create`,
      payload,
    );
  }

  updateVariant(
    id: string,
    payload: UpdateProductVariantPayload,
  ): Observable<ResponsePayload<ProductVariantItem>> {
    return this.http.put<ResponsePayload<ProductVariantItem>>(
      `${this.apiBase}/variant/update/${id}`,
      payload,
    );
  }

  setVariantActive(
    id: string,
    isActive: boolean,
    reason?: string,
  ): Observable<ResponsePayload<ProductVariantItem>> {
    return this.http.put<ResponsePayload<ProductVariantItem>>(
      `${this.apiBase}/variant/set-active/${id}`,
      reason ? { isActive, reason } : { isActive },
    );
  }
}
