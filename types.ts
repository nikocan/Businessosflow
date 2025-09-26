export type Page = 'dashboard' | 'orders' | 'campaigns' | 'bayilik' | 'analytics' | 'products' | 'personel' | 'muhasebe' | 'ayarlar' | 'socialmedia' | 'marketplace' | 'sagrim' | 'yardim' | 'yeni' | 'workflow';

export enum OrderStatus {
    Pending = 'Bekliyor',
    Processing = 'Hazırlanıyor',
    Shipped = 'Kargolandı',
    Delivered = 'Teslim Edildi',
    Cancelled = 'İptal Edildi'
}

export enum ProductStatus {
    Active = 'Aktif',
    Draft = 'Taslak',
    Archived = 'Arşivlendi'
}

export interface Order {
    id: string;
    customerName: string; // Could be a contact person at the dealership
    customerEmail: string;
    bayiId?: string; // Link to the Bayi
    date: string;
    total: number;
    status: OrderStatus;
    items: { id: string; name: string; quantity: number; price: number }[];
    shippingAddress: string;
    appliedCampaign?: {
        id: string;
        name: string;
        discountPercentage: number;
    };
    createdBy?: string; // e.g., 'Büşra Yılmaz' or 'Satış Asistanı'
}

export interface Bayi {
    id: string;
    name: string;
    email: string;
    phone: string;
    bayiTipi: 'Eczane' | 'Ecza Deposu' | 'Sağlık Kuruluşu' | 'Diğer';
    vergiNo: string;
    bakiye: number; // Positive for credit, negative for debt
    krediLimiti: number;
    adres: {
        line1: string;
        city: string;
        district: string;
    };
    contactPerson: string;
    b2bPassword?: string; // For B2B portal login
}

export interface CariHareket {
    id: string;
    bayiId: string;
    date: string;
    description: string;
    type: 'Borç' | 'Tahsilat';
    amount: number; // Always positive, type determines direction
}


export interface Campaign {
    id: string;
    name: string;
    platform: 'Facebook' | 'Instagram' | 'TikTok';
    status: 'Aktif' | 'Duraklatıldı' | 'Tamamlandı';
    budget: number;
    spent: number;
    roi: number;
    startDate: string;
    discountPercentage: number;
}

export enum MessageSource {
    WhatsApp = 'whatsapp',
    Instagram = 'instagram',
    Facebook = 'facebook',
    TikTok = 'tiktok',
    Telegram = 'telegram',
    Twitter = 'twitter',
    LinkedIn = 'linkedin',
    YouTube = 'youtube',
    Website = 'website',
}

export type ResponseStatus = 'Bekliyor' | 'Yanıtlandı' | 'Kapandı';

export interface Message {
    id: number;
    sender: string;
    preview: string;
    fullText: string;
    timestamp: string;
    avatarUrl: string;
    productId?: string;
    source: MessageSource;
    customerId: string; // Kept for B2C context in Inbox
    potential: 'Yüksek' | 'Orta' | 'Düşük';
    tags: string[];
    sentiment: 'Pozitif' | 'Negatif' | 'Nötr';
    responseTime: number; // in minutes
    // --- NEW FIELDS FOR TABLET UI ---
    assignee?: string;
    assigneeAvatar?: string;
    responseStatus: ResponseStatus;
}

export interface AdCopy {
    headline: string;
    body: string;
    cta: string;
}

// FIX: Added Customer interface for B2C context in Inbox and AddOrderModal.
export interface Customer {
    id: string;
    name: string;
    email: string;
    phone: string;
    address: {
        line1: string;
        city: string;
        district: string;
    };
    totalSpent: number;
    lastOrder: string;
    tags: string[];
}

export interface ProductVariant {
    id: string;
    sku: string;
    attributes: { [key: string]: string }; // e.g. { "Beden": "M", "Renk": "Mavi" }
    price: number;
    stock: number;
}

export interface Warehouse {
    id: string;
    name: string;
    location: string;
}

export interface Product {
    id: string;
    name: string;
    description: string;
    price: number;
    stock: number;
    status: ProductStatus;
    tags: string[];
    variants?: ProductVariant[];
    // --- NEW INVENTORY FIELDS ---
    brand: string;
    sku: string;
    lotNumber: string;
    expirationDate: string; // Format: YYYY-MM-DD
    warehouseId: string;
    location: string;
    category: string;
    targetStock: number; // For the progress bar denominator
    minStockLevel: number; // Threshold for "Low Stock" status
    supplier: string; // ERP Supplier Info
}

export enum StockMovementType {
    In = 'Giriş',
    Out = 'Çıkış',
}

export interface StockMovement {
    id: string;
    productId: string;
    date: string;
    type: StockMovementType;
    quantity: number;
    reason: string;
    user: string; // Who made the change
}


// --- Eczabirlik Modül Türleri ---

// İK (Personel) Modülü
export interface Employee {
    id: string;
    name: string;
    role: 'Müşteri Temsilcisi' | 'Operasyon Yöneticisi' | 'Pazarlama Uzmanı' | 'Depo Sorumlusu' | 'Yönetici';
    status: 'Aktif' | 'İzinli' | 'Ayrıldı';
    email: string;
    phone: string;
}

export interface LeaveRequest {
    id: string;
    employeeName: string;
    type: 'Yıllık İzin' | 'Hastalık' | 'Mazeret';
    startDate: string;
    endDate: string;
    status: 'Onaylandı' | 'Bekliyor' | 'Reddedildi';
}

export interface BonusRule {
    id: string;
    name: string;
    description: string;
    scope: 'Ciro' | 'SKU Hedefi' | 'Yeni Müşteri';
    active: boolean;
}

// Muhasebe Modülü
export interface InvoiceItem {
    productId: string;
    productName: string;
    quantity: number;
    unitPrice: number;
    total: number;
}

export interface Invoice {
    id: string;
    invoiceType: 'Giden' | 'Gelen';
    bayiId?: string;
    customerName: string; // For Giden, it's the Bayi name. For Gelen, it's the supplier name.
    issueDate: string;
    dueDate: string;
    total: number;
    status: 'Ödendi' | 'Gecikti' | 'Bekliyor';
    items: InvoiceItem[];
}

export interface Supplier {
    id: string;
    name: string;
    vergiNo: string;
    email: string;
}

export interface Transaction {
    id: string;
    description: string;
    date: string;
    amount: number;
    type: 'Gelen' | 'Giden';
}

// Ayarlar Modülü - RBAC
export type Permission = 
    'view_dashboard' | 'manage_orders' | 'manage_products' | 'manage_bayilik' | 
    'view_analytics' | 'manage_campaigns' | 'manage_staff' | 'manage_accounting' | 'manage_settings';

export const permissionLabels: Record<Permission, string> = {
    view_dashboard: 'Gösterge Panelini Görüntüle',
    manage_orders: 'Siparişleri Yönet',
    manage_products: 'Ürünleri Yönet',
    manage_bayilik: 'Bayileri Yönet',
    view_analytics: 'Raporları Görüntüle',
    manage_campaigns: 'Pazarlama Kampanyalarını Yönet',
    manage_staff: 'Personeli Yönet',
    manage_accounting: 'Muhasebeyi Yönet',
    manage_settings: 'Ayarları Yönet',
};


export interface Role {
    id: string;
    name: string;
    description: string;
    permissions: Permission[];
}

// Ayarlar Modülü - API Keys
export interface ApiKey {
    id: string;
    name: string;
    scopes: Permission[];
    createdAt: string;
    lastUsed: string | null;
    maskedKey: string; // e.g., "sk_...1234"
    secret?: string; // Only available on creation
}


// Navigasyon Modülü
export type ModuleCategory = 'Müşteri' | 'Sistem & Finans' | 'Raporlama ve Analiz' | 'Satış ve Pazarlama' | 'Tedarik Zinciri' | 'Diğer';

export interface Module {
    page: Page;
    label: string;
    icon: React.FC<React.SVGProps<SVGSVGElement>>;
    sidebarIcon: React.FC<React.SVGProps<SVGSVGElement>>;
    description: string;
    category: ModuleCategory;
}


// Analytics Module
export interface AiInsight {
    type: 'trend' | 'anomaly' | 'recommendation';
    title: string;
    description: string;
}

export interface CohortData {
    cohort: string;
    newUsers: number;
    retention: (number | null)[];
}

export interface DailyData {
    date: string;
    revenue: number;
    profit: number;
}

// Inbox Module
export interface CustomerIntent {
    intent: 'purchase' | 'inquiry' | 'support' | 'compliment' | 'complaint' | 'greeting' | 'other';
    entities: {
        productName?: string;
        orderId?: string;
    };
    suggestedReply: string;
    duygu: 'Pozitif' | 'Negatif' | 'Nötr';
    potansiyel: 'Yüksek' | 'Orta' | 'Düşük';
    aciliyet: 'yüksek' | 'orta' | 'düşük';
    güvenSkoru: number; // 0-100
    anahtarKelimeler: string[];
}

// Social Media Module
export interface SocialMediaAccount {
    id: string;
    platform: 'Facebook' | 'Instagram' | 'TikTok';
    name: string;
    handle: string;
    avatarUrl: string;
}

export interface SocialChannel {
    id: string;
    name: string;
    source: MessageSource;
    messageCount: number;
    enabled: boolean;
    color: string;
}

export interface KpiData {
    label: string;
    value: string;
    change?: number;
    changeType?: 'up' | 'down';
    icon: React.ReactElement;
    color: string;
}


export enum PostStatus {
    Draft = 'Taslak',
    Scheduled = 'Zamanlandı',
    Published = 'Yayınlandı',
}

export interface SocialMediaPost {
    id: string;
    accountId: string;
    status: PostStatus;
    content: string;
    imageUrl?: string;
    hashtags?: string[];
    scheduledAt?: Date;
    publishedAt?: Date;
    stats: {
        likes: number;
        comments: number;
        shares: number;
    };
}

export interface FollowerGrowthData {
    date: string;
    followers: number;
}

export interface SocialMediaAnalyticsData {
    totalFollowers: number;
    followerChange: number; // positive or negative
    engagementRate: number; // percentage
    engagementChange: number; // percentage point change
    impressions: number;
    impressionsChange: number; // positive or negative
    followerGrowth: FollowerGrowthData[];
}

// Marketplace Module
export interface MarketplacePlatform {
    id: string;
    name: 'Trendyol' | 'Hepsiburada' | 'Amazon US' | 'Shopify' | 'N11';
    logoUrl: string;
    color: string; // tailwind color class e.g., 'orange-500'
}

export interface MarketplaceListing {
    id: string;
    platformId: string;
    productSku: string; // Links to main Product
    title: string;
    price: number;
    stock: number;
    platformStatus: 'Aktif' | 'Pasif' | 'İncelemede';
}

export interface MarketplaceReview {
    id: string;
    platformId: string;
    listingId: string;
    customerName: string;
    rating: number; // 1 to 5
    title: string;
    text: string;
    date: string;
}

export interface MarketplaceData {
    platform: MarketplacePlatform;
    totalSales: number; // Monthly
    adSpend: number;
    balance: number;
    newOrders: number;
}

// Marketing Module - Kanban
export enum MarketingAssetStatus {
    Idea = 'Fikir',
    InProgress = 'Hazırlanıyor',
    AwaitingApproval = 'Onay Bekliyor',
    ReadyToUse = 'Kullanıma Hazır',
}

export interface MarketingAsset {
    id: string;
    title: string;
    type: 'Video' | 'Görsel' | 'Metin';
    platform: 'Facebook' | 'Instagram' | 'TikTok' | 'Genel';
    status: MarketingAssetStatus;
    imageUrl?: string;
    content?: string;
    assignee?: string;
    assigneeAvatar?: string;
}

// Whiteboard Home Screen
export interface DraggableItem {
  id: string;
  type: 'app' | 'note';
  content: string; // page name for app, dataURL for note
  position: { x: number; y: number };
  label?: string; // Only for apps
}

// Workflow Module
export type WorkflowTriggerType = 'new_order_b2b' | 'low_stock' | 'new_bayi' | 'new_instagram_message' | 'new_whatsapp_message';
export type WorkflowActionType = 'send_slack' | 'send_email' | 'create_task' | 'send_coupon';

export interface Workflow {
    id: string;
    name: string;
    description: string;
    triggerType: WorkflowTriggerType;
    actionType: WorkflowActionType;
    enabled: boolean;
    runCountLast30Days: number;
}

// Low-stock notification system
export interface Notification {
  id: string;
  message: string;
  read: boolean;
  timestamp: string;
}
