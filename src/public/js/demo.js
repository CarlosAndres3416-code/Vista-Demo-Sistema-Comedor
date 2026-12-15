const BENEFICIARIOS_DEMO = [
  {
    id: 1,
    cedula: '28450123',
    nombres: 'Valentina Sofía',
    apellidos: 'Rojas Herrera',
    tipo: 'ATLETA',
    disciplina: 'Atletismo (400m vallas)',
    residencia_delegacion: 'Residencia Olímpica - Ala A',
    categoria_estatus: 'Selección Estadal',
    restriccion_nutricional: 'Sin gluten (Celiaquía)',
    estado: 'ACTIVO'
  },
  {
    id: 2,
    cedula: '29114890',
    nombres: 'Diego Alejandro',
    apellidos: 'Mendoza Salazar',
    tipo: 'ATLETA',
    disciplina: 'Baloncesto',
    residencia_delegacion: 'Residencia Olímpica - Ala B',
    categoria_estatus: 'Alta Competencia',
    restriccion_nutricional: null,
    estado: 'ACTIVO'
  },
  {
    id: 3,
    cedula: '14892310',
    nombres: 'Marcos Antonio',
    apellidos: 'Gutiérrez León',
    tipo: 'PERSONAL_INSTITUCIONAL',
    departamento: 'Dirección Técnica Deportiva',
    cargo_funcion: 'Entrenador Principal',
    estatus_turno: 'Turno Diurno',
    restriccion_nutricional: 'Baja en sodio',
    estado: 'ACTIVO'
  },
  {
    id: 4,
    cedula: '30198452',
    nombres: 'Camila Andrea',
    apellidos: 'Torres Blanco',
    tipo: 'ATLETA',
    disciplina: 'Natación',
    residencia_delegacion: 'Concentración Guárico',
    categoria_estatus: 'Juvenil',
    restriccion_nutricional: null,
    estado: 'SUSPENDIDO'
  },
  {
    id: 5,
    cedula: '18765432',
    nombres: 'Rosa Elena',
    apellidos: 'Campos Silva',
    tipo: 'PERSONAL_INSTITUCIONAL',
    departamento: 'Servicios Generales',
    cargo_funcion: 'Auxiliar de Comedor',
    estatus_turno: 'Turno Rotativo',
    restriccion_nutricional: null,
    estado: 'ACTIVO'
  }
];

const TURNOS_HORARIO = {
  DESAYUNO: { label: 'Desayuno', rango: '06:30 - 08:30' },
  ALMUERZO: { label: 'Almuerzo', rango: '11:30 - 14:00' },
  CENA: { label: 'Cena', rango: '17:30 - 19:30' }
};

function detectarTurnoActual() {
  const hora = new Date().getHours();
  if (hora >= 5 && hora < 11) return 'DESAYUNO';
  if (hora >= 11 && hora < 16) return 'ALMUERZO';
  return 'CENA';
}

function obtenerFechaJornadaHoy() {
  const hoy = new Date();
  const anio = hoy.getFullYear();
  const mes = String(hoy.getMonth() + 1).padStart(2, '0');
  const dia = String(hoy.getDate()).padStart(2, '0');
  return `${anio}-${mes}-${dia}`;
}

function obtenerSesionActual() {
  try {
    const raw = localStorage.getItem('comedor_usuario');
    if (!raw) {
      return {
        nombre: 'Operador de Estación',
        rol: 'OPERADOR_ESTACION',
        modoDemo: true
      };
    }
    return JSON.parse(raw);
  } catch {
    return {
      nombre: 'Operador de Estación',
      rol: 'OPERADOR_ESTACION',
      modoDemo: true
    };
  }
}

function cerrarSesion() {
  localStorage.removeItem('comedor_token');
  localStorage.removeItem('comedor_usuario');
  window.location.href = 'login.html';
}

function formatearRol(rol) {
  const mapa = {
    ADMINISTRADOR: 'Administrador',
    SUPERVISOR_COMEDOR: 'Supervisor',
    OPERADOR_ESTACION: 'Operador de Estación'
  };
  return mapa[rol] || rol;
}