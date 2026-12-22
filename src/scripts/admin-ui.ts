import {
  createIcons,
  LayoutDashboard,
  ReceiptText,
  Tags,
  Users,
  Settings,
  Wallet,
  ExternalLink,
  Search,
  Menu,
  X,
  ChevronDown,
  LogOut,
  UserRound,
  LifeBuoy,
  ArrowUpRight,
  Check,
  ArrowDownLeft,
  UsersRound,
  TrendingUp,
  Download,
  ArrowRight,
  Utensils,
  Car,
  ShoppingBag,
  Zap,
  Banknote,
  Tag,
  HeartPulse,
  GraduationCap,
  Gift,
  Landmark,
  Target,
  Plus,
  Pencil,
  Trash2,
  Power,
  ShieldCheck,
  UserCheck,
  UserPlus,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  Smartphone,
  Inbox,
  Building2,
  BellRing,
  Save,
  LockKeyhole,
  Server,
} from 'lucide';

const iconSet = {
  LayoutDashboard,
  ReceiptText,
  Tags,
  Users,
  Settings,
  Wallet,
  ExternalLink,
  Search,
  Menu,
  X,
  ChevronDown,
  LogOut,
  UserRound,
  LifeBuoy,
  ArrowUpRight,
  Check,
  ArrowDownLeft,
  UsersRound,
  TrendingUp,
  Download,
  ArrowRight,
  Utensils,
  Car,
  ShoppingBag,
  Zap,
  Banknote,
  Tag,
  HeartPulse,
  GraduationCap,
  Gift,
  Landmark,
  Target,
  Plus,
  Pencil,
  Trash2,
  Power,
  ShieldCheck,
  UserCheck,
  UserPlus,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  Smartphone,
  Inbox,
  Building2,
  BellRing,
  Save,
  LockKeyhole,
  Server,
};

/** Render ulang semua placeholder <i data-lucide="..."> di halaman. */
export function refreshIcons() {
  createIcons({ icons: iconSet });
}

/** Tampilkan toast admin di kanan bawah. */
let toastTimer: number | undefined;
export function showToast(message: string) {
  const toast = document.getElementById('admin-toast');
  const label = document.getElementById('admin-toast-message');
  if (!toast || !label) return;
  label.textContent = message;
  toast.classList.add('is-visible');
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove('is-visible'), 2600);
}

/** Buka modal berdasarkan id elemen. */
export function openAdminModal(id: string) {
  const modal = document.getElementById(id);
  if (!modal) return;
  modal.classList.remove('hidden');
  modal.classList.add('flex');
  document.body.classList.add('overflow-hidden');
  const focusable = modal.querySelector<HTMLElement>(
    '[data-autofocus], input:not([type="hidden"]), select, textarea',
  );
  window.setTimeout(() => focusable?.focus(), 80);
}

/** Tutup modal (elemen root dengan class admin-modal-root). */
export function closeAdminModal(modal: HTMLElement | null) {
  if (!modal) return;
  modal.classList.add('hidden');
  modal.classList.remove('flex');
  document.body.classList.remove('overflow-hidden');
}

/** Tutup semua modal yang sedang terbuka. */
export function closeAllAdminModals() {
  document.querySelectorAll<HTMLElement>('.admin-modal-root:not(.hidden)').forEach((modal) => {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
  });
  document.body.classList.remove('overflow-hidden');
}

export function initAdminUI() {
  refreshIcons();

  // ===== Sidebar (drawer di bawah 1024px) =====
  const sidebar = document.getElementById('admin-sidebar');
  const overlay = document.getElementById('admin-sidebar-overlay');

  const setSidebar = (open: boolean) => {
    sidebar?.classList.toggle('is-open', open);
    overlay?.classList.toggle('is-open', open);
    document.body.classList.toggle('overflow-hidden', open);
  };

  document.getElementById('admin-sidebar-toggle')?.addEventListener('click', () => setSidebar(true));
  document.getElementById('admin-sidebar-close')?.addEventListener('click', () => setSidebar(false));
  overlay?.addEventListener('click', () => setSidebar(false));
  sidebar?.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => setSidebar(false)));
  window.addEventListener('resize', () => {
    if (window.innerWidth >= 1024) setSidebar(false);
  });

  // ===== Dropdown profil =====
  const profileTrigger = document.getElementById('profile-trigger');
  const profileDropdown = document.getElementById('profile-dropdown');

  const closeProfile = () => {
    profileDropdown?.classList.add('hidden');
    profileTrigger?.setAttribute('aria-expanded', 'false');
  };

  profileTrigger?.addEventListener('click', (event) => {
    event.stopPropagation();
    const willOpen = profileDropdown?.classList.contains('hidden') ?? false;
    profileDropdown?.classList.toggle('hidden', !willOpen);
    profileTrigger.setAttribute('aria-expanded', String(willOpen));
  });

  document.addEventListener('click', (event) => {
    if (profileDropdown && !profileDropdown.contains(event.target as Node)) closeProfile();
  });

  // ===== Pencarian topbar (Enter -> halaman data) =====
  const search = document.getElementById('admin-search') as HTMLInputElement | null;
  search?.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' && search.value.trim()) {
      window.location.href = `/data?q=${encodeURIComponent(search.value.trim())}`;
    }
  });

  // ===== Modal generik =====
  document.querySelectorAll<HTMLElement>('[data-admin-modal]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const id = trigger.dataset.adminModal;
      if (id) openAdminModal(id);
    });
  });

  document.querySelectorAll<HTMLElement>('[data-close-admin-modal]').forEach((closer) => {
    closer.addEventListener('click', () => {
      closeAdminModal(closer.closest<HTMLElement>('.admin-modal-root'));
    });
  });

  // ===== Keyboard shortcuts =====
  document.addEventListener('keydown', (event) => {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      search?.focus();
      search?.select();
    }
    if (event.key === 'Escape') {
      closeProfile();
      closeAllAdminModals();
      if (window.innerWidth < 1024) setSidebar(false);
      if (document.activeElement === search) search?.blur();
    }
  });
}
