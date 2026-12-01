"use client";

import { useCallback, useEffect, useState } from "react";
import { App, Descriptions, Drawer, Input, Select, Space, Table, Tag, Typography } from "antd";
import { api } from "@/lib/api";
import { date, taka } from "@/lib/format";
import type { Booking, Page } from "@/lib/types";

const STATUSES = ["PENDING", "CONFIRMED", "PARTIALLY_CONFIRMED", "DECLINED", "CANCELLED"];
const STATUS_COLOR: Record<string, string> = { CONFIRMED: "green", PENDING: "gold", CANCELLED: "default", DECLINED: "red", PARTIALLY_CONFIRMED: "blue" };

export default function AdminBookings() {
  const { message, modal } = App.useApp();
  const [data, setData] = useState<Page<Booking> | null>(null);
  const [page, setPage] = useState(1);
  const [status, setStatus] = useState<string>();
  const [q, setQ] = useState("");
  const [loading, setLoading] = useState(false);
  const [view, setView] = useState<Booking | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    const params = new URLSearchParams({ page: String(page), pageSize: "15" });
    if (status) params.set("status", status);
    if (q) params.set("q", q);
    try {
      setData(await api<Page<Booking>>(`/admin/bookings?${params}`));
    } finally {
      setLoading(false);
    }
  }, [page, status, q]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- refetch when filters change; the loader flips its own loading flag
    load();
  }, [load]);

  function change(b: Booking, next: string) {
    modal.confirm({
      title: `Mark ${b.code} as ${next}?`,
      content: ["CANCELLED", "DECLINED"].includes(next) ? "Reserved rooms will be released and any sandbox payment marked refunded." : undefined,
      onOk: async () => {
        try {
          await api(`/admin/bookings/${b.id}/status`, { method: "PATCH", json: { status: next } });
          message.success(`${b.code} → ${next}`);
          load();
        } catch (e) {
          message.error((e as Error).message);
        }
      },
    });
  }

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <Typography.Title level={3} style={{ margin: 0 }}>Bookings</Typography.Title>
          <Typography.Text type="secondary">{data ? `${data.total} bookings` : "Loading…"}</Typography.Text>
        </div>
        <Space wrap>
          <Select allowClear placeholder="All statuses" style={{ width: 180 }} value={status} onChange={(v) => { setStatus(v); setPage(1); }} options={STATUSES.map((s) => ({ value: s, label: s }))} />
          <Input.Search placeholder="Code, name, phone, email" allowClear onSearch={(v) => { setQ(v); setPage(1); }} style={{ width: 260 }} />
        </Space>
      </div>
      <Table<Booking>
        rowKey="id"
        loading={loading}
        dataSource={data?.items ?? []}
        scroll={{ x: 1000 }}
        pagination={{ current: page, pageSize: 15, total: data?.total ?? 0, onChange: setPage, showSizeChanger: false }}
        onRow={(b) => ({ onDoubleClick: () => setView(b) })}
        columns={[
          { title: "Code", dataIndex: "code", width: 120, render: (v: string, b) => <a className="font-mono" onClick={() => setView(b)}>{v}</a> },
          { title: "Trip", ellipsis: true, render: (_, b) => b.items?.title },
          { title: "Destination", width: 150, render: (_, b) => b.items?.destination?.name },
          { title: "Traveller", width: 170, render: (_, b) => <span>{b.contactName}<br /><span className="text-xs text-slate-400">{b.contactPhone}</span></span> },
          { title: "Travel", width: 130, render: (_, b) => date(b.travelDate) },
          { title: "Pax", dataIndex: "travellers", width: 60 },
          { title: "Total", width: 110, render: (_, b) => taka(b.totalEstimate) },
          { title: "Paid", width: 80, render: (_, b) => (b.payment ? <Tag color={b.payment.status === "REFUNDED" ? "default" : "green"}>{b.payment.status === "REFUNDED" ? "Refunded" : "Paid"}</Tag> : <Tag>No</Tag>) },
          {
            title: "Status",
            width: 200,
            fixed: "right",
            render: (_, b) => (
              <Select size="small" value={b.status} style={{ width: 180 }} onChange={(v) => change(b, v)} options={STATUSES.map((s) => ({ value: s, label: <Tag color={STATUS_COLOR[s]}>{s}</Tag> }))} />
            ),
          },
        ]}
      />

      <Drawer open={!!view} onClose={() => setView(null)} title={view ? `Booking ${view.code}` : ""} size={520}>
        {view && (
          <>
            <Descriptions column={1} size="small" bordered>
              <Descriptions.Item label="Status"><Tag color={STATUS_COLOR[view.status]}>{view.status}</Tag></Descriptions.Item>
              <Descriptions.Item label="Type">{view.type}</Descriptions.Item>
              <Descriptions.Item label="Trip">{view.items.title}</Descriptions.Item>
              <Descriptions.Item label="Dates">{date(view.travelDate)} – {date(view.endDate)}</Descriptions.Item>
              <Descriptions.Item label="Travellers">{view.travellers}</Descriptions.Item>
              <Descriptions.Item label="Contact">{view.contactName} · {view.contactPhone}</Descriptions.Item>
              <Descriptions.Item label="Account">{view.user?.name} · {view.user?.email}</Descriptions.Item>
              {view.note && <Descriptions.Item label="Note">{view.note}</Descriptions.Item>}
              <Descriptions.Item label="Payment">{view.payment ? `${view.payment.method} · ${view.payment.status} · ${view.payment.reference}` : "Not paid"}</Descriptions.Item>
              <Descriptions.Item label="Created">{date(view.createdAt, { dateStyle: "medium", timeStyle: "short" } as Intl.DateTimeFormatOptions)}</Descriptions.Item>
            </Descriptions>
            <Typography.Title level={5} style={{ marginTop: 20 }}>Items</Typography.Title>
            <Table
              size="small"
              rowKey={(_, i) => String(i)}
              pagination={false}
              dataSource={view.items.lines}
              columns={[
                { title: "Item", render: (_, l) => <span>{l.title}<br /><span className="text-xs text-slate-400">{l.detail}</span></span> },
                { title: "Amount", width: 110, render: (_, l) => taka(l.amount) },
              ]}
              summary={() => (
                <Table.Summary.Row>
                  <Table.Summary.Cell index={0}><b>Total</b></Table.Summary.Cell>
                  <Table.Summary.Cell index={1}><b>{taka(view.totalEstimate)}</b></Table.Summary.Cell>
                </Table.Summary.Row>
              )}
            />
          </>
        )}
      </Drawer>
    </div>
  );
}
