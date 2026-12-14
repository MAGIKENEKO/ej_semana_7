import { Asignatura, Calificaciones, Curso } from "../model/model";

export function inicializarCalificaciones(c: Curso): Calificaciones {
  return c.asignaturas.map((asignatura) => ({ asignatura, nota: 0 }));
}

function existeAsignatura(calificaciones: Calificaciones, asignatura: Asignatura): boolean {
  return calificaciones.some((c) => c.asignatura === asignatura);
}

function cambiarNota(calificaciones: Calificaciones, asignatura: Asignatura, incremento: number): Calificaciones {
  if (!existeAsignatura(calificaciones, asignatura)) {
    return calificaciones;
  }
  return calificaciones.map((c) =>
    c.asignatura === asignatura
      ? { ...c, nota: Math.min(10, Math.max(0, c.nota + incremento)) }
      : c
  );
}

export function subirNota(calificaciones: Calificaciones, asignatura: Asignatura): Calificaciones {
  return cambiarNota(calificaciones, asignatura, 1);
}

export function bajarNota(calificaciones: Calificaciones, asignatura: Asignatura): Calificaciones {
  return cambiarNota(calificaciones, asignatura, -1);
}

export function añadirAsignatura(calificaciones: Calificaciones, asignatura: Asignatura): Calificaciones {
  if (existeAsignatura(calificaciones, asignatura)) {
    return calificaciones;
  }
  return [...calificaciones, { asignatura, nota: 0 }];
}

export function borrarAsignatura(calificaciones: Calificaciones, asignatura: Asignatura): Calificaciones {
  if (!existeAsignatura(calificaciones, asignatura)) {
    return calificaciones;
  }
  return calificaciones.filter((c) => c.asignatura !== asignatura);
}

export function calcularMedia(calificaciones: Calificaciones): number {
  if (calificaciones.length === 0) {
    return 0;
  }
  const suma = calificaciones.reduce((total, c) => total + c.nota, 0);
  return Number((suma / calificaciones.length).toFixed(2));
}
