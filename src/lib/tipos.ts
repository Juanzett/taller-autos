export interface PiezaSistema {
  id: string;
  nombre: string;
  funcion: string;
  pista: string;
  x: number;
  y: number;
}

export interface PreguntaQuiz {
  id: string;
  texto: string;
  opciones: string[];
  correcta: number;
  explicacion: string;
  dificultad: 1 | 2 | 3;
}

export interface SistemaMecanico {
  id: string;
  nombre: string;
  subtitulo: string;
  descripcion: string;
  svg: string;
  piezas: PiezaSistema[];
  preguntas: PreguntaQuiz[];
  fuentes: string[];
  verificado: boolean;
}

export interface Disciplina {
  id: string;
  nombre: string;
  sigla: string;
  resumen: string;
  acento: 'cyan' | 'magenta' | 'amber' | 'lime';
  estado: 'activo' | 'proximamente';
  objetivo: string;
  claves: string[];
  setupAuto: { componente: string; detalle: string }[];
  preguntas: PreguntaQuiz[];
  fuentes: string[];
  verificado: boolean;
}
