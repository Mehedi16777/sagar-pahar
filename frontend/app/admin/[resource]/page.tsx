"use client";

import { use } from "react";
import { Result } from "antd";
import { RESOURCES } from "@/components/admin/config";
import ResourcePage from "@/components/admin/ResourcePage";

export default function AdminResource({ params }: { params: Promise<{ resource: string }> }) {
  const { resource } = use(params);
  if (!RESOURCES[resource]) return <Result status="404" title="Unknown section" />;
  // key resets table/filter state when switching sections
  return <ResourcePage key={resource} resource={resource} />;
}
