"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { App, Button, ConfigProvider, Layout, Menu, Spin } from "antd";
import {
  AlertOutlined,
  AppstoreOutlined,
  CalendarOutlined,
  CompassOutlined,
  DashboardOutlined,
  ExportOutlined,
  GiftOutlined,
  HomeOutlined,
  LogoutOutlined,
  MailOutlined,
  NotificationOutlined,
  SafetyOutlined,
  SettingOutlined,
  StarOutlined,
  TeamOutlined,
  ThunderboltOutlined,
} from "@ant-design/icons";
import { AdminOptionsProvider } from "@/components/admin/options";
import { useAuth } from "@/lib/auth";

const ITEMS = [
  { key: "/admin", icon: <DashboardOutlined />, label: "Dashboard" },
  { key: "/admin/bookings", icon: <CalendarOutlined />, label: "Bookings" },
  { type: "group" as const, label: "Catalogue", children: [
    { key: "/admin/destinations", icon: <CompassOutlined />, label: "Destinations" },
    { key: "/admin/packages", icon: <GiftOutlined />, label: "Packages" },
    { key: "/admin/listings", icon: <HomeOutlined />, label: "Stays & services" },
    { key: "/admin/experiences", icon: <ThunderboltOutlined />, label: "Experiences" },
  ] },
  { type: "group" as const, label: "Rules engine", children: [
    { key: "/admin/rules", icon: <SafetyOutlined />, label: "Access rules" },
    { key: "/admin/advisories", icon: <AlertOutlined />, label: "Advisories" },
  ] },
  { type: "group" as const, label: "People", children: [
    { key: "/admin/users", icon: <TeamOutlined />, label: "Users" },
    { key: "/admin/reviews", icon: <StarOutlined />, label: "Reviews" },
    { key: "/admin/messages", icon: <MailOutlined />, label: "Messages" },
    { key: "/admin/subscribers", icon: <NotificationOutlined />, label: "Subscribers" },
  ] },
  { key: "/admin/settings", icon: <SettingOutlined />, label: "Site settings" },
];

const KEYS = ITEMS.flatMap((i) => ("children" in i && i.children ? i.children : [i])).map((i) => ("key" in i ? i.key : ""));

/** Longest menu key that prefixes the current path ("/admin" only matches exactly). */
function activeKey(pathname: string) {
  return KEYS.filter((k) => k && (pathname === k || (k !== "/admin" && pathname.startsWith(k)))).pop() ?? "/admin";
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const { user, ready, logout } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  useEffect(() => {
    if (ready && (!user || user.role !== "ADMIN")) router.replace(`/login?next=${encodeURIComponent(pathname)}`);
  }, [ready, user, router, pathname]);

  if (!ready || !user || user.role !== "ADMIN") {
    return (
      <div className="grid min-h-screen place-items-center">
        <Spin size="large" />
      </div>
    );
  }

  return (
    <ConfigProvider theme={{ token: { colorPrimary: "#1d4ed8", borderRadius: 8, fontFamily: "var(--font-outfit), system-ui, sans-serif" } }}>
      <App>
        <AdminOptionsProvider>
          <Layout style={{ minHeight: "100vh" }}>
            <Layout.Sider breakpoint="lg" collapsible collapsed={collapsed} onCollapse={setCollapsed} width={232} theme="light" style={{ borderRight: "1px solid #f0f0f0" }}>
              <Link href="/admin" className="flex h-16 items-center gap-2 px-5">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-brand text-white"><AppstoreOutlined /></span>
                {!collapsed && <span className="font-bold text-ink">Sagar Pahar Admin</span>}
              </Link>
              <Menu
                mode="inline"
                selectedKeys={[activeKey(pathname)]}
                items={ITEMS}
                onClick={({ key }) => router.push(key)}
                style={{ borderInlineEnd: 0 }}
              />
            </Layout.Sider>
            <Layout>
              <Layout.Header style={{ background: "#fff", padding: "0 24px", borderBottom: "1px solid #f0f0f0", display: "flex", alignItems: "center", justifyContent: "flex-end", gap: 12 }}>
                <Link href="/" target="_blank"><Button icon={<ExportOutlined />}>View site</Button></Link>
                <span className="hidden text-sm text-slate-600 sm:inline">{user.name}</span>
                <Button icon={<LogoutOutlined />} onClick={() => { logout(); router.push("/"); }}>Sign out</Button>
              </Layout.Header>
              <Layout.Content style={{ padding: 24, background: "#f8fafc" }}>{children}</Layout.Content>
            </Layout>
          </Layout>
        </AdminOptionsProvider>
      </App>
    </ConfigProvider>
  );
}
