import { Module } from '../types';
import { 
    CRMIcon,
    SiparisIcon,
    UrunIcon,
    FinansIcon,
    WorkflowIcon,
    RaporlarIcon,
    KampanyaIcon,
    YardimIcon,
    AyarlarIcon,
    SagrimIcon,
    YeniIcon,
    TelefonIcon,
    MesajIcon,
    KlasorIcon,
    DockCRMIcon,
    DockPazaryeriIcon,
    DockFinansIcon,
    DockYeniIcon,
    UserGroupIcon,
    PackageIcon,
    ProductsIcon,
    CalculatorIcon,
    BoltIcon,
    ChartPieIcon,
    MegaphoneIcon,
    UserCircleIcon,
    CogIcon,
    SparklesIcon,
    DocumentChartBarIcon,
} from '../components/common/Icons';

// New design-based navigation structure matching the image
export const navigationData: Module[] = [
     { 
        page: 'bayilik', 
        label: 'CRM', 
        icon: CRMIcon, 
        sidebarIcon: UserGroupIcon,
        description: 'Müşteri ilişkileri yönetimi',
        category: 'Müşteri' 
    },
    { 
        page: 'orders', 
        label: 'Sipariş & Omnikanal', 
        icon: SiparisIcon, 
        sidebarIcon: PackageIcon,
        description: 'Tüm kanallardan gelen siparişleri yönetin.',
        category: 'Satış ve Pazarlama' 
    },
    { 
        page: 'products', 
        label: 'Ürün & Stok', 
        icon: UrunIcon, 
        sidebarIcon: ProductsIcon,
        description: 'Envanter, stok ve depo yönetimi.',
        category: 'Tedarik Zinciri' 
    },
    { 
        page: 'muhasebe', 
        label: 'Finans & Prim', 
        icon: FinansIcon, 
        sidebarIcon: CalculatorIcon,
        description: 'Finansal operasyonlar ve personel primleri.',
        category: 'Sistem & Finans' 
    },
    {
        page: 'workflow',
        label: 'Workflow',
        icon: WorkflowIcon,
        sidebarIcon: BoltIcon,
        description: 'İş akışlarınızı otomatize edin.',
        category: 'Sistem & Finans'
    },
    { 
        page: 'analytics', 
        label: 'Raporlar', 
        icon: RaporlarIcon, 
        sidebarIcon: ChartPieIcon,
        description: 'Detaylı analizler ve iş zekası.',
        category: 'Raporlama ve Analiz' 
    },
    { 
        page: 'campaigns', 
        label: 'Kampanya', 
        icon: KampanyaIcon, 
        sidebarIcon: MegaphoneIcon,
        description: 'Pazarlama kampanyalarınızı yönetin.',
        category: 'Satış ve Pazarlama' 
    },
    { 
        page: 'yardim', 
        label: 'Yardım', 
        icon: YardimIcon, 
        sidebarIcon: UserCircleIcon,
        description: 'Yardım merkezi ve destek.',
        category: 'Diğer'
    },
    { 
        page: 'ayarlar', 
        label: 'Ayarlar', 
        icon: AyarlarIcon, 
        sidebarIcon: CogIcon,
        description: 'Sistem ayarları ve entegrasyonlar.',
        category: 'Sistem & Finans'
    },
    { 
        page: 'sagrim', 
        label: 'Sagrim', 
        icon: SagrimIcon, 
        sidebarIcon: SparklesIcon,
        description: 'Özelleştirilmiş modül.',
        category: 'Diğer'
    },
    { 
        page: 'yeni', 
        label: 'Yeni', 
        icon: YeniIcon, 
        sidebarIcon: DocumentChartBarIcon,
        description: 'Yeni bir öge ekleyin.',
        category: 'Diğer'
    },
];

// Dock navigation updated to match the image exactly
export const dockNavigationData = [
    { page: 'dashboard', label: 'Telefon', icon: TelefonIcon }, // Placeholder page
    { page: 'socialmedia', label: 'Mesaj', icon: MesajIcon },
    { page: 'campaigns', label: 'Pazarlama', icon: KlasorIcon }, // Marketing folder
    { page: 'bayilik', label: 'CRM', icon: DockCRMIcon }, // Using Kampanya icon as per image
    { page: 'marketplace', label: 'Pazaryeri', icon: DockPazaryeriIcon }, // Using Raporlar icon as per image
    { page: 'muhasebe', label: 'Finans', icon: DockFinansIcon },
    { page: 'yeni', label: 'Yeni', icon: DockYeniIcon },
];