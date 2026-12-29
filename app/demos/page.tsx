import type { Metadata } from "next";
import { DemosClient } from "@/components/demos-client";

export const metadata: Metadata = {
  title: "Demo Thực Chiến — Nguyễn Phạm Công Anh",
  description:
    "2 hệ thống AI & tự động hóa thực chiến cho doanh nghiệp Việt: A2UI Sales Chatbot và Agent Kế toán – Thuế – HCNS (lõi DeepSeek Harness, MCP HTKK bản nháp & Langfuse Gateway).",
};

export default function DemosPage() {
  return <DemosClient />;
}
