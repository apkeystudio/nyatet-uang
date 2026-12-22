/// <reference types="astro/client" />

declare namespace App {
  interface Locals {
    /** Pengguna yang sedang login (diisi oleh middleware), null jika belum login. */
    user: import('./lib/auth').SessionUser | null;
  }
}
