"use client";

import { useEffect, useState } from "react";
import { App, Button, Card, Col, Form, Input, Row, Typography } from "antd";
import { SaveOutlined } from "@ant-design/icons";
import { api } from "@/lib/api";
import type { SiteSettings } from "@/lib/types";

const GROUPS: { key: keyof SiteSettings; title: string; fields: { name: string; label: string; textarea?: boolean }[] }[] = [
  { key: "site", title: "Brand", fields: [{ name: "name", label: "Site name" }, { name: "tagline", label: "Tagline" }, { name: "description", label: "Description", textarea: true }] },
  {
    key: "home",
    title: "Home page",
    fields: [
      { name: "heroKicker", label: "Hero badge" },
      { name: "heroTitle", label: "Hero title" },
      { name: "heroSubtitle", label: "Hero subtitle", textarea: true },
      { name: "announcement", label: "Announcement bar (empty to hide)", textarea: true },
    ],
  },
  { key: "contact", title: "Contact", fields: [{ name: "phone", label: "Phone" }, { name: "email", label: "Email" }, { name: "address", label: "Address" }, { name: "hours", label: "Opening hours" }] },
  { key: "social", title: "Social links", fields: [{ name: "facebook", label: "Facebook URL" }, { name: "instagram", label: "Instagram URL" }, { name: "youtube", label: "YouTube URL" }, { name: "linkedin", label: "LinkedIn URL" }] },
  { key: "footer", title: "Footer", fields: [{ name: "about", label: "About text", textarea: true }, { name: "disclaimer", label: "Disclaimer", textarea: true }] },
];

function Group({ group, initial }: { group: (typeof GROUPS)[number]; initial: Record<string, string> | undefined }) {
  const { message } = App.useApp();
  const [form] = Form.useForm();
  const [saving, setSaving] = useState(false);
  useEffect(() => form.setFieldsValue(initial ?? {}), [form, initial]);

  async function save() {
    setSaving(true);
    try {
      await api(`/admin/settings/${group.key}`, { method: "PUT", json: { value: form.getFieldsValue() } });
      message.success(`${group.title} saved — live on the site now`);
    } catch (e) {
      message.error((e as Error).message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <Card title={group.title} extra={<Button type="primary" icon={<SaveOutlined />} loading={saving} onClick={save}>Save</Button>}>
      <Form form={form} layout="vertical">
        {group.fields.map((f) => (
          <Form.Item key={f.name} name={f.name} label={f.label}>
            {f.textarea ? <Input.TextArea rows={3} /> : <Input />}
          </Form.Item>
        ))}
      </Form>
    </Card>
  );
}

export default function SettingsPage() {
  const [settings, setSettings] = useState<SiteSettings | null>(null);
  useEffect(() => {
    api<SiteSettings>("/admin/settings").then(setSettings);
  }, []);
  return (
    <div>
      <Typography.Title level={3} style={{ marginTop: 0 }}>Site settings</Typography.Title>
      <Typography.Paragraph type="secondary">Everything here feeds the public site — hero, announcement bar, footer and contact details.</Typography.Paragraph>
      {settings && (
        <Row gutter={[16, 16]}>
          {GROUPS.map((g) => (
            <Col key={g.key} xs={24} lg={12}>
              <Group group={g} initial={settings[g.key] as Record<string, string> | undefined} />
            </Col>
          ))}
        </Row>
      )}
    </div>
  );
}
