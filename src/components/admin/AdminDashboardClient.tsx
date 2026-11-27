"use client";

import React, { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Package,
  FolderTree,
  PhoneCall,
  Globe,
  Shield,
  LogOut,
  Plus,
  Search,
  Pencil,
  Trash2,
  ExternalLink,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Menu,
  X,
  Star,
  Mail,
  Eye,
} from "lucide-react";
import type {
  PublicCategory,
  PublicProduct,
  PublicWebsiteSettings,
} from "@/lib/data-service";
import { ProductEditorModal } from "./ProductEditorModal";
import { CustomSelect } from "@/components/ui/CustomSelect";

type AdminTab =
  | "overview"
  | "enquiries"
  | "products"
  | "categories"
  | "contact"
  | "website"
  | "account";

interface AdminUserInfo {
  id: string;
  email: string;
  username: string;
  name: string;
}

interface StatsInfo {
  totalProducts: number;
  publishedProducts: number;
  draftProducts: number;
  totalCategories: number;
  totalEnquiries: number;
}

interface EnquiryItem {
  id: string;
  referenceId: string;
  kind: string;
  name: string;
  companyName: string | null;
  phone: string;
  email: string;
  enquiryType: string | null;
  productInterest: string | null;
  city: string | null;
  state: string | null;
  businessType: string | null;
  message: string;
  status: "NEW" | "CONTACTED" | "IN_PROGRESS" | "RESOLVED";
  customerEmailStatus: string;
  customerEmailError: string | null;
  adminEmailStatus: string;
  adminEmailError: string | null;
  createdAt: string;
  updatedAt: string;
}

interface AdminDashboardClientProps {
  user: AdminUserInfo;
  csrfToken: string;
  initialProducts: PublicProduct[];
  initialCategories: PublicCategory[];
  initialStats: StatsInfo;
  initialSettings: PublicWebsiteSettings;
  initialEnquiries: EnquiryItem[];
  initialNewEnquiriesCount?: number;
}

const ITEMS_PER_PAGE = 8;

export function AdminDashboardClient({
  user: initialUser,
  csrfToken,
  initialProducts,
  initialCategories,
  initialStats,
  initialSettings,
  initialEnquiries,
  initialNewEnquiriesCount = 0,
}: AdminDashboardClientProps) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<AdminTab>("overview");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [enquiries, setEnquiries] = useState<EnquiryItem[]>(initialEnquiries);
  const [enquirySearch, setEnquirySearch] = useState("");
  const [enquiryTypeFilter, setEnquiryTypeFilter] = useState("ALL");
  const [enquiryDateFilter, setEnquiryDateFilter] = useState("ALL");
  const [selectedEnquiry, setSelectedEnquiry] = useState<EnquiryItem | null>(
    null
  );
  const [updatingEnquiryId, setUpdatingEnquiryId] = useState<string | null>(
    null
  );
  const [deletingEnquiryId, setDeletingEnquiryId] = useState<string | null>(
    null
  );

  const newEnquiriesCount = useMemo(
    () =>
      enquiries.length > 0
        ? enquiries.filter((e) => e.status === "NEW").length
        : initialNewEnquiriesCount,
    [enquiries, initialNewEnquiriesCount]
  );

  const [mountTime] = useState(() => Date.now());

  const filteredEnquiries = useMemo(() => {
    const q = enquirySearch.trim().toLowerCase();
    return enquiries.filter((e) => {
      if (q) {
        const hay = `${e.name} ${e.email} ${e.phone} ${e.referenceId} ${e.companyName || ""}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      if (enquiryTypeFilter !== "ALL") {
        if (enquiryTypeFilter === "distributor" && e.kind !== "distributor")
          return false;
        if (
          enquiryTypeFilter !== "distributor" &&
          e.enquiryType !== enquiryTypeFilter &&
          e.kind !== enquiryTypeFilter
        )
          return false;
      }
      if (enquiryDateFilter !== "ALL") {
        const ageDays = (mountTime - new Date(e.createdAt).getTime()) / 86400000;
        if (enquiryDateFilter === "TODAY" && ageDays > 1) return false;
        if (enquiryDateFilter === "7D" && ageDays > 7) return false;
        if (enquiryDateFilter === "30D" && ageDays > 30) return false;
      }
      return true;
    });
  }, [enquiries, enquirySearch, enquiryTypeFilter, enquiryDateFilter, mountTime]);

  const handleUpdateEnquiryStatus = async (
    id: string,
    status: EnquiryItem["status"]
  ) => {
    setUpdatingEnquiryId(id);
    try {
      const res = await fetch(`/api/admin/enquiries/${id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          "x-csrf-token": csrfToken,
        },
        body: JSON.stringify({ status }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        throw new Error(data.error || "Failed to update status.");
      }
      setEnquiries((prev) =>
        prev.map((item) => (item.id === id ? { ...item, status } : item))
      );
      if (selectedEnquiry?.id === id) {
        setSelectedEnquiry({ ...selectedEnquiry, status });
      }
    } catch (err) {
      alert(err instanceof Error ? err.message : "Failed to update status.");
    } finally {
      setUpdatingEnquiryId(null);
    }
  };

  const handleDeleteEnquiry = async (id: string) => {
    if (!confirm("Delete this enquiry permanently? This cannot be undone.")) {
      return;
    }
    setDeletingEnquiryId(id);
    try {
      const res = await fetch(`/api/admin/enquiries/${id}`, {
        method: "DELETE",
        headers: {
          "x-csrf-token": csrfToken,
        },
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        throw new Error(data.error || "Failed to delete enquiry.");
      }
      setEnquiries((prev) => prev.filter((item) => item.id !== id));
      if (selectedEnquiry?.id === id) {
        setSelectedEnquiry(null);
      }
    } catch (err) {
      alert(err instanceof Error ? err.message : "Failed to delete enquiry.");
    } finally {
      setDeletingEnquiryId(null);
    }
  };

  const [user, setUser] = useState<AdminUserInfo>(initialUser);
  const [products, setProducts] = useState<PublicProduct[]>(initialProducts);
  const [categories, setCategories] =
    useState<PublicCategory[]>(initialCategories);
  const [stats, setStats] = useState<StatsInfo>(initialStats);
  const [settings, setSettings] =
    useState<PublicWebsiteSettings>(initialSettings);

  // Notifications
  const [toast, setToast] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const notify = (type: "success" | "error", text: string) => {
    setToast({ type, text });
    setTimeout(() => setToast(null), 5000);
  };

  // Products filters & pagination
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState<"all" | "PUBLISHED" | "DRAFT">(
    "all"
  );
  const [page, setPage] = useState(1);

  // Modals
  const [editorOpen, setEditorOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<PublicProduct | null>(
    null
  );
  const [deleteTarget, setDeleteTarget] = useState<PublicProduct | null>(null);
  const [deleting, setDeleting] = useState(false);

  // Categories form
  const [newCategoryName, setNewCategoryName] = useState("");
  const [newCategoryShort, setNewCategoryShort] = useState("");
  const [newCategoryDesc, setNewCategoryDesc] = useState("");
  const [savingCategory, setSavingCategory] = useState(false);

  // Settings saving
  const [savingSettings, setSavingSettings] = useState(false);

  // Account form
  const [accName, setAccName] = useState(initialUser.name);
  const [accEmail, setAccEmail] = useState(initialUser.email);
  const [accUsername, setAccUsername] = useState(initialUser.username);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [savingAccount, setSavingAccount] = useState(false);

  const [loggingOut, setLoggingOut] = useState(false);

  const refreshAdminData = async () => {
    const res = await fetch("/api/admin/products");
    if (res.ok) {
      const data = await res.json();
      setProducts(data.products);
      setCategories(data.categories);
      setStats(data.stats);
    }
    router.refresh();
  };

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return products.filter((p) => {
      if (categoryFilter !== "all" && p.category !== categoryFilter) return false;
      if (statusFilter !== "all" && p.status !== statusFilter) return false;
      if (q) {
        return (
          p.name.toLowerCase().includes(q) ||
          p.slug.toLowerCase().includes(q) ||
          p.categoryName.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [products, searchQuery, categoryFilter, statusFilter]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredProducts.length / ITEMS_PER_PAGE)
  );
  const currentPage = Math.min(page, totalPages);
  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const handleDeleteProduct = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      const res = await fetch(`/api/admin/products/${deleteTarget.id}`, {
        method: "DELETE",
        headers: { "x-csrf-token": csrfToken },
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        notify("error", data.error || "Failed to delete product.");
      } else {
        notify("success", `Deleted "${deleteTarget.name}" successfully.`);
        setDeleteTarget(null);
        await refreshAdminData();
      }
    } catch {
      notify("error", "Network error deleting product.");
    } finally {
      setDeleting(false);
    }
  };

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingSettings(true);
    try {
      const res = await fetch("/api/admin/settings", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "x-csrf-token": csrfToken,
        },
        body: JSON.stringify(settings),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        notify("error", data.error || "Failed to save settings.");
      } else {
        setSettings(data.settings);
        notify(
          "success",
          "Website & contact settings updated across the live site."
        );
        router.refresh();
      }
    } catch {
      notify("error", "Network error saving settings.");
    } finally {
      setSavingSettings(false);
    }
  };

  const handleCreateCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingCategory(true);
    try {
      const res = await fetch("/api/admin/categories", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-csrf-token": csrfToken,
        },
        body: JSON.stringify({
          name: newCategoryName,
          shortLabel: newCategoryShort || newCategoryName,
          description: newCategoryDesc,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        notify("error", data.error || "Failed to create category.");
      } else {
        setNewCategoryName("");
        setNewCategoryShort("");
        setNewCategoryDesc("");
        notify("success", `Category "${data.category.name}" created.`);
        await refreshAdminData();
      }
    } catch {
      notify("error", "Network error creating category.");
    } finally {
      setSavingCategory(false);
    }
  };

  const handleDeleteCategory = async (cat: PublicCategory) => {
    try {
      const res = await fetch(`/api/admin/categories?id=${cat.id}`, {
        method: "DELETE",
        headers: { "x-csrf-token": csrfToken },
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        notify("error", data.error || "Unable to delete category.");
      } else {
        notify("success", `Category "${cat.name}" deleted.`);
        await refreshAdminData();
      }
    } catch {
      notify("error", "Network error deleting category.");
    }
  };

  const handleSaveAccount = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingAccount(true);
    try {
      const res = await fetch("/api/admin/account", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          "x-csrf-token": csrfToken,
        },
        body: JSON.stringify({
          name: accName,
          email: accEmail,
          username: accUsername,
          currentPassword,
          newPassword,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        notify("error", data.error || "Failed to update account.");
      } else {
        setUser(data.user);
        setCurrentPassword("");
        setNewPassword("");
        notify("success", "Admin account details updated.");
      }
    } catch {
      notify("error", "Network error updating account.");
    } finally {
      setSavingAccount(false);
    }
  };

  const handleLogout = async () => {
    setLoggingOut(true);
    try {
      await fetch("/api/admin/logout", {
        method: "POST",
        headers: { "x-csrf-token": csrfToken },
      });
      router.refresh();
    } finally {
      setLoggingOut(false);
    }
  };

  const navItems: {
    id: AdminTab;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    { id: "overview", label: "Overview", icon: LayoutDashboard },
    {
      id: "enquiries",
      label:
        newEnquiriesCount > 0 ? `Enquiries (${newEnquiriesCount})` : "Enquiries",
      icon: Mail,
    },
    { id: "products", label: "Products", icon: Package },
    { id: "categories", label: "Categories", icon: FolderTree },
    { id: "contact", label: "Contact Settings", icon: PhoneCall },
    { id: "website", label: "Website Settings", icon: Globe },
    { id: "account", label: "Account / Security", icon: Shield },
  ];

  const inputClass =
    "w-full rounded-[7px] border border-[#BAC8BA] bg-white px-3.5 py-2.5 text-[14.5px] text-[#18231D] focus:border-[#36945D] focus:outline-none";

  return (
    <div className="min-h-screen bg-[#F5F7F0] flex flex-col lg:flex-row">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:w-64 lg:flex-col lg:fixed lg:inset-y-0 bg-[#0D2C20] text-[#F2F7F3] border-r border-[#174B35]">
        <div className="flex items-center gap-3 px-6 py-5 border-b border-[#1D4E39]">
          <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-[7px] border border-[#D9AE55]/70 bg-white p-0.5">
            <Image
              src="/images/authgrow-logo.jpg"
              alt="Authgrow Herbals Logo"
              fill
              sizes="40px"
              className="object-contain"
            />
          </div>
          <div className="min-w-0">
            <p className="font-[family-name:var(--font-manrope)] text-[15px] font-extrabold text-white truncate">
              AUTHGROW ADMIN
            </p>
            <p className="text-[11px] font-medium text-[#A8C3A9] truncate">
              {user.email}
            </p>
          </div>
        </div>

        <nav className="flex-1 px-3 py-5 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`flex w-full items-center gap-3 rounded-[8px] px-3.5 py-2.5 text-[14px] font-semibold transition-colors ${
                  active
                    ? "bg-[#36945D] text-white"
                    : "text-[#DDE8DF] hover:bg-[#174B35] hover:text-white"
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-[#1D4E39] space-y-2">
          <Link
            href="/"
            target="_blank"
            className="flex w-full items-center justify-center gap-2 rounded-[7px] border border-[#2B664B] bg-[#123D2B] px-3 py-2 text-[13px] font-semibold text-[#E8F1EB] hover:border-[#E8B94F]"
          >
            View Live Website
            <ExternalLink className="h-3.5 w-3.5" />
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            disabled={loggingOut}
            className="flex w-full items-center justify-center gap-2 rounded-[7px] bg-[#C94C4C]/15 px-3 py-2 text-[13px] font-bold text-[#F9D0D0] hover:bg-[#C94C4C] hover:text-white transition-colors"
          >
            <LogOut className="h-4 w-4" />
            {loggingOut ? "Signing Out..." : "Logout"}
          </button>
        </div>
      </aside>

      {/* Mobile Top Bar */}
      <header className="lg:hidden sticky top-0 z-40 flex items-center justify-between bg-[#0D2C20] text-white px-4 py-3 border-b border-[#174B35]">
        <div className="flex items-center gap-2.5">
          <div className="relative h-9 w-9 overflow-hidden rounded-[6px] bg-white p-0.5">
            <Image
              src="/images/authgrow-logo.jpg"
              alt="Logo"
              fill
              sizes="36px"
              className="object-contain"
            />
          </div>
          <span className="font-[family-name:var(--font-manrope)] text-[15px] font-extrabold">
            Authgrow Admin
          </span>
        </div>
        <button
          type="button"
          onClick={() => setMobileMenuOpen((p) => !p)}
          aria-label="Toggle dashboard navigation"
          className="rounded-[7px] border border-[#2B664B] p-2"
        >
          {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </header>

      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#123D2B] text-white px-4 py-3 space-y-1 border-b border-[#2B664B]">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setActiveTab(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`flex w-full items-center gap-3 rounded-[7px] px-3 py-2.5 text-[14px] font-semibold ${
                  activeTab === item.id ? "bg-[#36945D]" : ""
                }`}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </button>
            );
          })}
          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center gap-3 rounded-[7px] px-3 py-2.5 text-[14px] font-bold text-[#F9D0D0]"
          >
            <LogOut className="h-4 w-4" />
            Logout
          </button>
        </div>
      )}

      {/* Main Content Area */}
      <main className="flex-1 lg:pl-64 p-4 sm:p-8 max-w-[1440px]">
        {/* Global Notification Toast */}
        {toast && (
          <div
            role="status"
            className={`mb-6 flex items-center gap-3 rounded-[10px] border p-4 text-[14px] font-semibold shadow-sm ${
              toast.type === "success"
                ? "border-[#2E8B57]/40 bg-[#EDF3EA] text-[#123D2B]"
                : "border-[#C94C4C]/40 bg-[#C94C4C]/10 text-[#8F2828]"
            }`}
          >
            {toast.type === "success" ? (
              <CheckCircle2 className="h-5 w-5 text-[#2E8B57] shrink-0" />
            ) : (
              <AlertCircle className="h-5 w-5 text-[#C94C4C] shrink-0" />
            )}
            <span>{toast.text}</span>
          </div>
        )}

        {/* TAB 1: OVERVIEW */}
        {activeTab === "overview" && (
          <div className="space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-[11.5px] font-bold uppercase tracking-[0.12em] text-[#36945D]">
                  Dashboard Overview
                </p>
                <h1 className="font-[family-name:var(--font-manrope)] text-[28px] font-extrabold text-[#123D2B]">
                  Welcome, {user.name}
                </h1>
              </div>
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setEditingProduct(null);
                    setEditorOpen(true);
                  }}
                  className="inline-flex items-center gap-2 rounded-[7px] bg-[#36945D] px-4 py-2.5 text-[14px] font-bold text-white hover:bg-[#174B35]"
                >
                  <Plus className="h-4 w-4" />
                  Add Product
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("contact")}
                  className="rounded-[7px] border border-[#123D2B] bg-white px-4 py-2.5 text-[14px] font-bold text-[#123D2B] hover:bg-[#EDF3EA]"
                >
                  Update Contact Info
                </button>
              </div>
            </div>

            {/* Real Database-Driven KPI Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
              {[
                {
                  label: "Total Products",
                  value: stats.totalProducts,
                  sub: "All catalogue entries in database",
                },
                {
                  label: "Published Products",
                  value: stats.publishedProducts,
                  sub: "Live on public website",
                },
                {
                  label: "Draft Products",
                  value: stats.draftProducts,
                  sub: "Hidden pending review",
                },
                {
                  label: "Total Categories",
                  value: stats.totalCategories,
                  sub: "Active product classifications",
                },
              ].map((card) => (
                <div
                  key={card.label}
                  className="rounded-[12px] border border-[#D6DED5] bg-white p-6"
                >
                  <p className="text-[12px] font-bold uppercase tracking-[0.1em] text-[#54645B]">
                    {card.label}
                  </p>
                  <p className="mt-2 font-[family-name:var(--font-manrope)] text-[34px] font-extrabold text-[#123D2B]">
                    {card.value}
                  </p>
                  <p className="mt-1 text-[13px] text-[#39483F]">{card.sub}</p>
                </div>
              ))}
            </div>

            {/* Active Contact Snapshot + Recent Enquiries */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-5 rounded-[12px] border border-[#D6DED5] bg-white p-6 space-y-4">
                <div className="flex items-center justify-between border-b border-[#E5EAE4] pb-3">
                  <h2 className="font-[family-name:var(--font-manrope)] text-[18px] font-bold text-[#18231D]">
                    Live Contact Configuration
                  </h2>
                  <button
                    type="button"
                    onClick={() => setActiveTab("contact")}
                    className="text-[13px] font-bold text-[#36945D] hover:underline"
                  >
                    Edit
                  </button>
                </div>
                <dl className="space-y-3 text-[14px]">
                  <div>
                    <dt className="text-[12px] font-bold uppercase text-[#54645B]">
                      WhatsApp
                    </dt>
                    <dd className="font-semibold text-[#18231D]">
                      +{settings.whatsappNumber}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[12px] font-bold uppercase text-[#54645B]">
                      Phone
                    </dt>
                    <dd className="font-semibold text-[#18231D]">
                      {settings.contactPhone}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[12px] font-bold uppercase text-[#54645B]">
                      Email
                    </dt>
                    <dd className="font-semibold text-[#18231D]">
                      {settings.businessEmail}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[12px] font-bold uppercase text-[#54645B]">
                      IndiaMART URL
                    </dt>
                    <dd className="font-semibold text-[#36945D] truncate">
                      {settings.indiamartUrl}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="lg:col-span-7 rounded-[12px] border border-[#D6DED5] bg-white p-6">
                <div className="flex items-center justify-between border-b border-[#E5EAE4] pb-3 mb-4">
                  <h2 className="font-[family-name:var(--font-manrope)] text-[18px] font-bold text-[#18231D]">
                    Recent Enquiries ({stats.totalEnquiries})
                  </h2>
                </div>
                {initialEnquiries.length === 0 ? (
                  <p className="text-[14px] text-[#54645B] py-6">
                    No enquiry submissions recorded yet.
                  </p>
                ) : (
                  <div className="divide-y divide-[#E5EAE4]">
                    {initialEnquiries.slice(0, 5).map((enq) => (
                      <div key={enq.id} className="py-3 text-[13.5px]">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-bold text-[#123D2B]">
                            {enq.name}{" "}
                            {enq.companyName ? `(${enq.companyName})` : ""}
                          </span>
                          <span className="rounded bg-[#EDF3EA] px-2 py-0.5 text-[11px] font-bold uppercase text-[#174B35]">
                            {enq.kind}
                          </span>
                        </div>
                        <p className="mt-1 text-[#39483F] line-clamp-1">
                          {enq.message}
                        </p>
                        <p className="mt-0.5 text-[12px] text-[#54645B]">
                          {enq.phone} · {enq.email} · {enq.referenceId}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: PRODUCTS */}
        {activeTab === "products" && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-[11.5px] font-bold uppercase tracking-[0.12em] text-[#36945D]">
                  Dynamic Catalogue
                </p>
                <h1 className="font-[family-name:var(--font-manrope)] text-[26px] font-extrabold text-[#123D2B]">
                  Products ({filteredProducts.length})
                </h1>
              </div>
              <button
                type="button"
                onClick={() => {
                  setEditingProduct(null);
                  setEditorOpen(true);
                }}
                className="inline-flex items-center gap-2 rounded-[7px] bg-[#36945D] px-5 py-2.5 text-[14px] font-bold text-white hover:bg-[#174B35]"
              >
                <Plus className="h-4 w-4" />
                Add New Product
              </button>
            </div>

            {/* Filters */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-3 rounded-[12px] border border-[#D6DED5] bg-white p-4">
              <div className="relative md:col-span-6">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#54645B]" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setPage(1);
                  }}
                  placeholder="Search products by name, slug, or category..."
                  className="w-full rounded-[7px] border border-[#BAC8BA] bg-white pl-9 pr-3 py-2 text-[14px] focus:border-[#36945D] focus:outline-none"
                />
              </div>

              <div className="md:col-span-3">
                <CustomSelect
                  value={categoryFilter}
                  searchable={categories.length > 5}
                  onChange={(val) => {
                    setCategoryFilter(val);
                    setPage(1);
                  }}
                  options={[
                    { value: "all", label: "All Categories" },
                    ...categories.map((c) => ({
                      value: c.slug,
                      label: c.name,
                    })),
                  ]}
                />
              </div>

              <div className="md:col-span-3">
                <CustomSelect
                  value={statusFilter}
                  searchable={false}
                  onChange={(val) => {
                    setStatusFilter(val as "all" | "PUBLISHED" | "DRAFT");
                    setPage(1);
                  }}
                  options={[
                    { value: "all", label: "All Statuses" },
                    { value: "PUBLISHED", label: "Published Only" },
                    { value: "DRAFT", label: "Drafts Only" },
                  ]}
                />
              </div>
            </div>

            {/* Table */}
            <div className="overflow-hidden rounded-[12px] border border-[#D6DED5] bg-white">
              {paginatedProducts.length === 0 ? (
                <div className="p-12 text-center">
                  <p className="text-[16px] font-bold text-[#18231D]">
                    No matching products found.
                  </p>
                  <p className="mt-1 text-[14px] text-[#54645B]">
                    Adjust your filters or create a new product.
                  </p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-[#E5EAE4] bg-[#FCFDF9] text-[12px] font-bold uppercase tracking-[0.08em] text-[#39483F]">
                        <th className="py-3.5 px-4">Product</th>
                        <th className="py-3.5 px-4">Category</th>
                        <th className="py-3.5 px-4">Status</th>
                        <th className="py-3.5 px-4">Updated</th>
                        <th className="py-3.5 px-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E5EAE4] text-[14px]">
                      {paginatedProducts.map((p) => (
                        <tr
                          key={p.id}
                          className="hover:bg-[#FCFDF9] transition-colors"
                        >
                          <td className="py-3.5 px-4">
                            <div className="flex items-center gap-3">
                              <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-[7px] border border-[#E5EAE4] bg-white">
                                <Image
                                  src={p.images[0].src}
                                  alt={p.name}
                                  fill
                                  sizes="48px"
                                  className="object-contain p-0.5"
                                />
                              </div>
                              <div>
                                <div className="flex items-center gap-1.5 font-bold text-[#18231D]">
                                  <span>{p.name}</span>
                                  {p.featured && (
                                    <Star
                                      className="h-3.5 w-3.5 fill-[#D9AE55] text-[#D9AE55]"
                                      aria-label="Featured"
                                    />
                                  )}
                                </div>
                                <span className="text-[12px] text-[#54645B]">
                                  /{p.slug} · {p.form}
                                </span>
                              </div>
                            </div>
                          </td>
                          <td className="py-3.5 px-4 font-medium text-[#39483F]">
                            {p.categoryName}
                          </td>
                          <td className="py-3.5 px-4">
                            <span
                              className={`inline-flex rounded-[6px] px-2.5 py-1 text-[11.5px] font-bold uppercase tracking-[0.06em] ${
                                p.status === "PUBLISHED"
                                  ? "bg-[#E5EFE4] text-[#174B35]"
                                  : "bg-[#F2E8D3] text-[#8C6115]"
                              }`}
                            >
                              {p.status}
                            </span>
                          </td>
                          <td className="py-3.5 px-4 text-[13px] text-[#54645B] whitespace-nowrap">
                            {new Date(p.updatedAt).toLocaleDateString("en-IN", {
                              day: "2-digit",
                              month: "short",
                              year: "numeric",
                            })}
                          </td>
                          <td className="py-3.5 px-4">
                            <div className="flex items-center justify-end gap-2">
                              {p.status === "PUBLISHED" && (
                                <Link
                                  href={`/products/${p.slug}`}
                                  target="_blank"
                                  title="View public product page"
                                  className="rounded-[6px] border border-[#D6DED5] p-1.5 text-[#39483F] hover:border-[#123D2B] hover:text-[#123D2B]"
                                >
                                  <ExternalLink className="h-4 w-4" />
                                </Link>
                              )}
                              <button
                                type="button"
                                onClick={() => {
                                  setEditingProduct(p);
                                  setEditorOpen(true);
                                }}
                                title="Edit product"
                                className="rounded-[6px] border border-[#D6DED5] p-1.5 text-[#123D2B] hover:bg-[#EDF3EA]"
                              >
                                <Pencil className="h-4 w-4" />
                              </button>
                              <button
                                type="button"
                                onClick={() => setDeleteTarget(p)}
                                title="Delete product"
                                className="rounded-[6px] border border-[#C94C4C]/40 p-1.5 text-[#C94C4C] hover:bg-[#C94C4C]/10"
                              >
                                <Trash2 className="h-4 w-4" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="flex items-center justify-between border-t border-[#E5EAE4] bg-[#FCFDF9] px-5 py-3 text-[13.5px]">
                  <span className="text-[#54645B]">
                    Page {currentPage} of {totalPages}
                  </span>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      disabled={currentPage <= 1}
                      onClick={() => setPage((p) => Math.max(1, p - 1))}
                      className="rounded-[6px] border border-[#BAC8BA] bg-white px-3 py-1 font-semibold disabled:opacity-40"
                    >
                      Previous
                    </button>
                    <button
                      type="button"
                      disabled={currentPage >= totalPages}
                      onClick={() =>
                        setPage((p) => Math.min(totalPages, p + 1))
                      }
                      className="rounded-[6px] border border-[#BAC8BA] bg-white px-3 py-1 font-semibold disabled:opacity-40"
                    >
                      Next
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 3: CATEGORIES */}
        {activeTab === "categories" && (
          <div className="space-y-6">
            <div>
              <p className="text-[11.5px] font-bold uppercase tracking-[0.12em] text-[#36945D]">
                Taxonomy
              </p>
              <h1 className="font-[family-name:var(--font-manrope)] text-[26px] font-extrabold text-[#123D2B]">
                Product Categories
              </h1>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <form
                onSubmit={handleCreateCategory}
                className="lg:col-span-4 rounded-[12px] border border-[#D6DED5] bg-white p-6 space-y-4"
              >
                <h2 className="font-[family-name:var(--font-manrope)] text-[18px] font-bold text-[#18231D]">
                  Add Category
                </h2>
                <div>
                  <label className="block text-[13px] font-bold mb-1">
                    Category Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={newCategoryName}
                    onChange={(e) => setNewCategoryName(e.target.value)}
                    placeholder="e.g., Equine Nutrition"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block text-[13px] font-bold mb-1">
                    Short Label
                  </label>
                  <input
                    type="text"
                    value={newCategoryShort}
                    onChange={(e) => setNewCategoryShort(e.target.value)}
                    placeholder="e.g., Performance & Care"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block text-[13px] font-bold mb-1">
                    Description *
                  </label>
                  <textarea
                    rows={3}
                    required
                    value={newCategoryDesc}
                    onChange={(e) => setNewCategoryDesc(e.target.value)}
                    className={inputClass}
                  />
                </div>
                <button
                  type="submit"
                  disabled={savingCategory}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-[7px] bg-[#123D2B] px-4 py-2.5 text-[14px] font-bold text-white hover:bg-[#174B35]"
                >
                  {savingCategory && <Loader2 className="h-4 w-4 animate-spin" />}
                  Create Category
                </button>
              </form>

              <div className="lg:col-span-8 space-y-3">
                {categories.map((cat) => (
                  <div
                    key={cat.id}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-[12px] border border-[#D6DED5] bg-white p-5"
                  >
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#36945D]">
                        {cat.shortLabel} · /{cat.slug}
                      </span>
                      <h3 className="mt-1 font-[family-name:var(--font-manrope)] text-[18px] font-bold text-[#18231D]">
                        {cat.name}
                      </h3>
                      <p className="mt-1 text-[14px] text-[#39483F]">
                        {cat.description}
                      </p>
                    </div>
                    <div className="flex items-center gap-3 shrink-0">
                      <span className="rounded-[6px] bg-[#EDF3EA] px-3 py-1 text-[12.5px] font-bold text-[#123D2B]">
                        {cat.productCount ?? 0} published
                      </span>
                      <button
                        type="button"
                        onClick={() => handleDeleteCategory(cat)}
                        className="rounded-[6px] border border-[#C94C4C]/40 p-2 text-[#C94C4C] hover:bg-[#C94C4C]/10"
                        title="Delete empty category"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: CONTACT SETTINGS */}
        {activeTab === "contact" && (
          <form onSubmit={handleSaveSettings} className="max-w-3xl space-y-6">
            <div>
              <p className="text-[11.5px] font-bold uppercase tracking-[0.12em] text-[#36945D]">
                Dynamic Contact System
              </p>
              <h1 className="font-[family-name:var(--font-manrope)] text-[26px] font-extrabold text-[#123D2B]">
                Contact Settings
              </h1>
              <p className="mt-1 text-[14.5px] text-[#39483F]">
                Changes saved here automatically update the Floating Contact
                Buttons, Mobile Bottom Navigation, Header, Footer, Contact Page,
                and Distributor Page.
              </p>
            </div>

            <div className="rounded-[12px] border border-[#D6DED5] bg-white p-6 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[13px] font-bold text-[#18231D] mb-1">
                    WhatsApp Number (with country code, digits) *
                  </label>
                  <input
                    type="text"
                    required
                    value={settings.whatsappNumber}
                    onChange={(e) =>
                      setSettings({ ...settings, whatsappNumber: e.target.value })
                    }
                    placeholder="919027719599"
                    className={inputClass}
                  />
                  <p className="mt-1 text-[12px] text-[#54645B]">
                    Generates https://wa.me/{settings.whatsappNumber.replace(/\D/g, "")}
                  </p>
                </div>

                <div>
                  <label className="block text-[13px] font-bold text-[#18231D] mb-1">
                    Contact Phone Number *
                  </label>
                  <input
                    type="text"
                    required
                    value={settings.contactPhone}
                    onChange={(e) =>
                      setSettings({ ...settings, contactPhone: e.target.value })
                    }
                    placeholder="+91 90277 19599"
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[13px] font-bold text-[#18231D] mb-1">
                    Business Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={settings.businessEmail}
                    onChange={(e) =>
                      setSettings({ ...settings, businessEmail: e.target.value })
                    }
                    placeholder="authgrowherbal@gmail.com"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className="block text-[13px] font-bold text-[#18231D] mb-1">
                    IndiaMART Store URL *
                  </label>
                  <input
                    type="url"
                    required
                    value={settings.indiamartUrl}
                    onChange={(e) =>
                      setSettings({ ...settings, indiamartUrl: e.target.value })
                    }
                    placeholder="https://www.indiamart.com/authgrow-herbals/"
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label className="block text-[13px] font-bold text-[#18231D] mb-1">
                  Business Address
                </label>
                <textarea
                  rows={2}
                  value={settings.businessAddress}
                  onChange={(e) =>
                    setSettings({ ...settings, businessAddress: e.target.value })
                  }
                  className={inputClass}
                />
              </div>

              <button
                type="submit"
                disabled={savingSettings}
                className="inline-flex items-center gap-2 rounded-[7px] bg-[#36945D] px-6 py-3 text-[14.5px] font-bold text-white hover:bg-[#174B35] disabled:opacity-60"
              >
                {savingSettings && <Loader2 className="h-4 w-4 animate-spin" />}
                Save Contact Settings
              </button>
            </div>
          </form>
        )}

        {/* TAB 5: WEBSITE SETTINGS */}
        {activeTab === "enquiries" && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <p className="text-[11.5px] font-bold uppercase tracking-[0.12em] text-[#36945D]">
                  Customer &amp; Distributor Leads
                </p>
                <h1 className="font-[family-name:var(--font-manrope)] text-[26px] font-extrabold text-[#123D2B]">
                  Enquiries ({filteredEnquiries.length})
                </h1>
              </div>
              {newEnquiriesCount > 0 && (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EDF3EA] border border-[#A8C3A9] px-3.5 py-1.5 text-[12.5px] font-bold text-[#123D2B]">
                  {newEnquiriesCount} New Unread
                </span>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
              <div className="md:col-span-2 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#5E6C62]" />
                <input
                  type="text"
                  value={enquirySearch}
                  onChange={(e) => setEnquirySearch(e.target.value)}
                  placeholder="Search by name, email, phone, or reference ID..."
                  className="w-full rounded-[7px] border border-[#BAC8BA] bg-white pl-9 pr-3.5 py-2.5 text-[14px] text-[#18231D] focus:border-[#36945D] focus:outline-none"
                />
              </div>
              <CustomSelect
                value={enquiryTypeFilter}
                onChange={setEnquiryTypeFilter}
                options={[
                  { value: "ALL", label: "All Enquiry Types" },
                  { value: "Product Enquiry", label: "Product Enquiry" },
                  { value: "Distributor Inquiry", label: "Distributor Inquiry" },
                  { value: "Bulk / Institutional", label: "Bulk / Institutional" },
                  { value: "Technical Support", label: "Technical Support" },
                  { value: "distributor", label: "Distributor Applications" },
                ]}
              />
              <CustomSelect
                value={enquiryDateFilter}
                onChange={setEnquiryDateFilter}
                options={[
                  { value: "ALL", label: "All Dates" },
                  { value: "TODAY", label: "Last 24 Hours" },
                  { value: "7D", label: "Last 7 Days" },
                  { value: "30D", label: "Last 30 Days" },
                ]}
              />
            </div>

            <div className="rounded-[12px] border border-[#D6DED5] bg-white overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-[#E5EAE4] bg-[#F5F7F0] text-[12px] font-bold uppercase tracking-[0.06em] text-[#5E6C62]">
                      <th className="px-4 py-3">Reference</th>
                      <th className="px-4 py-3">Customer</th>
                      <th className="px-4 py-3">Type / Product</th>
                      <th className="px-4 py-3">Status</th>
                      <th className="px-4 py-3">Email</th>
                      <th className="px-4 py-3">Date</th>
                      <th className="px-4 py-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E5EAE4] text-[13.5px]">
                    {filteredEnquiries.length === 0 ? (
                      <tr>
                        <td
                          colSpan={7}
                          className="px-4 py-10 text-center text-[#5E6C62]"
                        >
                          No enquiries match your current filters.
                        </td>
                      </tr>
                    ) : (
                      filteredEnquiries.map((enq) => (
                        <tr key={enq.id} className="hover:bg-[#FCFDF9]">
                          <td className="px-4 py-3 font-mono text-[12px] font-bold text-[#123D2B]">
                            {enq.referenceId}
                          </td>
                          <td className="px-4 py-3">
                            <p className="font-bold text-[#18231D]">{enq.name}</p>
                            <p className="text-[12px] text-[#5E6C62]">
                              {enq.email} · {enq.phone}
                            </p>
                          </td>
                          <td className="px-4 py-3">
                            <p className="font-semibold text-[#202C25]">
                              {enq.enquiryType ||
                                (enq.kind === "distributor"
                                  ? "Distributor Application"
                                  : "General Enquiry")}
                            </p>
                            {enq.productInterest && (
                              <p className="text-[12px] text-[#5E6C62]">
                                {enq.productInterest}
                              </p>
                            )}
                          </td>
                          <td className="px-4 py-3 min-w-[140px]">
                            <CustomSelect
                              value={enq.status}
                              onChange={(val) =>
                                handleUpdateEnquiryStatus(
                                  enq.id,
                                  val as EnquiryItem["status"]
                                )
                              }
                              options={[
                                { value: "NEW", label: "New" },
                                { value: "CONTACTED", label: "Contacted" },
                                { value: "IN_PROGRESS", label: "In Progress" },
                                { value: "RESOLVED", label: "Resolved" },
                              ]}
                            />
                          </td>
                          <td className="px-4 py-3 text-[11.5px]">
                            <span
                              className={`inline-block rounded-full px-2 py-0.5 font-bold ${
                                enq.adminEmailStatus === "SENT"
                                  ? "bg-[#EDF3EA] text-[#174B35]"
                                  : enq.adminEmailStatus === "FAILED"
                                  ? "bg-red-50 text-red-700"
                                  : "bg-gray-100 text-gray-600"
                              }`}
                            >
                              {enq.adminEmailStatus}
                            </span>
                          </td>
                          <td className="px-4 py-3 text-[12px] text-[#5E6C62] whitespace-nowrap">
                            {new Date(enq.createdAt).toLocaleDateString("en-IN", {
                              day: "2-digit",
                              month: "short",
                              year: "numeric",
                            })}
                          </td>
                          <td className="px-4 py-3 text-right whitespace-nowrap">
                            <button
                              type="button"
                              onClick={() => setSelectedEnquiry(enq)}
                              className="inline-flex items-center gap-1 rounded-[6px] border border-[#D6DED5] px-2.5 py-1.5 text-[12px] font-semibold text-[#123D2B] hover:bg-[#EDF3EA] mr-1.5"
                            >
                              <Eye className="h-3.5 w-3.5" />
                              View
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteEnquiry(enq.id)}
                              disabled={deletingEnquiryId === enq.id}
                              className="inline-flex items-center rounded-[6px] border border-red-200 px-2 py-1.5 text-red-700 hover:bg-red-50 disabled:opacity-50"
                              title="Delete enquiry"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {selectedEnquiry && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
            <div className="w-full max-w-2xl rounded-[14px] bg-white border border-[#D6DED5] shadow-xl overflow-hidden max-h-[90vh] flex flex-col">
              <div className="flex items-center justify-between px-6 py-4 bg-[#123D2B] text-white">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.12em] text-[#A8C3A9] font-bold">
                    Enquiry Details · {selectedEnquiry.referenceId}
                  </p>
                  <h2 className="text-[18px] font-bold">{selectedEnquiry.name}</h2>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedEnquiry(null)}
                  className="rounded-full p-1 hover:bg-white/10"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="p-6 overflow-y-auto space-y-4 text-[14px]">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-[#F5F7F0] p-4 rounded-[10px] border border-[#E5EAE4]">
                  <div>
                    <span className="text-[11.5px] font-bold uppercase text-[#5E6C62]">Email</span>
                    <p className="font-semibold text-[#18231D]">{selectedEnquiry.email}</p>
                  </div>
                  <div>
                    <span className="text-[11.5px] font-bold uppercase text-[#5E6C62]">Phone</span>
                    <p className="font-semibold text-[#18231D]">{selectedEnquiry.phone}</p>
                  </div>
                  {selectedEnquiry.companyName && (
                    <div>
                      <span className="text-[11.5px] font-bold uppercase text-[#5E6C62]">Company</span>
                      <p className="font-semibold text-[#18231D]">{selectedEnquiry.companyName}</p>
                    </div>
                  )}
                  <div>
                    <span className="text-[11.5px] font-bold uppercase text-[#5E6C62]">Enquiry Type</span>
                    <p className="font-semibold text-[#18231D]">
                      {selectedEnquiry.enquiryType || selectedEnquiry.kind}
                    </p>
                  </div>
                  {selectedEnquiry.productInterest && (
                    <div>
                      <span className="text-[11.5px] font-bold uppercase text-[#5E6C62]">Product Interest</span>
                      <p className="font-semibold text-[#18231D]">{selectedEnquiry.productInterest}</p>
                    </div>
                  )}
                  {(selectedEnquiry.city || selectedEnquiry.state) && (
                    <div>
                      <span className="text-[11.5px] font-bold uppercase text-[#5E6C62]">Location</span>
                      <p className="font-semibold text-[#18231D]">
                        {[selectedEnquiry.city, selectedEnquiry.state].filter(Boolean).join(", ")}
                      </p>
                    </div>
                  )}
                </div>

                <div>
                  <span className="text-[11.5px] font-bold uppercase text-[#5E6C62]">Message</span>
                  <div className="mt-1 rounded-[8px] border border-[#E5EAE4] bg-[#FCFDF9] p-4 whitespace-pre-wrap text-[#202C25]">
                    {selectedEnquiry.message}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[12.5px]">
                  <div className="rounded-[8px] border border-[#E5EAE4] p-3">
                    <span className="font-bold text-[#5E6C62]">Customer Email: </span>
                    <span className="font-bold">{selectedEnquiry.customerEmailStatus}</span>
                    {selectedEnquiry.customerEmailError && (
                      <p className="text-red-600 mt-1">{selectedEnquiry.customerEmailError}</p>
                    )}
                  </div>
                  <div className="rounded-[8px] border border-[#E5EAE4] p-3">
                    <span className="font-bold text-[#5E6C62]">Admin Email: </span>
                    <span className="font-bold">{selectedEnquiry.adminEmailStatus}</span>
                    {selectedEnquiry.adminEmailError && (
                      <p className="text-red-600 mt-1">{selectedEnquiry.adminEmailError}</p>
                    )}
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between px-6 py-4 border-t border-[#E5EAE4] bg-[#F5F7F0]">
                <a
                  href={`mailto:${selectedEnquiry.email}?subject=${encodeURIComponent(
                    `Re: Your Enquiry (${selectedEnquiry.referenceId}) – Authgrow Herbals`
                  )}`}
                  className="inline-flex items-center gap-2 rounded-[7px] bg-[#123D2B] px-4 py-2 text-[13.5px] font-bold text-white hover:bg-[#174B35]"
                >
                  <Mail className="h-4 w-4" />
                  Reply via Email
                </a>
                <button
                  type="button"
                  onClick={() => setSelectedEnquiry(null)}
                  className="rounded-[7px] border border-[#D6DED5] bg-white px-4 py-2 text-[13.5px] font-bold text-[#202C25] hover:bg-[#EDF3EA]"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}

        {activeTab === "website" && (
          <form onSubmit={handleSaveSettings} className="max-w-3xl space-y-6">
            <div>
              <p className="text-[11.5px] font-bold uppercase tracking-[0.12em] text-[#36945D]">
                Global Presentation
              </p>
              <h1 className="font-[family-name:var(--font-manrope)] text-[26px] font-extrabold text-[#123D2B]">
                Website Settings
              </h1>
            </div>

            <div className="rounded-[12px] border border-[#D6DED5] bg-white p-6 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[13px] font-bold mb-1">
                    Site Name
                  </label>
                  <input
                    type="text"
                    value={settings.siteName}
                    onChange={(e) =>
                      setSettings({ ...settings, siteName: e.target.value })
                    }
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block text-[13px] font-bold mb-1">
                    Brand Tagline
                  </label>
                  <input
                    type="text"
                    value={settings.tagline}
                    onChange={(e) =>
                      setSettings({ ...settings, tagline: e.target.value })
                    }
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label className="block text-[13px] font-bold mb-1">
                  Top Announcement Bar Text
                </label>
                <input
                  type="text"
                  value={settings.announcementText}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      announcementText: e.target.value,
                    })
                  }
                  className={inputClass}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[13px] font-bold mb-1">
                    Business Hours
                  </label>
                  <input
                    type="text"
                    value={settings.businessHours}
                    onChange={(e) =>
                      setSettings({ ...settings, businessHours: e.target.value })
                    }
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block text-[13px] font-bold mb-1">
                    GSTIN
                  </label>
                  <input
                    type="text"
                    value={settings.gstin}
                    onChange={(e) =>
                      setSettings({ ...settings, gstin: e.target.value })
                    }
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="space-y-3 pt-2 border-t border-[#E5EAE4]">
                <label className="flex items-center justify-between cursor-pointer">
                  <span className="text-[14px] font-semibold text-[#18231D]">
                    Show Fixed Floating Contact Buttons (WhatsApp / Email / Call)
                  </span>
                  <input
                    type="checkbox"
                    checked={settings.showFloatingContact}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        showFloatingContact: e.target.checked,
                      })
                    }
                    className="h-5 w-5 rounded border-[#BAC8BA] text-[#36945D]"
                  />
                </label>
                <label className="flex items-center justify-between cursor-pointer">
                  <span className="text-[14px] font-semibold text-[#18231D]">
                    Show Mobile-Only Fixed Bottom Navigation Bar
                  </span>
                  <input
                    type="checkbox"
                    checked={settings.showMobileBottomNav}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        showMobileBottomNav: e.target.checked,
                      })
                    }
                    className="h-5 w-5 rounded border-[#BAC8BA] text-[#36945D]"
                  />
                </label>
              </div>

              <div className="space-y-4 pt-4 border-t border-[#E5EAE4]">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="font-[family-name:var(--font-manrope)] text-[16px] font-bold text-[#123D2B]">
                      Email Notification Settings
                    </h2>
                    <p className="text-[12.5px] text-[#5E6C62]">
                      Configure automated customer confirmation and admin alert emails (Resend).
                    </p>
                  </div>
                  <label className="inline-flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={settings.emailNotificationsEnabled}
                      onChange={(e) =>
                        setSettings({
                          ...settings,
                          emailNotificationsEnabled: e.target.checked,
                        })
                      }
                      className="h-5 w-5 rounded border-[#BAC8BA] text-[#36945D]"
                    />
                    <span className="text-[13px] font-semibold text-[#18231D]">
                      Enabled
                    </span>
                  </label>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[13px] font-bold mb-1">
                      Admin Notification Email
                    </label>
                    <input
                      type="email"
                      value={settings.adminNotificationEmail}
                      onChange={(e) =>
                        setSettings({
                          ...settings,
                          adminNotificationEmail: e.target.value,
                        })
                      }
                      placeholder="admin@authgrowherbals.com"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className="block text-[13px] font-bold mb-1">
                      Email Provider
                    </label>
                    <CustomSelect
                      value={settings.emailProvider || "resend"}
                      onChange={(v) =>
                        setSettings({ ...settings, emailProvider: v })
                      }
                      options={[
                        { value: "resend", label: "Resend (Transactional API)" },
                      ]}
                    />
                  </div>
                  <div>
                    <label className="block text-[13px] font-bold mb-1">
                      Sender Name
                    </label>
                    <input
                      type="text"
                      value={settings.senderName}
                      onChange={(e) =>
                        setSettings({ ...settings, senderName: e.target.value })
                      }
                      placeholder="Authgrow Herbals"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className="block text-[13px] font-bold mb-1">
                      Verified Sender Email
                    </label>
                    <input
                      type="email"
                      value={settings.senderEmail}
                      onChange={(e) =>
                        setSettings({ ...settings, senderEmail: e.target.value })
                      }
                      placeholder="onboarding@resend.dev"
                      className={inputClass}
                    />
                  </div>
                </div>
              </div>

              <button
                type="submit"
                disabled={savingSettings}
                className="inline-flex items-center gap-2 rounded-[7px] bg-[#123D2B] px-6 py-3 text-[14.5px] font-bold text-white hover:bg-[#174B35] disabled:opacity-60"
              >
                {savingSettings && <Loader2 className="h-4 w-4 animate-spin" />}
                Save Website Settings
              </button>
            </div>
          </form>
        )}

        {/* TAB 6: ACCOUNT / SECURITY */}
        {activeTab === "account" && (
          <form onSubmit={handleSaveAccount} className="max-w-2xl space-y-6">
            <div>
              <p className="text-[11.5px] font-bold uppercase tracking-[0.12em] text-[#36945D]">
                Credentials &amp; Session Security
              </p>
              <h1 className="font-[family-name:var(--font-manrope)] text-[26px] font-extrabold text-[#123D2B]">
                Account &amp; Security
              </h1>
            </div>

            <div className="rounded-[12px] border border-[#D6DED5] bg-white p-6 space-y-4">
              <div>
                <label className="block text-[13px] font-bold mb-1">
                  Display Name
                </label>
                <input
                  type="text"
                  required
                  value={accName}
                  onChange={(e) => setAccName(e.target.value)}
                  className={inputClass}
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[13px] font-bold mb-1">
                    Admin Email
                  </label>
                  <input
                    type="email"
                    required
                    value={accEmail}
                    onChange={(e) => setAccEmail(e.target.value)}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block text-[13px] font-bold mb-1">
                    Admin Username
                  </label>
                  <input
                    type="text"
                    required
                    value={accUsername}
                    onChange={(e) => setAccUsername(e.target.value)}
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="pt-4 border-t border-[#E5EAE4] space-y-4">
                <h2 className="font-[family-name:var(--font-manrope)] text-[17px] font-bold text-[#18231D]">
                  Change Password (Optional)
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[13px] font-bold mb-1">
                      Current Password
                    </label>
                    <input
                      type="password"
                      value={currentPassword}
                      onChange={(e) => setCurrentPassword(e.target.value)}
                      placeholder="Required only if changing password"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className="block text-[13px] font-bold mb-1">
                      New Password (min 8 chars)
                    </label>
                    <input
                      type="password"
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      placeholder="Leave blank to keep current"
                      className={inputClass}
                    />
                  </div>
                </div>
              </div>

              <button
                type="submit"
                disabled={savingAccount}
                className="inline-flex items-center gap-2 rounded-[7px] bg-[#123D2B] px-6 py-3 text-[14.5px] font-bold text-white hover:bg-[#174B35] disabled:opacity-60"
              >
                {savingAccount && <Loader2 className="h-4 w-4 animate-spin" />}
                Update Account Settings
              </button>
            </div>
          </form>
        )}
      </main>

      {/* Product Create/Edit Modal */}
      {editorOpen && (
        <ProductEditorModal
          product={editingProduct}
          categories={categories}
          csrfToken={csrfToken}
          defaultIndiamartUrl={settings.indiamartUrl}
          onClose={() => {
            setEditorOpen(false);
            setEditingProduct(null);
          }}
          onSaved={async () => {
            setEditorOpen(false);
            setEditingProduct(null);
            notify(
              "success",
              editingProduct
                ? "Product updated and published to live catalogue."
                : "New product created in database."
            );
            await refreshAdminData();
          }}
        />
      )}

      {/* Delete Confirmation Dialog */}
      {deleteTarget && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Confirm Product Deletion"
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0D2C20]/75 p-4"
        >
          <div className="w-full max-w-md rounded-[12px] border border-[#BAC8BA] bg-white p-6 shadow-2xl">
            <h2 className="font-[family-name:var(--font-manrope)] text-[20px] font-bold text-[#18231D]">
              Delete &ldquo;{deleteTarget.name}&rdquo;?
            </h2>
            <p className="mt-2 text-[14.5px] text-[#39483F]">
              This will permanently remove the product from the database and
              delete any uploaded object storage images. This action cannot be
              undone.
            </p>
            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setDeleteTarget(null)}
                className="rounded-[7px] border border-[#BAC8BA] px-4 py-2 text-[14px] font-bold text-[#18231D]"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={deleting}
                onClick={handleDeleteProduct}
                className="inline-flex items-center gap-2 rounded-[7px] bg-[#C94C4C] px-4 py-2 text-[14px] font-bold text-white hover:bg-[#A63A3A] disabled:opacity-60"
              >
                {deleting && <Loader2 className="h-4 w-4 animate-spin" />}
                Confirm Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
