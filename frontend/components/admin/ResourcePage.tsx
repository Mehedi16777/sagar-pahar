"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  App,
  Button,
  Col,
  Form,
  Input,
  InputNumber,
  Modal,
  Popconfirm,
  Row,
  Select,
  Space,
  Switch,
  Table,
  Tag,
  Typography,
} from "antd";
import type { ColumnsType } from "antd/es/table";
import { DeleteOutlined, EditOutlined, PlusOutlined, ReloadOutlined } from "@ant-design/icons";
import { api } from "@/lib/api";
import { date, taka } from "@/lib/format";
import type { Page } from "@/lib/types";
import { RESOURCES, type FieldDef } from "./config";
import { useAdminOptions } from "./options";

type Row = Record<string, unknown> & { id: string };

const get = (row: Row, path: string) => path.split(".").reduce<unknown>((v, k) => (v as Record<string, unknown> | undefined)?.[k], row);
const toDateInput = (v: unknown) => (v ? String(v).slice(0, 10) : "");

export default function ResourcePage({ resource }: { resource: string }) {
  const def = RESOURCES[resource];
  const { message } = App.useApp();
  const options = useAdminOptions();
  const [data, setData] = useState<Page<Row> | null>(null);
  const [page, setPage] = useState(1);
  const [q, setQ] = useState("");
  const [destinationId, setDestinationId] = useState<string>();
  const [loading, setLoading] = useState(false);
  const [editing, setEditing] = useState<Row | "new" | null>(null);
  const [saving, setSaving] = useState(false);
  const [form] = Form.useForm();
  const formDestination = Form.useWatch("destinationId", form);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({ page: String(page), pageSize: "15" });
      if (q) params.set("q", q);
      if (destinationId) params.set("destinationId", destinationId);
      setData(await api<Page<Row>>(`/admin/r/${resource}?${params}`));
    } catch (e) {
      message.error((e as Error).message);
    } finally {
      setLoading(false);
    }
  }, [resource, page, q, destinationId, message]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- refetch when filters change; the loader flips its own loading flag
    load();
  }, [load]);

  function open(row: Row | "new") {
    setEditing(row);
    const source = row === "new" ? def.defaults ?? {} : row;
    const values: Record<string, unknown> = {};
    for (const f of def.fields) {
      const v = source[f.name];
      values[f.name] = f.kind === "date" ? toDateInput(v) : f.kind === "json" ? (v === null || v === undefined ? "" : JSON.stringify(v, null, 2)) : v;
    }
    form.setFieldsValue(values);
  }

  async function save() {
    const values = await form.validateFields();
    for (const f of def.fields) {
      if (f.kind === "json" && values[f.name]) {
        try {
          values[f.name] = JSON.parse(values[f.name]);
        } catch {
          message.error(`${f.label}: invalid JSON`);
          return;
        }
      }
    }
    setSaving(true);
    try {
      if (editing === "new") await api(`/admin/r/${resource}`, { method: "POST", json: values });
      else if (editing) await api(`/admin/r/${resource}/${editing.id}`, { method: "PATCH", json: values });
      message.success(`${def.singular[0].toUpperCase()}${def.singular.slice(1)} saved`);
      setEditing(null);
      load();
    } catch (e) {
      message.error((e as Error).message);
    } finally {
      setSaving(false);
    }
  }

  async function remove(row: Row) {
    try {
      await api(`/admin/r/${resource}/${row.id}`, { method: "DELETE" });
      message.success("Deleted");
      load();
    } catch (e) {
      message.error((e as Error).message);
    }
  }

  const columns = useMemo<ColumnsType<Row>>(() => {
    const cols: ColumnsType<Row> = def.columns.map((c) => ({
      key: c.key,
      title: c.title,
      width: c.width,
      ellipsis: !c.width,
      render: (_: unknown, row: Row) => {
        const v = get(row, c.path ?? c.key);
        switch (c.kind) {
          case "money":
            return taka(v as number);
          case "bool":
            return v ? <Tag color="green">Yes</Tag> : <Tag>No</Tag>;
          case "date":
            return v ? date(v as string) : "—";
          case "tag":
            return <Tag color="blue">{String(v ?? "—")}</Tag>;
          case "rating":
            return v ? `★ ${Number(v).toFixed(1)}` : "—";
          default:
            return v === null || v === undefined || v === "" ? "—" : String(v);
        }
      },
    }));
    if (def.fields.length || def.canDelete !== false) {
      cols.push({
        key: "actions",
        title: "",
        width: 110,
        fixed: "right",
        render: (_: unknown, row: Row) => (
          <Space>
            {def.fields.length > 0 && <Button size="small" icon={<EditOutlined />} onClick={() => open(row)} />}
            {def.canDelete !== false && (
              <Popconfirm title={`Delete this ${def.singular}?`} okText="Delete" okButtonProps={{ danger: true }} onConfirm={() => remove(row)}>
                <Button size="small" danger icon={<DeleteOutlined />} />
              </Popconfirm>
            )}
          </Space>
        ),
      });
    }
    return cols;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [def]);

  function input(f: FieldDef) {
    switch (f.kind) {
      case "textarea":
        return <Input.TextArea rows={3} />;
      case "number":
        return <InputNumber className="w-full" style={{ width: "100%" }} />;
      case "money":
        return <InputNumber min={0} prefix="৳" style={{ width: "100%" }} />;
      case "switch":
        return <Switch />;
      case "date":
        return <Input type="date" />;
      case "tags":
        return <Select mode="tags" tokenSeparators={[","]} open={false} suffixIcon={null} placeholder="Type and press Enter" />;
      case "json":
        return <Input.TextArea rows={5} style={{ fontFamily: "monospace", fontSize: 12 }} />;
      case "select":
        return <Select options={(f.options ?? []).map((o) => ({ value: o, label: o }))} allowClear={!f.required} />;
      case "destination":
        return <Select allowClear={!f.required} options={options?.destinations.map((d) => ({ value: d.id, label: d.name }))} />;
      case "provider":
        return <Select options={options?.providers.map((p) => ({ value: p.id, label: p.businessName }))} />;
      case "package":
        return <Select allowClear options={options?.packages.map((p) => ({ value: p.id, label: p.title }))} />;
      case "area":
        return (
          <Select
            allowClear
            options={options?.areas.filter((a) => !formDestination || a.destinationId === formDestination).map((a) => ({ value: a.id, label: a.name }))}
          />
        );
      default:
        return <Input />;
    }
  }

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <Typography.Title level={3} style={{ margin: 0 }}>{def.title}</Typography.Title>
          <Typography.Text type="secondary">{data ? `${data.total} records` : "Loading…"}</Typography.Text>
        </div>
        <Space wrap>
          {def.filterByDestination && (
            <Select
              allowClear
              placeholder="All destinations"
              style={{ width: 190 }}
              value={destinationId}
              onChange={(v) => { setDestinationId(v); setPage(1); }}
              options={options?.destinations.map((d) => ({ value: d.id, label: d.name }))}
            />
          )}
          <Input.Search placeholder="Search…" allowClear onSearch={(v) => { setQ(v); setPage(1); }} style={{ width: 220 }} />
          <Button icon={<ReloadOutlined />} onClick={load} />
          {def.canCreate !== false && (
            <Button type="primary" icon={<PlusOutlined />} onClick={() => open("new")}>
              New {def.singular}
            </Button>
          )}
        </Space>
      </div>

      <Table<Row>
        rowKey="id"
        size="middle"
        loading={loading}
        columns={columns}
        dataSource={data?.items ?? []}
        scroll={{ x: 900 }}
        pagination={{ current: page, pageSize: 15, total: data?.total ?? 0, onChange: setPage, showSizeChanger: false }}
      />

      <Modal
        open={editing !== null}
        title={editing === "new" ? `New ${def.singular}` : `Edit ${def.singular}`}
        onCancel={() => setEditing(null)}
        onOk={save}
        okText="Save"
        confirmLoading={saving}
        width={760}
        destroyOnHidden
      >
        <Form form={form} layout="vertical" className="mt-4">
          <Row gutter={16}>
            {def.fields.map((f) => (
              <Col key={f.name} span={f.span === 2 || f.kind === "textarea" || f.kind === "json" ? 24 : 12}>
                <Form.Item
                  name={f.name}
                  label={f.label}
                  help={f.help}
                  rules={f.required ? [{ required: true, message: `${f.label} is required` }] : undefined}
                  valuePropName={f.kind === "switch" ? "checked" : "value"}
                >
                  {input(f)}
                </Form.Item>
              </Col>
            ))}
          </Row>
        </Form>
      </Modal>
    </div>
  );
}
