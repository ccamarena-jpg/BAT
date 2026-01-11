
export enum MaterialType {
  POSTER = 'Afiche / Poster',
  WOBBLER = 'Wobbler',
  SHELF_TALKER = 'Cenefa / Shelf Talker',
  DISPLAY = 'Exhibidor / Floor Display',
  NECK_HANGER = 'Colgante de Cuello',
  OTHER = 'Otro'
}

export enum Condition {
  PERFECT = 'Perfecto Estado',
  DAMAGED = 'Dañado / Sucio',
  OUTDATED = 'Desactualizado',
  MISSING = 'Faltante'
}

export enum StoreStatus {
  OPEN = 'Tienda Abierta',
  CLOSED = 'Tienda Cerrada'
}

export const CLOSURE_REASONS = [
  'LOCAL DEJÓ DE FUNCIONAR',
  'LOCAL CERRADO POR INVENTARIO',
  'LOCAL EN AUDITORÍA',
  'LOCAL EN MANTENIMIENTO',
  'OTRO MOTIVO: COMENTARIO'
];

export enum AuditAccess {
  ALLOWED = 'Permitido',
  DENIED = 'Denegado'
}

export const DENIAL_REASONS = [
  'Staff ocupado',
  'Tienda en mantenimiento',
  'Counter con comida',
  'Otro (especificar)'
];

export enum AuditArea {
  CIGARRERA = 'Cigarrera',
  CAJONERA = 'Cajonera',
  DISPENSER = 'Dispenser / Bin',
  GLORIFICADOR = 'Glorificador'
}

export const LAYOUT_FAIL_REASONS = [
  'EXHIBEN POCA MERCADERÍA POR ROBOS',
  'SE ENCONTRÓ CONTAMINADO',
  'MERCADERÍA DESORDENADA',
  'PRESENTA QUIEBRES',
  'STAFF NO ABASTECE CIGARRERA',
  'OTRO MOTIVO: COMENTARIO'
];

export const LAYOUT_FIX_REASONS = [
  'TIENDA NO PERMITE MODIFICAR LAYOUT',
  'MERCADERÍA EN ALMACEN',
  'OTRO MOTIVO: COMENTARIO'
];

export const INCIDENCE_REASONS = [
  'PRODUCTOS ENCIMA',
  'MATERIALES PEGADOS',
  'ACTIVO APAGADO',
  'OTRO MOTIVO: COMENTARIO'
];

export const ACTIVE_FIX_REASONS = [
  'TIENDA NO PERMITE RETIRAR',
  'TIENDA NO PERMITE ENCENDER ACTIVO',
  'OTRO MOTIVO: COMENTARIO'
];

export const CURRENT_CAMPAIGNS = [
  'ACOPLE PMI',
  'MARCAPRECIOS COMPLETOS',
  'STICKER FRIOS - VUSE',
  'TABLE TENT VELO',
  'TABLE TENT VUSE',
  'VIBRIN VUSE',
  'VIBRIN VUSE - VENTA ACTIVA',
  'OTROS:',
  'ROMPETRAFICO VUSE',
  'ROMPETRAFICO LS ECLIPSE',
  'CAVA LS CORE',
  'MANTELETA VELO',
  'POSTER VELO',
  'VIBRIN PACK LUCKY STRIKE',
  'LANYARD VUSE',
  'PINES VUSE',
  'VIBRIN +18 PRIMAX'
];

export interface CampaignRecord {
  name: string;
  status: 'IMPLEMENTED' | 'INCIDENCE' | null;
  implementationType?: 'PRIMERA' | 'REABASTECIMIENTO' | null;
  incidenceType?: 'NO_STOCK' | 'OTHER' | null;
  photo?: string;
  comment: string;
}

export interface AuditIndicator {
  value: boolean | null;
  comment: string;
  photo?: string;
  reason?: string;
}

export interface POSAuditDetails {
  area: AuditArea;
  fefo?: AuditIndicator;
  initialLayout?: AuditIndicator;
  finalLayout?: AuditIndicator;
  contamination?: AuditIndicator;
  finalContamination?: AuditIndicator;
  vuseStorage?: AuditIndicator;
  incidence?: AuditIndicator;
  activeStatus?: AuditIndicator;
  exhibitionStatus?: AuditIndicator;
}

export enum SKUCategory {
  CIGARRILLOS = 'Cigarrillos',
  VUSE = 'Vuse',
  VELO = 'Velo'
}

export const SKU_LISTS = {
  [SKUCategory.CIGARRILLOS]: [
    'LS RED-HL 10', 'LS RED-HL 20', 'LS BLUE-HL 10', 'LS BLUE-HL 20', 'LS FRESH-HL 10', 'LS FRESH-HL 20',
    'LS BIG CHILL-HL 20', 'LS BIG CHILL-HL XL 10', 'LS CRUSH-HL 20', 'LS CRUSH-HL XL 10', 'LS WILD MIX-HL 20',
    'LS WILD MIX-HL XL 10', 'LS FRESH TWIST-HL 20', 'LS FRESH TWIST-HL XL 10', 'LS DOUBLE CHILL 20',
    'PALL MALL RED XL-HL 10', 'PALL MALL RED XL-HL 20', 'PALL MALL BLUE XL-HL 10', 'PALL MALL BLUE XL-HL 20',
    'PALL MALL CLICK ON BLUE XL-HL 10', 'PALL MALL CLICK ON BLUE XL-HL 20', 'PALL MALL BOOST XL-HL 10',
    'PALL MALL BOOST XL-HL 20', 'PALL MALL SUNSET XL HL 20', 'PALL MALL SUNRISE XL HL 20',
    'WINSTON RED-HL 10', 'WINSTON RED-HL 20', 'WINSTON BLUE-HL 10', 'WINSTON BLUE-HL 20',
    'WINSTON RED-HL 12', 'WINSTON BLUE-HL 12'
  ],
  [SKUCategory.VUSE]: [
    '6177 VUSE GREEN APPLE 1K', '6178 VUSE BERRY BLEND 1K', '6179 VUSE BERRY WATERMELON 1K', '6181 VUSE GRAPE ICE 1K',
    '6182 VUSE PEPPERMINT ICE 1K', '6183 VUSE WATERMELON ICE 1K', '6184 VUSE STRAWBERRY KIWI 1K', '6185 VUSE RASPBERRY 1K',
    '6186 VUSE CLASSIC PEACH 1K', '6187 VUSE GRAPE ICE 5K 2.0', '6188 VUSE GREEN APPLE 5K 2.0', '6189 VUSE BERRY BLEND 5K 2.0',
    '6190 VUSE BERRY WATERMELON 5K 2.0', '6191 VUSE RASPBERRY 5K 2.0', '6192 VUSE GRAPE ICE 8K', '6193 VUSE GREEN APPLE 8K',
    '6194 VUSE RASPBERRY 8K', '6195 VUSE GRAPE ICE 3K', '6196 VUSE BLUEBERRY ICE 3K', '6197 VUSE PEPPERMINT ICE 3K',
    '6198 VUSE GREEN APPLE 3K'
  ],
  [SKUCategory.VELO]: [
    'VELO SANDIA FRESCA 4MG', 'VELO MENTA FRESCA 4MG', 'VELO UVA MORADA 4MG',
    'VELO SANDIA FRESCA 6MG', 'VELO MENTA FRESCA 6MG', 'VELO UVA MORADA 6MG'
  ]
};

export const OOS_REASONS = [
  'LLEGARÁ DESPACHO DURANTE EL DÍA',
  'LLEGARÁ DESPACHO DURANTE LA SEMANA',
  'ALTA ROTACIÓN',
  'POCO DESPACHO POR BAJA ROTACIÓN',
  'NUNCA TUVIERON EL SKU',
  'NO DESPACHARON EL SKU EN LA ÚLTIMA ENTREGA',
  'OTRO (COMENTARIO)'
];

export enum NoMaterialReason {
  SIN_STOCK = 'Sin stock de material, se está recolocando',
  TIENDA_NO_PERMITE = 'Tienda no permite colocar el material',
  TIENDA_PERDIO = 'Tienda perdió material'
}

export enum MaintenanceStatus {
  GOOD = 'BUEN ESTADO',
  BAD = 'MAL ESTADO'
}

export const MAINTENANCE_INCIDENTS = [
  'FALLA LUZ LED',
  'VALIDACION TRANSFORMADOR',
  'REPARACION ACRILICO (PANTALLA)',
  'CAMBIO DE BRAZO HIDRAULICO',
  'RENOVACION DE CARRILERA',
  'CAMBIO DE ACTIVO (CIGARRERA, GLORIFICADOR, BIN, DISPENSER)',
  'REPARACION CAJONERA',
  'SOLICITUD ACTIVO',
  'OTRO'
];

export const MAINTENANCE_ASSETS = [
  'CIGARRERA',
  'CAJONERA',
  'DISPENSER',
  'GLORIFICADOR VUSE',
  'GLORIFICADOR VELO',
  'BIN'
];

export interface MaintenanceRecord {
  assetName: string;
  status: MaintenanceStatus | null;
  incidentType?: string;
}

export interface MaintenanceSection {
  records: MaintenanceRecord[];
  generalComment: string;
  photoBase64?: string;
}

export interface StockCountItem {
  skuName: string;
  quantity: number;
  expirationDate: string;
}

export interface FinalAudit {
  assetsCleaned: boolean | null;
  comment: string;
  panoramicPhoto?: string;
}

export interface MaterialChecklistRecord {
  itemName: string;
  hasMaterial: boolean;
  photoBase64?: string;
  reason?: NoMaterialReason;
}

export interface User {
  id: string;
  name: string;
  role: 'auditor' | 'admin';
}

export interface StoreMaster {
  id: string;
  name: string;
  address: string;
  channel?: string;
  city?: string;
}

export interface AssignedStore extends StoreMaster {
  completed: boolean;
  auditId?: string;
}

export interface Route {
  id: string;
  userId: string;
  date: string;
  stores: AssignedStore[];
}

export interface OOSItem {
  id: string;
  category: SKUCategory;
  skuName: string;
  meetsMinStock: boolean;
  reason?: string;
  otherComment?: string;
}

export interface MaterialItem {
  id: string;
  type: MaterialType;
  condition: Condition;
  photoUrl?: string;
  photoBase64?: string;
  observations: string;
  quantity: number;
  aiAnalysis?: string;
}

export interface POSAudit {
  id: string;
  timestamp: number;
  storeId?: string; 
  storeName: string;
  address: string;
  auditorId: string;
  auditorName: string;
  storeStatus: StoreStatus;
  statusPhotoBase64?: string;
  panoramicPhotoBefore?: string;
  auditAccess?: AuditAccess;
  denialReason?: string;
  personnelName?: string;
  openingComment?: string;
  closureReason?: string;
  details?: POSAuditDetails;
  maintenance?: MaintenanceSection;
  stockCounts?: StockCountItem[];
  campaigns?: CampaignRecord[];
  finalAudit?: FinalAudit;
  items: MaterialItem[];
  oosItems: OOSItem[];
  checklist: MaterialChecklistRecord[];
  location?: {
    lat: number;
    lng: number;
  };
}

export interface DashboardStats {
  totalAudits: number;
  totalMaterials: number;
  complianceRate: number;
  pendingActions: number;
  totalOOS: number;
}
