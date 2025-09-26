// FIX: Added Role to type import for mockRoles
// FIX: Added Customer type for Inbox and AddOrderModal B2C context
import { Order, OrderStatus, Bayi, Campaign, Message, Product, ProductStatus, ProductVariant, Employee, LeaveRequest, BonusRule, Invoice, Transaction, CohortData, DailyData, Role, MessageSource, SocialMediaAccount, SocialMediaPost, PostStatus, SocialMediaAnalyticsData, MarketplaceData, MarketplacePlatform, MarketplaceListing, MarketplaceReview, StockMovement, StockMovementType, Warehouse, MarketingAsset, MarketingAssetStatus, CariHareket, Customer, SocialChannel, Supplier, ApiKey, ResponseStatus, Workflow } from '../types';

export const mockWarehouses: Warehouse[] = [
    { id: 'W001', name: 'Ana Kozmetik Deposu', location: 'Gebze, Kocaeli' },
    { id: 'W002', name: 'İkincil Depo', location: 'Tuzla, İstanbul' },
    { id: 'W003', name: 'Özel Depolama (Soğuk Hava)', location: 'Gebze, Kocaeli' },
];

export const mockProducts: Product[] = [
    { 
        id: 'P001', 
        name: 'Hyaluronic Acid Nemlendirici Serum', 
        description: 'Cildi derinlemesine nemlendirir ve dolgunlaştırır. Tüm cilt tipleri için uygundur.', 
        price: 189.90, 
        stock: 45, 
        status: ProductStatus.Active, 
        tags: ['Hayvan Dostu', 'Vegan'],
        brand: 'GlowTech',
        sku: 'DRM-HA-001',
        lotNumber: 'DRM2025001',
        expirationDate: '2026-04-30',
        warehouseId: 'W001',
        location: 'A-1-001',
        category: 'Serum',
        targetStock: 135,
        minStockLevel: 10,
        supplier: 'GlowTech Kozmetik A.Ş.',
    },
    { 
        id: 'P002', 
        name: 'Vitamin C Aydınlatıcı Serum', 
        description: 'Cilt tonunu eşitler ve leke görünümünü azaltır. Antioksidan koruma sağlar.', 
        price: 245.50, 
        stock: 32, 
        status: ProductStatus.Active, 
        tags: ['Hayvan Dostu', 'C Vitamini'],
        brand: 'SkinLab',
        sku: 'DRM-VC-002',
        lotNumber: 'DRM2025002',
        expirationDate: '2026-12-21',
        warehouseId: 'W001',
        location: 'A-1-002',
        category: 'Serum',
        targetStock: 96,
        minStockLevel: 15,
        supplier: 'SkinLab International',
    },
    { 
        id: 'P003', 
        name: 'Retinol 0.5% Yaşlanma Karşıtı Serum', 
        description: 'İnce çizgi ve kırışıklıkların görünümünü azaltır. Cilt yenilenmesini destekler.', 
        price: 325.00, 
        stock: 8, 
        status: ProductStatus.Active, 
        tags: ['Retinol', 'Anti-aging'],
        brand: 'PureDerm',
        sku: 'DRM-RT-003',
        lotNumber: 'DRM2025003',
        expirationDate: '2026-03-22',
        warehouseId: 'W002',
        location: 'B-2-005',
        category: 'Serum',
        targetStock: 84,
        minStockLevel: 10,
        supplier: 'PureDerm Solutions',
    },
    { 
        id: 'P004', 
        name: 'Güneş Kremi SPF 50+', 
        description: 'Geniş spektrumlu koruma sağlayan, suya dayanıklı, yağsız güneş kremi.', 
        price: 150.00, 
        stock: 0, 
        status: ProductStatus.Active, 
        tags: ['Güneş Koruma', 'SPF 50'],
        brand: 'SunCare',
        sku: 'SC-SPF-001',
        lotNumber: 'SC2024001',
        expirationDate: '2025-06-01',
        warehouseId: 'W001',
        location: 'A-1-003',
        category: 'Güneş Kremi',
        targetStock: 200,
        minStockLevel: 20,
        supplier: 'SunCare Labs',
    },
     { 
        id: 'P005', 
        name: 'Temizleme Jeli', 
        description: 'Cildi kurutmadan nazikçe temizler.', 
        price: 110.00, 
        stock: 150, 
        status: ProductStatus.Active, 
        tags: ['Temizleyici', 'Günlük Bakım'],
        brand: 'CleanFace',
        sku: 'CF-CL-001',
        lotNumber: 'CF2025008',
        expirationDate: '2027-01-15',
        warehouseId: 'W003',
        location: 'C-1-001',
        category: 'Temizleyici',
        targetStock: 250,
        minStockLevel: 30,
        supplier: 'CleanFace Industries',
    },
];

export const mockStockMovements: StockMovement[] = [
    { id: 'SM001', productId: 'P001', date: '2024-07-28', type: StockMovementType.In, quantity: 50, reason: 'Yeni Mal Alımı', user: 'Deniz Kaya' },
    { id: 'SM002', productId: 'P001', date: '2024-07-29', type: StockMovementType.Out, quantity: 5, reason: 'Manuel Satış', user: 'Büşra Yılmaz' },
    { id: 'SM003', productId: 'P002', date: '2024-07-27', type: StockMovementType.In, quantity: 40, reason: 'Yeni Mal Alımı', user: 'Deniz Kaya' },
    { id: 'SM004', productId: 'P003', date: '2024-07-30', type: StockMovementType.Out, quantity: 2, reason: 'Hasarlı Ürün', user: 'Deniz Kaya' },
];

export const mockBayiler: Bayi[] = [
    { id: 'BAYI-001', name: 'Meltem Eczanesi', email: 'meltem.ecz@example.com', phone: '212-123-4567', bayiTipi: 'Eczane', vergiNo: '1234567890', bakiye: -15250.50, krediLimiti: 50000, adres: { line1: 'Atatürk Cad. No: 15', city: 'İstanbul', district: 'Kadıköy' }, contactPerson: 'Meltem Yılmaz', b2bPassword: '123' },
    { id: 'BAYI-002', name: 'Güven Ecza Deposu', email: 'info@guvenecza.com.tr', phone: '312-987-6543', bayiTipi: 'Ecza Deposu', vergiNo: '0987654321', bakiye: 2500.00, krediLimiti: 250000, adres: { line1: 'Sanayi Bulvarı No: 45', city: 'Ankara', district: 'Yenimahalle' }, contactPerson: 'Ahmet Güven', b2bPassword: '123' },
    { id: 'BAYI-003', name: 'Yaşam Polikliniği', email: 'muhasebe@yasampoliklinik.com', phone: '232-234-5678', bayiTipi: 'Sağlık Kuruluşu', vergiNo: '1122334455', bakiye: -5800.00, krediLimiti: 75000, adres: { line1: '1353 Sokak No: 12/A', city: 'İzmir', district: 'Konak' }, contactPerson: 'Fatma Kaya', b2bPassword: '123' },
    { id: 'BAYI-004', name: 'Şifa Eczanesi', email: 'sifa.ecz@example.com', phone: '224-345-6789', bayiTipi: 'Eczane', vergiNo: '6677889900', bakiye: 0, krediLimiti: 40000, adres: { line1: 'Fevzi Çakmak Mah. No:34', city: 'Bursa', district: 'Osmangazi' }, contactPerson: 'Hakan Çelik', b2bPassword: '123' },
];

export const mockCariHareketler: CariHareket[] = [
    { id: 'CH-001', bayiId: 'BAYI-001', date: '2024-07-28', description: 'INV-00120 Nolu Fatura', type: 'Borç', amount: 25000.50 },
    { id: 'CH-002', bayiId: 'BAYI-001', date: '2024-07-30', description: 'EFT/Havale', type: 'Tahsilat', amount: 9750.00 },
    { id: 'CH-003', bayiId: 'BAYI-002', date: '2024-07-25', description: 'INV-00119 Nolu Fatura', type: 'Borç', amount: 12500.00 },
    { id: 'CH-004', bayiId: 'BAYI-002', date: '2024-07-26', description: 'Nakit Ödeme', type: 'Tahsilat', amount: 15000.00 },
    { id: 'CH-005', bayiId: 'BAYI-003', date: '2024-07-29', description: 'INV-00122 Nolu Fatura', type: 'Borç', amount: 5800.00 },
];

export const mockOrders: Order[] = [
    { id: 'TR-1026', bayiId: 'BAYI-001', customerName: 'Meltem Yılmaz', customerEmail: 'meltem.ecz@example.com', date: new Date().toLocaleDateString('tr-CA'), total: 379.80, status: OrderStatus.Pending, items: [{ id: 'P001', name: 'Hyaluronic Acid Nemlendirici Serum', quantity: 2, price: 189.90 }], shippingAddress: 'Atatürk Cad. No: 15, Kadıköy/İstanbul', createdBy: 'Büşra Yılmaz' },
    { id: 'TR-1025', bayiId: 'BAYI-004', customerName: 'Hakan Çelik', customerEmail: 'sifa.ecz@example.com', date: '2024-07-28', total: 250.00, status: OrderStatus.Shipped, items: [{ id: 'P001', name: 'Mavi Yün Kazak', quantity: 1, price: 250 }], shippingAddress: 'Fevzi Çakmak Mah. No:34, Osmangazi/Bursa', createdBy: 'Satış Asistanı' },
    { id: 'TR-1024', bayiId: 'BAYI-002', customerName: 'Ahmet Güven', customerEmail: 'info@guvenecza.com.tr', date: '2024-07-27', total: 950.00, status: OrderStatus.Processing, items: [{ id: 'P002', name: 'Siyah Deri Ceket', quantity: 1, price: 950 }], shippingAddress: 'Sanayi Bulvarı No: 45, Yenimahalle/Ankara', createdBy: 'Büşra Yılmaz' },
    { id: 'TR-1023', bayiId: 'BAYI-003', customerName: 'Fatma Kaya', customerEmail: 'muhasebe@yasampoliklinik.com', date: '2024-07-26', total: 180.00, status: OrderStatus.Delivered, items: [{ id: 'P004', name: 'Beyaz Basic T-shirt', quantity: 2, price: 90 }], shippingAddress: '1353 Sokak No: 12/A, Konak/İzmir', createdBy: 'Satış Asistanı' },
    { id: 'TR-1021', bayiId: 'BAYI-001', customerName: 'Meltem Yılmaz', customerEmail: 'meltem.ecz@example.com', date: '2024-07-24', total: 310.00, status: OrderStatus.Delivered, items: [{ id: 'P003', name: 'Kot Pantolon', quantity: 1, price: 310 }], shippingAddress: 'Atatürk Cad. No: 15, Kadıköy/İstanbul', createdBy: 'Büşra Yılmaz' },
];

export const mockCampaigns: Campaign[] = [
    { id: 'C001', name: 'Yaz Koleksiyonu Lansmanı', platform: 'Instagram', status: 'Aktif', budget: 5000, spent: 2340, roi: 2.5, startDate: '2024-07-15', discountPercentage: 15 },
    { id: 'C002', name: 'Bahar İndirimleri', platform: 'Facebook', status: 'Tamamlandı', budget: 3000, spent: 3000, roi: 3.1, startDate: '2024-05-01', discountPercentage: 20 },
    { id: 'C003', name: 'TikTok Gençlik Festivali', platform: 'TikTok', status: 'Aktif', budget: 7500, spent: 1500, roi: 1.8, startDate: '2024-07-20', discountPercentage: 10 },
];

const today = new Date();
const getDate = (daysAgo: number) => new Date(today.getFullYear(), today.getMonth(), today.getDate() - daysAgo).toISOString();

export const mockMessages: Message[] = [
    { id: 1, sender: 'Ayşe Demir', customerId: 'CUST-001', source: MessageSource.Instagram, preview: 'Bu serum hala stokta var mı? Çok beğenmiştim...', fullText: 'Bu serum hala stokta var mı? Çok beğenmiştim, tekrar almak istiyorum 😍', timestamp: getDate(0), avatarUrl: 'https://randomuser.me/api/portraits/women/1.jpg', productId: 'P001', potential: 'Yüksek', tags: ['purchase', 'tekrar'], sentiment: 'Pozitif', responseTime: 15, assignee: 'Büşra Yılmaz', assigneeAvatar: 'https://randomuser.me/api/portraits/women/21.jpg', responseStatus: 'Yanıtlandı' },
    { id: 2, sender: 'Zeynep Yıldız', customerId: 'CUST-002', source: MessageSource.Instagram, preview: 'Bu videodaki ürünü denedim, muhteşem! Takipçilerime...', fullText: 'Bu videodaki ürünü denedim, muhteşem! Takipçilerime indirim kodu var mı? 🔥', timestamp: getDate(0), avatarUrl: 'https://randomuser.me/api/portraits/women/2.jpg', productId: 'P002', potential: 'Yüksek', tags: ['influencer', 'UGC', 'Pozitif Yorum'], sentiment: 'Pozitif', responseTime: 25, responseStatus: 'Bekliyor' },
    { id: 3, sender: 'Fatma Öztürk', customerId: 'CUST-003', source: MessageSource.Facebook, preview: 'Aldığım ürün hasarlı geldi, iade etmek istiyorum...', fullText: 'Aldığım ürün hasarlı geldi, iade etmek istiyorum. Çok hayal kırıklığı yaşadım 😞', timestamp: getDate(1), avatarUrl: 'https://randomuser.me/api/portraits/women/3.jpg', potential: 'Orta', tags: ['complaint', 'Acil', 'iade', 'Hasarlı Ürün'], sentiment: 'Negatif', responseTime: 8, assignee: 'Ahmet Çelik', assigneeAvatar: 'https://randomuser.me/api/portraits/men/3.jpg', responseStatus: 'Kapandı' },
    { id: 4, sender: 'Yeni Başlayan', customerId: 'CUST-004', source: MessageSource.WhatsApp, preview: 'Merhaba, cilt bakım ürünlerinizin fiyat listesi var mı?', fullText: 'Merhaba, cilt bakım ürünlerinizin fiyat listesi var mı? Yeni başlıyorum bu işe 😊', timestamp: getDate(1), avatarUrl: 'https://randomuser.me/api/portraits/men/4.jpg', potential: 'Orta', tags: ['$ price_inquiry', 'Yeni Müşteri', 'Fiyat Sorgusu', 'Başlangıç'], sentiment: 'Nötr', responseTime: 5, responseStatus: 'Bekliyor' },
    { id: 5, sender: 'Mehmet Kaya', customerId: 'CUST-005', source: MessageSource.Facebook, preview: 'Siparişim ne zaman kargolanır acaba?', fullText: 'Merhaba, TR-1025 numaralı siparişim ne zaman kargolanır acaba? Bilgi alabilir miyim?', timestamp: getDate(2), avatarUrl: 'https://randomuser.me/api/portraits/men/5.jpg', productId: undefined, potential: 'Düşük', tags: ['support', 'kargo'], sentiment: 'Nötr', responseTime: 45, assignee: 'Büşra Yılmaz', assigneeAvatar: 'https://randomuser.me/api/portraits/women/21.jpg', responseStatus: 'Kapandı' },
    { id: 6, sender: 'Elif Şahin', customerId: 'CUST-006', source: MessageSource.Instagram, preview: 'Retinol serumu hakkında bilgi alabilir miyim?', fullText: 'Retinol serumunuzu kullanmaya başlamak istiyorum ama cildim hassas. Uygun olur mu?', timestamp: getDate(2), avatarUrl: 'https://randomuser.me/api/portraits/women/6.jpg', productId: 'P003', potential: 'Orta', tags: ['inquiry', 'hassas cilt'], sentiment: 'Nötr', responseTime: 33, assignee: 'Büşra Yılmaz', assigneeAvatar: 'https://randomuser.me/api/portraits/women/21.jpg', responseStatus: 'Yanıtlandı' },
    { id: 7, sender: 'Can Bonomo', customerId: 'CUST-007', source: MessageSource.TikTok, preview: 'Bu ürün vegan mı?', fullText: 'Selam, Hyaluronic Acid serumunuz vegan sertifikalı mı?', timestamp: getDate(3), avatarUrl: 'https://randomuser.me/api/portraits/men/7.jpg', productId: 'P001', potential: 'Yüksek', tags: ['inquiry', 'vegan'], sentiment: 'Nötr', responseTime: 12, responseStatus: 'Bekliyor' },
    { id: 8, sender: 'Sude Naz', customerId: 'CUST-008', source: MessageSource.WhatsApp, preview: 'Kargom hala gelmedi...', fullText: 'İki gün önce sipariş verdim kargom hala gelmedi. Lütfen kontrol edin!', timestamp: getDate(3), avatarUrl: 'https://randomuser.me/api/portraits/women/8.jpg', potential: 'Orta', tags: ['complaint', 'kargo'], sentiment: 'Negatif', responseTime: 60, assignee: 'Ahmet Çelik', assigneeAvatar: 'https://randomuser.me/api/portraits/men/3.jpg', responseStatus: 'Yanıtlandı' },
    { id: 9, sender: 'Ahmet Yılmaz', customerId: 'CUST-009', source: MessageSource.Facebook, preview: 'Harika ürünler, teşekkürler!', fullText: 'Güneş kreminizden çok memnunum, cildimde hiç yağlılık hissi bırakmıyor. Teşekkürler!', timestamp: getDate(4), avatarUrl: 'https://randomuser.me/api/portraits/men/9.jpg', productId: 'P004', potential: 'Düşük', tags: ['compliment'], sentiment: 'Pozitif', responseTime: 18, assignee: 'Büşra Yılmaz', assigneeAvatar: 'https://randomuser.me/api/portraits/women/21.jpg', responseStatus: 'Kapandı' },
    { id: 10, sender: 'Gizem Aksoy', customerId: 'CUST-010', source: MessageSource.Instagram, preview: 'Toplu alım indirimi yapıyor musunuz?', fullText: 'Merhaba, güzellik salonum için toplu alım yapmak istiyorum. Bir indiriminiz oluyor mu?', timestamp: getDate(4), avatarUrl: 'https://randomuser.me/api/portraits/women/10.jpg', potential: 'Yüksek', tags: ['purchase', 'B2B'], sentiment: 'Nötr', responseTime: 22, responseStatus: 'Bekliyor' },
    { id: 11, sender: 'Bora Duran', customerId: 'CUST-011', source: MessageSource.Instagram, preview: 'Ürününüzü çok beğendim', fullText: 'Vitamin C serumunuz harika, cildime çok iyi geldi.', timestamp: getDate(5), avatarUrl: 'https://randomuser.me/api/portraits/men/11.jpg', productId: 'P002', potential: 'Düşük', tags: ['compliment'], sentiment: 'Pozitif', responseTime: 28, responseStatus: 'Bekliyor' },
    { id: 12, sender: 'Deniz Arda', customerId: 'CUST-012', source: MessageSource.Facebook, preview: 'Merhaba', fullText: 'Merhaba', timestamp: getDate(5), avatarUrl: 'https://randomuser.me/api/portraits/women/12.jpg', potential: 'Düşük', tags: ['greeting'], sentiment: 'Nötr', responseTime: 2, responseStatus: 'Yanıtlandı' },
    { id: 13, sender: 'Kemal Sunal', customerId: 'CUST-013', source: MessageSource.WhatsApp, preview: 'Siparişimi iptal etmek istiyorum.', fullText: 'Dün verdiğim siparişi iptal etmek istiyorum. Nasıl yapabilirim?', timestamp: getDate(6), avatarUrl: 'https://randomuser.me/api/portraits/men/13.jpg', potential: 'Orta', tags: ['support', 'iptal'], sentiment: 'Nötr', responseTime: 10, responseStatus: 'Bekliyor' },
    { id: 14, sender: 'Merve Boluğur', customerId: 'CUST-014', source: MessageSource.TikTok, preview: 'Bu akıma bayıldım!', fullText: 'Son videonuzdaki akıma bayıldım! Ürünü hemen deneyeceğim.', timestamp: getDate(6), avatarUrl: 'https://randomuser.me/api/portraits/women/14.jpg', productId: 'P005', potential: 'Yüksek', tags: ['purchase', 'tiktok'], sentiment: 'Pozitif', responseTime: 40, responseStatus: 'Bekliyor' },
    { id: 15, sender: 'Okan Bayülgen', customerId: 'CUST-015', source: MessageSource.Instagram, preview: 'Bu ürünün son kullanma tarihi nedir?', fullText: 'Sitenizde bulamadım, temizleme jelinin son kullanma tarihi nedir?', timestamp: getDate(6), avatarUrl: 'https://randomuser.me/api/portraits/men/15.jpg', productId: 'P005', potential: 'Orta', tags: ['inquiry'], sentiment: 'Nötr', responseTime: 35, responseStatus: 'Bekliyor' },
];

// FIX: Added mockCustomers data to resolve import errors in other components.
export const mockCustomers: Customer[] = [
    { 
        id: 'CUST-001', 
        name: 'Ayşe Demir', 
        email: 'ayse.demir@example.com', 
        phone: '532-111-2233',
        address: { line1: 'Gül Sokak No: 5', city: 'İstanbul', district: 'Beşiktaş' },
        totalSpent: 1250.75,
        lastOrder: '2024-07-20',
        tags: ['Sadık Müşteri', 'Serum']
    },
    { 
        id: 'CUST-002', 
        name: 'Zeynep Yıldız', 
        email: 'zeynep.yildiz@example.com', 
        phone: '542-222-3344',
        address: { line1: 'Lale Caddesi No: 12/A', city: 'Ankara', district: 'Çankaya' },
        totalSpent: 450.00,
        lastOrder: '2024-06-15',
        tags: ['Influencer']
    },
    { 
        id: 'CUST-003', 
        name: 'Fatma Öztürk', 
        email: 'fatma.ozturk@example.com', 
        phone: '555-333-4455',
        address: { line1: 'Menekşe Bulvarı No: 8', city: 'İzmir', district: 'Bornova' },
        totalSpent: 890.50,
        lastOrder: '2024-07-25',
        tags: ['Şikayet']
    },
    {
        id: 'CUST-004',
        name: 'Yeni Başlayan',
        email: 'yenib@example.com',
        phone: '505-123-4567',
        address: { line1: 'İsimsiz Sokak No: 1', city: 'Bursa', district: 'Nilüfer' },
        totalSpent: 0,
        lastOrder: '',
        tags: ['Yeni Müşteri']
    },
    { 
        id: 'CUST-005', 
        name: 'Mehmet Kaya', 
        email: 'mehmet.kaya@example.com', 
        phone: '533-456-7890',
        address: { line1: 'Meşe Sokak No: 10', city: 'Antalya', district: 'Muratpaşa' },
        totalSpent: 950.00,
        lastOrder: '2024-07-27',
        tags: []
    },
    { 
        id: 'CUST-006', 
        name: 'Elif Şahin', 
        email: 'elif.sahin@example.com', 
        phone: '544-567-8901',
        address: { line1: 'Çınar Caddesi No: 20', city: 'İstanbul', district: 'Kadıköy' },
        totalSpent: 325.00,
        lastOrder: '2024-07-26',
        tags: ['Hassas Cilt']
    },
    { 
        id: 'CUST-007', 
        name: 'Can Bonomo', 
        email: 'can.b@example.com', 
        phone: '531-111-2222',
        address: { line1: 'Rock Sokak No: 1', city: 'İstanbul', district: 'Cihangir' },
        totalSpent: 189.90,
        lastOrder: '2024-07-25',
        tags: ['Vegan']
    },
    { 
        id: 'CUST-008', 
        name: 'Sude Naz', 
        email: 'sude.n@example.com', 
        phone: '532-222-3333',
        address: { line1: 'Papatya Caddesi No: 42', city: 'Ankara', district: 'Kızılay' },
        totalSpent: 220.00,
        lastOrder: '2024-07-24',
        tags: ['Kargo Şikayeti']
    },
    { 
        id: 'CUST-009', 
        name: 'Ahmet Yılmaz', 
        email: 'ahmet.y@example.com', 
        phone: '533-333-4444',
        address: { line1: 'Manolya Sokak No: 5', city: 'İzmir', district: 'Karşıyaka' },
        totalSpent: 150.00,
        lastOrder: '2024-07-23',
        tags: []
    },
    { 
        id: 'CUST-010', 
        name: 'Gizem Aksoy', 
        email: 'gizem.a@example.com', 
        phone: '534-444-5555',
        address: { line1: 'Güzellik Salonu, İş Merkezi Kat:2', city: 'İstanbul', district: 'Şişli' },
        totalSpent: 2500.00,
        lastOrder: '2024-07-22',
        tags: ['B2B', 'Salon Sahibi']
    },
    { 
        id: 'CUST-011', 
        name: 'Bora Duran', 
        email: 'bora.d@example.com', 
        phone: '535-555-6666',
        address: { line1: 'Plak Sokak No: 3', city: 'İstanbul', district: 'Beyoğlu' },
        totalSpent: 245.50,
        lastOrder: '2024-07-21',
        tags: []
    },
    { 
        id: 'CUST-012', 
        name: 'Deniz Arda', 
        email: 'deniz.a@example.com', 
        phone: '536-666-7777',
        address: { line1: 'Sahil Yolu No: 100', city: 'İzmir', district: 'Çeşme' },
        totalSpent: 0,
        lastOrder: '',
        tags: []
    },
    { 
        id: 'CUST-013', 
        name: 'Kemal Sunal', 
        email: 'kemal.s@example.com', 
        phone: '537-777-8888',
        address: { line1: 'Yeşilçam Sokak No: 10', city: 'İstanbul', district: 'Taksim' },
        totalSpent: 500.00,
        lastOrder: '2024-07-20',
        tags: ['Eski Müşteri']
    },
    { 
        id: 'CUST-014', 
        name: 'Merve Boluğur', 
        email: 'merve.b@example.com', 
        phone: '538-888-9999',
        address: { line1: 'Moda Caddesi No: 5', city: 'İstanbul', district: 'Kadıköy' },
        totalSpent: 110.00,
        lastOrder: '2024-07-19',
        tags: ['TikTok']
    },
    { 
        id: 'CUST-015', 
        name: 'Okan Bayülgen', 
        email: 'okan.b@example.com', 
        phone: '539-999-0000',
        address: { line1: 'Medya Plaza Kat: 5', city: 'İstanbul', district: 'Levent' },
        totalSpent: 110.00,
        lastOrder: '2024-07-18',
        tags: []
    }
];


// FIX: Corrected mockSocialChannels and added more channels
export const mockSocialChannels: SocialChannel[] = [
    { id: 'sc-ig', name: 'Instagram', source: MessageSource.Instagram, messageCount: 2, enabled: true, color: '#E1306C' },
    { id: 'sc-fb', name: 'Facebook', source: MessageSource.Facebook, messageCount: 1, enabled: true, color: '#1877F2' },
    { id: 'sc-wa', name: 'WhatsApp', source: MessageSource.WhatsApp, messageCount: 1, enabled: true, color: '#25D366' },
    { id: 'sc-tt', name: 'TikTok', source: MessageSource.TikTok, messageCount: 0, enabled: true, color: '#000000' },
    { id: 'sc-tg', name: 'Telegram', source: MessageSource.Telegram, messageCount: 0, enabled: false, color: '#229ED9' },
];

export const mockEmployees: Employee[] = [
    { id: 'E001', name: 'Büşra Yılmaz', role: 'Müşteri Temsilcisi', status: 'Aktif', email: 'busra.yilmaz@example.com', phone: '532-123-4567' },
    { id: 'E002', name: 'Ahmet Çelik', role: 'Operasyon Yöneticisi', status: 'Aktif', email: 'ahmet.celik@example.com', phone: '542-987-6543' },
    { id: 'E003', name: 'Deniz Kaya', role: 'Depo Sorumlusu', status: 'İzinli', email: 'deniz.kaya@example.com', phone: '555-111-2222' },
];

export const mockLeaveRequests: LeaveRequest[] = [
    { id: 'LR001', employeeName: 'Deniz Kaya', type: 'Yıllık İzin', startDate: '2024-08-01', endDate: '2024-08-15', status: 'Onaylandı' },
    { id: 'LR002', employeeName: 'Büşra Yılmaz', type: 'Hastalık', startDate: '2024-07-29', endDate: '2024-07-30', status: 'Onaylandı' },
    { id: 'LR003', employeeName: 'Ahmet Çelik', type: 'Mazeret', startDate: '2024-08-05', endDate: '2024-08-05', status: 'Bekliyor' },
];

export const mockBonusRules: BonusRule[] = [
    { id: 'BR001', name: 'Aylık Ciro Primi', description: 'Aylık 100.000 TL ciro hedefini aşan personele %1.5 prim.', scope: 'Ciro', active: true },
    { id: 'BR002', name: 'Yeni Ürün Satış Primi', description: 'Yeni çıkan serum ürününden 50 adet satan personele 500 TL bonus.', scope: 'SKU Hedefi', active: true },
    { id: 'BR003', name: 'Yeni Bayi Kazanım Primi', description: 'Yeni bir ecza deposu bayisi kazandıran personele 1000 TL prim.', scope: 'Yeni Müşteri', active: false },
];

export const mockSuppliers: Supplier[] = [
    { id: 'SUP001', name: 'GlowTech Kozmetik A.Ş.', vergiNo: '4445556660', email: 'info@glowtech.com' },
    { id: 'SUP002', name: 'SkinLab International', vergiNo: '1112223330', email: 'contact@skinlab.int' },
    { id: 'SUP003', name: 'PureDerm Solutions', vergiNo: '7778889990', email: 'sales@purederm.com' },
];

export const mockInvoices: Invoice[] = [
    { id: 'INV-00120', invoiceType: 'Giden', bayiId: 'BAYI-001', customerName: 'Meltem Eczanesi', issueDate: '2024-07-28', dueDate: '2024-08-27', total: 25000.50, status: 'Gecikti', items: [{ productId: 'P001', productName: 'Hyaluronic Acid Nemlendirici Serum', quantity: 50, unitPrice: 189.90, total: 9495 }, { productId: 'P002', productName: 'Vitamin C Aydınlatıcı Serum', quantity: 63, unitPrice: 245.50, total: 15505.5 }] },
    { id: 'INV-00121', invoiceType: 'Gelen', customerName: 'GlowTech Kozmetik A.Ş.', issueDate: '2024-07-25', dueDate: '2024-08-24', total: 8500.00, status: 'Bekliyor', items: [{ productId: 'P001', productName: 'Hyaluronic Acid Nemlendirici Serum', quantity: 100, unitPrice: 85.00, total: 8500.00 }] },
    { id: 'INV-00122', invoiceType: 'Giden', bayiId: 'BAYI-003', customerName: 'Yaşam Polikliniği', issueDate: '2024-07-29', dueDate: '2024-08-28', total: 5800.00, status: 'Ödendi', items: [{ productId: 'P003', productName: 'Retinol 0.5% Yaşlanma Karşıtı Serum', quantity: 10, unitPrice: 325, total: 3250 }, { productId: 'P004', productName: 'Güneş Kremi SPF 50+', quantity: 17, unitPrice: 150, total: 2550 }] },
];

export const mockRoles: Role[] = [
    { id: 'R001', name: 'Yönetici', description: 'Tüm modüllere tam erişim.', permissions: ['view_dashboard', 'manage_orders', 'manage_products', 'manage_bayilik', 'view_analytics', 'manage_campaigns', 'manage_staff', 'manage_accounting', 'manage_settings'] },
    { id: 'R002', name: 'Satış Temsilcisi', description: 'Sipariş, CRM ve pazarlama modüllerine erişim.', permissions: ['view_dashboard', 'manage_orders', 'manage_bayilik', 'manage_campaigns'] },
    { id: 'R003', name: 'Depo Sorumlusu', description: 'Sadece ürün ve stok yönetimi modülüne erişim.', permissions: ['manage_products'] },
];

export const mockApiKeys: ApiKey[] = [
    { id: 'apikey_1', name: 'Trendyol Entegrasyonu', maskedKey: 'sk_...a1b2', createdAt: '2024-06-15', lastUsed: '2024-07-30', scopes: ['manage_products', 'manage_orders'] },
    { id: 'apikey_2', name: 'Muhasebe Raporlama Servisi', maskedKey: 'sk_...c3d4', createdAt: '2024-07-01', lastUsed: null, scopes: ['view_analytics', 'manage_accounting'] },
];

export const mockCohortData: CohortData[] = [
    { cohort: '2024-06-03', newUsers: 150, retention: [100, 55, 42, 35, 28, 22, 18, 15] },
    { cohort: '2024-06-10', newUsers: 180, retention: [100, 62, 51, 40, 33, 28, 24, null] },
    { cohort: '2024-06-17', newUsers: 210, retention: [100, 58, 48, 38, 31, 25, null, null] },
    { cohort: '2024-06-24', newUsers: 195, retention: [100, 65, 53, 42, 35, null, null, null] },
    { cohort: '2024-07-01', newUsers: 250, retention: [100, 68, 55, 45, null, null, null, null] },
    { cohort: '2024-07-08', newUsers: 230, retention: [100, 71, 60, null, null, null, null, null] },
    { cohort: '2024-07-15', newUsers: 280, retention: [100, 75, null, null, null, null, null, null] },
    { cohort: '2024-07-22', newUsers: 310, retention: [100, null, null, null, null, null, null, null] },
];

export const mockDailyRevenue: DailyData[] = Array.from({ length: 30 }).map((_, i) => {
    const date = new Date();
    date.setDate(date.getDate() - (29 - i));
    const revenue = 3000 + Math.sin(i / 3) * 1000 + Math.random() * 800;
    return {
        date: date.toLocaleDateString('tr-CA', { month: 'short', day: 'numeric' }),
        revenue: parseFloat(revenue.toFixed(2)),
        profit: parseFloat((revenue * (0.3 + Math.random() * 0.1)).toFixed(2)),
    };
});

export const mockMarketingAssets: MarketingAsset[] = [
    { id: 'MA-1', title: 'Yeni C Vitamini Serumu Lansman Videosu', type: 'Video', platform: 'Instagram', status: MarketingAssetStatus.InProgress, imageUrl: 'https://images.unsplash.com/photo-1620916566398-39f168a27e27?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=870&q=80', content: "Ürün odaklı, enerjik bir Reels videosu hazırlanıyor.", assignee: 'Ayşe Demir', assigneeAvatar: 'https://randomuser.me/api/portraits/women/1.jpg' },
    { id: 'MA-2', title: 'Yaz İndirimi Kampanya Görseli', type: 'Görsel', platform: 'Facebook', status: MarketingAssetStatus.ReadyToUse, imageUrl: 'https://images.unsplash.com/photo-1579065560486-4238c0843508?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=870&q=80', content: 'Tüm ürünlerde %20 indirim görseli.' },
    { id: 'MA-3', title: 'TikTok "Cildini Yenile" Akımı Fikri', type: 'Video', platform: 'TikTok', status: MarketingAssetStatus.Idea, content: 'Popüler bir ses ile önce/sonra konseptli bir akım başlatılabilir.' },
    { id: 'MA-4', title: 'Hassas Ciltler için Retinol Kullanımı Blog Yazısı', type: 'Metin', platform: 'Genel', status: MarketingAssetStatus.AwaitingApproval, content: "Retinolün hassas ciltlerde nasıl güvenle kullanılacağını anlatan SEO odaklı bir yazı.", assignee: 'Mehmet Kaya', assigneeAvatar: 'https://randomuser.me/api/portraits/men/5.jpg' },
];

export const mockWorkflows: Workflow[] = [
    { id: 'WF-1', name: 'Yeni B2B Sipariş Bildirimi', description: 'Yeni bir B2B siparişi geldiğinde, operasyon ekibine Slack üzerinden bildirim gönderir.', triggerType: 'new_order_b2b', actionType: 'send_slack', enabled: true, runCountLast30Days: 42 },
    { id: 'WF-2', name: 'Düşük Stok Uyarısı', description: 'Bir ürünün stoğu 10 adetin altına düştüğünde, satın alma departmanına e-posta gönderir.', triggerType: 'low_stock', actionType: 'send_email', enabled: true, runCountLast30Days: 8 },
    { id: 'WF-3', name: 'Yeni Bayi Karşılama', description: 'Yeni bir bayi sisteme eklendiğinde, bayi için görevler oluşturur ve hoş geldin e-postası gönderir.', triggerType: 'new_bayi', actionType: 'create_task', enabled: false, runCountLast30Days: 3 },
];

export const mockMarketplacePlatforms: MarketplacePlatform[] = [
    { id: 'trendyol', name: 'Trendyol', logoUrl: 'https://img.icons8.com/color/48/trendyol.png', color: 'orange-500' },
    { id: 'hepsiburada', name: 'Hepsiburada', logoUrl: 'https://img.icons8.com/?size=48&id=t4rI52N3l119&format=png', color: 'blue-600' },
    { id: 'amazon', name: 'Amazon US', logoUrl: 'https://img.icons8.com/color/48/amazon.png', color: 'yellow-500' },
];

export const mockMarketplaceData: MarketplaceData[] = [
    { platform: mockMarketplacePlatforms[0], totalSales: 45200, adSpend: 3500, balance: 12800, newOrders: 152 },
    { platform: mockMarketplacePlatforms[1], totalSales: 28600, adSpend: 2200, balance: 8500, newOrders: 98 },
    { platform: mockMarketplacePlatforms[2], totalSales: 15300, adSpend: 4000, balance: 2100, newOrders: 45 },
];

export const mockMarketplaceListings: MarketplaceListing[] = [
    { id: 'ML-1', platformId: 'trendyol', productSku: 'DRM-HA-001', title: 'GlowTech Nemlendirici Serum', price: 199.99, stock: 25, platformStatus: 'Aktif' },
    { id: 'ML-2', platformId: 'trendyol', productSku: 'DRM-VC-002', title: 'SkinLab Aydınlatıcı C Vitamini Serumu', price: 259.90, stock: 18, platformStatus: 'Aktif' },
    { id: 'ML-3', platformId: 'hepsiburada', productSku: 'DRM-HA-001', title: 'Hyaluronic Acid Serum', price: 195.00, stock: 10, platformStatus: 'Aktif' },
    { id: 'ML-4', platformId: 'amazon', productSku: 'DRM-RT-003', title: 'PureDerm Retinol 0.5% Anti-Aging Serum', price: 25.00, stock: 5, platformStatus: 'Pasif' },
];

export const mockMarketplaceReviews: MarketplaceReview[] = [
    { id: 'MR-1', platformId: 'trendyol', listingId: 'ML-1', customerName: 'Ayşe Y.', rating: 5, title: 'Harika bir ürün!', text: 'Cildimi yumuşacık yaptı, çok memnunum.', date: '2024-07-28' },
    { id: 'MR-2', platformId: 'trendyol', listingId: 'ML-2', customerName: 'Fatma K.', rating: 4, title: 'Beğendim', text: 'Lekelerimde biraz açılma oldu, kullanmaya devam edeceğim.', date: '2024-07-25' },
    { id: 'MR-3', platformId: 'hepsiburada', listingId: 'ML-3', customerName: 'Mehmet B.', rating: 2, title: 'Kargo çok geç geldi', text: 'Ürün güzel ama kargo 1 haftada anca geldi.', date: '2024-07-22' },
];
