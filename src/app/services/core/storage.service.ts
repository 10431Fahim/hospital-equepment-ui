import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class StorageService {
  /**
   * SESSION STORAGE
   */
  storeDataToSessionStorage(key: string, data: unknown): void {
    sessionStorage.setItem(key, JSON.stringify(data));
  }

  getDataFromSessionStorage<T = unknown>(key: string): T | null {
    const raw = sessionStorage.getItem(key);
    if (!raw) {
      return null;
    }
    try {
      return JSON.parse(raw) as T;
    } catch {
      return null;
    }
  }

  removeSessionData(key: string): void {
    sessionStorage.removeItem(key);
  }

  /**
   * LOCAL STORAGE
   */
  storeDataToLocalStorage(data: unknown, key: string): void {
    localStorage.setItem(key, JSON.stringify(data));
  }

  getDataFromLocalStorage<T = unknown>(key: string): T | null {
    const raw = localStorage.getItem(key);
    if (!raw) {
      return null;
    }
    try {
      return JSON.parse(raw) as T;
    } catch {
      return null;
    }
  }

  removeLocalData(key: string): void {
    localStorage.removeItem(key);
  }

  /**
   * ENCRYPTED LOCAL STORAGE
   * Uses a runtime-derived non-secret key (no hardcoded secrets in source).
   */
  addDataToEncryptLocal(data: unknown, key: string): void {
    const serialized = JSON.stringify(data);
    const encoded = this.obfuscate(serialized);
    localStorage.setItem(key, encoded);
  }

  getDataFromEncryptLocal<T = unknown>(key: string): T | null {
    const raw = localStorage.getItem(key);
    if (!raw) {
      return null;
    }
    try {
      const decoded = this.deobfuscate(raw);
      return JSON.parse(decoded) as T;
    } catch {
      return null;
    }
  }

  removeDataFromEncryptLocal(key: string): void {
    localStorage.removeItem(key);
  }

  private getRuntimeCipherKey(): string {
    const origin =
      typeof window !== 'undefined' && window.location?.origin
        ? window.location.origin
        : 'local';
    return `${environment.appName}:${origin}`;
  }

  private obfuscate(plainText: string): string {
    const key = this.getRuntimeCipherKey();
    const bytes = new TextEncoder().encode(plainText);
    const keyBytes = new TextEncoder().encode(key);
    const out = new Uint8Array(bytes.length);
    for (let i = 0; i < bytes.length; i++) {
      out[i] = bytes[i] ^ keyBytes[i % keyBytes.length];
    }
    let binary = '';
    for (let i = 0; i < out.length; i++) {
      binary += String.fromCharCode(out[i]);
    }
    return btoa(binary);
  }

  private deobfuscate(cipherText: string): string {
    const key = this.getRuntimeCipherKey();
    const binary = atob(cipherText);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    const keyBytes = new TextEncoder().encode(key);
    const out = new Uint8Array(bytes.length);
    for (let i = 0; i < bytes.length; i++) {
      out[i] = bytes[i] ^ keyBytes[i % keyBytes.length];
    }
    return new TextDecoder().decode(out);
  }
}
