/* Guarda el progreso si localStorage está disponible. */

"use strict";

const AlmacenLocal = {
  leer(clave, defecto) { try { const v = localStorage.getItem(clave); return v === null ? defecto : JSON.parse(v); } catch { return defecto; } },
  guardar(clave, valor) { try { localStorage.setItem(clave, JSON.stringify(valor)); } catch { /* modo privado o almacenamiento lleno */ } },
};
