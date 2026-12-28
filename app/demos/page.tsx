import type { Metadata } from "next";
import { DemosClient } from "@/components/demos-client";

export const metadata: Metadata = {
  title: "Demo Thực Chiến — Nguyễn Phạm Công Anh",
  description:
    "3 hệ thống AI & tự động hóa thực chiến cho doanh nghiệp Việt: A2UI Sales Chatbot, Agent kê bản nháp MCP HTKK, và Phòng thủ 2 lớp DSH Plugins + Langfuse Gateway.",
};

export default function DemosPage() {
  return <DemosClient />;
}
