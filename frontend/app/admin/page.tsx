"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Card, Col, Row, Statistic, Table, Tag, Typography } from "antd";
import { CalendarOutlined, DollarOutlined, HomeOutlined, MailOutlined, TeamOutlined } from "@ant-design/icons";
import { api } from "@/lib/api";
import { date, taka } from "@/lib/format";
import type { Booking } from "@/lib/types";

interface Stats {
  bookingsByStatus: Record<string, number>;
  revenue: number;
  travellers: number;
  users: number;
  listings: number;
  packages: number;
  newMessages: number;
  recentBookings: Booking[];
  perDestination: { name: string; bookings: number; revenue: number }[];
  daily: { day: string; bookings: number }[];
}

const STATUS_COLOR: Record<string, string> = { CONFIRMED: "green", PENDING: "gold", CANCELLED: "default", DECLINED: "red" };

export default function Dashboard() {
  const [s, setS] = useState<Stats | null>(null);
  useEffect(() => {
    api<Stats>("/admin/stats").then(setS);
  }, []);

  const totalBookings = s ? Object.values(s.bookingsByStatus).reduce((a, b) => a + b, 0) : 0;
  const maxDest = Math.max(1, ...(s?.perDestination.map((d) => d.bookings) ?? [1]));

  return (
    <div>
      <Typography.Title level={3} style={{ marginTop: 0 }}>Dashboard</Typography.Title>
      <Row gutter={[16, 16]}>
        <Col xs={12} lg={6}><Card loading={!s}><Statistic title="Revenue (confirmed)" value={s?.revenue ?? 0} prefix={<DollarOutlined />} formatter={(v) => taka(Number(v))} /></Card></Col>
        <Col xs={12} lg={6}><Card loading={!s}><Statistic title="Bookings" value={totalBookings} prefix={<CalendarOutlined />} suffix={<span className="text-sm text-slate-400">/ {s?.bookingsByStatus.PENDING ?? 0} pending</span>} /></Card></Col>
        <Col xs={12} lg={6}><Card loading={!s}><Statistic title="Users" value={s?.users ?? 0} prefix={<TeamOutlined />} /></Card></Col>
        <Col xs={12} lg={6}>
          <Link href="/admin/messages">
            <Card loading={!s} hoverable><Statistic title="New messages" value={s?.newMessages ?? 0} prefix={<MailOutlined />} /></Card>
          </Link>
        </Col>
      </Row>

      <Row gutter={[16, 16]} style={{ marginTop: 16 }}>
        <Col xs={24} lg={16}>
          <Card title="Recent bookings" extra={<Link href="/admin/bookings">View all</Link>} loading={!s}>
            <Table<Booking>
              rowKey="id"
              size="small"
              pagination={false}
              dataSource={s?.recentBookings ?? []}
              scroll={{ x: 600 }}
              columns={[
                { title: "Code", dataIndex: "code", render: (v: string) => <span className="font-mono">{v}</span> },
                { title: "Trip", render: (_, b) => b.items?.title },
                { title: "Traveller", render: (_, b) => b.user?.name },
                { title: "Total", render: (_, b) => taka(b.totalEstimate) },
                { title: "Status", dataIndex: "status", render: (v: string) => <Tag color={STATUS_COLOR[v]}>{v}</Tag> },
                { title: "Date", render: (_, b) => date(b.createdAt) },
              ]}
            />
          </Card>
        </Col>
        <Col xs={24} lg={8}>
          <Card title="Bookings by destination" loading={!s}>
            <div className="space-y-4">
              {s?.perDestination.map((d) => (
                <div key={d.name}>
                  <div className="flex justify-between text-sm"><span className="font-medium">{d.name}</span><span className="text-slate-500">{d.bookings} · {taka(d.revenue)}</span></div>
                  <div className="mt-1 h-2 rounded-full bg-slate-100"><div className="h-2 rounded-full bg-brand" style={{ width: `${(d.bookings / maxDest) * 100}%` }} /></div>
                </div>
              ))}
              {s && !s.perDestination.length && <p className="text-sm text-slate-500">No bookings yet.</p>}
            </div>
          </Card>
          <Card title="Catalogue" style={{ marginTop: 16 }} loading={!s}>
            <Row gutter={16}>
              <Col span={12}><Statistic title="Active listings" value={s?.listings ?? 0} prefix={<HomeOutlined />} /></Col>
              <Col span={12}><Statistic title="Packages" value={s?.packages ?? 0} /></Col>
            </Row>
            <Statistic style={{ marginTop: 16 }} title="Travellers confirmed" value={s?.travellers ?? 0} />
          </Card>
        </Col>
      </Row>

      {s && s.daily.length > 0 && (
        <Card title="Bookings — last 30 days" style={{ marginTop: 16 }}>
          <div className="flex h-32 items-end gap-1">
            {s.daily.map((d) => {
              const max = Math.max(...s.daily.map((x) => x.bookings));
              return (
                <div key={d.day} className="flex flex-1 flex-col items-center gap-1" title={`${date(d.day)}: ${d.bookings}`}>
                  <div className="w-full max-w-8 rounded-t bg-brand/80" style={{ height: `${(d.bookings / max) * 100}px` }} />
                  <span className="text-[10px] text-slate-400">{date(d.day, { day: "numeric", month: "short" })}</span>
                </div>
              );
            })}
          </div>
        </Card>
      )}
    </div>
  );
}
