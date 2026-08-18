import { TemaPreset, temasDisponibles } from '../theme/presets';

export interface CampanaItem {
  campaign_id: number;
  campana: string;
  cliente: string;
  cliente_clave: string;
  fecha_inicio?: string;
  fecha_fin?: string;
}

export interface MaterialDistribucion {
  sku: string;
  nombre_material: string;
  cantidad: number;
  imagenes: string[];
}

export interface Sucursal {
  id_sucursal: number;
  nombre: string;
  zona: string;
  farm_id: string;
  filial: string;
  consecutivo_historico: number;
  direccion?: string;
  colonia?: string;
  codigo_postal?: string;
  ciudad?: string;
  estado?: string;
  materiales: MaterialDistribucion[];
}

export interface AppConfig {
  carpetas: Record<string, boolean>;
  archivos: Record<string, boolean>;
  embalaje: Record<string, Record<string, string>>;
  motivos: Record<string, string>;
}

export interface TicketReportado {
  codigo_ticket: string;
  sku: string;
  nombre_material: string;
  comentario_nest?: string;
  tipo_ticket: string;
  estatus_ticket: string;
  guia?: string;
  estatus_guia?: string;
  es_extra: boolean;
}

export interface Reporte {
  id_sucursal: number;
  nombre_sucursal: string;
  zona: string;
  farm_id: string;
  consecutivo: number;
  num_alertas: number;
  estatus_encuesta: string;
  estatus_seguimiento: string;
  fecha_creacion: string;
  tickets: TicketReportado[];
}

export interface TicketResumen {
  id_ticket: number;
  id_campana: number;
  id_ticket_nest?: string;
  id_sucursal: number;
  nombre_sucursal?: string;
  responsable: string;
  estatus: string;
  fecha_emision?: string;
  fecha_resolucion: string;
  faltante: boolean;
  total_materiales: number;
  motivo: string;
  tipo_embalaje: string;
  costo: CostoCategoria;
}

type TicketDbEntry = TicketResumen & { detalle: RegistrarTicketInput };

export type CostoCategoria = 'BL' | 'BM' | 'Cliente';

export interface MaterialFaltanteInput {
  sku: string;
  nombre_material: string;
  cantidad_faltante: number;
  comentario?: string;
}

export interface RegistrarTicketInput {
  id_campana: number;
  id_sucursal: number;
  id_ticket_nest: string;
  inicio_revision: string;
  fin_revision: string;
  responsable: string;
  motivo: string;
  fecha_emision?: string;
  fecha_resolucion: string;
  faltante: boolean;
  costo: CostoCategoria;
  tipo_embalaje: string;
  comentarios?: string;
  materiales: MaterialFaltanteInput[];
}

export interface RegistroValidacion {
  id_registro: number;
  id_campana: number;
  id_sucursal: number;
  responsable: string;
  costo: CostoCategoria;
  tipo_embalaje: string;
  comentarios_adicionales?: string;
  inicio_revision: string;
  fin_revision: string;
  fecha_resolucion: string;
}

export interface TicketValidado {
  id_registro: number;
  codigo_ticket: string;
  sku: string;
  nombre_material: string;
  cantidad_faltante: number;
  motivo: string;
  comentario?: string;
  es_extra: boolean;
}

export interface RegistrarValidacionInput {
  id_campana: number;
  id_sucursal: number;
  responsable: string;
  costo: CostoCategoria;
  tipo_embalaje: string;
  comentarios_adicionales?: string;
  inicio_revision: string;
  fin_revision: string;
  fecha_resolucion: string;
  tickets: {
    codigo_ticket: string;
    sku: string;
    nombre_material: string;
    cantidad_faltante: number;
    motivo: string;
    comentario?: string;
    es_extra: boolean;
  }[];
}

export type RolFuncionalNexus = 'sac' | 'dymc';
export type RolFaltantesCodigo = 'auxiliar' | 'admin' | 'developer';

export interface PermisoNav {
  codigo: string;
  descripcion: string;
}

export interface RolFaltantes {
  codigo: RolFaltantesCodigo;
  nombre: string;
  permisos: string[];
}

export interface EmpleadoAcceso {
  id_empleado: number;
  nombre: string;
  correo: string;
  rol_funcional_nexus: RolFuncionalNexus;
  rol_faltantes: RolFaltantesCodigo;
}

export interface PersonalizacionUsuario {
  temaId: string;
}

// --- MOCK DATA ---

const mockCampanas: CampanaItem[] = [
  { campaign_id: 1, campana: 'FDA MAY26', cliente: 'Farmacias del Ahorro', cliente_clave: 'FDA' },
  { campaign_id: 2, campana: 'DQ JUN26', cliente: 'Dairy Queen', cliente_clave: 'DQ' },
  { campaign_id: 3, campana: 'YZA JUN26', cliente: 'Farmacias YZA', cliente_clave: 'YZA' },
  { campaign_id: 4, campana: 'TIM HORTONS MAY26', cliente: 'Tim Hortons', cliente_clave: 'TH' },
  { campaign_id: 5, campana: 'FAB JUN26', cliente: 'Farmacias Benavides', cliente_clave: 'FAB' },
  { campaign_id: 6, campana: 'KIOSKO MAY26', cliente: 'Mi Kiosko', cliente_clave: 'MK' },
];

const NUEVAS_CAMPANAS: { campaign_id: number; campana: string; cliente: string; cliente_clave: string }[] = [
  { campaign_id: 7, campana: 'FDA MAMÁS 2026', cliente: 'Farmacias del Ahorro', cliente_clave: 'FDA' },
  { campaign_id: 8, campana: 'FDA JUN26-1', cliente: 'Farmacias del Ahorro', cliente_clave: 'FDA' },
  { campaign_id: 9, campana: 'FDA JUL26-1', cliente: 'Farmacias del Ahorro', cliente_clave: 'FDA' },
  { campaign_id: 10, campana: 'FDA SALUD VISUAL26', cliente: 'Farmacias del Ahorro', cliente_clave: 'FDA' },
  { campaign_id: 11, campana: 'DQ PHOTO OP', cliente: 'Dairy Queen', cliente_clave: 'DQ' },
  { campaign_id: 12, campana: 'DQ JUN26 LLAVEROS', cliente: 'Dairy Queen', cliente_clave: 'DQ' },
  { campaign_id: 13, campana: 'DQ AGO26', cliente: 'Dairy Queen', cliente_clave: 'DQ' },
  { campaign_id: 14, campana: 'DQ JUL26', cliente: 'Dairy Queen', cliente_clave: 'DQ' },
  { campaign_id: 15, campana: 'YZA JUL26', cliente: 'Farmacias YZA', cliente_clave: 'YZA' },
  { campaign_id: 16, campana: 'YZA AGO26', cliente: 'Farmacias YZA', cliente_clave: 'YZA' },
  { campaign_id: 17, campana: 'YZA SEP26', cliente: 'Farmacias YZA', cliente_clave: 'YZA' },
  { campaign_id: 18, campana: 'YZA OCT26', cliente: 'Farmacias YZA', cliente_clave: 'YZA' },
  { campaign_id: 19, campana: 'TIM HORTONS JUN26', cliente: 'Tim Hortons', cliente_clave: 'TH' },
  { campaign_id: 20, campana: 'Tim Hortons Protein shakes', cliente: 'Tim Hortons', cliente_clave: 'TH' },
  { campaign_id: 21, campana: 'TH Encuentro Fortuna', cliente: 'Tim Hortons', cliente_clave: 'TH' },
  { campaign_id: 22, campana: 'TH JUL26', cliente: 'Tim Hortons', cliente_clave: 'TH' },
  { campaign_id: 23, campana: 'FAB Folleto JUN26', cliente: 'Farmacias Benavides', cliente_clave: 'FAB' },
  { campaign_id: 24, campana: 'FAB Mounjaro JUL26', cliente: 'Farmacias Benavides', cliente_clave: 'FAB' },
  { campaign_id: 25, campana: 'FAB Wegovy Inglés', cliente: 'Farmacias Benavides', cliente_clave: 'FAB' },
  { campaign_id: 26, campana: 'FAB ROSA FUERTE26', cliente: 'Farmacias Benavides', cliente_clave: 'FAB' },
  { campaign_id: 27, campana: 'KIOSKO JUN26', cliente: 'Mi Kiosko', cliente_clave: 'MK' },
  { campaign_id: 28, campana: 'KIOSKO JUL26', cliente: 'Mi Kiosko', cliente_clave: 'MK' },
  { campaign_id: 29, campana: 'KIOSKO AGO26', cliente: 'Mi Kiosko', cliente_clave: 'MK' },
  { campaign_id: 30, campana: 'KIOSKO SEP26', cliente: 'Mi Kiosko', cliente_clave: 'MK' },
];
mockCampanas.push(...NUEVAS_CAMPANAS);

const mockSucursales: Record<number, Sucursal[]> = {
  1: [
    {
      id_sucursal: 1001,
      nombre: "PRISCILIANO SANCHEZ",
      zona: "GUADALAJARA",
      farm_id: "GDPS",
      filial: "GUADALAJARA",
      consecutivo_historico: 1001,
      direccion: "Av. Falsa 1001",
      materiales: [
        {
          sku: "S15E07060422",
          nombre_material: "V6 UN 4 X 60",
          cantidad: 26,
          imagenes: ["https://picsum.photos/seed/MAT6/400/400"]
        },
        {
          sku: "D09D06010320",
          nombre_material: "POSTER CHECKOUT 1",
          cantidad: 37,
          imagenes: ["https://picsum.photos/seed/MAT16/400/400"]
        },
        {
          sku: "K11P01010320",
          nombre_material: "PRECIADOR ESTRELLA",
          cantidad: 32,
          imagenes: ["https://picsum.photos/seed/MAT20/400/400"]
        },
        {
          sku: "K12P01010320",
          nombre_material: "PRECIADOR CHICO",
          cantidad: 27,
          imagenes: ["https://picsum.photos/seed/MAT8/400/400"]
        },
        {
          sku: "G06L04020320",
          nombre_material: "COPETE CLIENTE V1",
          cantidad: 49,
          imagenes: ["https://picsum.photos/seed/MAT10/400/400"]
        }
      ]
    },
    {
      id_sucursal: 1002,
      nombre: "PABLO CASALS",
      zona: "GUADALAJARA",
      farm_id: "GDPC",
      filial: "GUADALAJARA",
      consecutivo_historico: 1002,
      direccion: "Av. Falsa 1002",
      materiales: [
        {
          sku: "S15E07060422",
          nombre_material: "V6 UN 4 X 60",
          cantidad: 5,
          imagenes: ["https://picsum.photos/seed/MAT17/400/400"]
        },
        {
          sku: "D09D06010320",
          nombre_material: "POSTER CHECKOUT 1",
          cantidad: 26,
          imagenes: ["https://picsum.photos/seed/MAT6/400/400"]
        },
        {
          sku: "K11P01010320",
          nombre_material: "PRECIADOR ESTRELLA",
          cantidad: 22,
          imagenes: ["https://picsum.photos/seed/MAT13/400/400"]
        },
        {
          sku: "K12P01010320",
          nombre_material: "PRECIADOR CHICO",
          cantidad: 14,
          imagenes: ["https://picsum.photos/seed/MAT14/400/400"]
        },
        {
          sku: "G06L04020320",
          nombre_material: "COPETE CLIENTE V1",
          cantidad: 15,
          imagenes: ["https://picsum.photos/seed/MAT3/400/400"]
        },
        {
          sku: "G06L04020321",
          nombre_material: "COPETE CLIENTE V2",
          cantidad: 49,
          imagenes: ["https://picsum.photos/seed/MAT2/400/400"]
        },
        {
          sku: "G06L04010320",
          nombre_material: "COPETE INTERNO",
          cantidad: 10,
          imagenes: ["https://picsum.photos/seed/MAT5-v1/400/400", "https://picsum.photos/seed/MAT5-v2/400/400", "https://picsum.photos/seed/MAT5-v3/400/400"]
        },
        {
          sku: "X34K03271846",
          nombre_material: "DANGLER",
          cantidad: 32,
          imagenes: ["https://picsum.photos/seed/MAT20/400/400"]
        }
      ]
    },
    {
      id_sucursal: 1003,
      nombre: "RAFAEL SANZIO",
      zona: "GUADALAJARA",
      farm_id: "GDRS",
      filial: "GUADALAJARA",
      consecutivo_historico: 1003,
      direccion: "Av. Falsa 1003",
      materiales: [
        {
          sku: "S15E07060422",
          nombre_material: "V6 UN 4 X 60",
          cantidad: 28,
          imagenes: ["https://picsum.photos/seed/MAT9/400/400"]
        },
        {
          sku: "D09D06010320",
          nombre_material: "POSTER CHECKOUT 1",
          cantidad: 9,
          imagenes: ["https://picsum.photos/seed/MAT12/400/400"]
        },
        {
          sku: "K11P01010320",
          nombre_material: "PRECIADOR ESTRELLA",
          cantidad: 13,
          imagenes: ["https://picsum.photos/seed/MAT4/400/400"]
        },
        {
          sku: "K12P01010320",
          nombre_material: "PRECIADOR CHICO",
          cantidad: 49,
          imagenes: ["https://picsum.photos/seed/MAT1-v1/400/400", "https://picsum.photos/seed/MAT1-v2/400/400", "https://picsum.photos/seed/MAT1-v3/400/400"]
        },
        {
          sku: "G06L04020320",
          nombre_material: "COPETE CLIENTE V1",
          cantidad: 49,
          imagenes: ["https://picsum.photos/seed/MAT10/400/400"]
        }
      ]
    },
    {
      id_sucursal: 1004,
      nombre: "JUVENTINO ROSAS",
      zona: "LEON",
      farm_id: "LGJR",
      filial: "SAN FRANCISCO DEL RINCON",
      consecutivo_historico: 1004,
      direccion: "Av. Falsa 1004",
      materiales: [
        {
          sku: "S15E07060422",
          nombre_material: "V6 UN 4 X 60",
          cantidad: 49,
          imagenes: ["https://picsum.photos/seed/MAT1-v1/400/400", "https://picsum.photos/seed/MAT1-v2/400/400", "https://picsum.photos/seed/MAT1-v3/400/400"]
        },
        {
          sku: "D09D06010320",
          nombre_material: "POSTER CHECKOUT 1",
          cantidad: 10,
          imagenes: ["https://picsum.photos/seed/MAT5-v1/400/400", "https://picsum.photos/seed/MAT5-v2/400/400", "https://picsum.photos/seed/MAT5-v3/400/400"]
        },
        {
          sku: "K11P01010320",
          nombre_material: "PRECIADOR ESTRELLA",
          cantidad: 17,
          imagenes: ["https://picsum.photos/seed/MAT15/400/400"]
        },
        {
          sku: "K12P01010320",
          nombre_material: "PRECIADOR CHICO",
          cantidad: 37,
          imagenes: ["https://picsum.photos/seed/MAT16/400/400"]
        },
        {
          sku: "G06L04020320",
          nombre_material: "COPETE CLIENTE V1",
          cantidad: 13,
          imagenes: ["https://picsum.photos/seed/MAT4/400/400"]
        },
        {
          sku: "G06L04020321",
          nombre_material: "COPETE CLIENTE V2",
          cantidad: 49,
          imagenes: ["https://picsum.photos/seed/MAT2/400/400"]
        },
        {
          sku: "G06L04010320",
          nombre_material: "COPETE INTERNO",
          cantidad: 14,
          imagenes: ["https://picsum.photos/seed/MAT14/400/400"]
        },
        {
          sku: "X34K03271846",
          nombre_material: "DANGLER",
          cantidad: 49,
          imagenes: ["https://picsum.photos/seed/MAT10/400/400"]
        },
        {
          sku: "K06M01040421",
          nombre_material: "STOPPER",
          cantidad: 32,
          imagenes: ["https://picsum.photos/seed/MAT20/400/400"]
        },
        {
          sku: "K01K03050725",
          nombre_material: "BOTADERO A",
          cantidad: 1,
          imagenes: ["https://picsum.photos/seed/MAT11/400/400"]
        },
        {
          sku: "K01K03050726",
          nombre_material: "BOTADERO B",
          cantidad: 5,
          imagenes: ["https://picsum.photos/seed/MAT17/400/400"]
        },
        {
          sku: "K16B02120331",
          nombre_material: "REFRICALCO",
          cantidad: 44,
          imagenes: ["https://picsum.photos/seed/MAT7/400/400"]
        }
      ]
    },
    {
      id_sucursal: 1005,
      nombre: "VALDEPEÑAS",
      zona: "GUADALAJARA",
      farm_id: "GDVL",
      filial: "GUADALAJARA",
      consecutivo_historico: 1005,
      direccion: "Av. Falsa 1005",
      materiales: [
        {
          sku: "S15E07060422",
          nombre_material: "V6 UN 4 X 60",
          cantidad: 37,
          imagenes: ["https://picsum.photos/seed/MAT16/400/400"]
        },
        {
          sku: "D09D06010320",
          nombre_material: "POSTER CHECKOUT 1",
          cantidad: 27,
          imagenes: ["https://picsum.photos/seed/MAT8/400/400"]
        },
        {
          sku: "K11P01010320",
          nombre_material: "PRECIADOR ESTRELLA",
          cantidad: 15,
          imagenes: ["https://picsum.photos/seed/MAT3/400/400"]
        },
        {
          sku: "K12P01010320",
          nombre_material: "PRECIADOR CHICO",
          cantidad: 2,
          imagenes: ["https://picsum.photos/seed/MAT18/400/400"]
        },
        {
          sku: "G06L04020320",
          nombre_material: "COPETE CLIENTE V1",
          cantidad: 49,
          imagenes: ["https://picsum.photos/seed/MAT2/400/400"]
        },
        {
          sku: "G06L04020321",
          nombre_material: "COPETE CLIENTE V2",
          cantidad: 49,
          imagenes: ["https://picsum.photos/seed/MAT10/400/400"]
        },
        {
          sku: "G06L04010320",
          nombre_material: "COPETE INTERNO",
          cantidad: 17,
          imagenes: ["https://picsum.photos/seed/MAT15/400/400"]
        }
      ]
    },
    {
      id_sucursal: 1006,
      nombre: "MANUEL ACUÑA",
      zona: "GUADALAJARA",
      farm_id: "GDMC",
      filial: "GUADALAJARA",
      consecutivo_historico: 1006,
      direccion: "Av. Falsa 1006",
      materiales: [
        {
          sku: "S15E07060422",
          nombre_material: "V6 UN 4 X 60",
          cantidad: 14,
          imagenes: ["https://picsum.photos/seed/MAT14/400/400"]
        },
        {
          sku: "D09D06010320",
          nombre_material: "POSTER CHECKOUT 1",
          cantidad: 49,
          imagenes: ["https://picsum.photos/seed/MAT2/400/400"]
        },
        {
          sku: "K11P01010320",
          nombre_material: "PRECIADOR ESTRELLA",
          cantidad: 27,
          imagenes: ["https://picsum.photos/seed/MAT8/400/400"]
        },
        {
          sku: "K12P01010320",
          nombre_material: "PRECIADOR CHICO",
          cantidad: 15,
          imagenes: ["https://picsum.photos/seed/MAT3/400/400"]
        },
        {
          sku: "G06L04020320",
          nombre_material: "COPETE CLIENTE V1",
          cantidad: 49,
          imagenes: ["https://picsum.photos/seed/MAT10/400/400"]
        },
        {
          sku: "G06L04020321",
          nombre_material: "COPETE CLIENTE V2",
          cantidad: 28,
          imagenes: ["https://picsum.photos/seed/MAT9/400/400"]
        },
        {
          sku: "G06L04010320",
          nombre_material: "COPETE INTERNO",
          cantidad: 35,
          imagenes: ["https://picsum.photos/seed/MAT19/400/400"]
        },
        {
          sku: "X34K03271846",
          nombre_material: "DANGLER",
          cantidad: 13,
          imagenes: ["https://picsum.photos/seed/MAT4/400/400"]
        },
        {
          sku: "K06M01040421",
          nombre_material: "STOPPER",
          cantidad: 49,
          imagenes: ["https://picsum.photos/seed/MAT1-v1/400/400", "https://picsum.photos/seed/MAT1-v2/400/400", "https://picsum.photos/seed/MAT1-v3/400/400"]
        },
        {
          sku: "K01K03050725",
          nombre_material: "BOTADERO A",
          cantidad: 5,
          imagenes: ["https://picsum.photos/seed/MAT17/400/400"]
        },
        {
          sku: "K01K03050726",
          nombre_material: "BOTADERO B",
          cantidad: 9,
          imagenes: ["https://picsum.photos/seed/MAT12/400/400"]
        },
        {
          sku: "K16B02120331",
          nombre_material: "REFRICALCO",
          cantidad: 10,
          imagenes: ["https://picsum.photos/seed/MAT5-v1/400/400", "https://picsum.photos/seed/MAT5-v2/400/400", "https://picsum.photos/seed/MAT5-v3/400/400"]
        },
        {
          sku: "G17N09020320",
          nombre_material: "MP 2",
          cantidad: 32,
          imagenes: ["https://picsum.photos/seed/MAT20/400/400"]
        }
      ]
    },
    {
      id_sucursal: 1007,
      nombre: "AV MEXICO",
      zona: "GUADALAJARA",
      farm_id: "GDMX",
      filial: "GUADALAJARA",
      consecutivo_historico: 1007,
      direccion: "Av. Falsa 1007",
      materiales: [
        {
          sku: "S15E07060422",
          nombre_material: "V6 UN 4 X 60",
          cantidad: 44,
          imagenes: ["https://picsum.photos/seed/MAT7/400/400"]
        },
        {
          sku: "D09D06010320",
          nombre_material: "POSTER CHECKOUT 1",
          cantidad: 10,
          imagenes: ["https://picsum.photos/seed/MAT5-v1/400/400", "https://picsum.photos/seed/MAT5-v2/400/400", "https://picsum.photos/seed/MAT5-v3/400/400"]
        },
        {
          sku: "K11P01010320",
          nombre_material: "PRECIADOR ESTRELLA",
          cantidad: 49,
          imagenes: ["https://picsum.photos/seed/MAT10/400/400"]
        },
        {
          sku: "K12P01010320",
          nombre_material: "PRECIADOR CHICO",
          cantidad: 22,
          imagenes: ["https://picsum.photos/seed/MAT13/400/400"]
        },
        {
          sku: "G06L04020320",
          nombre_material: "COPETE CLIENTE V1",
          cantidad: 28,
          imagenes: ["https://picsum.photos/seed/MAT9/400/400"]
        },
        {
          sku: "G06L04020321",
          nombre_material: "COPETE CLIENTE V2",
          cantidad: 49,
          imagenes: ["https://picsum.photos/seed/MAT2/400/400"]
        },
        {
          sku: "G06L04010320",
          nombre_material: "COPETE INTERNO",
          cantidad: 32,
          imagenes: ["https://picsum.photos/seed/MAT20/400/400"]
        },
        {
          sku: "X34K03271846",
          nombre_material: "DANGLER",
          cantidad: 37,
          imagenes: ["https://picsum.photos/seed/MAT16/400/400"]
        },
        {
          sku: "K06M01040421",
          nombre_material: "STOPPER",
          cantidad: 5,
          imagenes: ["https://picsum.photos/seed/MAT17/400/400"]
        },
        {
          sku: "K01K03050725",
          nombre_material: "BOTADERO A",
          cantidad: 1,
          imagenes: ["https://picsum.photos/seed/MAT11/400/400"]
        },
        {
          sku: "K01K03050726",
          nombre_material: "BOTADERO B",
          cantidad: 49,
          imagenes: ["https://picsum.photos/seed/MAT1-v1/400/400", "https://picsum.photos/seed/MAT1-v2/400/400", "https://picsum.photos/seed/MAT1-v3/400/400"]
        },
        {
          sku: "K16B02120331",
          nombre_material: "REFRICALCO",
          cantidad: 9,
          imagenes: ["https://picsum.photos/seed/MAT12/400/400"]
        },
        {
          sku: "G17N09020320",
          nombre_material: "MP 2",
          cantidad: 15,
          imagenes: ["https://picsum.photos/seed/MAT3/400/400"]
        },
        {
          sku: "C21D1091724",
          nombre_material: "COPETE MONITOR",
          cantidad: 27,
          imagenes: ["https://picsum.photos/seed/MAT8/400/400"]
        },
        {
          sku: "K08M01060421",
          nombre_material: "STOPPER PLUS",
          cantidad: 13,
          imagenes: ["https://picsum.photos/seed/MAT4/400/400"]
        }
      ]
    },
    {
      id_sucursal: 1008,
      nombre: "TEPEYAC",
      zona: "GUADALAJARA",
      farm_id: "GDTP",
      filial: "GUADALAJARA",
      consecutivo_historico: 1008,
      direccion: "Av. Falsa 1008",
      materiales: [
        {
          sku: "S15E07060422",
          nombre_material: "V6 UN 4 X 60",
          cantidad: 2,
          imagenes: ["https://picsum.photos/seed/MAT18/400/400"]
        },
        {
          sku: "D09D06010320",
          nombre_material: "POSTER CHECKOUT 1",
          cantidad: 15,
          imagenes: ["https://picsum.photos/seed/MAT3/400/400"]
        },
        {
          sku: "K11P01010320",
          nombre_material: "PRECIADOR ESTRELLA",
          cantidad: 10,
          imagenes: ["https://picsum.photos/seed/MAT5-v1/400/400", "https://picsum.photos/seed/MAT5-v2/400/400", "https://picsum.photos/seed/MAT5-v3/400/400"]
        },
        {
          sku: "K12P01010320",
          nombre_material: "PRECIADOR CHICO",
          cantidad: 13,
          imagenes: ["https://picsum.photos/seed/MAT4/400/400"]
        },
        {
          sku: "G06L04020320",
          nombre_material: "COPETE CLIENTE V1",
          cantidad: 35,
          imagenes: ["https://picsum.photos/seed/MAT19/400/400"]
        },
        {
          sku: "G06L04020321",
          nombre_material: "COPETE CLIENTE V2",
          cantidad: 32,
          imagenes: ["https://picsum.photos/seed/MAT20/400/400"]
        },
        {
          sku: "G06L04010320",
          nombre_material: "COPETE INTERNO",
          cantidad: 17,
          imagenes: ["https://picsum.photos/seed/MAT15/400/400"]
        },
        {
          sku: "X34K03271846",
          nombre_material: "DANGLER",
          cantidad: 5,
          imagenes: ["https://picsum.photos/seed/MAT17/400/400"]
        },
        {
          sku: "K06M01040421",
          nombre_material: "STOPPER",
          cantidad: 49,
          imagenes: ["https://picsum.photos/seed/MAT10/400/400"]
        },
        {
          sku: "K01K03050725",
          nombre_material: "BOTADERO A",
          cantidad: 49,
          imagenes: ["https://picsum.photos/seed/MAT1-v1/400/400", "https://picsum.photos/seed/MAT1-v2/400/400", "https://picsum.photos/seed/MAT1-v3/400/400"]
        },
        {
          sku: "K01K03050726",
          nombre_material: "BOTADERO B",
          cantidad: 9,
          imagenes: ["https://picsum.photos/seed/MAT12/400/400"]
        }
      ]
    },
    {
      id_sucursal: 1009,
      nombre: "NORMALISTAS",
      zona: "GUADALAJARA",
      farm_id: "GDNM",
      filial: "GUADALAJARA",
      consecutivo_historico: 1009,
      direccion: "Av. Falsa 1009",
      materiales: [
        {
          sku: "S15E07060422",
          nombre_material: "V6 UN 4 X 60",
          cantidad: 35,
          imagenes: ["https://picsum.photos/seed/MAT19/400/400"]
        },
        {
          sku: "D09D06010320",
          nombre_material: "POSTER CHECKOUT 1",
          cantidad: 2,
          imagenes: ["https://picsum.photos/seed/MAT18/400/400"]
        },
        {
          sku: "K11P01010320",
          nombre_material: "PRECIADOR ESTRELLA",
          cantidad: 49,
          imagenes: ["https://picsum.photos/seed/MAT1-v1/400/400", "https://picsum.photos/seed/MAT1-v2/400/400", "https://picsum.photos/seed/MAT1-v3/400/400"]
        },
        {
          sku: "K12P01010320",
          nombre_material: "PRECIADOR CHICO",
          cantidad: 49,
          imagenes: ["https://picsum.photos/seed/MAT2/400/400"]
        },
        {
          sku: "G06L04020320",
          nombre_material: "COPETE CLIENTE V1",
          cantidad: 44,
          imagenes: ["https://picsum.photos/seed/MAT7/400/400"]
        }
      ]
    },
    {
      id_sucursal: 1010,
      nombre: "ZARAGOZA",
      zona: "COATZACOALCOS",
      farm_id: "COZA",
      filial: "COATZACOALCOS",
      consecutivo_historico: 1010,
      direccion: "Av. Falsa 1010",
      materiales: [
        {
          sku: "S15E07060422",
          nombre_material: "V6 UN 4 X 60",
          cantidad: 44,
          imagenes: ["https://picsum.photos/seed/MAT7/400/400"]
        },
        {
          sku: "D09D06010320",
          nombre_material: "POSTER CHECKOUT 1",
          cantidad: 13,
          imagenes: ["https://picsum.photos/seed/MAT4/400/400"]
        },
        {
          sku: "K11P01010320",
          nombre_material: "PRECIADOR ESTRELLA",
          cantidad: 15,
          imagenes: ["https://picsum.photos/seed/MAT3/400/400"]
        },
        {
          sku: "K12P01010320",
          nombre_material: "PRECIADOR CHICO",
          cantidad: 49,
          imagenes: ["https://picsum.photos/seed/MAT10/400/400"]
        },
        {
          sku: "G06L04020320",
          nombre_material: "COPETE CLIENTE V1",
          cantidad: 35,
          imagenes: ["https://picsum.photos/seed/MAT19/400/400"]
        },
        {
          sku: "G06L04020321",
          nombre_material: "COPETE CLIENTE V2",
          cantidad: 10,
          imagenes: ["https://picsum.photos/seed/MAT5-v1/400/400", "https://picsum.photos/seed/MAT5-v2/400/400", "https://picsum.photos/seed/MAT5-v3/400/400"]
        },
        {
          sku: "G06L04010320",
          nombre_material: "COPETE INTERNO",
          cantidad: 9,
          imagenes: ["https://picsum.photos/seed/MAT12/400/400"]
        },
        {
          sku: "X34K03271846",
          nombre_material: "DANGLER",
          cantidad: 5,
          imagenes: ["https://picsum.photos/seed/MAT17/400/400"]
        },
        {
          sku: "K06M01040421",
          nombre_material: "STOPPER",
          cantidad: 17,
          imagenes: ["https://picsum.photos/seed/MAT15/400/400"]
        },
        {
          sku: "K01K03050725",
          nombre_material: "BOTADERO A",
          cantidad: 28,
          imagenes: ["https://picsum.photos/seed/MAT9/400/400"]
        },
        {
          sku: "K01K03050726",
          nombre_material: "BOTADERO B",
          cantidad: 49,
          imagenes: ["https://picsum.photos/seed/MAT2/400/400"]
        },
        {
          sku: "K16B02120331",
          nombre_material: "REFRICALCO",
          cantidad: 49,
          imagenes: ["https://picsum.photos/seed/MAT1-v1/400/400", "https://picsum.photos/seed/MAT1-v2/400/400", "https://picsum.photos/seed/MAT1-v3/400/400"]
        }
      ]
    },
    {
      id_sucursal: 1011,
      nombre: "ALCALDE",
      zona: "GUADALAJARA",
      farm_id: "GDAL",
      filial: "GUADALAJARA",
      consecutivo_historico: 1011,
      direccion: "Av. Falsa 1011",
      materiales: [
        {
          sku: "S15E07060422",
          nombre_material: "V6 UN 4 X 60",
          cantidad: 27,
          imagenes: ["https://picsum.photos/seed/MAT8/400/400"]
        },
        {
          sku: "D09D06010320",
          nombre_material: "POSTER CHECKOUT 1",
          cantidad: 32,
          imagenes: ["https://picsum.photos/seed/MAT20/400/400"]
        },
        {
          sku: "K11P01010320",
          nombre_material: "PRECIADOR ESTRELLA",
          cantidad: 49,
          imagenes: ["https://picsum.photos/seed/MAT1-v1/400/400", "https://picsum.photos/seed/MAT1-v2/400/400", "https://picsum.photos/seed/MAT1-v3/400/400"]
        },
        {
          sku: "K12P01010320",
          nombre_material: "PRECIADOR CHICO",
          cantidad: 17,
          imagenes: ["https://picsum.photos/seed/MAT15/400/400"]
        },
        {
          sku: "G06L04020320",
          nombre_material: "COPETE CLIENTE V1",
          cantidad: 35,
          imagenes: ["https://picsum.photos/seed/MAT19/400/400"]
        },
        {
          sku: "G06L04020321",
          nombre_material: "COPETE CLIENTE V2",
          cantidad: 44,
          imagenes: ["https://picsum.photos/seed/MAT7/400/400"]
        },
        {
          sku: "G06L04010320",
          nombre_material: "COPETE INTERNO",
          cantidad: 49,
          imagenes: ["https://picsum.photos/seed/MAT2/400/400"]
        },
        {
          sku: "X34K03271846",
          nombre_material: "DANGLER",
          cantidad: 15,
          imagenes: ["https://picsum.photos/seed/MAT3/400/400"]
        }
      ]
    },
    {
      id_sucursal: 1012,
      nombre: "5 DE FEBRERO",
      zona: "COATZACOALCOS",
      farm_id: "VL5F",
      filial: "MINATITLAN",
      consecutivo_historico: 1012,
      direccion: "Av. Falsa 1012",
      materiales: [
        {
          sku: "S15E07060422",
          nombre_material: "V6 UN 4 X 60",
          cantidad: 27,
          imagenes: ["https://picsum.photos/seed/MAT8/400/400"]
        },
        {
          sku: "D09D06010320",
          nombre_material: "POSTER CHECKOUT 1",
          cantidad: 14,
          imagenes: ["https://picsum.photos/seed/MAT14/400/400"]
        },
        {
          sku: "K11P01010320",
          nombre_material: "PRECIADOR ESTRELLA",
          cantidad: 49,
          imagenes: ["https://picsum.photos/seed/MAT2/400/400"]
        },
        {
          sku: "K12P01010320",
          nombre_material: "PRECIADOR CHICO",
          cantidad: 13,
          imagenes: ["https://picsum.photos/seed/MAT4/400/400"]
        },
        {
          sku: "G06L04020320",
          nombre_material: "COPETE CLIENTE V1",
          cantidad: 35,
          imagenes: ["https://picsum.photos/seed/MAT19/400/400"]
        },
        {
          sku: "G06L04020321",
          nombre_material: "COPETE CLIENTE V2",
          cantidad: 32,
          imagenes: ["https://picsum.photos/seed/MAT20/400/400"]
        },
        {
          sku: "G06L04010320",
          nombre_material: "COPETE INTERNO",
          cantidad: 2,
          imagenes: ["https://picsum.photos/seed/MAT18/400/400"]
        },
        {
          sku: "X34K03271846",
          nombre_material: "DANGLER",
          cantidad: 5,
          imagenes: ["https://picsum.photos/seed/MAT17/400/400"]
        },
        {
          sku: "K06M01040421",
          nombre_material: "STOPPER",
          cantidad: 49,
          imagenes: ["https://picsum.photos/seed/MAT10/400/400"]
        },
        {
          sku: "K01K03050725",
          nombre_material: "BOTADERO A",
          cantidad: 9,
          imagenes: ["https://picsum.photos/seed/MAT12/400/400"]
        },
        {
          sku: "K01K03050726",
          nombre_material: "BOTADERO B",
          cantidad: 1,
          imagenes: ["https://picsum.photos/seed/MAT11/400/400"]
        },
        {
          sku: "K16B02120331",
          nombre_material: "REFRICALCO",
          cantidad: 26,
          imagenes: ["https://picsum.photos/seed/MAT6/400/400"]
        }
      ]
    },
    {
      id_sucursal: 1013,
      nombre: "PRISCILIANO SANCHEZ",
      zona: "GUADALAJARA",
      farm_id: "GDPS",
      filial: "GUADALAJARA",
      consecutivo_historico: 1013,
      direccion: "Av. Falsa 1013",
      materiales: [
        {
          sku: "S15E07060422",
          nombre_material: "V6 UN 4 X 60",
          cantidad: 22,
          imagenes: ["https://picsum.photos/seed/MAT13/400/400"]
        },
        {
          sku: "D09D06010320",
          nombre_material: "POSTER CHECKOUT 1",
          cantidad: 10,
          imagenes: ["https://picsum.photos/seed/MAT5-v1/400/400", "https://picsum.photos/seed/MAT5-v2/400/400", "https://picsum.photos/seed/MAT5-v3/400/400"]
        },
        {
          sku: "K11P01010320",
          nombre_material: "PRECIADOR ESTRELLA",
          cantidad: 13,
          imagenes: ["https://picsum.photos/seed/MAT4/400/400"]
        },
        {
          sku: "K12P01010320",
          nombre_material: "PRECIADOR CHICO",
          cantidad: 35,
          imagenes: ["https://picsum.photos/seed/MAT19/400/400"]
        },
        {
          sku: "G06L04020320",
          nombre_material: "COPETE CLIENTE V1",
          cantidad: 37,
          imagenes: ["https://picsum.photos/seed/MAT16/400/400"]
        },
        {
          sku: "G06L04020321",
          nombre_material: "COPETE CLIENTE V2",
          cantidad: 49,
          imagenes: ["https://picsum.photos/seed/MAT1-v1/400/400", "https://picsum.photos/seed/MAT1-v2/400/400", "https://picsum.photos/seed/MAT1-v3/400/400"]
        },
        {
          sku: "G06L04010320",
          nombre_material: "COPETE INTERNO",
          cantidad: 49,
          imagenes: ["https://picsum.photos/seed/MAT2/400/400"]
        },
        {
          sku: "X34K03271846",
          nombre_material: "DANGLER",
          cantidad: 15,
          imagenes: ["https://picsum.photos/seed/MAT3/400/400"]
        },
        {
          sku: "K06M01040421",
          nombre_material: "STOPPER",
          cantidad: 2,
          imagenes: ["https://picsum.photos/seed/MAT18/400/400"]
        },
        {
          sku: "K01K03050725",
          nombre_material: "BOTADERO A",
          cantidad: 1,
          imagenes: ["https://picsum.photos/seed/MAT11/400/400"]
        },
        {
          sku: "K01K03050726",
          nombre_material: "BOTADERO B",
          cantidad: 32,
          imagenes: ["https://picsum.photos/seed/MAT20/400/400"]
        },
        {
          sku: "K16B02120331",
          nombre_material: "REFRICALCO",
          cantidad: 49,
          imagenes: ["https://picsum.photos/seed/MAT10/400/400"]
        },
        {
          sku: "G17N09020320",
          nombre_material: "MP 2",
          cantidad: 5,
          imagenes: ["https://picsum.photos/seed/MAT17/400/400"]
        },
        {
          sku: "C21D1091724",
          nombre_material: "COPETE MONITOR",
          cantidad: 27,
          imagenes: ["https://picsum.photos/seed/MAT8/400/400"]
        },
        {
          sku: "K08M01060421",
          nombre_material: "STOPPER PLUS",
          cantidad: 14,
          imagenes: ["https://picsum.photos/seed/MAT14/400/400"]
        }
      ]
    },
    {
      id_sucursal: 1014,
      nombre: "PABLO CASALS",
      zona: "GUADALAJARA",
      farm_id: "GDPC",
      filial: "GUADALAJARA",
      consecutivo_historico: 1014,
      direccion: "Av. Falsa 1014",
      materiales: [
        {
          sku: "S15E07060422",
          nombre_material: "V6 UN 4 X 60",
          cantidad: 44,
          imagenes: ["https://picsum.photos/seed/MAT7/400/400"]
        },
        {
          sku: "D09D06010320",
          nombre_material: "POSTER CHECKOUT 1",
          cantidad: 37,
          imagenes: ["https://picsum.photos/seed/MAT16/400/400"]
        },
        {
          sku: "K11P01010320",
          nombre_material: "PRECIADOR ESTRELLA",
          cantidad: 2,
          imagenes: ["https://picsum.photos/seed/MAT18/400/400"]
        },
        {
          sku: "K12P01010320",
          nombre_material: "PRECIADOR CHICO",
          cantidad: 49,
          imagenes: ["https://picsum.photos/seed/MAT1-v1/400/400", "https://picsum.photos/seed/MAT1-v2/400/400", "https://picsum.photos/seed/MAT1-v3/400/400"]
        },
        {
          sku: "G06L04020320",
          nombre_material: "COPETE CLIENTE V1",
          cantidad: 49,
          imagenes: ["https://picsum.photos/seed/MAT10/400/400"]
        },
        {
          sku: "G06L04020321",
          nombre_material: "COPETE CLIENTE V2",
          cantidad: 22,
          imagenes: ["https://picsum.photos/seed/MAT13/400/400"]
        },
        {
          sku: "G06L04010320",
          nombre_material: "COPETE INTERNO",
          cantidad: 17,
          imagenes: ["https://picsum.photos/seed/MAT15/400/400"]
        },
        {
          sku: "X34K03271846",
          nombre_material: "DANGLER",
          cantidad: 35,
          imagenes: ["https://picsum.photos/seed/MAT19/400/400"]
        },
        {
          sku: "K06M01040421",
          nombre_material: "STOPPER",
          cantidad: 1,
          imagenes: ["https://picsum.photos/seed/MAT11/400/400"]
        },
        {
          sku: "K01K03050725",
          nombre_material: "BOTADERO A",
          cantidad: 14,
          imagenes: ["https://picsum.photos/seed/MAT14/400/400"]
        },
        {
          sku: "K01K03050726",
          nombre_material: "BOTADERO B",
          cantidad: 28,
          imagenes: ["https://picsum.photos/seed/MAT9/400/400"]
        },
        {
          sku: "K16B02120331",
          nombre_material: "REFRICALCO",
          cantidad: 49,
          imagenes: ["https://picsum.photos/seed/MAT2/400/400"]
        },
        {
          sku: "G17N09020320",
          nombre_material: "MP 2",
          cantidad: 32,
          imagenes: ["https://picsum.photos/seed/MAT20/400/400"]
        },
        {
          sku: "C21D1091724",
          nombre_material: "COPETE MONITOR",
          cantidad: 15,
          imagenes: ["https://picsum.photos/seed/MAT3/400/400"]
        },
        {
          sku: "K08M01060421",
          nombre_material: "STOPPER PLUS",
          cantidad: 5,
          imagenes: ["https://picsum.photos/seed/MAT17/400/400"]
        }
      ]
    },
    {
      id_sucursal: 1015,
      nombre: "RAFAEL SANZIO",
      zona: "GUADALAJARA",
      farm_id: "GDRS",
      filial: "GUADALAJARA",
      consecutivo_historico: 1015,
      direccion: "Av. Falsa 1015",
      materiales: [
        {
          sku: "S15E07060422",
          nombre_material: "V6 UN 4 X 60",
          cantidad: 37,
          imagenes: ["https://picsum.photos/seed/MAT16/400/400"]
        },
        {
          sku: "D09D06010320",
          nombre_material: "POSTER CHECKOUT 1",
          cantidad: 26,
          imagenes: ["https://picsum.photos/seed/MAT6/400/400"]
        },
        {
          sku: "K11P01010320",
          nombre_material: "PRECIADOR ESTRELLA",
          cantidad: 2,
          imagenes: ["https://picsum.photos/seed/MAT18/400/400"]
        },
        {
          sku: "K12P01010320",
          nombre_material: "PRECIADOR CHICO",
          cantidad: 14,
          imagenes: ["https://picsum.photos/seed/MAT14/400/400"]
        },
        {
          sku: "G06L04020320",
          nombre_material: "COPETE CLIENTE V1",
          cantidad: 13,
          imagenes: ["https://picsum.photos/seed/MAT4/400/400"]
        }
      ]
    }
  ],
  2: [
    {
      id_sucursal: 2001,
      nombre: "PRISCILIANO SANCHEZ",
      zona: "GUADALAJARA",
      farm_id: "GDPS",
      filial: "GUADALAJARA",
      consecutivo_historico: 2001,
      direccion: "Av. Falsa 2001",
      materiales: [
        {
          sku: "S15E07060422",
          nombre_material: "V6 UN 4 X 60",
          cantidad: 26,
          imagenes: ["https://picsum.photos/seed/MAT6/400/400"]
        },
        {
          sku: "D09D06010320",
          nombre_material: "POSTER CHECKOUT 1",
          cantidad: 44,
          imagenes: ["https://picsum.photos/seed/MAT7/400/400"]
        },
        {
          sku: "K11P01010320",
          nombre_material: "PRECIADOR ESTRELLA",
          cantidad: 15,
          imagenes: ["https://picsum.photos/seed/MAT3/400/400"]
        },
        {
          sku: "K12P01010320",
          nombre_material: "PRECIADOR CHICO",
          cantidad: 9,
          imagenes: ["https://picsum.photos/seed/MAT12/400/400"]
        },
        {
          sku: "G06L04020320",
          nombre_material: "COPETE CLIENTE V1",
          cantidad: 2,
          imagenes: ["https://picsum.photos/seed/MAT18/400/400"]
        },
        {
          sku: "G06L04020321",
          nombre_material: "COPETE CLIENTE V2",
          cantidad: 49,
          imagenes: ["https://picsum.photos/seed/MAT2/400/400"]
        },
        {
          sku: "G06L04010320",
          nombre_material: "COPETE INTERNO",
          cantidad: 13,
          imagenes: ["https://picsum.photos/seed/MAT4/400/400"]
        },
        {
          sku: "X34K03271846",
          nombre_material: "DANGLER",
          cantidad: 5,
          imagenes: ["https://picsum.photos/seed/MAT17/400/400"]
        },
        {
          sku: "K06M01040421",
          nombre_material: "STOPPER",
          cantidad: 17,
          imagenes: ["https://picsum.photos/seed/MAT15/400/400"]
        },
        {
          sku: "K01K03050725",
          nombre_material: "BOTADERO A",
          cantidad: 37,
          imagenes: ["https://picsum.photos/seed/MAT16/400/400"]
        },
        {
          sku: "K01K03050726",
          nombre_material: "BOTADERO B",
          cantidad: 27,
          imagenes: ["https://picsum.photos/seed/MAT8/400/400"]
        },
        {
          sku: "K16B02120331",
          nombre_material: "REFRICALCO",
          cantidad: 49,
          imagenes: ["https://picsum.photos/seed/MAT1-v1/400/400", "https://picsum.photos/seed/MAT1-v2/400/400", "https://picsum.photos/seed/MAT1-v3/400/400"]
        },
        {
          sku: "G17N09020320",
          nombre_material: "MP 2",
          cantidad: 28,
          imagenes: ["https://picsum.photos/seed/MAT9/400/400"]
        },
        {
          sku: "C21D1091724",
          nombre_material: "COPETE MONITOR",
          cantidad: 14,
          imagenes: ["https://picsum.photos/seed/MAT14/400/400"]
        }
      ]
    },
    {
      id_sucursal: 2002,
      nombre: "PABLO CASALS",
      zona: "GUADALAJARA",
      farm_id: "GDPC",
      filial: "GUADALAJARA",
      consecutivo_historico: 2002,
      direccion: "Av. Falsa 2002",
      materiales: [
        {
          sku: "S15E07060422",
          nombre_material: "V6 UN 4 X 60",
          cantidad: 26,
          imagenes: ["https://picsum.photos/seed/MAT6/400/400"]
        },
        {
          sku: "D09D06010320",
          nombre_material: "POSTER CHECKOUT 1",
          cantidad: 27,
          imagenes: ["https://picsum.photos/seed/MAT8/400/400"]
        },
        {
          sku: "K11P01010320",
          nombre_material: "PRECIADOR ESTRELLA",
          cantidad: 28,
          imagenes: ["https://picsum.photos/seed/MAT9/400/400"]
        },
        {
          sku: "K12P01010320",
          nombre_material: "PRECIADOR CHICO",
          cantidad: 35,
          imagenes: ["https://picsum.photos/seed/MAT19/400/400"]
        },
        {
          sku: "G06L04020320",
          nombre_material: "COPETE CLIENTE V1",
          cantidad: 44,
          imagenes: ["https://picsum.photos/seed/MAT7/400/400"]
        },
        {
          sku: "G06L04020321",
          nombre_material: "COPETE CLIENTE V2",
          cantidad: 49,
          imagenes: ["https://picsum.photos/seed/MAT1-v1/400/400", "https://picsum.photos/seed/MAT1-v2/400/400", "https://picsum.photos/seed/MAT1-v3/400/400"]
        },
        {
          sku: "G06L04010320",
          nombre_material: "COPETE INTERNO",
          cantidad: 14,
          imagenes: ["https://picsum.photos/seed/MAT14/400/400"]
        },
        {
          sku: "X34K03271846",
          nombre_material: "DANGLER",
          cantidad: 37,
          imagenes: ["https://picsum.photos/seed/MAT16/400/400"]
        },
        {
          sku: "K06M01040421",
          nombre_material: "STOPPER",
          cantidad: 17,
          imagenes: ["https://picsum.photos/seed/MAT15/400/400"]
        },
        {
          sku: "K01K03050725",
          nombre_material: "BOTADERO A",
          cantidad: 32,
          imagenes: ["https://picsum.photos/seed/MAT20/400/400"]
        },
        {
          sku: "K01K03050726",
          nombre_material: "BOTADERO B",
          cantidad: 49,
          imagenes: ["https://picsum.photos/seed/MAT2/400/400"]
        },
        {
          sku: "K16B02120331",
          nombre_material: "REFRICALCO",
          cantidad: 15,
          imagenes: ["https://picsum.photos/seed/MAT3/400/400"]
        },
        {
          sku: "G17N09020320",
          nombre_material: "MP 2",
          cantidad: 22,
          imagenes: ["https://picsum.photos/seed/MAT13/400/400"]
        },
        {
          sku: "C21D1091724",
          nombre_material: "COPETE MONITOR",
          cantidad: 13,
          imagenes: ["https://picsum.photos/seed/MAT4/400/400"]
        },
        {
          sku: "K08M01060421",
          nombre_material: "STOPPER PLUS",
          cantidad: 9,
          imagenes: ["https://picsum.photos/seed/MAT12/400/400"]
        }
      ]
    },
    {
      id_sucursal: 2003,
      nombre: "RAFAEL SANZIO",
      zona: "GUADALAJARA",
      farm_id: "GDRS",
      filial: "GUADALAJARA",
      consecutivo_historico: 2003,
      direccion: "Av. Falsa 2003",
      materiales: [
        {
          sku: "S15E07060422",
          nombre_material: "V6 UN 4 X 60",
          cantidad: 13,
          imagenes: ["https://picsum.photos/seed/MAT4/400/400"]
        },
        {
          sku: "D09D06010320",
          nombre_material: "POSTER CHECKOUT 1",
          cantidad: 10,
          imagenes: ["https://picsum.photos/seed/MAT5-v1/400/400", "https://picsum.photos/seed/MAT5-v2/400/400", "https://picsum.photos/seed/MAT5-v3/400/400"]
        },
        {
          sku: "K11P01010320",
          nombre_material: "PRECIADOR ESTRELLA",
          cantidad: 49,
          imagenes: ["https://picsum.photos/seed/MAT10/400/400"]
        },
        {
          sku: "K12P01010320",
          nombre_material: "PRECIADOR CHICO",
          cantidad: 44,
          imagenes: ["https://picsum.photos/seed/MAT7/400/400"]
        },
        {
          sku: "G06L04020320",
          nombre_material: "COPETE CLIENTE V1",
          cantidad: 49,
          imagenes: ["https://picsum.photos/seed/MAT1-v1/400/400", "https://picsum.photos/seed/MAT1-v2/400/400", "https://picsum.photos/seed/MAT1-v3/400/400"]
        },
        {
          sku: "G06L04020321",
          nombre_material: "COPETE CLIENTE V2",
          cantidad: 9,
          imagenes: ["https://picsum.photos/seed/MAT12/400/400"]
        },
        {
          sku: "G06L04010320",
          nombre_material: "COPETE INTERNO",
          cantidad: 14,
          imagenes: ["https://picsum.photos/seed/MAT14/400/400"]
        },
        {
          sku: "X34K03271846",
          nombre_material: "DANGLER",
          cantidad: 49,
          imagenes: ["https://picsum.photos/seed/MAT2/400/400"]
        },
        {
          sku: "K06M01040421",
          nombre_material: "STOPPER",
          cantidad: 15,
          imagenes: ["https://picsum.photos/seed/MAT3/400/400"]
        },
        {
          sku: "K01K03050725",
          nombre_material: "BOTADERO A",
          cantidad: 5,
          imagenes: ["https://picsum.photos/seed/MAT17/400/400"]
        },
        {
          sku: "K01K03050726",
          nombre_material: "BOTADERO B",
          cantidad: 26,
          imagenes: ["https://picsum.photos/seed/MAT6/400/400"]
        },
        {
          sku: "K16B02120331",
          nombre_material: "REFRICALCO",
          cantidad: 22,
          imagenes: ["https://picsum.photos/seed/MAT13/400/400"]
        }
      ]
    },
    {
      id_sucursal: 2004,
      nombre: "JUVENTINO ROSAS",
      zona: "LEON",
      farm_id: "LGJR",
      filial: "SAN FRANCISCO DEL RINCON",
      consecutivo_historico: 2004,
      direccion: "Av. Falsa 2004",
      materiales: [
        {
          sku: "S15E07060422",
          nombre_material: "V6 UN 4 X 60",
          cantidad: 49,
          imagenes: ["https://picsum.photos/seed/MAT2/400/400"]
        },
        {
          sku: "D09D06010320",
          nombre_material: "POSTER CHECKOUT 1",
          cantidad: 22,
          imagenes: ["https://picsum.photos/seed/MAT13/400/400"]
        },
        {
          sku: "K11P01010320",
          nombre_material: "PRECIADOR ESTRELLA",
          cantidad: 5,
          imagenes: ["https://picsum.photos/seed/MAT17/400/400"]
        },
        {
          sku: "K12P01010320",
          nombre_material: "PRECIADOR CHICO",
          cantidad: 27,
          imagenes: ["https://picsum.photos/seed/MAT8/400/400"]
        },
        {
          sku: "G06L04020320",
          nombre_material: "COPETE CLIENTE V1",
          cantidad: 10,
          imagenes: ["https://picsum.photos/seed/MAT5-v1/400/400", "https://picsum.photos/seed/MAT5-v2/400/400", "https://picsum.photos/seed/MAT5-v3/400/400"]
        },
        {
          sku: "G06L04020321",
          nombre_material: "COPETE CLIENTE V2",
          cantidad: 15,
          imagenes: ["https://picsum.photos/seed/MAT3/400/400"]
        }
      ]
    },
    {
      id_sucursal: 2005,
      nombre: "VALDEPEÑAS",
      zona: "GUADALAJARA",
      farm_id: "GDVL",
      filial: "GUADALAJARA",
      consecutivo_historico: 2005,
      direccion: "Av. Falsa 2005",
      materiales: [
        {
          sku: "S15E07060422",
          nombre_material: "V6 UN 4 X 60",
          cantidad: 1,
          imagenes: ["https://picsum.photos/seed/MAT11/400/400"]
        },
        {
          sku: "D09D06010320",
          nombre_material: "POSTER CHECKOUT 1",
          cantidad: 26,
          imagenes: ["https://picsum.photos/seed/MAT6/400/400"]
        },
        {
          sku: "K11P01010320",
          nombre_material: "PRECIADOR ESTRELLA",
          cantidad: 9,
          imagenes: ["https://picsum.photos/seed/MAT12/400/400"]
        },
        {
          sku: "K12P01010320",
          nombre_material: "PRECIADOR CHICO",
          cantidad: 28,
          imagenes: ["https://picsum.photos/seed/MAT9/400/400"]
        },
        {
          sku: "G06L04020320",
          nombre_material: "COPETE CLIENTE V1",
          cantidad: 32,
          imagenes: ["https://picsum.photos/seed/MAT20/400/400"]
        },
        {
          sku: "G06L04020321",
          nombre_material: "COPETE CLIENTE V2",
          cantidad: 17,
          imagenes: ["https://picsum.photos/seed/MAT15/400/400"]
        },
        {
          sku: "G06L04010320",
          nombre_material: "COPETE INTERNO",
          cantidad: 15,
          imagenes: ["https://picsum.photos/seed/MAT3/400/400"]
        },
        {
          sku: "X34K03271846",
          nombre_material: "DANGLER",
          cantidad: 5,
          imagenes: ["https://picsum.photos/seed/MAT17/400/400"]
        },
        {
          sku: "K06M01040421",
          nombre_material: "STOPPER",
          cantidad: 14,
          imagenes: ["https://picsum.photos/seed/MAT14/400/400"]
        },
        {
          sku: "K01K03050725",
          nombre_material: "BOTADERO A",
          cantidad: 37,
          imagenes: ["https://picsum.photos/seed/MAT16/400/400"]
        },
        {
          sku: "K01K03050726",
          nombre_material: "BOTADERO B",
          cantidad: 44,
          imagenes: ["https://picsum.photos/seed/MAT7/400/400"]
        },
        {
          sku: "K16B02120331",
          nombre_material: "REFRICALCO",
          cantidad: 2,
          imagenes: ["https://picsum.photos/seed/MAT18/400/400"]
        },
        {
          sku: "G17N09020320",
          nombre_material: "MP 2",
          cantidad: 22,
          imagenes: ["https://picsum.photos/seed/MAT13/400/400"]
        }
      ]
    },
    {
      id_sucursal: 2006,
      nombre: "MANUEL ACUÑA",
      zona: "GUADALAJARA",
      farm_id: "GDMC",
      filial: "GUADALAJARA",
      consecutivo_historico: 2006,
      direccion: "Av. Falsa 2006",
      materiales: [
        {
          sku: "S15E07060422",
          nombre_material: "V6 UN 4 X 60",
          cantidad: 35,
          imagenes: ["https://picsum.photos/seed/MAT19/400/400"]
        },
        {
          sku: "D09D06010320",
          nombre_material: "POSTER CHECKOUT 1",
          cantidad: 49,
          imagenes: ["https://picsum.photos/seed/MAT2/400/400"]
        },
        {
          sku: "K11P01010320",
          nombre_material: "PRECIADOR ESTRELLA",
          cantidad: 37,
          imagenes: ["https://picsum.photos/seed/MAT16/400/400"]
        },
        {
          sku: "K12P01010320",
          nombre_material: "PRECIADOR CHICO",
          cantidad: 13,
          imagenes: ["https://picsum.photos/seed/MAT4/400/400"]
        },
        {
          sku: "G06L04020320",
          nombre_material: "COPETE CLIENTE V1",
          cantidad: 44,
          imagenes: ["https://picsum.photos/seed/MAT7/400/400"]
        },
        {
          sku: "G06L04020321",
          nombre_material: "COPETE CLIENTE V2",
          cantidad: 26,
          imagenes: ["https://picsum.photos/seed/MAT6/400/400"]
        },
        {
          sku: "G06L04010320",
          nombre_material: "COPETE INTERNO",
          cantidad: 49,
          imagenes: ["https://picsum.photos/seed/MAT1-v1/400/400", "https://picsum.photos/seed/MAT1-v2/400/400", "https://picsum.photos/seed/MAT1-v3/400/400"]
        },
        {
          sku: "X34K03271846",
          nombre_material: "DANGLER",
          cantidad: 22,
          imagenes: ["https://picsum.photos/seed/MAT13/400/400"]
        },
        {
          sku: "K06M01040421",
          nombre_material: "STOPPER",
          cantidad: 32,
          imagenes: ["https://picsum.photos/seed/MAT20/400/400"]
        },
        {
          sku: "K01K03050725",
          nombre_material: "BOTADERO A",
          cantidad: 17,
          imagenes: ["https://picsum.photos/seed/MAT15/400/400"]
        },
        {
          sku: "K01K03050726",
          nombre_material: "BOTADERO B",
          cantidad: 28,
          imagenes: ["https://picsum.photos/seed/MAT9/400/400"]
        },
        {
          sku: "K16B02120331",
          nombre_material: "REFRICALCO",
          cantidad: 27,
          imagenes: ["https://picsum.photos/seed/MAT8/400/400"]
        }
      ]
    },
    {
      id_sucursal: 2007,
      nombre: "AV MEXICO",
      zona: "GUADALAJARA",
      farm_id: "GDMX",
      filial: "GUADALAJARA",
      consecutivo_historico: 2007,
      direccion: "Av. Falsa 2007",
      materiales: [
        {
          sku: "S15E07060422",
          nombre_material: "V6 UN 4 X 60",
          cantidad: 27,
          imagenes: ["https://picsum.photos/seed/MAT8/400/400"]
        },
        {
          sku: "D09D06010320",
          nombre_material: "POSTER CHECKOUT 1",
          cantidad: 1,
          imagenes: ["https://picsum.photos/seed/MAT11/400/400"]
        },
        {
          sku: "K11P01010320",
          nombre_material: "PRECIADOR ESTRELLA",
          cantidad: 32,
          imagenes: ["https://picsum.photos/seed/MAT20/400/400"]
        },
        {
          sku: "K12P01010320",
          nombre_material: "PRECIADOR CHICO",
          cantidad: 37,
          imagenes: ["https://picsum.photos/seed/MAT16/400/400"]
        },
        {
          sku: "G06L04020320",
          nombre_material: "COPETE CLIENTE V1",
          cantidad: 9,
          imagenes: ["https://picsum.photos/seed/MAT12/400/400"]
        },
        {
          sku: "G06L04020321",
          nombre_material: "COPETE CLIENTE V2",
          cantidad: 49,
          imagenes: ["https://picsum.photos/seed/MAT1-v1/400/400", "https://picsum.photos/seed/MAT1-v2/400/400", "https://picsum.photos/seed/MAT1-v3/400/400"]
        },
        {
          sku: "G06L04010320",
          nombre_material: "COPETE INTERNO",
          cantidad: 49,
          imagenes: ["https://picsum.photos/seed/MAT2/400/400"]
        },
        {
          sku: "X34K03271846",
          nombre_material: "DANGLER",
          cantidad: 28,
          imagenes: ["https://picsum.photos/seed/MAT9/400/400"]
        },
        {
          sku: "K06M01040421",
          nombre_material: "STOPPER",
          cantidad: 15,
          imagenes: ["https://picsum.photos/seed/MAT3/400/400"]
        },
        {
          sku: "K01K03050725",
          nombre_material: "BOTADERO A",
          cantidad: 5,
          imagenes: ["https://picsum.photos/seed/MAT17/400/400"]
        },
        {
          sku: "K01K03050726",
          nombre_material: "BOTADERO B",
          cantidad: 35,
          imagenes: ["https://picsum.photos/seed/MAT19/400/400"]
        },
        {
          sku: "K16B02120331",
          nombre_material: "REFRICALCO",
          cantidad: 14,
          imagenes: ["https://picsum.photos/seed/MAT14/400/400"]
        }
      ]
    },
    {
      id_sucursal: 2008,
      nombre: "TEPEYAC",
      zona: "GUADALAJARA",
      farm_id: "GDTP",
      filial: "GUADALAJARA",
      consecutivo_historico: 2008,
      direccion: "Av. Falsa 2008",
      materiales: [
        {
          sku: "S15E07060422",
          nombre_material: "V6 UN 4 X 60",
          cantidad: 10,
          imagenes: ["https://picsum.photos/seed/MAT5-v1/400/400", "https://picsum.photos/seed/MAT5-v2/400/400", "https://picsum.photos/seed/MAT5-v3/400/400"]
        },
        {
          sku: "D09D06010320",
          nombre_material: "POSTER CHECKOUT 1",
          cantidad: 17,
          imagenes: ["https://picsum.photos/seed/MAT15/400/400"]
        },
        {
          sku: "K11P01010320",
          nombre_material: "PRECIADOR ESTRELLA",
          cantidad: 28,
          imagenes: ["https://picsum.photos/seed/MAT9/400/400"]
        },
        {
          sku: "K12P01010320",
          nombre_material: "PRECIADOR CHICO",
          cantidad: 27,
          imagenes: ["https://picsum.photos/seed/MAT8/400/400"]
        },
        {
          sku: "G06L04020320",
          nombre_material: "COPETE CLIENTE V1",
          cantidad: 49,
          imagenes: ["https://picsum.photos/seed/MAT1-v1/400/400", "https://picsum.photos/seed/MAT1-v2/400/400", "https://picsum.photos/seed/MAT1-v3/400/400"]
        },
        {
          sku: "G06L04020321",
          nombre_material: "COPETE CLIENTE V2",
          cantidad: 22,
          imagenes: ["https://picsum.photos/seed/MAT13/400/400"]
        },
        {
          sku: "G06L04010320",
          nombre_material: "COPETE INTERNO",
          cantidad: 26,
          imagenes: ["https://picsum.photos/seed/MAT6/400/400"]
        },
        {
          sku: "X34K03271846",
          nombre_material: "DANGLER",
          cantidad: 32,
          imagenes: ["https://picsum.photos/seed/MAT20/400/400"]
        },
        {
          sku: "K06M01040421",
          nombre_material: "STOPPER",
          cantidad: 49,
          imagenes: ["https://picsum.photos/seed/MAT2/400/400"]
        },
        {
          sku: "K01K03050725",
          nombre_material: "BOTADERO A",
          cantidad: 2,
          imagenes: ["https://picsum.photos/seed/MAT18/400/400"]
        },
        {
          sku: "K01K03050726",
          nombre_material: "BOTADERO B",
          cantidad: 9,
          imagenes: ["https://picsum.photos/seed/MAT12/400/400"]
        }
      ]
    },
    {
      id_sucursal: 2009,
      nombre: "NORMALISTAS",
      zona: "GUADALAJARA",
      farm_id: "GDNM",
      filial: "GUADALAJARA",
      consecutivo_historico: 2009,
      direccion: "Av. Falsa 2009",
      materiales: [
        {
          sku: "S15E07060422",
          nombre_material: "V6 UN 4 X 60",
          cantidad: 49,
          imagenes: ["https://picsum.photos/seed/MAT2/400/400"]
        },
        {
          sku: "D09D06010320",
          nombre_material: "POSTER CHECKOUT 1",
          cantidad: 44,
          imagenes: ["https://picsum.photos/seed/MAT7/400/400"]
        },
        {
          sku: "K11P01010320",
          nombre_material: "PRECIADOR ESTRELLA",
          cantidad: 32,
          imagenes: ["https://picsum.photos/seed/MAT20/400/400"]
        },
        {
          sku: "K12P01010320",
          nombre_material: "PRECIADOR CHICO",
          cantidad: 1,
          imagenes: ["https://picsum.photos/seed/MAT11/400/400"]
        },
        {
          sku: "G06L04020320",
          nombre_material: "COPETE CLIENTE V1",
          cantidad: 27,
          imagenes: ["https://picsum.photos/seed/MAT8/400/400"]
        },
        {
          sku: "G06L04020321",
          nombre_material: "COPETE CLIENTE V2",
          cantidad: 22,
          imagenes: ["https://picsum.photos/seed/MAT13/400/400"]
        },
        {
          sku: "G06L04010320",
          nombre_material: "COPETE INTERNO",
          cantidad: 2,
          imagenes: ["https://picsum.photos/seed/MAT18/400/400"]
        },
        {
          sku: "X34K03271846",
          nombre_material: "DANGLER",
          cantidad: 17,
          imagenes: ["https://picsum.photos/seed/MAT15/400/400"]
        },
        {
          sku: "K06M01040421",
          nombre_material: "STOPPER",
          cantidad: 49,
          imagenes: ["https://picsum.photos/seed/MAT1-v1/400/400", "https://picsum.photos/seed/MAT1-v2/400/400", "https://picsum.photos/seed/MAT1-v3/400/400"]
        },
        {
          sku: "K01K03050725",
          nombre_material: "BOTADERO A",
          cantidad: 26,
          imagenes: ["https://picsum.photos/seed/MAT6/400/400"]
        },
        {
          sku: "K01K03050726",
          nombre_material: "BOTADERO B",
          cantidad: 15,
          imagenes: ["https://picsum.photos/seed/MAT3/400/400"]
        },
        {
          sku: "K16B02120331",
          nombre_material: "REFRICALCO",
          cantidad: 13,
          imagenes: ["https://picsum.photos/seed/MAT4/400/400"]
        },
        {
          sku: "G17N09020320",
          nombre_material: "MP 2",
          cantidad: 14,
          imagenes: ["https://picsum.photos/seed/MAT14/400/400"]
        },
        {
          sku: "C21D1091724",
          nombre_material: "COPETE MONITOR",
          cantidad: 37,
          imagenes: ["https://picsum.photos/seed/MAT16/400/400"]
        }
      ]
    },
    {
      id_sucursal: 2010,
      nombre: "ZARAGOZA",
      zona: "COATZACOALCOS",
      farm_id: "COZA",
      filial: "COATZACOALCOS",
      consecutivo_historico: 2010,
      direccion: "Av. Falsa 2010",
      materiales: [
        {
          sku: "S15E07060422",
          nombre_material: "V6 UN 4 X 60",
          cantidad: 10,
          imagenes: ["https://picsum.photos/seed/MAT5-v1/400/400", "https://picsum.photos/seed/MAT5-v2/400/400", "https://picsum.photos/seed/MAT5-v3/400/400"]
        },
        {
          sku: "D09D06010320",
          nombre_material: "POSTER CHECKOUT 1",
          cantidad: 32,
          imagenes: ["https://picsum.photos/seed/MAT20/400/400"]
        },
        {
          sku: "K11P01010320",
          nombre_material: "PRECIADOR ESTRELLA",
          cantidad: 37,
          imagenes: ["https://picsum.photos/seed/MAT16/400/400"]
        },
        {
          sku: "K12P01010320",
          nombre_material: "PRECIADOR CHICO",
          cantidad: 49,
          imagenes: ["https://picsum.photos/seed/MAT1-v1/400/400", "https://picsum.photos/seed/MAT1-v2/400/400", "https://picsum.photos/seed/MAT1-v3/400/400"]
        },
        {
          sku: "G06L04020320",
          nombre_material: "COPETE CLIENTE V1",
          cantidad: 5,
          imagenes: ["https://picsum.photos/seed/MAT17/400/400"]
        },
        {
          sku: "G06L04020321",
          nombre_material: "COPETE CLIENTE V2",
          cantidad: 22,
          imagenes: ["https://picsum.photos/seed/MAT13/400/400"]
        },
        {
          sku: "G06L04010320",
          nombre_material: "COPETE INTERNO",
          cantidad: 17,
          imagenes: ["https://picsum.photos/seed/MAT15/400/400"]
        },
        {
          sku: "X34K03271846",
          nombre_material: "DANGLER",
          cantidad: 1,
          imagenes: ["https://picsum.photos/seed/MAT11/400/400"]
        },
        {
          sku: "K06M01040421",
          nombre_material: "STOPPER",
          cantidad: 44,
          imagenes: ["https://picsum.photos/seed/MAT7/400/400"]
        }
      ]
    },
    {
      id_sucursal: 2011,
      nombre: "ALCALDE",
      zona: "GUADALAJARA",
      farm_id: "GDAL",
      filial: "GUADALAJARA",
      consecutivo_historico: 2011,
      direccion: "Av. Falsa 2011",
      materiales: [
        {
          sku: "S15E07060422",
          nombre_material: "V6 UN 4 X 60",
          cantidad: 49,
          imagenes: ["https://picsum.photos/seed/MAT1-v1/400/400", "https://picsum.photos/seed/MAT1-v2/400/400", "https://picsum.photos/seed/MAT1-v3/400/400"]
        },
        {
          sku: "D09D06010320",
          nombre_material: "POSTER CHECKOUT 1",
          cantidad: 49,
          imagenes: ["https://picsum.photos/seed/MAT2/400/400"]
        },
        {
          sku: "K11P01010320",
          nombre_material: "PRECIADOR ESTRELLA",
          cantidad: 1,
          imagenes: ["https://picsum.photos/seed/MAT11/400/400"]
        },
        {
          sku: "K12P01010320",
          nombre_material: "PRECIADOR CHICO",
          cantidad: 15,
          imagenes: ["https://picsum.photos/seed/MAT3/400/400"]
        },
        {
          sku: "G06L04020320",
          nombre_material: "COPETE CLIENTE V1",
          cantidad: 13,
          imagenes: ["https://picsum.photos/seed/MAT4/400/400"]
        },
        {
          sku: "G06L04020321",
          nombre_material: "COPETE CLIENTE V2",
          cantidad: 10,
          imagenes: ["https://picsum.photos/seed/MAT5-v1/400/400", "https://picsum.photos/seed/MAT5-v2/400/400", "https://picsum.photos/seed/MAT5-v3/400/400"]
        },
        {
          sku: "G06L04010320",
          nombre_material: "COPETE INTERNO",
          cantidad: 14,
          imagenes: ["https://picsum.photos/seed/MAT14/400/400"]
        },
        {
          sku: "X34K03271846",
          nombre_material: "DANGLER",
          cantidad: 32,
          imagenes: ["https://picsum.photos/seed/MAT20/400/400"]
        },
        {
          sku: "K06M01040421",
          nombre_material: "STOPPER",
          cantidad: 2,
          imagenes: ["https://picsum.photos/seed/MAT18/400/400"]
        },
        {
          sku: "K01K03050725",
          nombre_material: "BOTADERO A",
          cantidad: 22,
          imagenes: ["https://picsum.photos/seed/MAT13/400/400"]
        }
      ]
    },
    {
      id_sucursal: 2012,
      nombre: "5 DE FEBRERO",
      zona: "COATZACOALCOS",
      farm_id: "VL5F",
      filial: "MINATITLAN",
      consecutivo_historico: 2012,
      direccion: "Av. Falsa 2012",
      materiales: [
        {
          sku: "S15E07060422",
          nombre_material: "V6 UN 4 X 60",
          cantidad: 1,
          imagenes: ["https://picsum.photos/seed/MAT11/400/400"]
        },
        {
          sku: "D09D06010320",
          nombre_material: "POSTER CHECKOUT 1",
          cantidad: 26,
          imagenes: ["https://picsum.photos/seed/MAT6/400/400"]
        },
        {
          sku: "K11P01010320",
          nombre_material: "PRECIADOR ESTRELLA",
          cantidad: 37,
          imagenes: ["https://picsum.photos/seed/MAT16/400/400"]
        },
        {
          sku: "K12P01010320",
          nombre_material: "PRECIADOR CHICO",
          cantidad: 15,
          imagenes: ["https://picsum.photos/seed/MAT3/400/400"]
        },
        {
          sku: "G06L04020320",
          nombre_material: "COPETE CLIENTE V1",
          cantidad: 49,
          imagenes: ["https://picsum.photos/seed/MAT10/400/400"]
        }
      ]
    },
    {
      id_sucursal: 2013,
      nombre: "PRISCILIANO SANCHEZ",
      zona: "GUADALAJARA",
      farm_id: "GDPS",
      filial: "GUADALAJARA",
      consecutivo_historico: 2013,
      direccion: "Av. Falsa 2013",
      materiales: [
        {
          sku: "S15E07060422",
          nombre_material: "V6 UN 4 X 60",
          cantidad: 27,
          imagenes: ["https://picsum.photos/seed/MAT8/400/400"]
        },
        {
          sku: "D09D06010320",
          nombre_material: "POSTER CHECKOUT 1",
          cantidad: 37,
          imagenes: ["https://picsum.photos/seed/MAT16/400/400"]
        },
        {
          sku: "K11P01010320",
          nombre_material: "PRECIADOR ESTRELLA",
          cantidad: 26,
          imagenes: ["https://picsum.photos/seed/MAT6/400/400"]
        },
        {
          sku: "K12P01010320",
          nombre_material: "PRECIADOR CHICO",
          cantidad: 49,
          imagenes: ["https://picsum.photos/seed/MAT2/400/400"]
        },
        {
          sku: "G06L04020320",
          nombre_material: "COPETE CLIENTE V1",
          cantidad: 22,
          imagenes: ["https://picsum.photos/seed/MAT13/400/400"]
        },
        {
          sku: "G06L04020321",
          nombre_material: "COPETE CLIENTE V2",
          cantidad: 17,
          imagenes: ["https://picsum.photos/seed/MAT15/400/400"]
        },
        {
          sku: "G06L04010320",
          nombre_material: "COPETE INTERNO",
          cantidad: 49,
          imagenes: ["https://picsum.photos/seed/MAT10/400/400"]
        },
        {
          sku: "X34K03271846",
          nombre_material: "DANGLER",
          cantidad: 35,
          imagenes: ["https://picsum.photos/seed/MAT19/400/400"]
        },
        {
          sku: "K06M01040421",
          nombre_material: "STOPPER",
          cantidad: 15,
          imagenes: ["https://picsum.photos/seed/MAT3/400/400"]
        },
        {
          sku: "K01K03050725",
          nombre_material: "BOTADERO A",
          cantidad: 2,
          imagenes: ["https://picsum.photos/seed/MAT18/400/400"]
        },
        {
          sku: "K01K03050726",
          nombre_material: "BOTADERO B",
          cantidad: 9,
          imagenes: ["https://picsum.photos/seed/MAT12/400/400"]
        }
      ]
    },
    {
      id_sucursal: 2014,
      nombre: "PABLO CASALS",
      zona: "GUADALAJARA",
      farm_id: "GDPC",
      filial: "GUADALAJARA",
      consecutivo_historico: 2014,
      direccion: "Av. Falsa 2014",
      materiales: [
        {
          sku: "S15E07060422",
          nombre_material: "V6 UN 4 X 60",
          cantidad: 35,
          imagenes: ["https://picsum.photos/seed/MAT19/400/400"]
        },
        {
          sku: "D09D06010320",
          nombre_material: "POSTER CHECKOUT 1",
          cantidad: 9,
          imagenes: ["https://picsum.photos/seed/MAT12/400/400"]
        },
        {
          sku: "K11P01010320",
          nombre_material: "PRECIADOR ESTRELLA",
          cantidad: 49,
          imagenes: ["https://picsum.photos/seed/MAT1-v1/400/400", "https://picsum.photos/seed/MAT1-v2/400/400", "https://picsum.photos/seed/MAT1-v3/400/400"]
        },
        {
          sku: "K12P01010320",
          nombre_material: "PRECIADOR CHICO",
          cantidad: 1,
          imagenes: ["https://picsum.photos/seed/MAT11/400/400"]
        },
        {
          sku: "G06L04020320",
          nombre_material: "COPETE CLIENTE V1",
          cantidad: 14,
          imagenes: ["https://picsum.photos/seed/MAT14/400/400"]
        },
        {
          sku: "G06L04020321",
          nombre_material: "COPETE CLIENTE V2",
          cantidad: 49,
          imagenes: ["https://picsum.photos/seed/MAT2/400/400"]
        },
        {
          sku: "G06L04010320",
          nombre_material: "COPETE INTERNO",
          cantidad: 15,
          imagenes: ["https://picsum.photos/seed/MAT3/400/400"]
        },
        {
          sku: "X34K03271846",
          nombre_material: "DANGLER",
          cantidad: 26,
          imagenes: ["https://picsum.photos/seed/MAT6/400/400"]
        },
        {
          sku: "K06M01040421",
          nombre_material: "STOPPER",
          cantidad: 22,
          imagenes: ["https://picsum.photos/seed/MAT13/400/400"]
        },
        {
          sku: "K01K03050725",
          nombre_material: "BOTADERO A",
          cantidad: 49,
          imagenes: ["https://picsum.photos/seed/MAT10/400/400"]
        },
        {
          sku: "K01K03050726",
          nombre_material: "BOTADERO B",
          cantidad: 44,
          imagenes: ["https://picsum.photos/seed/MAT7/400/400"]
        },
        {
          sku: "K16B02120331",
          nombre_material: "REFRICALCO",
          cantidad: 27,
          imagenes: ["https://picsum.photos/seed/MAT8/400/400"]
        }
      ]
    },
    {
      id_sucursal: 2015,
      nombre: "RAFAEL SANZIO",
      zona: "GUADALAJARA",
      farm_id: "GDRS",
      filial: "GUADALAJARA",
      consecutivo_historico: 2015,
      direccion: "Av. Falsa 2015",
      materiales: [
        {
          sku: "S15E07060422",
          nombre_material: "V6 UN 4 X 60",
          cantidad: 15,
          imagenes: ["https://picsum.photos/seed/MAT3/400/400"]
        },
        {
          sku: "D09D06010320",
          nombre_material: "POSTER CHECKOUT 1",
          cantidad: 32,
          imagenes: ["https://picsum.photos/seed/MAT20/400/400"]
        },
        {
          sku: "K11P01010320",
          nombre_material: "PRECIADOR ESTRELLA",
          cantidad: 17,
          imagenes: ["https://picsum.photos/seed/MAT15/400/400"]
        },
        {
          sku: "K12P01010320",
          nombre_material: "PRECIADOR CHICO",
          cantidad: 13,
          imagenes: ["https://picsum.photos/seed/MAT4/400/400"]
        },
        {
          sku: "G06L04020320",
          nombre_material: "COPETE CLIENTE V1",
          cantidad: 28,
          imagenes: ["https://picsum.photos/seed/MAT9/400/400"]
        },
        {
          sku: "G06L04020321",
          nombre_material: "COPETE CLIENTE V2",
          cantidad: 37,
          imagenes: ["https://picsum.photos/seed/MAT16/400/400"]
        }
      ]
    }
  ],
  3: [
    {
      id_sucursal: 3001,
      nombre: "PRISCILIANO SANCHEZ",
      zona: "GUADALAJARA",
      farm_id: "GDPS",
      filial: "GUADALAJARA",
      consecutivo_historico: 3001,
      direccion: "Av. Falsa 3001",
      materiales: [
        {
          sku: "S15E07060422",
          nombre_material: "V6 UN 4 X 60",
          cantidad: 26,
          imagenes: ["https://picsum.photos/seed/MAT6/400/400"]
        },
        {
          sku: "D09D06010320",
          nombre_material: "POSTER CHECKOUT 1",
          cantidad: 1,
          imagenes: ["https://picsum.photos/seed/MAT11/400/400"]
        },
        {
          sku: "K11P01010320",
          nombre_material: "PRECIADOR ESTRELLA",
          cantidad: 10,
          imagenes: ["https://picsum.photos/seed/MAT5-v1/400/400", "https://picsum.photos/seed/MAT5-v2/400/400", "https://picsum.photos/seed/MAT5-v3/400/400"]
        },
        {
          sku: "K12P01010320",
          nombre_material: "PRECIADOR CHICO",
          cantidad: 49,
          imagenes: ["https://picsum.photos/seed/MAT10/400/400"]
        },
        {
          sku: "G06L04020320",
          nombre_material: "COPETE CLIENTE V1",
          cantidad: 49,
          imagenes: ["https://picsum.photos/seed/MAT1-v1/400/400", "https://picsum.photos/seed/MAT1-v2/400/400", "https://picsum.photos/seed/MAT1-v3/400/400"]
        },
        {
          sku: "G06L04020321",
          nombre_material: "COPETE CLIENTE V2",
          cantidad: 27,
          imagenes: ["https://picsum.photos/seed/MAT8/400/400"]
        },
        {
          sku: "G06L04010320",
          nombre_material: "COPETE INTERNO",
          cantidad: 49,
          imagenes: ["https://picsum.photos/seed/MAT2/400/400"]
        },
        {
          sku: "X34K03271846",
          nombre_material: "DANGLER",
          cantidad: 37,
          imagenes: ["https://picsum.photos/seed/MAT16/400/400"]
        },
        {
          sku: "K06M01040421",
          nombre_material: "STOPPER",
          cantidad: 28,
          imagenes: ["https://picsum.photos/seed/MAT9/400/400"]
        },
        {
          sku: "K01K03050725",
          nombre_material: "BOTADERO A",
          cantidad: 14,
          imagenes: ["https://picsum.photos/seed/MAT14/400/400"]
        },
        {
          sku: "K01K03050726",
          nombre_material: "BOTADERO B",
          cantidad: 15,
          imagenes: ["https://picsum.photos/seed/MAT3/400/400"]
        },
        {
          sku: "K16B02120331",
          nombre_material: "REFRICALCO",
          cantidad: 9,
          imagenes: ["https://picsum.photos/seed/MAT12/400/400"]
        },
        {
          sku: "G17N09020320",
          nombre_material: "MP 2",
          cantidad: 5,
          imagenes: ["https://picsum.photos/seed/MAT17/400/400"]
        }
      ]
    },
    {
      id_sucursal: 3002,
      nombre: "PABLO CASALS",
      zona: "GUADALAJARA",
      farm_id: "GDPC",
      filial: "GUADALAJARA",
      consecutivo_historico: 3002,
      direccion: "Av. Falsa 3002",
      materiales: [
        {
          sku: "S15E07060422",
          nombre_material: "V6 UN 4 X 60",
          cantidad: 49,
          imagenes: ["https://picsum.photos/seed/MAT10/400/400"]
        },
        {
          sku: "D09D06010320",
          nombre_material: "POSTER CHECKOUT 1",
          cantidad: 26,
          imagenes: ["https://picsum.photos/seed/MAT6/400/400"]
        },
        {
          sku: "K11P01010320",
          nombre_material: "PRECIADOR ESTRELLA",
          cantidad: 2,
          imagenes: ["https://picsum.photos/seed/MAT18/400/400"]
        },
        {
          sku: "K12P01010320",
          nombre_material: "PRECIADOR CHICO",
          cantidad: 49,
          imagenes: ["https://picsum.photos/seed/MAT1-v1/400/400", "https://picsum.photos/seed/MAT1-v2/400/400", "https://picsum.photos/seed/MAT1-v3/400/400"]
        },
        {
          sku: "G06L04020320",
          nombre_material: "COPETE CLIENTE V1",
          cantidad: 28,
          imagenes: ["https://picsum.photos/seed/MAT9/400/400"]
        },
        {
          sku: "G06L04020321",
          nombre_material: "COPETE CLIENTE V2",
          cantidad: 32,
          imagenes: ["https://picsum.photos/seed/MAT20/400/400"]
        },
        {
          sku: "G06L04010320",
          nombre_material: "COPETE INTERNO",
          cantidad: 44,
          imagenes: ["https://picsum.photos/seed/MAT7/400/400"]
        },
        {
          sku: "X34K03271846",
          nombre_material: "DANGLER",
          cantidad: 27,
          imagenes: ["https://picsum.photos/seed/MAT8/400/400"]
        },
        {
          sku: "K06M01040421",
          nombre_material: "STOPPER",
          cantidad: 49,
          imagenes: ["https://picsum.photos/seed/MAT2/400/400"]
        },
        {
          sku: "K01K03050725",
          nombre_material: "BOTADERO A",
          cantidad: 13,
          imagenes: ["https://picsum.photos/seed/MAT4/400/400"]
        },
        {
          sku: "K01K03050726",
          nombre_material: "BOTADERO B",
          cantidad: 5,
          imagenes: ["https://picsum.photos/seed/MAT17/400/400"]
        },
        {
          sku: "K16B02120331",
          nombre_material: "REFRICALCO",
          cantidad: 10,
          imagenes: ["https://picsum.photos/seed/MAT5-v1/400/400", "https://picsum.photos/seed/MAT5-v2/400/400", "https://picsum.photos/seed/MAT5-v3/400/400"]
        }
      ]
    },
    {
      id_sucursal: 3003,
      nombre: "RAFAEL SANZIO",
      zona: "GUADALAJARA",
      farm_id: "GDRS",
      filial: "GUADALAJARA",
      consecutivo_historico: 3003,
      direccion: "Av. Falsa 3003",
      materiales: [
        {
          sku: "S15E07060422",
          nombre_material: "V6 UN 4 X 60",
          cantidad: 17,
          imagenes: ["https://picsum.photos/seed/MAT15/400/400"]
        },
        {
          sku: "D09D06010320",
          nombre_material: "POSTER CHECKOUT 1",
          cantidad: 10,
          imagenes: ["https://picsum.photos/seed/MAT5-v1/400/400", "https://picsum.photos/seed/MAT5-v2/400/400", "https://picsum.photos/seed/MAT5-v3/400/400"]
        },
        {
          sku: "K11P01010320",
          nombre_material: "PRECIADOR ESTRELLA",
          cantidad: 27,
          imagenes: ["https://picsum.photos/seed/MAT8/400/400"]
        },
        {
          sku: "K12P01010320",
          nombre_material: "PRECIADOR CHICO",
          cantidad: 35,
          imagenes: ["https://picsum.photos/seed/MAT19/400/400"]
        },
        {
          sku: "G06L04020320",
          nombre_material: "COPETE CLIENTE V1",
          cantidad: 14,
          imagenes: ["https://picsum.photos/seed/MAT14/400/400"]
        },
        {
          sku: "G06L04020321",
          nombre_material: "COPETE CLIENTE V2",
          cantidad: 9,
          imagenes: ["https://picsum.photos/seed/MAT12/400/400"]
        }
      ]
    },
    {
      id_sucursal: 3004,
      nombre: "JUVENTINO ROSAS",
      zona: "LEON",
      farm_id: "LGJR",
      filial: "SAN FRANCISCO DEL RINCON",
      consecutivo_historico: 3004,
      direccion: "Av. Falsa 3004",
      materiales: [
        {
          sku: "S15E07060422",
          nombre_material: "V6 UN 4 X 60",
          cantidad: 14,
          imagenes: ["https://picsum.photos/seed/MAT14/400/400"]
        },
        {
          sku: "D09D06010320",
          nombre_material: "POSTER CHECKOUT 1",
          cantidad: 28,
          imagenes: ["https://picsum.photos/seed/MAT9/400/400"]
        },
        {
          sku: "K11P01010320",
          nombre_material: "PRECIADOR ESTRELLA",
          cantidad: 22,
          imagenes: ["https://picsum.photos/seed/MAT13/400/400"]
        },
        {
          sku: "K12P01010320",
          nombre_material: "PRECIADOR CHICO",
          cantidad: 49,
          imagenes: ["https://picsum.photos/seed/MAT10/400/400"]
        },
        {
          sku: "G06L04020320",
          nombre_material: "COPETE CLIENTE V1",
          cantidad: 35,
          imagenes: ["https://picsum.photos/seed/MAT19/400/400"]
        },
        {
          sku: "G06L04020321",
          nombre_material: "COPETE CLIENTE V2",
          cantidad: 2,
          imagenes: ["https://picsum.photos/seed/MAT18/400/400"]
        },
        {
          sku: "G06L04010320",
          nombre_material: "COPETE INTERNO",
          cantidad: 9,
          imagenes: ["https://picsum.photos/seed/MAT12/400/400"]
        },
        {
          sku: "X34K03271846",
          nombre_material: "DANGLER",
          cantidad: 1,
          imagenes: ["https://picsum.photos/seed/MAT11/400/400"]
        },
        {
          sku: "K06M01040421",
          nombre_material: "STOPPER",
          cantidad: 27,
          imagenes: ["https://picsum.photos/seed/MAT8/400/400"]
        },
        {
          sku: "K01K03050725",
          nombre_material: "BOTADERO A",
          cantidad: 44,
          imagenes: ["https://picsum.photos/seed/MAT7/400/400"]
        }
      ]
    },
    {
      id_sucursal: 3005,
      nombre: "VALDEPEÑAS",
      zona: "GUADALAJARA",
      farm_id: "GDVL",
      filial: "GUADALAJARA",
      consecutivo_historico: 3005,
      direccion: "Av. Falsa 3005",
      materiales: [
        {
          sku: "S15E07060422",
          nombre_material: "V6 UN 4 X 60",
          cantidad: 26,
          imagenes: ["https://picsum.photos/seed/MAT6/400/400"]
        },
        {
          sku: "D09D06010320",
          nombre_material: "POSTER CHECKOUT 1",
          cantidad: 44,
          imagenes: ["https://picsum.photos/seed/MAT7/400/400"]
        },
        {
          sku: "K11P01010320",
          nombre_material: "PRECIADOR ESTRELLA",
          cantidad: 9,
          imagenes: ["https://picsum.photos/seed/MAT12/400/400"]
        },
        {
          sku: "K12P01010320",
          nombre_material: "PRECIADOR CHICO",
          cantidad: 28,
          imagenes: ["https://picsum.photos/seed/MAT9/400/400"]
        },
        {
          sku: "G06L04020320",
          nombre_material: "COPETE CLIENTE V1",
          cantidad: 49,
          imagenes: ["https://picsum.photos/seed/MAT10/400/400"]
        },
        {
          sku: "G06L04020321",
          nombre_material: "COPETE CLIENTE V2",
          cantidad: 49,
          imagenes: ["https://picsum.photos/seed/MAT1-v1/400/400", "https://picsum.photos/seed/MAT1-v2/400/400", "https://picsum.photos/seed/MAT1-v3/400/400"]
        }
      ]
    },
    {
      id_sucursal: 3006,
      nombre: "MANUEL ACUÑA",
      zona: "GUADALAJARA",
      farm_id: "GDMC",
      filial: "GUADALAJARA",
      consecutivo_historico: 3006,
      direccion: "Av. Falsa 3006",
      materiales: [
        {
          sku: "S15E07060422",
          nombre_material: "V6 UN 4 X 60",
          cantidad: 27,
          imagenes: ["https://picsum.photos/seed/MAT8/400/400"]
        },
        {
          sku: "D09D06010320",
          nombre_material: "POSTER CHECKOUT 1",
          cantidad: 10,
          imagenes: ["https://picsum.photos/seed/MAT5-v1/400/400", "https://picsum.photos/seed/MAT5-v2/400/400", "https://picsum.photos/seed/MAT5-v3/400/400"]
        },
        {
          sku: "K11P01010320",
          nombre_material: "PRECIADOR ESTRELLA",
          cantidad: 49,
          imagenes: ["https://picsum.photos/seed/MAT1-v1/400/400", "https://picsum.photos/seed/MAT1-v2/400/400", "https://picsum.photos/seed/MAT1-v3/400/400"]
        },
        {
          sku: "K12P01010320",
          nombre_material: "PRECIADOR CHICO",
          cantidad: 32,
          imagenes: ["https://picsum.photos/seed/MAT20/400/400"]
        },
        {
          sku: "G06L04020320",
          nombre_material: "COPETE CLIENTE V1",
          cantidad: 22,
          imagenes: ["https://picsum.photos/seed/MAT13/400/400"]
        },
        {
          sku: "G06L04020321",
          nombre_material: "COPETE CLIENTE V2",
          cantidad: 5,
          imagenes: ["https://picsum.photos/seed/MAT17/400/400"]
        },
        {
          sku: "G06L04010320",
          nombre_material: "COPETE INTERNO",
          cantidad: 44,
          imagenes: ["https://picsum.photos/seed/MAT7/400/400"]
        },
        {
          sku: "X34K03271846",
          nombre_material: "DANGLER",
          cantidad: 26,
          imagenes: ["https://picsum.photos/seed/MAT6/400/400"]
        },
        {
          sku: "K06M01040421",
          nombre_material: "STOPPER",
          cantidad: 9,
          imagenes: ["https://picsum.photos/seed/MAT12/400/400"]
        },
        {
          sku: "K01K03050725",
          nombre_material: "BOTADERO A",
          cantidad: 49,
          imagenes: ["https://picsum.photos/seed/MAT10/400/400"]
        },
        {
          sku: "K01K03050726",
          nombre_material: "BOTADERO B",
          cantidad: 13,
          imagenes: ["https://picsum.photos/seed/MAT4/400/400"]
        },
        {
          sku: "K16B02120331",
          nombre_material: "REFRICALCO",
          cantidad: 49,
          imagenes: ["https://picsum.photos/seed/MAT2/400/400"]
        },
        {
          sku: "G17N09020320",
          nombre_material: "MP 2",
          cantidad: 1,
          imagenes: ["https://picsum.photos/seed/MAT11/400/400"]
        },
        {
          sku: "C21D1091724",
          nombre_material: "COPETE MONITOR",
          cantidad: 28,
          imagenes: ["https://picsum.photos/seed/MAT9/400/400"]
        },
        {
          sku: "K08M01060421",
          nombre_material: "STOPPER PLUS",
          cantidad: 15,
          imagenes: ["https://picsum.photos/seed/MAT3/400/400"]
        }
      ]
    },
    {
      id_sucursal: 3007,
      nombre: "AV MEXICO",
      zona: "GUADALAJARA",
      farm_id: "GDMX",
      filial: "GUADALAJARA",
      consecutivo_historico: 3007,
      direccion: "Av. Falsa 3007",
      materiales: [
        {
          sku: "S15E07060422",
          nombre_material: "V6 UN 4 X 60",
          cantidad: 5,
          imagenes: ["https://picsum.photos/seed/MAT17/400/400"]
        },
        {
          sku: "D09D06010320",
          nombre_material: "POSTER CHECKOUT 1",
          cantidad: 27,
          imagenes: ["https://picsum.photos/seed/MAT8/400/400"]
        },
        {
          sku: "K11P01010320",
          nombre_material: "PRECIADOR ESTRELLA",
          cantidad: 13,
          imagenes: ["https://picsum.photos/seed/MAT4/400/400"]
        },
        {
          sku: "K12P01010320",
          nombre_material: "PRECIADOR CHICO",
          cantidad: 1,
          imagenes: ["https://picsum.photos/seed/MAT11/400/400"]
        },
        {
          sku: "G06L04020320",
          nombre_material: "COPETE CLIENTE V1",
          cantidad: 14,
          imagenes: ["https://picsum.photos/seed/MAT14/400/400"]
        },
        {
          sku: "G06L04020321",
          nombre_material: "COPETE CLIENTE V2",
          cantidad: 35,
          imagenes: ["https://picsum.photos/seed/MAT19/400/400"]
        },
        {
          sku: "G06L04010320",
          nombre_material: "COPETE INTERNO",
          cantidad: 2,
          imagenes: ["https://picsum.photos/seed/MAT18/400/400"]
        },
        {
          sku: "X34K03271846",
          nombre_material: "DANGLER",
          cantidad: 28,
          imagenes: ["https://picsum.photos/seed/MAT9/400/400"]
        },
        {
          sku: "K06M01040421",
          nombre_material: "STOPPER",
          cantidad: 26,
          imagenes: ["https://picsum.photos/seed/MAT6/400/400"]
        },
        {
          sku: "K01K03050725",
          nombre_material: "BOTADERO A",
          cantidad: 44,
          imagenes: ["https://picsum.photos/seed/MAT7/400/400"]
        },
        {
          sku: "K01K03050726",
          nombre_material: "BOTADERO B",
          cantidad: 9,
          imagenes: ["https://picsum.photos/seed/MAT12/400/400"]
        },
        {
          sku: "K16B02120331",
          nombre_material: "REFRICALCO",
          cantidad: 22,
          imagenes: ["https://picsum.photos/seed/MAT13/400/400"]
        }
      ]
    },
    {
      id_sucursal: 3008,
      nombre: "TEPEYAC",
      zona: "GUADALAJARA",
      farm_id: "GDTP",
      filial: "GUADALAJARA",
      consecutivo_historico: 3008,
      direccion: "Av. Falsa 3008",
      materiales: [
        {
          sku: "S15E07060422",
          nombre_material: "V6 UN 4 X 60",
          cantidad: 49,
          imagenes: ["https://picsum.photos/seed/MAT10/400/400"]
        },
        {
          sku: "D09D06010320",
          nombre_material: "POSTER CHECKOUT 1",
          cantidad: 44,
          imagenes: ["https://picsum.photos/seed/MAT7/400/400"]
        },
        {
          sku: "K11P01010320",
          nombre_material: "PRECIADOR ESTRELLA",
          cantidad: 37,
          imagenes: ["https://picsum.photos/seed/MAT16/400/400"]
        },
        {
          sku: "K12P01010320",
          nombre_material: "PRECIADOR CHICO",
          cantidad: 35,
          imagenes: ["https://picsum.photos/seed/MAT19/400/400"]
        },
        {
          sku: "G06L04020320",
          nombre_material: "COPETE CLIENTE V1",
          cantidad: 32,
          imagenes: ["https://picsum.photos/seed/MAT20/400/400"]
        },
        {
          sku: "G06L04020321",
          nombre_material: "COPETE CLIENTE V2",
          cantidad: 5,
          imagenes: ["https://picsum.photos/seed/MAT17/400/400"]
        },
        {
          sku: "G06L04010320",
          nombre_material: "COPETE INTERNO",
          cantidad: 27,
          imagenes: ["https://picsum.photos/seed/MAT8/400/400"]
        },
        {
          sku: "X34K03271846",
          nombre_material: "DANGLER",
          cantidad: 28,
          imagenes: ["https://picsum.photos/seed/MAT9/400/400"]
        },
        {
          sku: "K06M01040421",
          nombre_material: "STOPPER",
          cantidad: 15,
          imagenes: ["https://picsum.photos/seed/MAT3/400/400"]
        },
        {
          sku: "K01K03050725",
          nombre_material: "BOTADERO A",
          cantidad: 22,
          imagenes: ["https://picsum.photos/seed/MAT13/400/400"]
        },
        {
          sku: "K01K03050726",
          nombre_material: "BOTADERO B",
          cantidad: 1,
          imagenes: ["https://picsum.photos/seed/MAT11/400/400"]
        },
        {
          sku: "K16B02120331",
          nombre_material: "REFRICALCO",
          cantidad: 13,
          imagenes: ["https://picsum.photos/seed/MAT4/400/400"]
        },
        {
          sku: "G17N09020320",
          nombre_material: "MP 2",
          cantidad: 17,
          imagenes: ["https://picsum.photos/seed/MAT15/400/400"]
        },
        {
          sku: "C21D1091724",
          nombre_material: "COPETE MONITOR",
          cantidad: 14,
          imagenes: ["https://picsum.photos/seed/MAT14/400/400"]
        },
        {
          sku: "K08M01060421",
          nombre_material: "STOPPER PLUS",
          cantidad: 49,
          imagenes: ["https://picsum.photos/seed/MAT2/400/400"]
        }
      ]
    },
    {
      id_sucursal: 3009,
      nombre: "NORMALISTAS",
      zona: "GUADALAJARA",
      farm_id: "GDNM",
      filial: "GUADALAJARA",
      consecutivo_historico: 3009,
      direccion: "Av. Falsa 3009",
      materiales: [
        {
          sku: "S15E07060422",
          nombre_material: "V6 UN 4 X 60",
          cantidad: 27,
          imagenes: ["https://picsum.photos/seed/MAT8/400/400"]
        },
        {
          sku: "D09D06010320",
          nombre_material: "POSTER CHECKOUT 1",
          cantidad: 37,
          imagenes: ["https://picsum.photos/seed/MAT16/400/400"]
        },
        {
          sku: "K11P01010320",
          nombre_material: "PRECIADOR ESTRELLA",
          cantidad: 26,
          imagenes: ["https://picsum.photos/seed/MAT6/400/400"]
        },
        {
          sku: "K12P01010320",
          nombre_material: "PRECIADOR CHICO",
          cantidad: 35,
          imagenes: ["https://picsum.photos/seed/MAT19/400/400"]
        },
        {
          sku: "G06L04020320",
          nombre_material: "COPETE CLIENTE V1",
          cantidad: 17,
          imagenes: ["https://picsum.photos/seed/MAT15/400/400"]
        },
        {
          sku: "G06L04020321",
          nombre_material: "COPETE CLIENTE V2",
          cantidad: 10,
          imagenes: ["https://picsum.photos/seed/MAT5-v1/400/400", "https://picsum.photos/seed/MAT5-v2/400/400", "https://picsum.photos/seed/MAT5-v3/400/400"]
        },
        {
          sku: "G06L04010320",
          nombre_material: "COPETE INTERNO",
          cantidad: 13,
          imagenes: ["https://picsum.photos/seed/MAT4/400/400"]
        },
        {
          sku: "X34K03271846",
          nombre_material: "DANGLER",
          cantidad: 5,
          imagenes: ["https://picsum.photos/seed/MAT17/400/400"]
        },
        {
          sku: "K06M01040421",
          nombre_material: "STOPPER",
          cantidad: 32,
          imagenes: ["https://picsum.photos/seed/MAT20/400/400"]
        },
        {
          sku: "K01K03050725",
          nombre_material: "BOTADERO A",
          cantidad: 22,
          imagenes: ["https://picsum.photos/seed/MAT13/400/400"]
        },
        {
          sku: "K01K03050726",
          nombre_material: "BOTADERO B",
          cantidad: 44,
          imagenes: ["https://picsum.photos/seed/MAT7/400/400"]
        }
      ]
    },
    {
      id_sucursal: 3010,
      nombre: "ZARAGOZA",
      zona: "COATZACOALCOS",
      farm_id: "COZA",
      filial: "COATZACOALCOS",
      consecutivo_historico: 3010,
      direccion: "Av. Falsa 3010",
      materiales: [
        {
          sku: "S15E07060422",
          nombre_material: "V6 UN 4 X 60",
          cantidad: 28,
          imagenes: ["https://picsum.photos/seed/MAT9/400/400"]
        },
        {
          sku: "D09D06010320",
          nombre_material: "POSTER CHECKOUT 1",
          cantidad: 44,
          imagenes: ["https://picsum.photos/seed/MAT7/400/400"]
        },
        {
          sku: "K11P01010320",
          nombre_material: "PRECIADOR ESTRELLA",
          cantidad: 37,
          imagenes: ["https://picsum.photos/seed/MAT16/400/400"]
        },
        {
          sku: "K12P01010320",
          nombre_material: "PRECIADOR CHICO",
          cantidad: 26,
          imagenes: ["https://picsum.photos/seed/MAT6/400/400"]
        },
        {
          sku: "G06L04020320",
          nombre_material: "COPETE CLIENTE V1",
          cantidad: 49,
          imagenes: ["https://picsum.photos/seed/MAT2/400/400"]
        },
        {
          sku: "G06L04020321",
          nombre_material: "COPETE CLIENTE V2",
          cantidad: 5,
          imagenes: ["https://picsum.photos/seed/MAT17/400/400"]
        },
        {
          sku: "G06L04010320",
          nombre_material: "COPETE INTERNO",
          cantidad: 2,
          imagenes: ["https://picsum.photos/seed/MAT18/400/400"]
        }
      ]
    },
    {
      id_sucursal: 3011,
      nombre: "ALCALDE",
      zona: "GUADALAJARA",
      farm_id: "GDAL",
      filial: "GUADALAJARA",
      consecutivo_historico: 3011,
      direccion: "Av. Falsa 3011",
      materiales: [
        {
          sku: "S15E07060422",
          nombre_material: "V6 UN 4 X 60",
          cantidad: 14,
          imagenes: ["https://picsum.photos/seed/MAT14/400/400"]
        },
        {
          sku: "D09D06010320",
          nombre_material: "POSTER CHECKOUT 1",
          cantidad: 49,
          imagenes: ["https://picsum.photos/seed/MAT1-v1/400/400", "https://picsum.photos/seed/MAT1-v2/400/400", "https://picsum.photos/seed/MAT1-v3/400/400"]
        },
        {
          sku: "K11P01010320",
          nombre_material: "PRECIADOR ESTRELLA",
          cantidad: 49,
          imagenes: ["https://picsum.photos/seed/MAT2/400/400"]
        },
        {
          sku: "K12P01010320",
          nombre_material: "PRECIADOR CHICO",
          cantidad: 1,
          imagenes: ["https://picsum.photos/seed/MAT11/400/400"]
        },
        {
          sku: "G06L04020320",
          nombre_material: "COPETE CLIENTE V1",
          cantidad: 15,
          imagenes: ["https://picsum.photos/seed/MAT3/400/400"]
        },
        {
          sku: "G06L04020321",
          nombre_material: "COPETE CLIENTE V2",
          cantidad: 49,
          imagenes: ["https://picsum.photos/seed/MAT10/400/400"]
        },
        {
          sku: "G06L04010320",
          nombre_material: "COPETE INTERNO",
          cantidad: 2,
          imagenes: ["https://picsum.photos/seed/MAT18/400/400"]
        },
        {
          sku: "X34K03271846",
          nombre_material: "DANGLER",
          cantidad: 32,
          imagenes: ["https://picsum.photos/seed/MAT20/400/400"]
        },
        {
          sku: "K06M01040421",
          nombre_material: "STOPPER",
          cantidad: 13,
          imagenes: ["https://picsum.photos/seed/MAT4/400/400"]
        }
      ]
    },
    {
      id_sucursal: 3012,
      nombre: "5 DE FEBRERO",
      zona: "COATZACOALCOS",
      farm_id: "VL5F",
      filial: "MINATITLAN",
      consecutivo_historico: 3012,
      direccion: "Av. Falsa 3012",
      materiales: [
        {
          sku: "S15E07060422",
          nombre_material: "V6 UN 4 X 60",
          cantidad: 37,
          imagenes: ["https://picsum.photos/seed/MAT16/400/400"]
        },
        {
          sku: "D09D06010320",
          nombre_material: "POSTER CHECKOUT 1",
          cantidad: 27,
          imagenes: ["https://picsum.photos/seed/MAT8/400/400"]
        },
        {
          sku: "K11P01010320",
          nombre_material: "PRECIADOR ESTRELLA",
          cantidad: 5,
          imagenes: ["https://picsum.photos/seed/MAT17/400/400"]
        },
        {
          sku: "K12P01010320",
          nombre_material: "PRECIADOR CHICO",
          cantidad: 49,
          imagenes: ["https://picsum.photos/seed/MAT1-v1/400/400", "https://picsum.photos/seed/MAT1-v2/400/400", "https://picsum.photos/seed/MAT1-v3/400/400"]
        },
        {
          sku: "G06L04020320",
          nombre_material: "COPETE CLIENTE V1",
          cantidad: 2,
          imagenes: ["https://picsum.photos/seed/MAT18/400/400"]
        },
        {
          sku: "G06L04020321",
          nombre_material: "COPETE CLIENTE V2",
          cantidad: 22,
          imagenes: ["https://picsum.photos/seed/MAT13/400/400"]
        },
        {
          sku: "G06L04010320",
          nombre_material: "COPETE INTERNO",
          cantidad: 14,
          imagenes: ["https://picsum.photos/seed/MAT14/400/400"]
        },
        {
          sku: "X34K03271846",
          nombre_material: "DANGLER",
          cantidad: 26,
          imagenes: ["https://picsum.photos/seed/MAT6/400/400"]
        },
        {
          sku: "K06M01040421",
          nombre_material: "STOPPER",
          cantidad: 17,
          imagenes: ["https://picsum.photos/seed/MAT15/400/400"]
        },
        {
          sku: "K01K03050725",
          nombre_material: "BOTADERO A",
          cantidad: 49,
          imagenes: ["https://picsum.photos/seed/MAT2/400/400"]
        },
        {
          sku: "K01K03050726",
          nombre_material: "BOTADERO B",
          cantidad: 9,
          imagenes: ["https://picsum.photos/seed/MAT12/400/400"]
        },
        {
          sku: "K16B02120331",
          nombre_material: "REFRICALCO",
          cantidad: 44,
          imagenes: ["https://picsum.photos/seed/MAT7/400/400"]
        },
        {
          sku: "G17N09020320",
          nombre_material: "MP 2",
          cantidad: 28,
          imagenes: ["https://picsum.photos/seed/MAT9/400/400"]
        }
      ]
    },
    {
      id_sucursal: 3013,
      nombre: "PRISCILIANO SANCHEZ",
      zona: "GUADALAJARA",
      farm_id: "GDPS",
      filial: "GUADALAJARA",
      consecutivo_historico: 3013,
      direccion: "Av. Falsa 3013",
      materiales: [
        {
          sku: "S15E07060422",
          nombre_material: "V6 UN 4 X 60",
          cantidad: 1,
          imagenes: ["https://picsum.photos/seed/MAT11/400/400"]
        },
        {
          sku: "D09D06010320",
          nombre_material: "POSTER CHECKOUT 1",
          cantidad: 9,
          imagenes: ["https://picsum.photos/seed/MAT12/400/400"]
        },
        {
          sku: "K11P01010320",
          nombre_material: "PRECIADOR ESTRELLA",
          cantidad: 13,
          imagenes: ["https://picsum.photos/seed/MAT4/400/400"]
        },
        {
          sku: "K12P01010320",
          nombre_material: "PRECIADOR CHICO",
          cantidad: 17,
          imagenes: ["https://picsum.photos/seed/MAT15/400/400"]
        },
        {
          sku: "G06L04020320",
          nombre_material: "COPETE CLIENTE V1",
          cantidad: 14,
          imagenes: ["https://picsum.photos/seed/MAT14/400/400"]
        },
        {
          sku: "G06L04020321",
          nombre_material: "COPETE CLIENTE V2",
          cantidad: 2,
          imagenes: ["https://picsum.photos/seed/MAT18/400/400"]
        },
        {
          sku: "G06L04010320",
          nombre_material: "COPETE INTERNO",
          cantidad: 15,
          imagenes: ["https://picsum.photos/seed/MAT3/400/400"]
        },
        {
          sku: "X34K03271846",
          nombre_material: "DANGLER",
          cantidad: 10,
          imagenes: ["https://picsum.photos/seed/MAT5-v1/400/400", "https://picsum.photos/seed/MAT5-v2/400/400", "https://picsum.photos/seed/MAT5-v3/400/400"]
        }
      ]
    },
    {
      id_sucursal: 3014,
      nombre: "PABLO CASALS",
      zona: "GUADALAJARA",
      farm_id: "GDPC",
      filial: "GUADALAJARA",
      consecutivo_historico: 3014,
      direccion: "Av. Falsa 3014",
      materiales: [
        {
          sku: "S15E07060422",
          nombre_material: "V6 UN 4 X 60",
          cantidad: 22,
          imagenes: ["https://picsum.photos/seed/MAT13/400/400"]
        },
        {
          sku: "D09D06010320",
          nombre_material: "POSTER CHECKOUT 1",
          cantidad: 17,
          imagenes: ["https://picsum.photos/seed/MAT15/400/400"]
        },
        {
          sku: "K11P01010320",
          nombre_material: "PRECIADOR ESTRELLA",
          cantidad: 5,
          imagenes: ["https://picsum.photos/seed/MAT17/400/400"]
        },
        {
          sku: "K12P01010320",
          nombre_material: "PRECIADOR CHICO",
          cantidad: 10,
          imagenes: ["https://picsum.photos/seed/MAT5-v1/400/400", "https://picsum.photos/seed/MAT5-v2/400/400", "https://picsum.photos/seed/MAT5-v3/400/400"]
        },
        {
          sku: "G06L04020320",
          nombre_material: "COPETE CLIENTE V1",
          cantidad: 32,
          imagenes: ["https://picsum.photos/seed/MAT20/400/400"]
        },
        {
          sku: "G06L04020321",
          nombre_material: "COPETE CLIENTE V2",
          cantidad: 44,
          imagenes: ["https://picsum.photos/seed/MAT7/400/400"]
        }
      ]
    },
    {
      id_sucursal: 3015,
      nombre: "RAFAEL SANZIO",
      zona: "GUADALAJARA",
      farm_id: "GDRS",
      filial: "GUADALAJARA",
      consecutivo_historico: 3015,
      direccion: "Av. Falsa 3015",
      materiales: [
        {
          sku: "S15E07060422",
          nombre_material: "V6 UN 4 X 60",
          cantidad: 44,
          imagenes: ["https://picsum.photos/seed/MAT7/400/400"]
        },
        {
          sku: "D09D06010320",
          nombre_material: "POSTER CHECKOUT 1",
          cantidad: 13,
          imagenes: ["https://picsum.photos/seed/MAT4/400/400"]
        },
        {
          sku: "K11P01010320",
          nombre_material: "PRECIADOR ESTRELLA",
          cantidad: 27,
          imagenes: ["https://picsum.photos/seed/MAT8/400/400"]
        },
        {
          sku: "K12P01010320",
          nombre_material: "PRECIADOR CHICO",
          cantidad: 15,
          imagenes: ["https://picsum.photos/seed/MAT3/400/400"]
        },
        {
          sku: "G06L04020320",
          nombre_material: "COPETE CLIENTE V1",
          cantidad: 1,
          imagenes: ["https://picsum.photos/seed/MAT11/400/400"]
        },
        {
          sku: "G06L04020321",
          nombre_material: "COPETE CLIENTE V2",
          cantidad: 49,
          imagenes: ["https://picsum.photos/seed/MAT2/400/400"]
        },
        {
          sku: "G06L04010320",
          nombre_material: "COPETE INTERNO",
          cantidad: 49,
          imagenes: ["https://picsum.photos/seed/MAT10/400/400"]
        },
        {
          sku: "X34K03271846",
          nombre_material: "DANGLER",
          cantidad: 9,
          imagenes: ["https://picsum.photos/seed/MAT12/400/400"]
        },
        {
          sku: "K06M01040421",
          nombre_material: "STOPPER",
          cantidad: 26,
          imagenes: ["https://picsum.photos/seed/MAT6/400/400"]
        },
        {
          sku: "K01K03050725",
          nombre_material: "BOTADERO A",
          cantidad: 35,
          imagenes: ["https://picsum.photos/seed/MAT19/400/400"]
        },
        {
          sku: "K01K03050726",
          nombre_material: "BOTADERO B",
          cantidad: 5,
          imagenes: ["https://picsum.photos/seed/MAT17/400/400"]
        },
        {
          sku: "K16B02120331",
          nombre_material: "REFRICALCO",
          cantidad: 37,
          imagenes: ["https://picsum.photos/seed/MAT16/400/400"]
        },
        {
          sku: "G17N09020320",
          nombre_material: "MP 2",
          cantidad: 32,
          imagenes: ["https://picsum.photos/seed/MAT20/400/400"]
        }
      ]
    }
  ],
  4: [
    {
      id_sucursal: 4001,
      nombre: "PRISCILIANO SANCHEZ",
      zona: "GUADALAJARA",
      farm_id: "GDPS",
      filial: "GUADALAJARA",
      consecutivo_historico: 4001,
      direccion: "Av. Falsa 4001",
      materiales: [
        {
          sku: "S15E07060422",
          nombre_material: "V6 UN 4 X 60",
          cantidad: 13,
          imagenes: ["https://picsum.photos/seed/MAT4/400/400"]
        },
        {
          sku: "D09D06010320",
          nombre_material: "POSTER CHECKOUT 1",
          cantidad: 27,
          imagenes: ["https://picsum.photos/seed/MAT8/400/400"]
        },
        {
          sku: "K11P01010320",
          nombre_material: "PRECIADOR ESTRELLA",
          cantidad: 1,
          imagenes: ["https://picsum.photos/seed/MAT11/400/400"]
        },
        {
          sku: "K12P01010320",
          nombre_material: "PRECIADOR CHICO",
          cantidad: 44,
          imagenes: ["https://picsum.photos/seed/MAT7/400/400"]
        },
        {
          sku: "G06L04020320",
          nombre_material: "COPETE CLIENTE V1",
          cantidad: 9,
          imagenes: ["https://picsum.photos/seed/MAT12/400/400"]
        },
        {
          sku: "G06L04020321",
          nombre_material: "COPETE CLIENTE V2",
          cantidad: 5,
          imagenes: ["https://picsum.photos/seed/MAT17/400/400"]
        },
        {
          sku: "G06L04010320",
          nombre_material: "COPETE INTERNO",
          cantidad: 10,
          imagenes: ["https://picsum.photos/seed/MAT5-v1/400/400", "https://picsum.photos/seed/MAT5-v2/400/400", "https://picsum.photos/seed/MAT5-v3/400/400"]
        },
        {
          sku: "X34K03271846",
          nombre_material: "DANGLER",
          cantidad: 17,
          imagenes: ["https://picsum.photos/seed/MAT15/400/400"]
        },
        {
          sku: "K06M01040421",
          nombre_material: "STOPPER",
          cantidad: 15,
          imagenes: ["https://picsum.photos/seed/MAT3/400/400"]
        },
        {
          sku: "K01K03050725",
          nombre_material: "BOTADERO A",
          cantidad: 2,
          imagenes: ["https://picsum.photos/seed/MAT18/400/400"]
        },
        {
          sku: "K01K03050726",
          nombre_material: "BOTADERO B",
          cantidad: 22,
          imagenes: ["https://picsum.photos/seed/MAT13/400/400"]
        },
        {
          sku: "K16B02120331",
          nombre_material: "REFRICALCO",
          cantidad: 26,
          imagenes: ["https://picsum.photos/seed/MAT6/400/400"]
        },
        {
          sku: "G17N09020320",
          nombre_material: "MP 2",
          cantidad: 37,
          imagenes: ["https://picsum.photos/seed/MAT16/400/400"]
        },
        {
          sku: "C21D1091724",
          nombre_material: "COPETE MONITOR",
          cantidad: 49,
          imagenes: ["https://picsum.photos/seed/MAT2/400/400"]
        },
        {
          sku: "K08M01060421",
          nombre_material: "STOPPER PLUS",
          cantidad: 35,
          imagenes: ["https://picsum.photos/seed/MAT19/400/400"]
        }
      ]
    },
    {
      id_sucursal: 4002,
      nombre: "PABLO CASALS",
      zona: "GUADALAJARA",
      farm_id: "GDPC",
      filial: "GUADALAJARA",
      consecutivo_historico: 4002,
      direccion: "Av. Falsa 4002",
      materiales: [
        {
          sku: "S15E07060422",
          nombre_material: "V6 UN 4 X 60",
          cantidad: 15,
          imagenes: ["https://picsum.photos/seed/MAT3/400/400"]
        },
        {
          sku: "D09D06010320",
          nombre_material: "POSTER CHECKOUT 1",
          cantidad: 17,
          imagenes: ["https://picsum.photos/seed/MAT15/400/400"]
        },
        {
          sku: "K11P01010320",
          nombre_material: "PRECIADOR ESTRELLA",
          cantidad: 13,
          imagenes: ["https://picsum.photos/seed/MAT4/400/400"]
        },
        {
          sku: "K12P01010320",
          nombre_material: "PRECIADOR CHICO",
          cantidad: 35,
          imagenes: ["https://picsum.photos/seed/MAT19/400/400"]
        },
        {
          sku: "G06L04020320",
          nombre_material: "COPETE CLIENTE V1",
          cantidad: 1,
          imagenes: ["https://picsum.photos/seed/MAT11/400/400"]
        },
        {
          sku: "G06L04020321",
          nombre_material: "COPETE CLIENTE V2",
          cantidad: 10,
          imagenes: ["https://picsum.photos/seed/MAT5-v1/400/400", "https://picsum.photos/seed/MAT5-v2/400/400", "https://picsum.photos/seed/MAT5-v3/400/400"]
        }
      ]
    },
    {
      id_sucursal: 4003,
      nombre: "RAFAEL SANZIO",
      zona: "GUADALAJARA",
      farm_id: "GDRS",
      filial: "GUADALAJARA",
      consecutivo_historico: 4003,
      direccion: "Av. Falsa 4003",
      materiales: [
        {
          sku: "S15E07060422",
          nombre_material: "V6 UN 4 X 60",
          cantidad: 9,
          imagenes: ["https://picsum.photos/seed/MAT12/400/400"]
        },
        {
          sku: "D09D06010320",
          nombre_material: "POSTER CHECKOUT 1",
          cantidad: 49,
          imagenes: ["https://picsum.photos/seed/MAT1-v1/400/400", "https://picsum.photos/seed/MAT1-v2/400/400", "https://picsum.photos/seed/MAT1-v3/400/400"]
        },
        {
          sku: "K11P01010320",
          nombre_material: "PRECIADOR ESTRELLA",
          cantidad: 49,
          imagenes: ["https://picsum.photos/seed/MAT2/400/400"]
        },
        {
          sku: "K12P01010320",
          nombre_material: "PRECIADOR CHICO",
          cantidad: 15,
          imagenes: ["https://picsum.photos/seed/MAT3/400/400"]
        },
        {
          sku: "G06L04020320",
          nombre_material: "COPETE CLIENTE V1",
          cantidad: 35,
          imagenes: ["https://picsum.photos/seed/MAT19/400/400"]
        },
        {
          sku: "G06L04020321",
          nombre_material: "COPETE CLIENTE V2",
          cantidad: 5,
          imagenes: ["https://picsum.photos/seed/MAT17/400/400"]
        },
        {
          sku: "G06L04010320",
          nombre_material: "COPETE INTERNO",
          cantidad: 13,
          imagenes: ["https://picsum.photos/seed/MAT4/400/400"]
        },
        {
          sku: "X34K03271846",
          nombre_material: "DANGLER",
          cantidad: 10,
          imagenes: ["https://picsum.photos/seed/MAT5-v1/400/400", "https://picsum.photos/seed/MAT5-v2/400/400", "https://picsum.photos/seed/MAT5-v3/400/400"]
        },
        {
          sku: "K06M01040421",
          nombre_material: "STOPPER",
          cantidad: 26,
          imagenes: ["https://picsum.photos/seed/MAT6/400/400"]
        },
        {
          sku: "K01K03050725",
          nombre_material: "BOTADERO A",
          cantidad: 22,
          imagenes: ["https://picsum.photos/seed/MAT13/400/400"]
        },
        {
          sku: "K01K03050726",
          nombre_material: "BOTADERO B",
          cantidad: 17,
          imagenes: ["https://picsum.photos/seed/MAT15/400/400"]
        },
        {
          sku: "K16B02120331",
          nombre_material: "REFRICALCO",
          cantidad: 1,
          imagenes: ["https://picsum.photos/seed/MAT11/400/400"]
        },
        {
          sku: "G17N09020320",
          nombre_material: "MP 2",
          cantidad: 44,
          imagenes: ["https://picsum.photos/seed/MAT7/400/400"]
        }
      ]
    },
    {
      id_sucursal: 4004,
      nombre: "JUVENTINO ROSAS",
      zona: "LEON",
      farm_id: "LGJR",
      filial: "SAN FRANCISCO DEL RINCON",
      consecutivo_historico: 4004,
      direccion: "Av. Falsa 4004",
      materiales: [
        {
          sku: "S15E07060422",
          nombre_material: "V6 UN 4 X 60",
          cantidad: 9,
          imagenes: ["https://picsum.photos/seed/MAT12/400/400"]
        },
        {
          sku: "D09D06010320",
          nombre_material: "POSTER CHECKOUT 1",
          cantidad: 17,
          imagenes: ["https://picsum.photos/seed/MAT15/400/400"]
        },
        {
          sku: "K11P01010320",
          nombre_material: "PRECIADOR ESTRELLA",
          cantidad: 13,
          imagenes: ["https://picsum.photos/seed/MAT4/400/400"]
        },
        {
          sku: "K12P01010320",
          nombre_material: "PRECIADOR CHICO",
          cantidad: 5,
          imagenes: ["https://picsum.photos/seed/MAT17/400/400"]
        },
        {
          sku: "G06L04020320",
          nombre_material: "COPETE CLIENTE V1",
          cantidad: 15,
          imagenes: ["https://picsum.photos/seed/MAT3/400/400"]
        },
        {
          sku: "G06L04020321",
          nombre_material: "COPETE CLIENTE V2",
          cantidad: 28,
          imagenes: ["https://picsum.photos/seed/MAT9/400/400"]
        },
        {
          sku: "G06L04010320",
          nombre_material: "COPETE INTERNO",
          cantidad: 27,
          imagenes: ["https://picsum.photos/seed/MAT8/400/400"]
        },
        {
          sku: "X34K03271846",
          nombre_material: "DANGLER",
          cantidad: 49,
          imagenes: ["https://picsum.photos/seed/MAT10/400/400"]
        },
        {
          sku: "K06M01040421",
          nombre_material: "STOPPER",
          cantidad: 14,
          imagenes: ["https://picsum.photos/seed/MAT14/400/400"]
        },
        {
          sku: "K01K03050725",
          nombre_material: "BOTADERO A",
          cantidad: 35,
          imagenes: ["https://picsum.photos/seed/MAT19/400/400"]
        },
        {
          sku: "K01K03050726",
          nombre_material: "BOTADERO B",
          cantidad: 32,
          imagenes: ["https://picsum.photos/seed/MAT20/400/400"]
        },
        {
          sku: "K16B02120331",
          nombre_material: "REFRICALCO",
          cantidad: 37,
          imagenes: ["https://picsum.photos/seed/MAT16/400/400"]
        },
        {
          sku: "G17N09020320",
          nombre_material: "MP 2",
          cantidad: 26,
          imagenes: ["https://picsum.photos/seed/MAT6/400/400"]
        },
        {
          sku: "C21D1091724",
          nombre_material: "COPETE MONITOR",
          cantidad: 44,
          imagenes: ["https://picsum.photos/seed/MAT7/400/400"]
        },
        {
          sku: "K08M01060421",
          nombre_material: "STOPPER PLUS",
          cantidad: 49,
          imagenes: ["https://picsum.photos/seed/MAT2/400/400"]
        }
      ]
    },
    {
      id_sucursal: 4005,
      nombre: "VALDEPEÑAS",
      zona: "GUADALAJARA",
      farm_id: "GDVL",
      filial: "GUADALAJARA",
      consecutivo_historico: 4005,
      direccion: "Av. Falsa 4005",
      materiales: [
        {
          sku: "S15E07060422",
          nombre_material: "V6 UN 4 X 60",
          cantidad: 13,
          imagenes: ["https://picsum.photos/seed/MAT4/400/400"]
        },
        {
          sku: "D09D06010320",
          nombre_material: "POSTER CHECKOUT 1",
          cantidad: 27,
          imagenes: ["https://picsum.photos/seed/MAT8/400/400"]
        },
        {
          sku: "K11P01010320",
          nombre_material: "PRECIADOR ESTRELLA",
          cantidad: 5,
          imagenes: ["https://picsum.photos/seed/MAT17/400/400"]
        },
        {
          sku: "K12P01010320",
          nombre_material: "PRECIADOR CHICO",
          cantidad: 35,
          imagenes: ["https://picsum.photos/seed/MAT19/400/400"]
        },
        {
          sku: "G06L04020320",
          nombre_material: "COPETE CLIENTE V1",
          cantidad: 28,
          imagenes: ["https://picsum.photos/seed/MAT9/400/400"]
        },
        {
          sku: "G06L04020321",
          nombre_material: "COPETE CLIENTE V2",
          cantidad: 14,
          imagenes: ["https://picsum.photos/seed/MAT14/400/400"]
        },
        {
          sku: "G06L04010320",
          nombre_material: "COPETE INTERNO",
          cantidad: 22,
          imagenes: ["https://picsum.photos/seed/MAT13/400/400"]
        },
        {
          sku: "X34K03271846",
          nombre_material: "DANGLER",
          cantidad: 26,
          imagenes: ["https://picsum.photos/seed/MAT6/400/400"]
        },
        {
          sku: "K06M01040421",
          nombre_material: "STOPPER",
          cantidad: 49,
          imagenes: ["https://picsum.photos/seed/MAT1-v1/400/400", "https://picsum.photos/seed/MAT1-v2/400/400", "https://picsum.photos/seed/MAT1-v3/400/400"]
        },
        {
          sku: "K01K03050725",
          nombre_material: "BOTADERO A",
          cantidad: 1,
          imagenes: ["https://picsum.photos/seed/MAT11/400/400"]
        },
        {
          sku: "K01K03050726",
          nombre_material: "BOTADERO B",
          cantidad: 44,
          imagenes: ["https://picsum.photos/seed/MAT7/400/400"]
        },
        {
          sku: "K16B02120331",
          nombre_material: "REFRICALCO",
          cantidad: 9,
          imagenes: ["https://picsum.photos/seed/MAT12/400/400"]
        },
        {
          sku: "G17N09020320",
          nombre_material: "MP 2",
          cantidad: 15,
          imagenes: ["https://picsum.photos/seed/MAT3/400/400"]
        },
        {
          sku: "C21D1091724",
          nombre_material: "COPETE MONITOR",
          cantidad: 10,
          imagenes: ["https://picsum.photos/seed/MAT5-v1/400/400", "https://picsum.photos/seed/MAT5-v2/400/400", "https://picsum.photos/seed/MAT5-v3/400/400"]
        },
        {
          sku: "K08M01060421",
          nombre_material: "STOPPER PLUS",
          cantidad: 32,
          imagenes: ["https://picsum.photos/seed/MAT20/400/400"]
        }
      ]
    },
    {
      id_sucursal: 4006,
      nombre: "MANUEL ACUÑA",
      zona: "GUADALAJARA",
      farm_id: "GDMC",
      filial: "GUADALAJARA",
      consecutivo_historico: 4006,
      direccion: "Av. Falsa 4006",
      materiales: [
        {
          sku: "S15E07060422",
          nombre_material: "V6 UN 4 X 60",
          cantidad: 49,
          imagenes: ["https://picsum.photos/seed/MAT1-v1/400/400", "https://picsum.photos/seed/MAT1-v2/400/400", "https://picsum.photos/seed/MAT1-v3/400/400"]
        },
        {
          sku: "D09D06010320",
          nombre_material: "POSTER CHECKOUT 1",
          cantidad: 37,
          imagenes: ["https://picsum.photos/seed/MAT16/400/400"]
        },
        {
          sku: "K11P01010320",
          nombre_material: "PRECIADOR ESTRELLA",
          cantidad: 49,
          imagenes: ["https://picsum.photos/seed/MAT2/400/400"]
        },
        {
          sku: "K12P01010320",
          nombre_material: "PRECIADOR CHICO",
          cantidad: 27,
          imagenes: ["https://picsum.photos/seed/MAT8/400/400"]
        },
        {
          sku: "G06L04020320",
          nombre_material: "COPETE CLIENTE V1",
          cantidad: 15,
          imagenes: ["https://picsum.photos/seed/MAT3/400/400"]
        },
        {
          sku: "G06L04020321",
          nombre_material: "COPETE CLIENTE V2",
          cantidad: 17,
          imagenes: ["https://picsum.photos/seed/MAT15/400/400"]
        },
        {
          sku: "G06L04010320",
          nombre_material: "COPETE INTERNO",
          cantidad: 49,
          imagenes: ["https://picsum.photos/seed/MAT10/400/400"]
        },
        {
          sku: "X34K03271846",
          nombre_material: "DANGLER",
          cantidad: 28,
          imagenes: ["https://picsum.photos/seed/MAT9/400/400"]
        },
        {
          sku: "K06M01040421",
          nombre_material: "STOPPER",
          cantidad: 32,
          imagenes: ["https://picsum.photos/seed/MAT20/400/400"]
        },
        {
          sku: "K01K03050725",
          nombre_material: "BOTADERO A",
          cantidad: 2,
          imagenes: ["https://picsum.photos/seed/MAT18/400/400"]
        },
        {
          sku: "K01K03050726",
          nombre_material: "BOTADERO B",
          cantidad: 14,
          imagenes: ["https://picsum.photos/seed/MAT14/400/400"]
        }
      ]
    },
    {
      id_sucursal: 4007,
      nombre: "AV MEXICO",
      zona: "GUADALAJARA",
      farm_id: "GDMX",
      filial: "GUADALAJARA",
      consecutivo_historico: 4007,
      direccion: "Av. Falsa 4007",
      materiales: [
        {
          sku: "S15E07060422",
          nombre_material: "V6 UN 4 X 60",
          cantidad: 49,
          imagenes: ["https://picsum.photos/seed/MAT10/400/400"]
        },
        {
          sku: "D09D06010320",
          nombre_material: "POSTER CHECKOUT 1",
          cantidad: 44,
          imagenes: ["https://picsum.photos/seed/MAT7/400/400"]
        },
        {
          sku: "K11P01010320",
          nombre_material: "PRECIADOR ESTRELLA",
          cantidad: 49,
          imagenes: ["https://picsum.photos/seed/MAT1-v1/400/400", "https://picsum.photos/seed/MAT1-v2/400/400", "https://picsum.photos/seed/MAT1-v3/400/400"]
        },
        {
          sku: "K12P01010320",
          nombre_material: "PRECIADOR CHICO",
          cantidad: 13,
          imagenes: ["https://picsum.photos/seed/MAT4/400/400"]
        },
        {
          sku: "G06L04020320",
          nombre_material: "COPETE CLIENTE V1",
          cantidad: 10,
          imagenes: ["https://picsum.photos/seed/MAT5-v1/400/400", "https://picsum.photos/seed/MAT5-v2/400/400", "https://picsum.photos/seed/MAT5-v3/400/400"]
        },
        {
          sku: "G06L04020321",
          nombre_material: "COPETE CLIENTE V2",
          cantidad: 5,
          imagenes: ["https://picsum.photos/seed/MAT17/400/400"]
        },
        {
          sku: "G06L04010320",
          nombre_material: "COPETE INTERNO",
          cantidad: 26,
          imagenes: ["https://picsum.photos/seed/MAT6/400/400"]
        }
      ]
    },
    {
      id_sucursal: 4008,
      nombre: "TEPEYAC",
      zona: "GUADALAJARA",
      farm_id: "GDTP",
      filial: "GUADALAJARA",
      consecutivo_historico: 4008,
      direccion: "Av. Falsa 4008",
      materiales: [
        {
          sku: "S15E07060422",
          nombre_material: "V6 UN 4 X 60",
          cantidad: 49,
          imagenes: ["https://picsum.photos/seed/MAT1-v1/400/400", "https://picsum.photos/seed/MAT1-v2/400/400", "https://picsum.photos/seed/MAT1-v3/400/400"]
        },
        {
          sku: "D09D06010320",
          nombre_material: "POSTER CHECKOUT 1",
          cantidad: 5,
          imagenes: ["https://picsum.photos/seed/MAT17/400/400"]
        },
        {
          sku: "K11P01010320",
          nombre_material: "PRECIADOR ESTRELLA",
          cantidad: 49,
          imagenes: ["https://picsum.photos/seed/MAT10/400/400"]
        },
        {
          sku: "K12P01010320",
          nombre_material: "PRECIADOR CHICO",
          cantidad: 9,
          imagenes: ["https://picsum.photos/seed/MAT12/400/400"]
        },
        {
          sku: "G06L04020320",
          nombre_material: "COPETE CLIENTE V1",
          cantidad: 13,
          imagenes: ["https://picsum.photos/seed/MAT4/400/400"]
        },
        {
          sku: "G06L04020321",
          nombre_material: "COPETE CLIENTE V2",
          cantidad: 32,
          imagenes: ["https://picsum.photos/seed/MAT20/400/400"]
        },
        {
          sku: "G06L04010320",
          nombre_material: "COPETE INTERNO",
          cantidad: 14,
          imagenes: ["https://picsum.photos/seed/MAT14/400/400"]
        }
      ]
    },
    {
      id_sucursal: 4009,
      nombre: "NORMALISTAS",
      zona: "GUADALAJARA",
      farm_id: "GDNM",
      filial: "GUADALAJARA",
      consecutivo_historico: 4009,
      direccion: "Av. Falsa 4009",
      materiales: [
        {
          sku: "S15E07060422",
          nombre_material: "V6 UN 4 X 60",
          cantidad: 2,
          imagenes: ["https://picsum.photos/seed/MAT18/400/400"]
        },
        {
          sku: "D09D06010320",
          nombre_material: "POSTER CHECKOUT 1",
          cantidad: 27,
          imagenes: ["https://picsum.photos/seed/MAT8/400/400"]
        },
        {
          sku: "K11P01010320",
          nombre_material: "PRECIADOR ESTRELLA",
          cantidad: 49,
          imagenes: ["https://picsum.photos/seed/MAT10/400/400"]
        },
        {
          sku: "K12P01010320",
          nombre_material: "PRECIADOR CHICO",
          cantidad: 35,
          imagenes: ["https://picsum.photos/seed/MAT19/400/400"]
        },
        {
          sku: "G06L04020320",
          nombre_material: "COPETE CLIENTE V1",
          cantidad: 49,
          imagenes: ["https://picsum.photos/seed/MAT1-v1/400/400", "https://picsum.photos/seed/MAT1-v2/400/400", "https://picsum.photos/seed/MAT1-v3/400/400"]
        },
        {
          sku: "G06L04020321",
          nombre_material: "COPETE CLIENTE V2",
          cantidad: 49,
          imagenes: ["https://picsum.photos/seed/MAT2/400/400"]
        },
        {
          sku: "G06L04010320",
          nombre_material: "COPETE INTERNO",
          cantidad: 13,
          imagenes: ["https://picsum.photos/seed/MAT4/400/400"]
        },
        {
          sku: "X34K03271846",
          nombre_material: "DANGLER",
          cantidad: 17,
          imagenes: ["https://picsum.photos/seed/MAT15/400/400"]
        },
        {
          sku: "K06M01040421",
          nombre_material: "STOPPER",
          cantidad: 14,
          imagenes: ["https://picsum.photos/seed/MAT14/400/400"]
        },
        {
          sku: "K01K03050725",
          nombre_material: "BOTADERO A",
          cantidad: 28,
          imagenes: ["https://picsum.photos/seed/MAT9/400/400"]
        },
        {
          sku: "K01K03050726",
          nombre_material: "BOTADERO B",
          cantidad: 44,
          imagenes: ["https://picsum.photos/seed/MAT7/400/400"]
        },
        {
          sku: "K16B02120331",
          nombre_material: "REFRICALCO",
          cantidad: 9,
          imagenes: ["https://picsum.photos/seed/MAT12/400/400"]
        },
        {
          sku: "G17N09020320",
          nombre_material: "MP 2",
          cantidad: 32,
          imagenes: ["https://picsum.photos/seed/MAT20/400/400"]
        },
        {
          sku: "C21D1091724",
          nombre_material: "COPETE MONITOR",
          cantidad: 22,
          imagenes: ["https://picsum.photos/seed/MAT13/400/400"]
        },
        {
          sku: "K08M01060421",
          nombre_material: "STOPPER PLUS",
          cantidad: 26,
          imagenes: ["https://picsum.photos/seed/MAT6/400/400"]
        }
      ]
    },
    {
      id_sucursal: 4010,
      nombre: "ZARAGOZA",
      zona: "COATZACOALCOS",
      farm_id: "COZA",
      filial: "COATZACOALCOS",
      consecutivo_historico: 4010,
      direccion: "Av. Falsa 4010",
      materiales: [
        {
          sku: "S15E07060422",
          nombre_material: "V6 UN 4 X 60",
          cantidad: 2,
          imagenes: ["https://picsum.photos/seed/MAT18/400/400"]
        },
        {
          sku: "D09D06010320",
          nombre_material: "POSTER CHECKOUT 1",
          cantidad: 26,
          imagenes: ["https://picsum.photos/seed/MAT6/400/400"]
        },
        {
          sku: "K11P01010320",
          nombre_material: "PRECIADOR ESTRELLA",
          cantidad: 28,
          imagenes: ["https://picsum.photos/seed/MAT9/400/400"]
        },
        {
          sku: "K12P01010320",
          nombre_material: "PRECIADOR CHICO",
          cantidad: 27,
          imagenes: ["https://picsum.photos/seed/MAT8/400/400"]
        },
        {
          sku: "G06L04020320",
          nombre_material: "COPETE CLIENTE V1",
          cantidad: 32,
          imagenes: ["https://picsum.photos/seed/MAT20/400/400"]
        },
        {
          sku: "G06L04020321",
          nombre_material: "COPETE CLIENTE V2",
          cantidad: 37,
          imagenes: ["https://picsum.photos/seed/MAT16/400/400"]
        },
        {
          sku: "G06L04010320",
          nombre_material: "COPETE INTERNO",
          cantidad: 1,
          imagenes: ["https://picsum.photos/seed/MAT11/400/400"]
        },
        {
          sku: "X34K03271846",
          nombre_material: "DANGLER",
          cantidad: 14,
          imagenes: ["https://picsum.photos/seed/MAT14/400/400"]
        },
        {
          sku: "K06M01040421",
          nombre_material: "STOPPER",
          cantidad: 44,
          imagenes: ["https://picsum.photos/seed/MAT7/400/400"]
        },
        {
          sku: "K01K03050725",
          nombre_material: "BOTADERO A",
          cantidad: 5,
          imagenes: ["https://picsum.photos/seed/MAT17/400/400"]
        },
        {
          sku: "K01K03050726",
          nombre_material: "BOTADERO B",
          cantidad: 22,
          imagenes: ["https://picsum.photos/seed/MAT13/400/400"]
        },
        {
          sku: "K16B02120331",
          nombre_material: "REFRICALCO",
          cantidad: 49,
          imagenes: ["https://picsum.photos/seed/MAT1-v1/400/400", "https://picsum.photos/seed/MAT1-v2/400/400", "https://picsum.photos/seed/MAT1-v3/400/400"]
        },
        {
          sku: "G17N09020320",
          nombre_material: "MP 2",
          cantidad: 10,
          imagenes: ["https://picsum.photos/seed/MAT5-v1/400/400", "https://picsum.photos/seed/MAT5-v2/400/400", "https://picsum.photos/seed/MAT5-v3/400/400"]
        },
        {
          sku: "C21D1091724",
          nombre_material: "COPETE MONITOR",
          cantidad: 49,
          imagenes: ["https://picsum.photos/seed/MAT2/400/400"]
        }
      ]
    },
    {
      id_sucursal: 4011,
      nombre: "ALCALDE",
      zona: "GUADALAJARA",
      farm_id: "GDAL",
      filial: "GUADALAJARA",
      consecutivo_historico: 4011,
      direccion: "Av. Falsa 4011",
      materiales: [
        {
          sku: "S15E07060422",
          nombre_material: "V6 UN 4 X 60",
          cantidad: 35,
          imagenes: ["https://picsum.photos/seed/MAT19/400/400"]
        },
        {
          sku: "D09D06010320",
          nombre_material: "POSTER CHECKOUT 1",
          cantidad: 49,
          imagenes: ["https://picsum.photos/seed/MAT1-v1/400/400", "https://picsum.photos/seed/MAT1-v2/400/400", "https://picsum.photos/seed/MAT1-v3/400/400"]
        },
        {
          sku: "K11P01010320",
          nombre_material: "PRECIADOR ESTRELLA",
          cantidad: 28,
          imagenes: ["https://picsum.photos/seed/MAT9/400/400"]
        },
        {
          sku: "K12P01010320",
          nombre_material: "PRECIADOR CHICO",
          cantidad: 49,
          imagenes: ["https://picsum.photos/seed/MAT2/400/400"]
        },
        {
          sku: "G06L04020320",
          nombre_material: "COPETE CLIENTE V1",
          cantidad: 26,
          imagenes: ["https://picsum.photos/seed/MAT6/400/400"]
        },
        {
          sku: "G06L04020321",
          nombre_material: "COPETE CLIENTE V2",
          cantidad: 15,
          imagenes: ["https://picsum.photos/seed/MAT3/400/400"]
        },
        {
          sku: "G06L04010320",
          nombre_material: "COPETE INTERNO",
          cantidad: 13,
          imagenes: ["https://picsum.photos/seed/MAT4/400/400"]
        },
        {
          sku: "X34K03271846",
          nombre_material: "DANGLER",
          cantidad: 49,
          imagenes: ["https://picsum.photos/seed/MAT10/400/400"]
        },
        {
          sku: "K06M01040421",
          nombre_material: "STOPPER",
          cantidad: 9,
          imagenes: ["https://picsum.photos/seed/MAT12/400/400"]
        },
        {
          sku: "K01K03050725",
          nombre_material: "BOTADERO A",
          cantidad: 2,
          imagenes: ["https://picsum.photos/seed/MAT18/400/400"]
        },
        {
          sku: "K01K03050726",
          nombre_material: "BOTADERO B",
          cantidad: 44,
          imagenes: ["https://picsum.photos/seed/MAT7/400/400"]
        },
        {
          sku: "K16B02120331",
          nombre_material: "REFRICALCO",
          cantidad: 37,
          imagenes: ["https://picsum.photos/seed/MAT16/400/400"]
        },
        {
          sku: "G17N09020320",
          nombre_material: "MP 2",
          cantidad: 1,
          imagenes: ["https://picsum.photos/seed/MAT11/400/400"]
        }
      ]
    },
    {
      id_sucursal: 4012,
      nombre: "5 DE FEBRERO",
      zona: "COATZACOALCOS",
      farm_id: "VL5F",
      filial: "MINATITLAN",
      consecutivo_historico: 4012,
      direccion: "Av. Falsa 4012",
      materiales: [
        {
          sku: "S15E07060422",
          nombre_material: "V6 UN 4 X 60",
          cantidad: 13,
          imagenes: ["https://picsum.photos/seed/MAT4/400/400"]
        },
        {
          sku: "D09D06010320",
          nombre_material: "POSTER CHECKOUT 1",
          cantidad: 10,
          imagenes: ["https://picsum.photos/seed/MAT5-v1/400/400", "https://picsum.photos/seed/MAT5-v2/400/400", "https://picsum.photos/seed/MAT5-v3/400/400"]
        },
        {
          sku: "K11P01010320",
          nombre_material: "PRECIADOR ESTRELLA",
          cantidad: 9,
          imagenes: ["https://picsum.photos/seed/MAT12/400/400"]
        },
        {
          sku: "K12P01010320",
          nombre_material: "PRECIADOR CHICO",
          cantidad: 49,
          imagenes: ["https://picsum.photos/seed/MAT10/400/400"]
        },
        {
          sku: "G06L04020320",
          nombre_material: "COPETE CLIENTE V1",
          cantidad: 49,
          imagenes: ["https://picsum.photos/seed/MAT1-v1/400/400", "https://picsum.photos/seed/MAT1-v2/400/400", "https://picsum.photos/seed/MAT1-v3/400/400"]
        },
        {
          sku: "G06L04020321",
          nombre_material: "COPETE CLIENTE V2",
          cantidad: 37,
          imagenes: ["https://picsum.photos/seed/MAT16/400/400"]
        },
        {
          sku: "G06L04010320",
          nombre_material: "COPETE INTERNO",
          cantidad: 14,
          imagenes: ["https://picsum.photos/seed/MAT14/400/400"]
        }
      ]
    },
    {
      id_sucursal: 4013,
      nombre: "PRISCILIANO SANCHEZ",
      zona: "GUADALAJARA",
      farm_id: "GDPS",
      filial: "GUADALAJARA",
      consecutivo_historico: 4013,
      direccion: "Av. Falsa 4013",
      materiales: [
        {
          sku: "S15E07060422",
          nombre_material: "V6 UN 4 X 60",
          cantidad: 9,
          imagenes: ["https://picsum.photos/seed/MAT12/400/400"]
        },
        {
          sku: "D09D06010320",
          nombre_material: "POSTER CHECKOUT 1",
          cantidad: 37,
          imagenes: ["https://picsum.photos/seed/MAT16/400/400"]
        },
        {
          sku: "K11P01010320",
          nombre_material: "PRECIADOR ESTRELLA",
          cantidad: 49,
          imagenes: ["https://picsum.photos/seed/MAT1-v1/400/400", "https://picsum.photos/seed/MAT1-v2/400/400", "https://picsum.photos/seed/MAT1-v3/400/400"]
        },
        {
          sku: "K12P01010320",
          nombre_material: "PRECIADOR CHICO",
          cantidad: 17,
          imagenes: ["https://picsum.photos/seed/MAT15/400/400"]
        },
        {
          sku: "G06L04020320",
          nombre_material: "COPETE CLIENTE V1",
          cantidad: 32,
          imagenes: ["https://picsum.photos/seed/MAT20/400/400"]
        },
        {
          sku: "G06L04020321",
          nombre_material: "COPETE CLIENTE V2",
          cantidad: 2,
          imagenes: ["https://picsum.photos/seed/MAT18/400/400"]
        },
        {
          sku: "G06L04010320",
          nombre_material: "COPETE INTERNO",
          cantidad: 49,
          imagenes: ["https://picsum.photos/seed/MAT2/400/400"]
        },
        {
          sku: "X34K03271846",
          nombre_material: "DANGLER",
          cantidad: 15,
          imagenes: ["https://picsum.photos/seed/MAT3/400/400"]
        },
        {
          sku: "K06M01040421",
          nombre_material: "STOPPER",
          cantidad: 49,
          imagenes: ["https://picsum.photos/seed/MAT10/400/400"]
        },
        {
          sku: "K01K03050725",
          nombre_material: "BOTADERO A",
          cantidad: 13,
          imagenes: ["https://picsum.photos/seed/MAT4/400/400"]
        },
        {
          sku: "K01K03050726",
          nombre_material: "BOTADERO B",
          cantidad: 14,
          imagenes: ["https://picsum.photos/seed/MAT14/400/400"]
        },
        {
          sku: "K16B02120331",
          nombre_material: "REFRICALCO",
          cantidad: 22,
          imagenes: ["https://picsum.photos/seed/MAT13/400/400"]
        },
        {
          sku: "G17N09020320",
          nombre_material: "MP 2",
          cantidad: 44,
          imagenes: ["https://picsum.photos/seed/MAT7/400/400"]
        }
      ]
    },
    {
      id_sucursal: 4014,
      nombre: "PABLO CASALS",
      zona: "GUADALAJARA",
      farm_id: "GDPC",
      filial: "GUADALAJARA",
      consecutivo_historico: 4014,
      direccion: "Av. Falsa 4014",
      materiales: [
        {
          sku: "S15E07060422",
          nombre_material: "V6 UN 4 X 60",
          cantidad: 44,
          imagenes: ["https://picsum.photos/seed/MAT7/400/400"]
        },
        {
          sku: "D09D06010320",
          nombre_material: "POSTER CHECKOUT 1",
          cantidad: 13,
          imagenes: ["https://picsum.photos/seed/MAT4/400/400"]
        },
        {
          sku: "K11P01010320",
          nombre_material: "PRECIADOR ESTRELLA",
          cantidad: 37,
          imagenes: ["https://picsum.photos/seed/MAT16/400/400"]
        },
        {
          sku: "K12P01010320",
          nombre_material: "PRECIADOR CHICO",
          cantidad: 17,
          imagenes: ["https://picsum.photos/seed/MAT15/400/400"]
        },
        {
          sku: "G06L04020320",
          nombre_material: "COPETE CLIENTE V1",
          cantidad: 5,
          imagenes: ["https://picsum.photos/seed/MAT17/400/400"]
        },
        {
          sku: "G06L04020321",
          nombre_material: "COPETE CLIENTE V2",
          cantidad: 22,
          imagenes: ["https://picsum.photos/seed/MAT13/400/400"]
        },
        {
          sku: "G06L04010320",
          nombre_material: "COPETE INTERNO",
          cantidad: 27,
          imagenes: ["https://picsum.photos/seed/MAT8/400/400"]
        },
        {
          sku: "X34K03271846",
          nombre_material: "DANGLER",
          cantidad: 49,
          imagenes: ["https://picsum.photos/seed/MAT1-v1/400/400", "https://picsum.photos/seed/MAT1-v2/400/400", "https://picsum.photos/seed/MAT1-v3/400/400"]
        },
        {
          sku: "K06M01040421",
          nombre_material: "STOPPER",
          cantidad: 49,
          imagenes: ["https://picsum.photos/seed/MAT10/400/400"]
        },
        {
          sku: "K01K03050725",
          nombre_material: "BOTADERO A",
          cantidad: 28,
          imagenes: ["https://picsum.photos/seed/MAT9/400/400"]
        }
      ]
    },
    {
      id_sucursal: 4015,
      nombre: "RAFAEL SANZIO",
      zona: "GUADALAJARA",
      farm_id: "GDRS",
      filial: "GUADALAJARA",
      consecutivo_historico: 4015,
      direccion: "Av. Falsa 4015",
      materiales: [
        {
          sku: "S15E07060422",
          nombre_material: "V6 UN 4 X 60",
          cantidad: 17,
          imagenes: ["https://picsum.photos/seed/MAT15/400/400"]
        },
        {
          sku: "D09D06010320",
          nombre_material: "POSTER CHECKOUT 1",
          cantidad: 27,
          imagenes: ["https://picsum.photos/seed/MAT8/400/400"]
        },
        {
          sku: "K11P01010320",
          nombre_material: "PRECIADOR ESTRELLA",
          cantidad: 49,
          imagenes: ["https://picsum.photos/seed/MAT10/400/400"]
        },
        {
          sku: "K12P01010320",
          nombre_material: "PRECIADOR CHICO",
          cantidad: 13,
          imagenes: ["https://picsum.photos/seed/MAT4/400/400"]
        },
        {
          sku: "G06L04020320",
          nombre_material: "COPETE CLIENTE V1",
          cantidad: 9,
          imagenes: ["https://picsum.photos/seed/MAT12/400/400"]
        },
        {
          sku: "G06L04020321",
          nombre_material: "COPETE CLIENTE V2",
          cantidad: 44,
          imagenes: ["https://picsum.photos/seed/MAT7/400/400"]
        },
        {
          sku: "G06L04010320",
          nombre_material: "COPETE INTERNO",
          cantidad: 28,
          imagenes: ["https://picsum.photos/seed/MAT9/400/400"]
        },
        {
          sku: "X34K03271846",
          nombre_material: "DANGLER",
          cantidad: 5,
          imagenes: ["https://picsum.photos/seed/MAT17/400/400"]
        },
        {
          sku: "K06M01040421",
          nombre_material: "STOPPER",
          cantidad: 15,
          imagenes: ["https://picsum.photos/seed/MAT3/400/400"]
        },
        {
          sku: "K01K03050725",
          nombre_material: "BOTADERO A",
          cantidad: 26,
          imagenes: ["https://picsum.photos/seed/MAT6/400/400"]
        },
        {
          sku: "K01K03050726",
          nombre_material: "BOTADERO B",
          cantidad: 22,
          imagenes: ["https://picsum.photos/seed/MAT13/400/400"]
        },
        {
          sku: "K16B02120331",
          nombre_material: "REFRICALCO",
          cantidad: 37,
          imagenes: ["https://picsum.photos/seed/MAT16/400/400"]
        },
        {
          sku: "G17N09020320",
          nombre_material: "MP 2",
          cantidad: 49,
          imagenes: ["https://picsum.photos/seed/MAT2/400/400"]
        },
        {
          sku: "C21D1091724",
          nombre_material: "COPETE MONITOR",
          cantidad: 32,
          imagenes: ["https://picsum.photos/seed/MAT20/400/400"]
        }
      ]
    }
  ]
};

mockSucursales[5] = mockSucursales[1];
mockSucursales[6] = mockSucursales[2];

const mockConfig: AppConfig = {
  carpetas: { 'Evidencia Visual': true, 'Firma': true, 'Exterior': true },
  archivos: { 'Foto': true },
  embalaje: {
    'Caja Corrugada': { 'CAJ01': 'Caja Chica', 'CAJ02': 'Caja Mediana' },
    'Sobre': { 'SOB01': 'Sobre Manila' }
  },
  motivos: {
    'DA': 'Daño en transporte',
    'KI': 'Kit incompleto',
    'EX': 'Extravío',
    'ER': 'Error de almacén',
    'OT': 'Otros'
  }
};

NUEVAS_CAMPANAS.forEach((campana, idx) => {
  const idOrigen = (idx % 4) + 1;
  mockSucursales[campana.campaign_id] = mockSucursales[idOrigen];
});

const TICKET_PROFILES: { motivo: string; tipo_embalaje: string; costo: CostoCategoria; responsable: string; faltante: boolean; comentarios: string }[] = [
  { motivo: 'Daño en transporte', tipo_embalaje: 'Caja Mediana', costo: 'BL', responsable: 'Ana Torres', faltante: true, comentarios: 'Se encontraron piezas dañadas al recibir el pedido.' },
  { motivo: 'Material Sobrante', tipo_embalaje: 'Caja Pequeña', costo: 'Cliente', responsable: 'Juan Pérez', faltante: false, comentarios: 'Se recibieron piezas de más de algunos materiales.' },
  { motivo: 'Robo', tipo_embalaje: 'Caja Grande', costo: 'BM', responsable: 'María González', faltante: true, comentarios: 'Faltaron cajas enteras según reporte del transportista.' },
  { motivo: 'Error de picking', tipo_embalaje: 'Sobre Manila', costo: 'BL', responsable: 'Luis Ramírez', faltante: true, comentarios: 'Se marcó un material equivocado durante el surtido.' },
  { motivo: 'Merma', tipo_embalaje: 'Caja Mediana', costo: 'Cliente', responsable: 'Sofía Herrera', faltante: false, comentarios: 'Ajuste por merma detectada en almacén.' },
];

function generarTicketsSeed(): TicketDbEntry[] {
  const tickets: TicketDbEntry[] = [];
  let nextId = 900001;

  mockCampanas.forEach(campana => {
    const sucursalesCampana = mockSucursales[campana.campaign_id] || [];
    if (sucursalesCampana.length === 0) return;

    for (let i = 0; i < 5; i++) {
      const sucursal = sucursalesCampana[i % sucursalesCampana.length];
      if (!sucursal || sucursal.materiales.length === 0) continue;

      const perfil = TICKET_PROFILES[i];
      const mat1 = sucursal.materiales[0];
      const mat2 = sucursal.materiales[1] ?? sucursal.materiales[0];

      const materiales = [
        { sku: mat1.sku, nombre_material: mat1.nombre_material, cantidad_faltante: Math.max(1, Math.floor(mat1.cantidad / 5)) },
        { sku: mat2.sku, nombre_material: mat2.nombre_material, cantidad_faltante: Math.max(1, Math.floor(mat2.cantidad / 5)) }
      ];

      const idTicketNest = `NEST-SEED-${campana.campaign_id}-${i}`;
      const fechaEmision = "2026-07-10T10:00:00Z";
      const fechaResolucion = "2026-07-16T12:00:00Z";

      tickets.push({
        id_ticket: nextId++,
        id_campana: campana.campaign_id,
        id_ticket_nest: idTicketNest,
        id_sucursal: sucursal.id_sucursal,
        responsable: perfil.responsable,
        estatus: 'Resuelto',
        fecha_emision: fechaEmision,
        fecha_resolucion: fechaResolucion,
        faltante: perfil.faltante,
        total_materiales: materiales.length,
        motivo: perfil.motivo,
        tipo_embalaje: perfil.tipo_embalaje,
        costo: perfil.costo,
        detalle: {
          id_campana: campana.campaign_id,
          id_sucursal: sucursal.id_sucursal,
          id_ticket_nest: idTicketNest,
          inicio_revision: fechaEmision,
          fin_revision: fechaResolucion,
          responsable: perfil.responsable,
          motivo: perfil.motivo,
          fecha_resolucion: fechaResolucion,
          faltante: perfil.faltante,
          costo: perfil.costo,
          tipo_embalaje: perfil.tipo_embalaje,
          comentarios: perfil.comentarios,
          materiales
        }
      });
    }
  });

  return tickets;
}

const ticketsDb: TicketDbEntry[] = generarTicketsSeed();

const REPORTE_TICKET_PROFILES: { tipo_ticket: string; estatus_ticket: string; comentario_nest: string; guia?: string; estatus_guia?: string }[] = [
  { tipo_ticket: 'Faltante', estatus_ticket: 'Pendiente revisar', comentario_nest: 'No llegó el material en la caja.' },
  { tipo_ticket: 'Dañado', estatus_ticket: 'En revisión', comentario_nest: 'Llegó roto/dañado durante el transporte.' },
  { tipo_ticket: 'Faltante', estatus_ticket: 'Resuelto', comentario_nest: 'Faltó por completo en el envío.', guia: 'GUIA-0098213', estatus_guia: 'En tránsito' }
];

const ESTATUS_ENCUESTA_ROTACION = ['Completa', 'Completa', 'Incompleta'];
const ESTATUS_SEGUIMIENTO_ROTACION: Reporte['estatus_seguimiento'][] = ['Pendiente de atender', 'En revisión', 'Resuelto', 'Alerta pendiente'];

function generarReportesSeed(): Record<number, Reporte[]> {
  const reportes: Record<number, Reporte[]> = {};

  mockCampanas.forEach(campana => {
    const sucursalesCampana = mockSucursales[campana.campaign_id] || [];
    const reportesCampana: Reporte[] = [];

    sucursalesCampana.forEach((sucursal, idx) => {
      if (sucursal.materiales.length === 0) return;

      const numTickets = Math.min(sucursal.materiales.length, (idx % 3) + 1);
      const tickets: TicketReportado[] = [];

      for (let i = 0; i < numTickets; i++) {
        const material = sucursal.materiales[i];
        const perfil = REPORTE_TICKET_PROFILES[i % REPORTE_TICKET_PROFILES.length];
        tickets.push({
          codigo_ticket: `NEST-${sucursal.consecutivo_historico}-${i + 1}`,
          sku: material.sku,
          nombre_material: material.nombre_material,
          comentario_nest: perfil.comentario_nest,
          tipo_ticket: perfil.tipo_ticket,
          estatus_ticket: perfil.estatus_ticket,
          guia: perfil.guia,
          estatus_guia: perfil.estatus_guia,
          es_extra: false
        });
      }

      reportesCampana.push({
        id_sucursal: sucursal.id_sucursal,
        nombre_sucursal: sucursal.nombre,
        zona: sucursal.zona,
        farm_id: sucursal.farm_id,
        consecutivo: sucursal.consecutivo_historico,
        num_alertas: idx % 4,
        estatus_encuesta: ESTATUS_ENCUESTA_ROTACION[idx % ESTATUS_ENCUESTA_ROTACION.length],
        estatus_seguimiento: ESTATUS_SEGUIMIENTO_ROTACION[idx % ESTATUS_SEGUIMIENTO_ROTACION.length],
        fecha_creacion: "2026-07-10T10:00:00Z",
        tickets
      });
    });

    reportes[campana.campaign_id] = reportesCampana;
  });

  return reportes;
}

const mockReportes: Record<number, Reporte[]> = generarReportesSeed();

export const getReporte = async (idCampana: number, consecutivo: number): Promise<Reporte | null> => {
  return new Promise(resolve => setTimeout(() => {
    const reportesCampana = mockReportes[idCampana] || [];
    const reporte = reportesCampana.find(r => r.consecutivo === consecutivo);
    resolve(reporte ?? null);
  }, 400));
};

// --- API FUNCTIONS ---

export const getAllCampanas = async (): Promise<CampanaItem[]> => {
  return new Promise(resolve => setTimeout(() => resolve(mockCampanas), 300));
};

export const getSucursales = async (
  idCampana: number,
  filtro?: { consecutivo?: number; farmId?: string }
): Promise<{ id_campana: number; total: number; updated_at?: string; sucursales: Sucursal[] }> => {
  return new Promise(resolve => setTimeout(() => {
    let sucs = mockSucursales[idCampana] || [];

    if (filtro?.consecutivo !== undefined) {
      sucs = sucs.filter(s => s.consecutivo_historico === filtro.consecutivo);
    } else if (filtro?.farmId) {
      const farmIdLower = filtro.farmId.toLowerCase();
      sucs = sucs.filter(s => s.farm_id?.toLowerCase() === farmIdLower);
    }

    resolve({ id_campana: idCampana, total: sucs.length, sucursales: sucs });
  }, 400));
};

export const getConfig = async (): Promise<AppConfig> => {
  return new Promise(resolve => setTimeout(() => resolve(mockConfig), 200));
};

export const getTickets = async (idCampana: number): Promise<TicketResumen[]> => {
  return new Promise(resolve => setTimeout(() => {
    const ticketsCampana = ticketsDb.filter(t => t.id_campana === idCampana);
    resolve(ticketsCampana);
  }, 300));
};

export const registrarTicket = async (input: RegistrarTicketInput): Promise<{ ok: true; id_ticket: number }> => {
  return new Promise(resolve => setTimeout(() => {
    const newId = Math.floor(Math.random() * 100000);
    ticketsDb.push({
      id_ticket: newId,
      id_campana: input.id_campana,
      id_ticket_nest: input.id_ticket_nest,
      id_sucursal: input.id_sucursal,
      responsable: input.responsable,
      estatus: 'Resuelto',
      fecha_emision: undefined,
      fecha_resolucion: input.fecha_resolucion,
      faltante: input.faltante,
      total_materiales: input.materiales.length,
      motivo: input.motivo,
      tipo_embalaje: input.tipo_embalaje,
      costo: input.costo,
      detalle: input
    });
    resolve({ ok: true, id_ticket: newId });
  }, 600));
};

export const actualizarTicket = async (idTicket: number, input: RegistrarTicketInput): Promise<{ ok: true }> => {
  return new Promise(resolve => setTimeout(() => {
    const index = ticketsDb.findIndex(t => t.id_ticket === idTicket);
    if (index !== -1) {
      ticketsDb[index] = {
        ...ticketsDb[index],
        id_campana: input.id_campana,
        responsable: input.responsable,
        faltante: input.faltante,
        fecha_resolucion: input.fecha_resolucion,
        total_materiales: input.materiales.length,
        motivo: input.motivo,
        tipo_embalaje: input.tipo_embalaje,
        costo: input.costo,
        detalle: input
      };
    }
    resolve({ ok: true });
  }, 400));
};

export const getTicketDetalle = async (idTicket: number): Promise<(RegistrarTicketInput & { id_ticket: number }) | null> => {
  return new Promise(resolve => setTimeout(() => {
    const entry = ticketsDb.find(t => t.id_ticket === idTicket);
    resolve(entry ? { ...entry.detalle, id_ticket: entry.id_ticket } : null);
  }, 300));
};

const mockPermisosCatalogo: PermisoNav[] = [
  { codigo: 'nav:dashboard', descripcion: 'Ver Dashboard' },
  { codigo: 'nav:validacion', descripcion: 'Ver Validación de tickets' },
  { codigo: 'nav:seguimiento', descripcion: 'Ver Seguimiento' },
  { codigo: 'nav:config', descripcion: 'Ver Configuración (padre)' },
  { codigo: 'nav:config:accesos', descripcion: 'Gestión de accesos' },
  { codigo: 'nav:config:motivos', descripcion: 'Catálogo de motivos' },
  { codigo: 'nav:config:embalaje', descripcion: 'Tipos de embalaje' },
  { codigo: 'nav:config:personalizacion', descripcion: 'Personalización' },
];

export const getPermisosCatalogo = async (): Promise<PermisoNav[]> => {
  return new Promise(resolve => setTimeout(() => resolve(mockPermisosCatalogo), 150));
};

let mockRolesFaltantes: RolFaltantes[] = [
  {
    codigo: 'auxiliar',
    nombre: 'Auxiliar',
    permisos: ['nav:dashboard', 'nav:validacion', 'nav:seguimiento', 'nav:config', 'nav:config:embalaje'],
  },
  {
    codigo: 'admin',
    nombre: 'Admin',
    permisos: [
      'nav:dashboard', 'nav:validacion', 'nav:seguimiento', 'nav:config',
      'nav:config:accesos', 'nav:config:motivos', 'nav:config:embalaje', 'nav:config:personalizacion',
    ],
  },
  {
    codigo: 'developer',
    nombre: 'Developer',
    permisos: [
      'nav:dashboard', 'nav:seguimiento', 'nav:config',
      'nav:config:accesos', 'nav:config:motivos', 'nav:config:embalaje', 'nav:config:personalizacion',
    ],
  },
];

export const getRolesFaltantes = async (): Promise<RolFaltantes[]> => {
  return new Promise(resolve => setTimeout(() => resolve(mockRolesFaltantes), 150));
};

export const updateRolPermisos = async (codigo: RolFaltantesCodigo, permisos: string[]): Promise<{ ok: true }> => {
  return new Promise(resolve => setTimeout(() => {
    mockRolesFaltantes = mockRolesFaltantes.map(r => r.codigo === codigo ? { ...r, permisos } : r);
    resolve({ ok: true });
  }, 200));
};

let mockEmpleadosAcceso: EmpleadoAcceso[] = [
  { id_empleado: 1, nombre: 'Gabriela Ruiz', correo: 'gabriela.ruiz@buho.com', rol_funcional_nexus: 'sac', rol_faltantes: 'admin' },
  { id_empleado: 2, nombre: 'Daniela Soto', correo: 'daniela.soto@buho.com', rol_funcional_nexus: 'sac', rol_faltantes: 'auxiliar' },
  { id_empleado: 3, nombre: 'Emilse Cortés', correo: 'emilse.cortes@buho.com', rol_funcional_nexus: 'sac', rol_faltantes: 'auxiliar' },
  { id_empleado: 4, nombre: 'Saúl Ramírez', correo: 'saul.ramirez@buho.com', rol_funcional_nexus: 'sac', rol_faltantes: 'auxiliar' },
  { id_empleado: 5, nombre: 'Andrea Villalobos', correo: 'andrea.villalobos@buho.com', rol_funcional_nexus: 'sac', rol_faltantes: 'auxiliar' },
  { id_empleado: 6, nombre: 'Marco Beltrán', correo: 'marco.beltran@buho.com', rol_funcional_nexus: 'sac', rol_faltantes: 'auxiliar' },
  { id_empleado: 7, nombre: 'Karim Acuña', correo: 'karim.acuna@buho.com', rol_funcional_nexus: 'dymc', rol_faltantes: 'developer' },
  { id_empleado: 8, nombre: 'Renata Solís', correo: 'renata.solis@buho.com', rol_funcional_nexus: 'dymc', rol_faltantes: 'developer' },
];

export const getEmpleadosAcceso = async (): Promise<EmpleadoAcceso[]> => {
  return new Promise(resolve => setTimeout(() => resolve(mockEmpleadosAcceso), 200));
};

export const updateRolEmpleado = async (idEmpleado: number, rol: RolFaltantesCodigo): Promise<{ ok: true }> => {
  return new Promise((resolve, reject) => setTimeout(() => {
    const empleado = mockEmpleadosAcceso.find(e => e.id_empleado === idEmpleado);
    if (empleado?.rol_funcional_nexus === 'dymc') {
      reject(new Error('El rol de un empleado con rol funcional dymc no se puede editar manualmente.'));
      return;
    }
    mockEmpleadosAcceso = mockEmpleadosAcceso.map(e => e.id_empleado === idEmpleado ? { ...e, rol_faltantes: rol } : e);
    resolve({ ok: true });
  }, 200));
};

export const updateMotivos = async (motivos: Record<string, string>): Promise<{ ok: true }> => {
  return new Promise(resolve => setTimeout(() => {
    mockConfig.motivos = motivos;
    resolve({ ok: true });
  }, 200));
};

export const updateEmbalaje = async (embalaje: Record<string, Record<string, string>>): Promise<{ ok: true }> => {
  return new Promise(resolve => setTimeout(() => {
    mockConfig.embalaje = embalaje;
    resolve({ ok: true });
  }, 200));
};

export const getTemasDisponibles = async (): Promise<TemaPreset[]> => {
  return new Promise(resolve => setTimeout(() => resolve(temasDisponibles), 150));
};

const mockPersonalizacionUsuario: Record<number, PersonalizacionUsuario> = {
  1: { temaId: 'claro' },
  2: { temaId: 'claro' },
  3: { temaId: 'claro' },
  4: { temaId: 'claro' },
  5: { temaId: 'claro' },
  6: { temaId: 'claro' },
  7: { temaId: 'claro' },
  8: { temaId: 'claro' },
};

export const getPersonalizacionUsuario = async (idEmpleado: number): Promise<PersonalizacionUsuario> => {
  return new Promise(resolve => setTimeout(() => {
    resolve(mockPersonalizacionUsuario[idEmpleado] ?? { temaId: 'claro' });
  }, 150));
};

export const updatePersonalizacionUsuario = async (idEmpleado: number, data: PersonalizacionUsuario): Promise<{ ok: true }> => {
  return new Promise(resolve => setTimeout(() => {
    mockPersonalizacionUsuario[idEmpleado] = data;
    resolve({ ok: true });
  }, 200));
};

export const mockLoginConCuenta = async (idEmpleado: number): Promise<EmpleadoAcceso> => {
  return new Promise((resolve, reject) => setTimeout(() => {
    const empleado = mockEmpleadosAcceso.find(e => e.id_empleado === idEmpleado);
    if (!empleado) {
      reject(new Error('Cuenta mock no encontrada.'));
      return;
    }
    resolve(empleado);
  }, 600));
};

export const mockLoginSinAcceso = async (): Promise<void> => {
  return new Promise((_resolve, reject) => setTimeout(() => {
    reject(new Error('Este correo no tiene un rol funcional sac/dymc asignado en Nexus.'));
  }, 600));
};

const registrosDb: RegistroValidacion[] = [];
const ticketsValidadosDb: TicketValidado[] = [];

export const registrarValidacion = async (input: RegistrarValidacionInput): Promise<{ ok: true; id_registro: number }> => {
  return new Promise(resolve => setTimeout(() => {
    const newId = Math.floor(Math.random() * 100000);
    registrosDb.push({
      id_registro: newId,
      id_campana: input.id_campana,
      id_sucursal: input.id_sucursal,
      responsable: input.responsable,
      costo: input.costo,
      tipo_embalaje: input.tipo_embalaje,
      comentarios_adicionales: input.comentarios_adicionales,
      inicio_revision: input.inicio_revision,
      fin_revision: input.fin_revision,
      fecha_resolucion: input.fecha_resolucion
    });
    input.tickets.forEach(t => {
      ticketsValidadosDb.push({ id_registro: newId, ...t });
    });
    resolve({ ok: true, id_registro: newId });
  }, 600));
};

export const actualizarValidacion = async (idRegistro: number, input: RegistrarValidacionInput): Promise<{ ok: true }> => {
  return new Promise(resolve => setTimeout(() => {
    const index = registrosDb.findIndex(r => r.id_registro === idRegistro);
    if (index !== -1) {
      registrosDb[index] = {
        ...registrosDb[index],
        id_campana: input.id_campana,
        responsable: input.responsable,
        costo: input.costo,
        tipo_embalaje: input.tipo_embalaje,
        comentarios_adicionales: input.comentarios_adicionales,
        fin_revision: input.fin_revision,
        fecha_resolucion: input.fecha_resolucion
      };
    }
    const otrosTickets = ticketsValidadosDb.filter(t => t.id_registro !== idRegistro);
    const ticketsNuevos = input.tickets.map(t => ({ id_registro: idRegistro, ...t }));
    ticketsValidadosDb.length = 0;
    ticketsValidadosDb.push(...otrosTickets, ...ticketsNuevos);
    resolve({ ok: true });
  }, 400));
};

export const getRegistroConTickets = async (idRegistro: number): Promise<{ registro: RegistroValidacion; tickets: TicketValidado[] } | null> => {
  return new Promise(resolve => setTimeout(() => {
    const registro = registrosDb.find(r => r.id_registro === idRegistro);
    if (!registro) { resolve(null); return; }
    const tickets = ticketsValidadosDb.filter(t => t.id_registro === idRegistro);
    resolve({ registro, tickets });
  }, 300));
};

export const getRegistroExistente = async (idCampana: number, idSucursal: number): Promise<RegistroValidacion | null> => {
  return new Promise(resolve => setTimeout(() => {
    const registro = registrosDb.find(r => r.id_campana === idCampana && r.id_sucursal === idSucursal);
    resolve(registro ?? null);
  }, 300));
};
