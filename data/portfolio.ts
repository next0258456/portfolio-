const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export type Lang = "vi" | "en";

export type PillarId = "finance" | "model" | "data" | "ai";

export type LocalizedText = {
  vi: string;
  en: string;
};

export type PillarMetric = {
  value: string;
  label: LocalizedText;
  note: LocalizedText;
};

export type ProjectItem = {
  id: string;
  title: string;
  subtitle: LocalizedText;
  description: LocalizedText;
  highlights: {
    vi: string[];
    en: string[];
  };
  tags: string[];
  repoUrl?: string;
  repoLabel?: string;
};

export type PillarData = {
  id: PillarId;
  index: string;
  accent: string;
  accentSoft: string;
  accentBorder: string;
  sheetImage: string;
  sheetCode: string;
  title: LocalizedText;
  shortTitle: LocalizedText;
  sheetDetail: LocalizedText;
  tagline: LocalizedText;
  thesis: LocalizedText;
  topMetric: {
    value: string;
    label: LocalizedText;
  };
  metrics: PillarMetric[];
  tags: string[];
  projects: ProjectItem[];
};

export type ExperienceItem = {
  id: string;
  org: string;
  role: LocalizedText;
  period: LocalizedText;
  badge: LocalizedText;
  summary: LocalizedText;
  bullets: {
    vi: string[];
    en: string[];
  };
};

export type AppliedDemoItem = {
  id: string;
  code: string;
  domain: LocalizedText;
  accent: string;
  accentSoft: string;
  accentBorder: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  problem: LocalizedText;
  howItWorks: {
    vi: string[];
    en: string[];
  };
  metrics: {
    value: string;
    label: LocalizedText;
  }[];
  tags: string[];
  statusNote: LocalizedText;
  repoUrl?: string;
  repoLabel?: string;
};

export const PROFILE = {
  name: "Nguyễn Phạm Công Anh",
  shortName: "CÔNG ANH",
  wordmark: "CONGANH",
  role: {
    vi: "Kỹ sư Hệ thống AI, Dữ liệu & Mô hình Định lượng",
    en: "AI, Data & Quantitative Systems Engineer",
  },
  location: {
    vi: "TP. Hồ Chí Minh, Việt Nam",
    en: "Ho Chi Minh City, Vietnam",
  },
  email: "0935226485a@gmail.com",
  github: "https://github.com/next0258456",
  githubHandle: "github.com/next0258456",
  folder: {
    title: {
      vi: "HỒ SƠ KỸ THUẬT",
      en: "SYSTEMS DOSSIER",
    },
    subtitle: {
      vi: "Tài chính · Mô hình · Dữ liệu · AI",
      en: "Finance · Model · Data · AI",
    },
    line: {
      vi: "Nguyễn Phạm Công Anh · TP. HCM · 2026",
      en: "Nguyen Pham Cong Anh · HCMC · 2026",
    },
    footer: {
      vi: "Bấm để mở 4 trụ cột",
      en: "Click for 4 pillars",
    },
    openLabel: {
      vi: "Mở hồ sơ",
      en: "Open file",
    },
    closeLabel: {
      vi: "Đóng hồ sơ",
      en: "Close file",
    },
    scrollCue: {
      vi: "Kinh nghiệm & Liên hệ",
      en: "Experience & Contact",
    },
  },
};

export const UI_COPY = {
  nav: {
    demos: { vi: "Demo thực chiến", en: "Applied Demos" },
    experience: { vi: "Kinh nghiệm", en: "Experience" },
    contact: { vi: "Liên hệ", en: "Contact" },
  },
  pillarsSection: {
    eyebrow: { vi: "KIẾN TRÚC NĂNG LỰC CỐT LÕI", en: "CORE ARCHITECTURE" },
    heading: { vi: "4 Trụ Cột Kỹ Thuật", en: "Four Engineering Pillars" },
    subheading: {
      vi: "Từ tư duy kiểm soát dòng tiền tài chính, mô hình chuỗi thời gian & mô phỏng không gian, đến hạ tầng Lakehouse tối giản và hệ thống AI Agent có kiểm chứng.",
      en: "From capital & unit-economics discipline, time-series and spatial modeling, to lean single-node Lakehouse infrastructure and verified agentic AI systems.",
    },
    showAll: { vi: "Xem cả 4 trụ cột", en: "All 4 Pillars" },
    backToFolder: { vi: "Quay lại hồ sơ", en: "Back to folder" },
    inspectHint: { vi: "Nhấn vào thẻ để xem hồ sơ chi tiết", en: "Select a pillar to inspect dossier" },
    selectedProjects: { vi: "Hệ thống & Dự án tiêu biểu", en: "Selected Systems & Case Studies" },
    viewRepo: { vi: "Xem trên GitHub", en: "View on GitHub" },
  },
  experienceSection: {
    eyebrow: { vi: "HÀNH TRÌNH & CÔNG NGHỆ", en: "BACKGROUND & STACK" },
    heading: { vi: "Kinh nghiệm & Nền tảng", en: "Experience & Foundation" },
    stackHeading: { vi: "Ma trận Công nghệ theo 4 Trụ cột", en: "4-Pillar Tech Matrix" },
  },
  footer: {
    eyebrow: { vi: "KẾT NỐI", en: "GET IN TOUCH" },
    heading: {
      vi: "Sẵn sàng trao đổi về AI Systems, Data Platform & Quant Modeling.",
      en: "Open to discussing AI Systems, Data Platforms & Quant Modeling.",
    },
    copyEmail: { vi: "Sao chép Email", en: "Copy Email" },
    copied: { vi: "Đã sao chép!", en: "Copied!" },
    rights: {
      vi: "Xây dựng trên nền Next.js & Tailwind CSS · Dữ liệu từ hệ sinh thái Yggdrasil.",
      en: "Built with Next.js & Tailwind CSS · Grounded in the Yggdrasil ecosystem.",
    },
  },
};

export const PILLARS: PillarData[] = [
  {
    id: "finance",
    index: "01",
    accent: "#34d399",
    accentSoft: "rgba(52, 211, 153, 0.12)",
    accentBorder: "rgba(52, 211, 153, 0.35)",
    sheetImage: `${BASE_PATH}/pillars/01-finance.svg`,
    sheetCode: "01 / FIN",
    title: { vi: "Tài chính", en: "Finance" },
    shortTitle: { vi: "Tài chính", en: "Finance" },
    sheetDetail: {
      vi: "WorldQuant · AI FinOps · Kinh tế đơn vị",
      en: "WorldQuant · AI FinOps · Unit Economics",
    },
    tagline: {
      vi: "Kiểm soát chi phí AI, quản trị rủi ro & tối ưu hiệu quả dòng tiền vận hành",
      en: "AI cost governance, quantitative risk control & operational unit economics",
    },
    thesis: {
      vi: "Nền tảng Tài chính Ngân hàng (HUTECH) kết hợp cùng thực chiến mô hình tại WorldQuant giúp mọi kiến trúc kỹ thuật mình thiết kế đều quy chiếu về chi phí/lượt (unit economics), giới hạn ngân sách cứng (Hard Spend Cap) và bài toán CAPEX/OPEX thực tế.",
      en: "A Finance & Banking foundation (HUTECH) paired with quantitative modeling at WorldQuant anchors every technical architecture I build in strict unit economics, hard budget caps, and real-world CAPEX/OPEX trade-offs.",
    },
    topMetric: {
      value: "~9–12đ",
      label: { vi: "Chi phí / lượt hội thoại AI", en: "Cost per AI turn" },
    },
    metrics: [
      {
        value: "~9–12đ",
        label: { vi: "Chi phí / lượt thực tế", en: "Actual cost / turn" },
        note: { vi: "Trợ lý AI Thương mại điện tử", en: "E-Commerce AI Assistant" },
      },
      {
        value: "100%",
        label: { vi: "Hard Spend Cap", en: "Hard Spend Cap" },
        note: { vi: "LiteLLM + Langfuse Cost Center", en: "LiteLLM + Langfuse Cost Center" },
      },
      {
        value: "HUTECH",
        label: { vi: "Tài chính Ngân hàng", en: "Finance & Banking" },
        note: { vi: "Cử nhân · Niên khóa 2020", en: "B.S. Degree · Cohort 2020" },
      },
    ],
    tags: ["AI FinOps", "Model Explainability", "LiteLLM Spend Cap", "Langfuse Audit", "Unit Economics", "Risk Control", "CAPEX/OPEX"],
    projects: [
      {
        id: "yggdrasil-finops",
        title: "AI FinOps & Cost Governance (02-langfuse)",
        subtitle: {
          vi: "Cổng quản trị lưu lượng LLM & hạch toán chi phí theo phòng ban",
          en: "LLM traffic gateway with hard spend caps & department cost-center auditing",
        },
        description: {
          vi: "Phân hệ quản trị chi phí trong Yggdrasil Triad AI Platform, chặn đứng rủi ro cháy ngân sách API nhờ LiteLLM Hard Spend Cap kết hợp Langfuse v4 OTLP Tracing.",
          en: "Cost-governance module inside the Yggdrasil Triad AI Platform, preventing runaway LLM token bills via LiteLLM Hard Spend Caps and Langfuse v4 OTLP tracing.",
        },
        highlights: {
          vi: [
            "Áp đặt Hard Spend Cap & Rate Limit tự ngắt theo từng API key / Cost Center.",
            "Xuất bảng kê chi phí token minh bạch phục vụ đối soát Kế toán doanh nghiệp.",
            "Tối ưu định tuyến model giúp giảm chi phí vận hành trợ lý AI xuống ~9–12đ/lượt.",
          ],
          en: [
            "Enforces per-key / per-cost-center Hard Spend Caps and rate limits.",
            "Exports granular token cost ledgers ready for enterprise accounting reconciliation.",
            "Model routing optimization driving production AI assistant cost down to ~9–12 VND/turn.",
          ],
        },
        tags: ["LiteLLM Proxy", "Langfuse v4", "OTLP Trace", "Cost Center Audit"],
        repoUrl: "https://github.com/next0258456/Yggdrasil",
        repoLabel: "next0258456/Yggdrasil",
      },
      {
        id: "quant-unit-economics",
        title: "Model Explainability, Quant Risk & Unit Economics",
        subtitle: {
          vi: "Thuyết minh cơ sở kinh tế mô hình dự báo, thẩm định rủi ro & tối ưu CAPEX",
          en: "Forecasting Model Explainability, Economic Rationale & CAPEX/Risk Optimization",
        },
        description: {
          vi: "Không chỉ dừng ở chạy Backtest: viết thuyết minh luận giải cơ chế kinh tế, phân rã đóng góp tín hiệu (Signal Attribution) và điều kiện gãy mô hình cho các mô hình dự báo tài chính tại WorldQuant, đồng thời xây dựng mô hình CAPEX/OPEX, dòng tiền NCF, IRR (5–10 năm) & tối ưu Deadhead cho đội xe buýt điện và trạm sạc.",
          en: "Going beyond raw backtesting: authoring economic rationale, signal attribution, and failure-mode analyses for quantitative forecasting models at WorldQuant — paired with CAPEX/OPEX, NCF, IRR (5–10 year), and deadhead optimization modeling for EV bus fleets and charging depots.",
        },
        highlights: {
          vi: [
            "Viết giải trình cơ sở kinh tế (Economic Rationale) & phân tích độ nhạy theo chu kỳ thị trường cho từng mô hình dự báo.",
            "Backtesting hàng ngàn kịch bản kiểm soát drawdown, kết hợp mô hình tài chính đầu tư CAPEX/OPEX, NCF, IRR (5–10 năm) trên 3.000+ ô H3.",
          ],
          en: [
            "Authored economic rationale, driver attribution, and market-regime sensitivity documentation for forecasting models.",
            "Historical backtesting across thousands of scenarios paired with CAPEX/OPEX, NCF, and IRR (5–10 year) investment modeling across 3,000+ H3 cells.",
          ],
        },
        tags: ["WorldQuant", "Model Explainability", "Economic Rationale", "Backtesting", "Uber H3 Cost Map"],
        repoUrl: "https://github.com/next0258456/futa_dashboard",
        repoLabel: "next0258456/futa_dashboard",
      },
      {
        id: "project-financial-advisory",
        title: "Project Financial Advisory & Systems Rollout",
        subtitle: {
          vi: "Tư vấn tài chính dự án, đánh giá tầm nhìn & triển khai hệ thống sát bài toán kinh doanh",
          en: "Project Financial Advisory, Feasibility & Business-Aligned Systems Implementation",
        },
        description: {
          vi: "Đứng ở điểm giao giữa ban lãnh đạo và đội ngũ kỹ thuật để tư vấn bài toán tài chính dự án: đánh giá tính khả thi, cấu trúc CAPEX/OPEX, điểm hòa vốn & ROI trước khi chốt kiến trúc và triển khai hệ thống Data/AI/ERP thực tế.",
          en: "Bridging leadership and engineering on project finance: evaluating business-case feasibility, CAPEX/OPEX structure, breakeven, and ROI before scoping and rolling out Data, AI, or ERP systems into production.",
        },
        highlights: {
          vi: [
            "Chuyển hóa tầm nhìn sản phẩm thành lộ trình triển khai hệ thống phân pha, đo được hiệu quả hoàn vốn theo từng giai đoạn.",
            "Tránh bẫy over-engineering (đầu tư hạ tầng quá mức) bằng tư duy chi phí cơ hội và tối ưu tổng chi phí sở hữu (TCO).",
          ],
          en: [
            "Translates strategic product vision into phased system rollouts with measurable stage-gate ROI.",
            "Prevents infrastructure over-engineering using opportunity-cost analysis and Total Cost of Ownership (TCO) discipline.",
          ],
        },
        tags: ["Project Advisory", "Feasibility & ROI", "CAPEX / OPEX", "Systems Rollout"],
      },
      {
        id: "accounting-tax-equity",
        title: "Accounting, Tax Fundamentals & Equity Analysis",
        subtitle: {
          vi: "Kế toán – Thuế cơ bản & Phân tích chứng khoán phục vụ thiết kế dữ liệu và tư vấn vận hành",
          en: "Accounting & Tax Basics + Equity Analysis for Finance-Grade Data & Advisory",
        },
        description: {
          vi: "Nắm vững nghiệp vụ kế toán, thuế doanh nghiệp cơ bản và kỹ năng đọc – phân tích báo cáo tài chính cổ phiếu, giúp giao tiếp thẳng với CFO/Kế toán trưởng và thiết kế schema ERP, Data Warehouse chuẩn logic hạch toán.",
          en: "Grounded in corporate accounting, basic tax compliance, and public-equity financial statement analysis — enabling direct alignment with CFOs/Chief Accountants and finance-accurate ERP/BI data modeling.",
        },
        highlights: {
          vi: [
            "Đọc hiểu 3 báo cáo tài chính (P&L, Bảng cân đối, Lưu chuyển tiền tệ), phân loại chi phí/thuế đầu vào – đầu ra khi dựng hệ thống đối soát.",
            "Ứng dụng tư duy phân tích cơ bản doanh nghiệp niêm yết để đánh giá sức khỏe dòng tiền và biên lợi nhuận của dự án triển khai.",
          ],
          en: [
            "Fluent across P&L, Balance Sheet, Cash Flow, and basic tax/cost classification when designing financial reconciliation pipelines.",
            "Applies public-equity fundamental analysis to benchmark cashflow health and unit margins on client deployments.",
          ],
        },
        tags: ["Financial Statements", "Accounting & Tax Basics", "Equity Analysis", "ERP / BI Alignment"],
      },
    ],
  },
  {
    id: "model",
    index: "02",
    accent: "#60a5fa",
    accentSoft: "rgba(96, 165, 250, 0.12)",
    accentBorder: "rgba(96, 165, 250, 0.35)",
    sheetImage: `${BASE_PATH}/pillars/02-model.svg`,
    sheetCode: "02 / MOD",
    title: { vi: "Mô hình", en: "Model" },
    shortTitle: { vi: "Mô hình", en: "Model" },
    sheetDetail: {
      vi: "Vision Mamba · 3D Epipolar · H3 Sim",
      en: "Vision Mamba · 3D Epipolar · H3 Sim",
    },
    tagline: {
      vi: "Mô phỏng sự kiện rời rạc, Deep Learning thị giác (Vision Mamba, 3D Epipolar) & chuỗi thời gian",
      en: "Discrete-event simulation, Vision Mamba & 3D Epipolar geometry, and predictive time-series",
    },
    thesis: {
      vi: "Trải rộng 4 mảng mô hình thực chiến: mô phỏng không gian & Monte Carlo (EV Fleet & Uber H3), học sâu thị giác trên ảnh hiển vi siêu dài (SEAZIT AI Vision Mamba benchmark 15 kiến trúc), tái tạo hình học 3D thuần RGB từ 28 camera không cần LiDAR (Epipolar-Matrix), và dự báo chuỗi thời gian / quan hệ đa bảng (Granite-TTM-R3, NVIDIA Kumo, WorldQuant).",
      en: "Spanning four decision-grade modeling domains: Uber H3 Monte Carlo & Discrete Event Simulation (EV Fleet & Uber H3), ultra-long microscopy deep learning (SEAZIT AI Vision Mamba across 15 architectures), pure-RGB 28-camera 3D geometry without LiDAR (Epipolar-Matrix), and predictive time-series / relational AI (Granite-TTM-R3, NVIDIA Kumo, WorldQuant).",
    },
    topMetric: {
      value: "3,000+",
      label: { vi: "Ô không gian Uber H3", en: "Uber H3 spatial cells" },
    },
    metrics: [
      {
        value: "15 Archs",
        label: { vi: "Vision Mamba / ViTs / MoE", en: "Vision Mamba / ViTs / MoE" },
        note: { vi: "41.9k mẫu cá SEAZIT AI", en: "41.9k SEAZIT specimens" },
      },
      {
        value: "28 Cams",
        label: { vi: "Epipolar 3D thuần RGB", en: "Pure RGB 3D Geometry" },
        note: { vi: "Không cần LiDAR / Radar", en: "Zero LiDAR / Radar" },
      },
      {
        value: "3,000+",
        label: { vi: "Ô Uber H3 & Monte Carlo", en: "Uber H3 & Monte Carlo" },
        note: { vi: "Mô phỏng đội xe & trạm sạc", en: "EV Fleet & Charger Simulation" },
      },
    ],
    tags: ["Vision Mamba", "Epipolar 3D", "Monte Carlo", "Uber H3", "Granite-TTM-R3", "NVIDIA Kumo", "PyTorch"],
    projects: [
      {
        id: "futa-ev-sim",
        title: "EV Fleet Simulation & Financial Engine (futa_dashboard)",
        subtitle: {
          vi: "Mô phỏng sự kiện rời rạc, tối ưu điều phối đội xe buýt điện & mô hình tài chính đầu tư",
          en: "Discrete-event EV bus fleet simulation, depot optimization & investment financial engine",
        },
        description: {
          vi: "Hệ thống mô phỏng vận hành & mô hình tài chính đầu tư, quét song song hàng vạn kịch bản tắc đường và cấu hình trạm sạc trên 3.000+ ô lục giác Uber H3 để giảm km chạy rỗng (Deadhead) và tự động tính toán hiệu quả dòng tiền dự án.",
          en: "Operational simulation & investment financial modeling engine sweeping tens of thousands of traffic congestion and charger-layout scenarios across 3,000+ Uber H3 hex cells to minimize deadhead distance and automate project cashflow projections.",
        },
        highlights: {
          vi: [
            "State Machine + Monte Carlo mô phỏng hàng đợi sạc, SOC pin và khung giờ cao điểm.",
            "Tự động hóa mô hình tài chính CAPEX/OPEX, dòng tiền ròng (NCF) và IRR (5–10 năm) thay thế nhiều file Excel rời rạc.",
            "Trực quan hóa dữ liệu Parquet lớn trên trình duyệt bằng Finos Perspective & Deck.gl.",
          ],
          en: [
            "State Machine + Monte Carlo modeling charger queues, battery SOC, and peak traffic.",
            "Automates CAPEX/OPEX, Net Cash Flow (NCF), and IRR (5–10 year) investment projections, replacing fragmented spreadsheets.",
            "In-browser large Parquet analytics powered by Apache Arrow, Finos Perspective, and Deck.gl.",
          ],
        },
        tags: ["Python", "Monte Carlo", "Uber H3", "CAPEX/OPEX & IRR", "Apache Arrow", "Parquet", "Deck.gl"],
        repoUrl: "https://github.com/next0258456/futa_dashboard",
        repoLabel: "next0258456/futa_dashboard",
      },
      {
        id: "seazit-biosensor",
        title: "SEAZIT AI — Living Biosensor (Vision Mamba)",
        subtitle: {
          vi: "Từ Paper cùng Lab y sinh đến hệ thống camera chụp phôi 3 góc & suy luận ngược độc chất",
          en: "From Lab Paper to a 3-Angle Embryo Imaging Rig & Inverse Toxicology Inference",
        },
        description: {
          vi: "Đồng hành cùng một lab y sinh nhỏ đi từ nghiên cứu paper trên ảnh hiển vi 192×1024px (5.297 mẫu DRF đa góc nhìn + 36.671 mẫu DF) đến giai đoạn gắn camera thực tế vào máy chụp phôi 3 góc để phân loại 13 dị tật Zebrafish và suy luận ngược loại độc chất.",
          en: "Built alongside a small biomedical lab from paper experimentation on 192×1024px microscopy (5,297 multi-view DRF + 36,671 DF specimens) all the way to deploying Vision Mamba on a physical 3-angle embryo imaging camera rig for 13-defect classification and inverse toxicant inference.",
        },
        highlights: {
          vi: [
            "Benchmark 15 kiến trúc thị giác (CNNs, ViTs, Vision Mamba, Deep MoE) giải bài toán liên kết đầu-đuôi 1024px.",
            "Đưa mô hình từ thực nghiệm paper vào phần cứng thực tế: tích hợp camera lên máy chụp phôi 3 góc để trích xuất chữ ký dị tật.",
          ],
          en: [
            "Benchmarked 15 vision architectures (CNNs, ViTs, Vision Mamba, Deep MoE) on 1024px head-to-tail morphology.",
            "Bridged paper research to physical hardware: integrated the model with a 3-angle embryo camera rig for multi-view defect screening.",
          ],
        },
        tags: ["PyTorch", "Vision Mamba", "Deep MoE", "3-Angle Rig", "Bio-Imaging"],
        repoUrl: "https://github.com/next0258456/bio-sensor",
        repoLabel: "next0258456/bio-sensor",
      },
      {
        id: "epipolar-3d",
        title: "Pure RGB 3D Geometry Reconstruction (Epipolar-Matrix)",
        subtitle: {
          vi: "Tái tạo không gian & bản đồ độ sâu 3D đô thị từ 28 camera thuần RGB",
          en: "Multi-camera 3D urban depth & novel-view reconstruction without LiDAR",
        },
        description: {
          vi: "Giải bài toán tái tạo hình học 3D hoàn chỉnh từ ảnh màu 2D RGB bằng thuật toán Ray Casting & hình học Epipolar mà không cần LiDAR hay Radar, khắc phục điểm mù che khuất (Occlusion) của bài toán 2 camera.",
          en: "Reconstructs dense 3D urban geometry and novel views solely from 2D RGB images via Ray Casting & Epipolar Geometry — eliminating LiDAR/Radar and resolving 2-camera occlusion blind spots.",
        },
        highlights: {
          vi: [
            "Mở rộng Ray Casting trên mạng lưới 28 góc nhìn, đối chiếu chéo tia chiếu để khôi phục gờ tường, mái tôn, cột ăng-ten.",
            "Trích xuất bản đồ độ sâu (Depth Map) sắc nét theo từng pixel bất chấp nhiễu loạn quang học.",
          ],
          en: [
            "Scales Ray Casting across a 28-camera rig so rays cross-verify surface intersections on fine rooftops and antennas.",
            "Extracts crisp per-pixel depth maps resilient to optical noise and structural occlusion.",
          ],
        },
        tags: ["Computer Vision", "Epipolar Geometry", "Ray Casting", "3D Depth", "Pure RGB"],
        repoUrl: "https://github.com/next0258456/Epipolar-Matrix",
        repoLabel: "next0258456/Epipolar-Matrix",
      },
      {
        id: "predictive-ts-kumo",
        title: "Predictive Time-Series & Relational AI",
        subtitle: {
          vi: "Dự báo nhu cầu nhập xuất & biến động mùa Mega Sale",
          en: "Zero-shot demand forecasting & multi-table relational prediction",
        },
        description: {
          vi: "Triển khai IBM Granite Time Series (Granite-TTM-R3) cho dự báo chuỗi thời gian siêu nhẹ và thử nghiệm (PoC) NVIDIA Kumo (kumo-engine) trực tiếp trên dữ liệu quan hệ đa bảng.",
          en: "Deployed lightweight IBM Granite Time Series (Granite-TTM-R3) for SKU demand surges and piloted NVIDIA Kumo (kumo-engine) on multi-table relational schemas without manual feature engineering.",
        },
        highlights: {
          vi: [
            "Granite-TTM-R3 dự báo zero-shot / few-shot biến động tồn kho mùa cao điểm.",
            "NVIDIA Kumo PoC kết nối Orders × SKU/OASIN × Sellers loại bỏ feature engineering thủ công.",
          ],
          en: [
            "Zero-shot / few-shot inventory surge forecasting with Granite-TTM-R3.",
            "Relational predictions across Orders × SKU/OASIN × Sellers via NVIDIA Kumo PoC.",
          ],
        },
        tags: ["Granite-TTM-R3", "NVIDIA Kumo", "PyTorch", "Backtesting"],
      },
    ],
  },
  {
    id: "data",
    index: "03",
    accent: "#62c8d4",
    accentSoft: "rgba(98, 200, 212, 0.12)",
    accentBorder: "rgba(98, 200, 212, 0.35)",
    sheetImage: `${BASE_PATH}/pillars/03-data.svg`,
    sheetCode: "03 / DAT",
    title: { vi: "Dữ liệu", en: "Data" },
    shortTitle: { vi: "Dữ liệu", en: "Data" },
    sheetDetail: {
      vi: "Yggdrasil · Bifrost Proxy · Valkyrie",
      en: "Yggdrasil · Bifrost Proxy · Valkyrie",
    },
    tagline: {
      vi: "Single-Node Data Lakehouse: từ chối cụm phân tán cồng kềnh, ép hiệu năng tối đa",
      en: "Single-Node Data Lakehouse: rejecting bloated clusters for sub-second efficiency",
    },
    thesis: {
      vi: "Yggdrasil chia rõ 3 tầng Zero-JVM: Tầng 1 Ingestion kép (n8n API/Webhook + Airflow 3 với DuckDB Scanner Snapshot Diff / Redpanda CDC); Tầng 2 MinIO/Iceberg (Bronze → Polars Gate 1 → Silver → Valkyrie Gate 2 → Gold OBT) đi kèm Bifrost Proxy (Go + DuckDB < 300MB RAM) đồng bộ Catalog sang PostgreSQL Native DuckLake; Tầng 3 Superset nhúng DuckDB :memory: + Redis Cache (< 1ms) & RLS/JWT.",
      en: "Yggdrasil enforces a clean 3-layer Zero-JVM architecture: L1 Dual-Engine Ingestion (n8n API/Webhooks + Airflow 3 with DuckDB Scanner Snapshot Diff / Redpanda CDC); L2 MinIO/Iceberg Medallion (Bronze → Polars Gate 1 → Silver → Valkyrie Gate 2 → Gold OBT) paired with Bifrost Proxy (Go + DuckDB < 300MB RAM) syncing metadata to PostgreSQL Native DuckLake; L3 Superset Embedded DuckDB :memory: + Redis Cache (< 1ms) & RLS/JWT.",
    },
    topMetric: {
      value: "< 300MB",
      label: { vi: "RAM cổng Bifrost Proxy", en: "Bifrost Proxy RAM footprint" },
    },
    metrics: [
      {
        value: "< 300MB",
        label: { vi: "RAM Bifrost Proxy", en: "Bifrost RAM usage" },
        note: { vi: "Go + DuckDB REST Catalog", en: "Go + DuckDB REST Catalog" },
      },
      {
        value: "< 1ms",
        label: { vi: "DuckLake Sync & Redis", en: "DuckLake Sync & Redis" },
        note: { vi: "Zero-JVM Embedded OLAP", en: "Zero-JVM Embedded OLAP" },
      },
      {
        value: "Single-Pass",
        label: { vi: "Valkyrie SQL Compiler", en: "Valkyrie SQL Compiler" },
        note: { vi: "Giảm 50% I/O so với Anti-Join", en: "50% less I/O vs Anti-Join" },
      },
    ],
    tags: ["Apache Iceberg", "DuckDB :memory:", "Bifrost Proxy", "Valkyrie", "Polars", "MinIO / S3", "Airflow 3", "Superset RLS"],
    projects: [
      {
        id: "yggdrasil-core",
        title: "Yggdrasil Data Platform (v0.1)",
        subtitle: {
          vi: "Kiến trúc Lakehouse Zero-JVM 3 tầng Dữ liệu (L1 Ingestion → L2 Storage → L3 Serving)",
          en: "Zero-JVM Lakehouse across L1 Ingestion, L2 Medallion/Catalog & L3 Embedded OLAP",
        },
        description: {
          vi: "Tầng 1 dùng n8n (API/Webhook) và Airflow 3 + DuckDB Scanner (FULL_SNAPSHOT_DIFF 100M dòng ~40s, < 250MB RAM) hoặc Debezium + Redpanda CDC. Tầng 2 lưu Parquet/Iceberg trên MinIO (Bronze → Polars Gate 1 → Silver → Valkyrie Gate 2 → Gold OBT). Tầng 3 Superset nhúng DuckDB :memory: đọc thẳng PostgreSQL DuckLake + Gold Parquet, bọc Redis Cache + RLS/JWT.",
          en: "L1 uses n8n (API/Webhooks) and Airflow 3 + DuckDB Scanner (FULL_SNAPSHOT_DIFF 100M rows in ~40s, < 250MB RAM) or Debezium + Redpanda CDC. L2 stores Iceberg/Parquet on MinIO (Bronze → Polars Gate 1 → Silver → Valkyrie Gate 2 → Gold OBT). L3 embeds DuckDB :memory: inside Superset reading PostgreSQL Native DuckLake + Gold Parquet behind Redis Cache & RLS/JWT.",
        },
        highlights: {
          vi: [
            "Zero-JVM Embedded OLAP: Superset nhúng DuckDB :memory: đọc Native DuckLake (READ_ONLY) không cần Trino/ClickHouse.",
            "Bảo trì Iceberg Snapshot Vacuum định kỳ qua Airflow 3 và tách luồng dữ liệu bẩn sang DLQ.",
          ],
          en: [
            "Zero-JVM Embedded OLAP: Superset embeds DuckDB :memory: over Native DuckLake (READ_ONLY) with no Trino/ClickHouse.",
            "Scheduled Iceberg Snapshot Vacuum via Airflow 3 and automated DLQ quarantine for dirty records.",
          ],
        },
        tags: ["MinIO/S3", "Iceberg", "DuckDB :memory:", "Polars", "Airflow 3", "n8n", "Superset", "Redis"],
        repoUrl: "https://github.com/next0258456/Yggdrasil",
        repoLabel: "next0258456/Yggdrasil",
      },
      {
        id: "bifrost-proxy",
        title: "Bifrost Proxy",
        subtitle: {
          vi: "Iceberg REST Catalog & DuckLake Sync Gateway bằng Golang",
          en: "Golang Iceberg REST Catalog & instant DuckLake Sync Gateway",
        },
        description: {
          vi: "Stateless REST Catalog viết bằng Golang + Embedded DuckDB (< 300MB RAM): tiếp nhận commit chuẩn Iceberg REST (Redpanda, PyIceberg), ẩn hoàn toàn cổng 5432 của PostgreSQL khỏi lớp BI và đồng bộ metadata tức thì sang Native DuckLake Catalog.",
          en: "Stateless Golang + Embedded DuckDB REST Catalog (< 300MB RAM): accepts Iceberg REST commits (Redpanda, PyIceberg), hides PostgreSQL port 5432 from BI engines (Zero Direct JDBC), and syncs metadata instantaneously into Native DuckLake Catalog.",
        },
        highlights: {
          vi: [
            "\"Treo đầu Iceberg, bán thịt DuckLake\": chuẩn Iceberg REST ở vòng ngoài, DuckDB đọc Native DuckLake < 1ms ở vòng trong.",
            "Thay thế Apache Polaris (JVM 500MB–1GB RAM) với Cold Start < 15ms và Tail Latency < 10ms.",
          ],
          en: [
            "Rosetta Stone Catalog: standard Iceberg REST for writers, sub-millisecond Native DuckLake File Pruning for DuckDB/Superset.",
            "Replaces JVM-heavy Polaris (500MB–1GB RAM) with < 15ms cold start and < 10ms tail latency.",
          ],
        },
        tags: ["Golang", "Embedded DuckDB", "PostgreSQL", "Iceberg REST", "DuckLake"],
        repoUrl: "https://github.com/next0258456/bifrost-proxy",
        repoLabel: "next0258456/bifrost-proxy",
      },
      {
        id: "valkyrie-engine",
        title: "Valkyrie Data Contract Engine",
        subtitle: {
          vi: "Trình biên dịch hợp đồng dữ liệu YAML → DuckDB SQL Single-Pass",
          en: "Zero-Fluff YAML Data Contract compiler & Circuit Breaker engine",
        },
        description: {
          vi: "Biên dịch hợp đồng dữ liệu YAML thành một câu SQL CTE vector hóa duy nhất trên DuckDB, tự động phân tách luồng Clean / Dead Letter Queue (DLQ) và kích hoạt Circuit Breaker khi dữ liệu bẩn vượt ngưỡng.",
          en: "Compiles executable YAML contracts into a single vectorized DuckDB SQL pass, splitting Clean vs. Dead Letter Queue (DLQ) outputs and tripping a Circuit Breaker on FAIL_FAST thresholds.",
        },
        highlights: {
          vi: [
            "Out-of-Core Adaptive Execution (TEMPORARY VIEW vs TABLE) xử lý trăm triệu dòng không OOM.",
            "Kiến trúc Zero-Pydantic dùng @dataclass chuẩn, tránh xung đột dependency trong Airflow.",
          ],
          en: [
            "Out-of-Core adaptive execution handling hundreds of millions of rows without OOM.",
            "Zero-Pydantic @dataclass core eliminating dependency conflicts inside Airflow containers.",
          ],
        },
        tags: ["Python", "DuckDB", "YAML Contracts", "Circuit Breaker", "DLQ"],
        repoUrl: "https://github.com/next0258456/valkyrie",
        repoLabel: "next0258456/valkyrie",
      },
      {
        id: "airgapped-sandbox",
        title: "Dynamic Analysis JS Sandbox & Telemetry Engine",
        subtitle: {
          vi: "Lồng kính cách ly mạng tuyệt đối & Telemetry Parquet tốc độ cao (sandbox_project)",
          en: "True Air-Gapped Sandbox, Multi-Protocol Sinkhole & Polars Parquet Telemetry",
        },
        description: {
          vi: "Môi trường phân tích động cách ly mạng Docker (internal: true) với Universal DNS Sinkhole (MAP *), đánh chặn HTTP/S, WebSocket, Raw TCP, gRPC, GraphQL và ghi toàn bộ I/O ra tệp columnar Parquet để Polars truy vấn dưới 0.05s.",
          en: "True Air-Gapped Docker analysis sandbox (internal: true) with Universal DNS Sinkhole, multi-protocol interception (HTTP/S, WebSocket, Raw TCP, gRPC, GraphQL), and Snappy-compressed Parquet telemetry analyzed via Polars in under 0.05s.",
        },
        highlights: {
          vi: [
            "DOM Action Graph Driver tự kích hoạt toàn bộ nút/canvas và cắt vòng lặp bằng băm trạng thái DOM.",
            "Thiết kế Zero-Exploit (bypass_soap: true) chặn đứng tấn công XXE và gán nhãn tự động API khả nghi.",
          ],
          en: [
            "DOM Action Graph Driver auto-explores interactive UI states with DOM-hash cycle pruning.",
            "Zero-Exploit surface (bypass_soap: true) neutralizing XXE while auto-classifying hidden endpoints.",
          ],
        },
        tags: ["Python", "Polars", "PyArrow Parquet", "Docker Air-Gap", "DNS Sinkhole", "Telemetry"],
        repoUrl: "https://github.com/next0258456/sandbox_project",
        repoLabel: "next0258456/sandbox_project",
      },
    ],
  },
  {
    id: "ai",
    index: "04",
    accent: "#c084fc",
    accentSoft: "rgba(192, 132, 252, 0.12)",
    accentBorder: "rgba(192, 132, 252, 0.35)",
    sheetImage: `${BASE_PATH}/pillars/04-ai.svg`,
    sheetCode: "04 / AI",
    title: { vi: "Hệ thống AI", en: "AI Systems" },
    shortTitle: { vi: "AI", en: "AI" },
    sheetDetail: {
      vi: "Mimir AI Layer · Heimdall · A2UI · NIM",
      en: "Mimir AI Layer · Heimdall · A2UI · NIM",
    },
    tagline: {
      vi: "Mimir là toàn bộ tầng AI của Yggdrasil: Trợ lý nhân viên Data-Blind + 3 hướng mở rộng",
      en: "Mimir is Yggdrasil's full AI Layer: Employee Data-Blind Assistant + 3 deployment tracks",
    },
    thesis: {
      vi: "Mimir đảm nhiệm toàn bộ Tầng 4 & 5 của Yggdrasil — khởi đầu từ Agent hỗ trợ nhân viên tra cứu số liệu & SOP không chạm dữ liệu thô (Obsidian Zero-Chunking + Superset RLS), đồng thời hỗ trợ 3 hướng triển khai mở rộng: Điều phối hàng trăm Agent (Heimdall), Tối ưu UX chat tương tác động (A2UI v1.0) và Năng lực đa mô thức (NVIDIA NIM).",
      en: "Mimir powers Yggdrasil's entire Layers 4 & 5 — anchored by an Employee AI Assistant for Data-Blind BI & SOP retrieval (Obsidian Zero-Chunking + Superset RLS), while supporting 3 modular deployment tracks: Multi-Agent Control (Heimdall), Generative Chat UX (A2UI v1.0), and Multimodal Stacks (NVIDIA NIM).",
    },
    topMetric: {
      value: "< 50ms",
      label: { vi: "Saved Metrics Dual-Track", en: "Saved Metrics routing" },
    },
    metrics: [
      {
        value: "< 50ms",
        label: { vi: "Định tuyến Saved Metrics", en: "Saved Metrics route" },
        note: { vi: "Mimir Core Gateway", en: "Mimir Core Gateway" },
      },
      {
        value: "100+",
        label: { vi: "Agents trên ADK Sandbox", en: "Agents in ADK Sandboxes" },
        note: { vi: "Nhánh điều phối Heimdall", en: "Heimdall control track" },
      },
      {
        value: "10 / 10",
        label: { vi: "Red-Team & E2E Eval", en: "Red-Team & E2E Eval" },
        note: { vi: "Chống bịa số & Prompt Injection", en: "Zero hallucination & injection" },
      },
    ],
    tags: ["Mimir AI Layer", "Data-Blind RAG", "Heimdall RTS", "ADK Sandbox", "A2UI v1.0", "NVIDIA NIM", "Obsidian Graph"],
    projects: [
      {
        id: "mimir-gateway",
        title: "Mimir Core — Employee AI & Data-Blind RAG",
        subtitle: {
          vi: "Lõi Tầng AI Yggdrasil: Trợ lý nhân viên tra cứu số liệu & SOP không chạm dữ liệu thô",
          en: "Yggdrasil AI Core: Employee Assistant for Data-Blind BI & SOP Retrieval",
        },
        description: {
          vi: "Phân hệ lõi phục vụ nhân viên tra cứu nghiệp vụ (Tầng 4 & 5): lưu schema và bẫy dữ liệu bằng Obsidian Markdown Graph (Zero-Chunking) kết hợp Hybrid Search (Dense Vector + BM25 + RRF) cho quy trình SOP.",
          en: "Core employee-facing AI gateway (Layers 4 & 5): preserves schema lineage and data traps in an Obsidian Markdown Graph (Zero-Chunking) alongside Hybrid Vector + BM25 + RRF search for company SOPs.",
        },
        highlights: {
          vi: [
            "Định tuyến 3 luồng: Saved Metrics (< 50ms), Ad-hoc Text-to-SQL qua Superset RLS, và SOP Hybrid RAG.",
            "Single-Hop Circuit Breaker khóa cứng hành vi Agent, tuyệt đối không chạm dữ liệu thô.",
          ],
          en: [
            "Three-flow routing: Saved Metrics (< 50ms), Ad-hoc Text-to-SQL via Superset RLS, and SOP Hybrid Search.",
            "Single-Hop Circuit Breaker enforcing strict Data-Blind AI boundaries.",
          ],
        },
        tags: ["MCP Protocol", "Obsidian Graph", "Hybrid Vector + BM25", "RRF", "Superset RLS"],
        repoUrl: "https://github.com/next0258456/mimir",
        repoLabel: "next0258456/mimir",
      },
      {
        id: "heimdall-rts",
        title: "Heimdall — Multi-Agent Control Plane",
        subtitle: {
          vi: "Hướng triển khai 01: 1 người lái hàng trăm Agent với Prompt/Skill CMS, FinOps & ADK Sandbox",
          en: "Track 01 (Orchestration): 1 operator piloting 100+ Agents with CMS, FinOps & ADK Sandboxes",
        },
        description: {
          vi: "Hướng mở rộng điều phối đa Agent do Mimir hỗ trợ: cho phép 1 người điều khiển cùng lúc hàng trăm Agent song song, quản lý quy trình/Prompt/Skill tập trung trên CMS (Langfuse), kiểm soát chi phí từng Agent và cô lập thực thi trong ADK Sandbox.",
          en: "Multi-agent orchestration track supported by Mimir: lets a single operator pilot hundreds of agents in parallel with centralized Prompt/Skill CMS (Langfuse), per-agent FinOps cost control, and ADK-standard execution sandboxes.",
        },
        highlights: {
          vi: [
            "Quản trị quy trình, phiên bản Prompt & Skill tập trung trên CMS kèm giám sát chi phí theo từng Agent.",
            "Mỗi worker chạy độc lập trong ADK Sandbox (1 Task = 1 Fresh Context, 0% Context Pollution) qua Horizontal GitLens DAG.",
          ],
          en: [
            "Centralized workflow, Prompt & Skill versioning on CMS paired with granular per-agent cost governance.",
            "Each worker executes inside an isolated ADK Sandbox (1 Task = 1 Fresh Context, 0% Context Pollution) over a Horizontal GitLens DAG.",
          ],
        },
        tags: ["ADK Sandbox", "Prompt & Skill CMS", "Agent FinOps", "100+ Agents", "Spec Kit & TDD", "GitLens DAG"],
      },
      {
        id: "ecommerce-ai-eval",
        title: "A2UI v1.0 — Generative Chat UX",
        subtitle: {
          vi: "Hướng triển khai 02: Tối ưu trải nghiệm chat AI bằng widget tương tác động thay cho tường chữ",
          en: "Track 02 (Chat UX): Replacing plain-text walls with streaming A2UI v1.0 native widgets",
        },
        description: {
          vi: "Tính năng giao diện hội thoại mà Mimir hỗ trợ cho kênh khách hàng & nhân viên: Agent tự stream thẻ chọn biến thể, tồn kho thời gian thực qua Webhook, khuyến mãi và nhận diện ảnh sản phẩm ngay trong khung chat.",
          en: "Interactive chat-UX capability supported by Mimir for customer and staff portals: streams dynamic A2UI v1.0 variant pickers, live Webhook inventory, promos, and multimodal image search directly inside the chat.",
        },
        highlights: {
          vi: [
            "Tối ưu trải nghiệm hội thoại đa phương thức: nhận ảnh đầu vào, đối chiếu dữ liệu thật và render UI card tức thì độ trễ thấp.",
            "Bảo chứng chất lượng đầu ra chuẩn production: pass 10/10 kịch bản Playwright Red-Team E2E, giữ chi phí ~9–12đ/lượt.",
          ],
          en: [
            "Low-latency multimodal chat UX: parses product images, queries live inventory webhooks, and streams native A2UI components.",
            "Production-grade verification baseline: 10/10 Playwright Red-Team E2E pass rate at ~9–12 VND/turn.",
          ],
        },
        tags: ["A2UI v1.0", "Generative UI", "FastAPI", "Webhook", "Multimodal", "Playwright"],
      },
      {
        id: "nvidia-nim-framework",
        title: "NVIDIA NIM & NeMo Stack (01-nvidia-framework)",
        subtitle: {
          vi: "Hướng triển khai 03: Nhánh Turnkey chính hãng NVIDIA — không tự code lại bánh xe",
          en: "Track 03 (Turnkey Enterprise NIM): Official NVIDIA stack wired straight into Yggdrasil",
        },
        description: {
          vi: "Nhánh triển khai đóng gói sẵn của NVIDIA (deploy/ai-platform/01-nvidia-framework): thay vì tự xây lại từ đầu, cắm thẳng bộ NIM chính hãng (Nemotron OCR v2, Auto-Ontology, NeMo Retriever RAG, Agent Toolkit & Voice Agent) để doanh nghiệp dùng GPU NVIDIA lên production tức thì.",
          en: "Turnkey enterprise deployment track (deploy/ai-platform/01-nvidia-framework): instead of reinventing the wheel, plugs NVIDIA's official production-ready NIM stack (Nemotron OCR v2, Auto-Ontology, NeMo Retriever, Agent Toolkit & Voice Agent) straight into Yggdrasil.",
        },
        highlights: {
          vi: [
            "Tận dụng trọn bộ module tối ưu sẵn từ NVIDIA (OCR, Auto-Ontology, RAG, Voice Agent) qua Docker Compose, chỉ tập trung đấu nối & ocr-finetune theo dữ liệu riêng.",
            "Tư duy Buy-vs-Build thực dụng: có sẵn chuẩn hãng tối ưu phần cứng NVIDIA thì dùng thẳng, tiết kiệm hàng tháng công R&D.",
          ],
          en: [
            "Leverages NVIDIA's pre-optimized containers (OCR, Auto-Ontology, RAG, Voice Agent) via Docker Compose, focusing effort on integration & domain ocr-finetune.",
            "Pragmatic Buy-vs-Build engineering: ship proven vendor-optimized GPU pipelines rather than rebuilding commodity inference.",
          ],
        },
        tags: ["NVIDIA NIM", "Turnkey Stack", "Nemotron OCR v2", "Auto-Ontology", "NeMo Retriever", "Voice Agent"],
        repoUrl: "https://github.com/next0258456/Yggdrasil",
        repoLabel: "next0258456/Yggdrasil",
      },
    ],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "worldquant",
    org: "WorldQuant Vietnam (BRAIN)",
    role: {
      vi: "Quantitative Research Consultant",
      en: "Quantitative Research Consultant",
    },
    period: { vi: "06/2025 – Hiện tại", en: "06/2025 – Present" },
    badge: { vi: "Tài chính & Mô hình", en: "Finance & Model" },
    summary: {
      vi: "Vượt vòng sát hạch định lượng toàn cầu; tự động hóa pipeline Python chạy và sàng lọc ~5.000 simulations/ngày trên dữ liệu chuỗi thời gian lớn.",
      en: "Passed competitive global quantitative screening; building automated Python pipelines executing and validating ~5,000 simulations/day on large-scale time-series datasets.",
    },
    bullets: {
      vi: [
        "Xây dựng quy trình Python tự động chạy & sàng lọc lên tới ~5.000 simulations/ngày trên tập dữ liệu tài chính lớn.",
        "Viết giải thích & luận giải cơ sở kinh tế (Model Explainability & Economic Rationale): bóc tách lý do tín hiệu hoạt động, độ nhạy chế độ thị trường và điểm gãy rủi ro.",
        "Kiểm soát chặt chỉ số Out-of-Sample, Turnover và tương quan (Correlation) để chống overfitting — tư duy áp dụng trực tiếp vào Eval & Red-Team cho AI Agent.",
      ],
      en: [
        "Built automated Python pipelines executing and screening up to ~5,000 simulations/day on large-scale financial time-series data.",
        "Authored Model Explainability & Economic Rationale memos explaining why signals work, market-regime sensitivity, and failure modes.",
        "Enforced strict Out-of-Sample, Turnover, and Correlation controls against overfitting — directly informing my AI Agent Eval & Red-Team discipline.",
      ],
    },
  },
  {
    id: "yggdrasil",
    org: "Yggdrasil & Applied Systems",
    role: {
      vi: "AI & Data Systems Architect (Độc lập)",
      en: "AI & Data Systems Architect (Independent)",
    },
    period: { vi: "2024 – Hiện tại", en: "2024 – Present" },
    badge: { vi: "Dữ liệu & AI", en: "Data & AI" },
    summary: {
      vi: "Thiết kế hệ sinh thái Yggdrasil (Bifrost, Valkyrie, Mimir, Heimdall, DSH Plugins) và động cơ mô phỏng vận hành kết hợp tài chính đầu tư cho đội xe buýt điện & trạm sạc.",
      en: "Architect of the Yggdrasil ecosystem (Bifrost, Valkyrie, Mimir, Heimdall, DSH Plugins) and an operational simulation & financial engine for EV bus fleets and charging depots.",
    },
    bullets: {
      vi: [
        "Đóng gói Docker Microservices cho Data Lakehouse Single-Node, AI FinOps (Langfuse v4 + LiteLLM) và công cụ AI doanh nghiệp (A2UI, MCP HTKK bản nháp, DSH Plugins).",
        "Xây dựng động cơ mô phỏng điều phối đội xe buýt điện & mặt bằng trạm sạc trên 3.000+ ô Uber H3 tích hợp tính toán CAPEX/OPEX, NCF và IRR (5–10 năm).",
      ],
      en: [
        "Shipped containerized Single-Node Lakehouse, AI FinOps (Langfuse v4 + LiteLLM Hard Spend Cap), and enterprise AI tools (A2UI, draft-only MCP HTKK, DSH Plugins).",
        "Built Discrete Event & Monte Carlo dispatch optimization across 3,000+ Uber H3 cells with automated CAPEX/OPEX, NCF, and IRR (5–10 year) modeling.",
      ],
    },
  },
  {
    id: "hutech",
    org: "Đại học Công nghệ TP. HCM (HUTECH)",
    role: {
      vi: "Cử nhân Tài chính Ngân hàng (Xếp loại Khá)",
      en: "B.S. in Finance & Banking",
    },
    period: { vi: "Niên khóa 2020", en: "Cohort 2020" },
    badge: { vi: "Học vấn", en: "Education" },
    summary: {
      vi: "Nền tảng tài chính định lượng, phân tích đầu tư và quản trị dòng tiền — cầu nối giúp kết hợp ngôn ngữ kinh doanh với kiến trúc hệ thống.",
      en: "Foundation in quantitative finance, corporate cashflow analysis, and risk — bridging business unit economics with systems engineering.",
    },
    bullets: {
      vi: [
        "Kết hợp nền tảng Tài chính chính quy với kỹ thuật phần mềm Python/Golang, Data Engineering và AI Agent.",
      ],
      en: [
        "Bridged formal Finance training with production Python/Golang engineering, Data Lakehouses, and AI Agent architectures.",
      ],
    },
  },
];

export const APPLIED_DEMOS: AppliedDemoItem[] = [
  {
    id: "a2ui-sales-chatbot",
    code: "DEMO 01",
    domain: { vi: "Bán hàng & CSKH", en: "Sales & Support" },
    accent: "#34d399",
    accentSoft: "rgba(52, 211, 153, 0.12)",
    accentBorder: "rgba(52, 211, 153, 0.32)",
    title: {
      vi: "Trợ lý AI tư vấn & thẻ tương tác (A2UI v1.0 + Skills)",
      en: "AI Sales Assistant & Interactive Cards (A2UI v1.0 + Skills)",
    },
    subtitle: {
      vi: "Tư vấn sản phẩm, chọn biến thể và thêm giỏ hàng trực tiếp ngay trong khung chat",
      en: "Guided product consultation, variant selection, and client-side cart inside chat",
    },
    problem: {
      vi: "Chatbot thuần chữ dễ bịa giá, trả lời dài dòng và tốn tiền API khi khách bấm đổi vị hoặc xem lại khuyến mãi.",
      en: "Plain-text chatbots hallucinate prices, give wordy replies, and waste LLM calls on basic UI clicks.",
    },
    howItWorks: {
      vi: [
        "Điều phối bằng n8n self-hosted + Langfuse AI Gateway, dùng thẻ tương tác A2UI v1.0 để khách chọn vị, xem dinh dưỡng/thành phần và thêm giỏ hàng phía trình duyệt — không gọi thừa LLM.",
        "Khóa cứng quy tắc giá bán & khuyến mãi tại máy chủ từ dữ liệu sản phẩm thật, kèm nhận diện ảnh (Vision).",
        "Kiểm thử tự động Playwright E2E đạt 10/10 kịch bản (tư vấn ngân sách, dị ứng, Vision, 4 ca phòng thủ Red-Team chống thao túng giá & prompt injection).",
      ],
      en: [
        "Orchestrated via self-hosted n8n + Langfuse AI Gateway; A2UI v1.0 cards handle variant picking, nutrition flips, and cart actions client-side without extra LLM calls.",
        "Server-side pricing & promo rules anchored to real product data, plus multimodal Vision lookup.",
        "Automated Playwright E2E suite passed 10/10 scenarios (budget advice, allergy checks, image-only input, and 4 Red-Team anti-injection tests).",
      ],
    },
    metrics: [
      { value: "~9–12đ", label: { vi: "Chi phí / lượt chat", en: "Cost / turn" } },
      { value: "10 / 10", label: { vi: "Pass Playwright & Red-Team", en: "E2E & Red-Team pass" } },
    ],
    tags: ["n8n", "A2UI v1.0", "Skills", "Vision", "Playwright", "Langfuse"],
    statusNote: {
      vi: "Private Live Demo — sẵn sàng gửi video ngắn hoặc demo trực tiếp khi trao đổi.",
      en: "Private Live Demo — short walkthrough video or live demo available on request.",
    },
  },
  {
    id: "htkk-mcp-draft",
    code: "DEMO 02",
    domain: { vi: "Kế toán & Thuế VN", en: "Accounting & Tax (VN)" },
    accent: "#60a5fa",
    accentSoft: "rgba(96, 165, 250, 0.12)",
    accentBorder: "rgba(96, 165, 250, 0.32)",
    title: {
      vi: "Agent kê bản nháp tờ khai thuế (MCP HTKK — Draft-only)",
      en: "Tax Declaration Draft Agent (MCP HTKK — Draft-only)",
    },
    subtitle: {
      vi: "Tự động soạn nháp XML chuẩn HTKK & soát lỗi chỉ tiêu — Kế toán trưởng duyệt cuối",
      en: "Schema-validated XML draft preparation — Chief Accountant reviews & submits",
    },
    problem: {
      vi: "Nhập tay hàng chục chỉ tiêu lên phần mềm HTKK rất tốn thời gian, dễ lệch số và dễ sai định dạng XML khi đến kỳ nộp thuế.",
      en: "Manually entering dozens of fields into HTKK is slow, error-prone, and stressful around statutory tax deadlines.",
    },
    howItWorks: {
      vi: [
        "Kết nối trực tiếp qua MCP server chuyên biệt (không phụ thuộc click screenshot dễ vỡ) để tra cứu danh mục, dựng bản nháp tờ khai XML đúng chuẩn XSD của HTKK.",
        "Tự động đối chiếu ràng buộc logic giữa các chỉ tiêu và cảnh báo sớm số liệu bất thường trước khi xuất file nháp.",
        "Thiết kế Human-in-the-Loop bắt buộc: Agent chỉ dừng ở bước bản nháp — Kế toán trưởng kiểm tra lại, bấm duyệt và trực tiếp nộp tờ khai.",
      ],
      en: [
        "Integrates via a structured MCP server (zero fragile screenshot clicking) to look up catalogs and generate HTKK XSD-compliant XML drafts.",
        "Automatically validates cross-field rules and flags anomalies before producing the draft file.",
        "Strict Human-in-the-Loop boundary: the Agent stops at draft creation — the Chief Accountant verifies, approves, and submits.",
      ],
    },
    metrics: [
      { value: "Draft-only", label: { vi: "Không tự ý nộp tờ khai", en: "Never auto-submits" } },
      { value: "XSD", label: { vi: "Chuẩn kiểm định XML", en: "Schema-validated XML" } },
    ],
    tags: ["MCP", "HTKK", "XML / XSD", "Human-in-the-Loop", "Kế toán VN"],
    statusNote: {
      vi: "Bản thử nghiệm nội bộ — trình diễn trực tiếp luồng tạo bản nháp & kiểm tra chỉ tiêu khi phỏng vấn.",
      en: "Internal working prototype — live draft generation & validation walkthrough available on request.",
    },
  },
  {
    id: "dsh-langfuse-governance",
    code: "DEMO 03",
    domain: { vi: "HCNS & Kiểm soát chi phí", en: "HR/Admin & Cost Control" },
    accent: "#c084fc",
    accentSoft: "rgba(192, 132, 252, 0.12)",
    accentBorder: "rgba(192, 132, 252, 0.32)",
    title: {
      vi: "Phòng thủ 2 lớp: DSH Plugins & Langfuse Gateway",
      en: "Two-Layer Safety: DSH Plugins & Langfuse Gateway",
    },
    subtitle: {
      vi: "Xử lý hóa đơn & bảng lương an toàn, có trần chi phí API rõ ràng từng phòng ban",
      en: "Safe invoice & payroll AI workflows with hard API budget caps per department",
    },
    problem: {
      vi: "Nhân sự tự kéo file lương, CCCD, hóa đơn VAT lên Cloud AI gây nguy cơ lộ dữ liệu mật và phát sinh hóa đơn API không kiểm soát.",
      en: "Uploading payroll, IDs, and VAT invoices directly to public AI risks data leaks and runaway API bills.",
    },
    howItWorks: {
      vi: [
        "Lớp 1 — Plugin tại máy trạm (DSH): Local OCR bóc tách hóa đơn/chứng từ hoàn toàn offline (ảnh gốc không rời máy); RAM PII Vault khóa & ẩn danh 2 chiều họ tên, CCCD, STK, bảng lương ngay trên RAM cục bộ — đóng phiên là xóa trắng.",
        "Lớp 2 — Cổng quản trị tập trung (Langfuse Gateway): Đóng vai trò chốt chặn PII dự phòng cuối cùng (fail-safe) nếu plugin lớp 1 lỡ lỗi hoặc sót.",
        "Quản trị chi phí & kiểm toán: Áp trần ngân sách cứng (Hard Spend Cap) theo từng phòng ban, xuất bảng kê sử dụng token sạch bóng dữ liệu mật để Kế toán hạch toán.",
      ],
      en: [
        "Layer 1 — Workstation Plugins (DSH): Local OCR extracts invoices completely offline (raw images never leave the PC); RAM PII Vault masks/restores names, IDs, bank accounts, and payroll strictly in local RAM — wiped when the session closes.",
        "Layer 2 — Central Gateway (Langfuse Gateway): Acts as the final fail-safe PII guardrail in case a Layer 1 plugin fails or misses a token.",
        "FinOps & Audit: Enforces per-department Hard Spend Caps and exports PII-free token usage ledgers ready for accounting reconciliation.",
      ],
    },
    metrics: [
      { value: "2 Lớp", label: { vi: "DSH tại máy + Langfuse cuối", en: "Local DSH + Gateway fail-safe" } },
      { value: "100%", label: { vi: "Trần chi phí (Spend Cap)", en: "Hard Spend Cap enforced" } },
    ],
    tags: ["DSH Plugins", "Local OCR", "RAM PII Vault", "Langfuse Gateway", "Hard Spend Cap"],
    statusNote: {
      vi: "Đã dựng video giới thiệu & bộ kiến trúc Docker trên GitHub (Yggdrasil).",
      en: "Launch walkthrough video & Docker architecture available in the Yggdrasil repo.",
    },
    repoUrl: "https://github.com/next0258456/Yggdrasil",
    repoLabel: "next0258456/Yggdrasil",
  },
];

export const TECH_MATRIX: {
  pillarId: PillarId;
  label: LocalizedText;
  accent: string;
  items: string[];
}[] = [
  {
    pillarId: "finance",
    label: { vi: "01 · Tài chính & FinOps", en: "01 · Finance & FinOps" },
    accent: "#34d399",
    items: ["LiteLLM Hard Spend Cap", "Langfuse v4 Cost Audit", "Model Explainability & Rationale", "Unit Economics", "Risk & Drawdown Control"],
  },
  {
    pillarId: "model",
    label: { vi: "02 · Mô hình & Mô phỏng", en: "02 · Modeling & Sim" },
    accent: "#60a5fa",
    items: ["Vision Mamba & Deep MoE", "Epipolar 3D (28 Cams)", "Monte Carlo & Uber H3", "IBM Granite-TTM-R3", "NVIDIA Kumo & Backtesting"],
  },
  {
    pillarId: "data",
    label: { vi: "03 · Dữ liệu & Lakehouse", en: "03 · Data & Lakehouse" },
    accent: "#62c8d4",
    items: ["Apache Iceberg & DuckLake", "Golang (Bifrost Proxy)", "DuckDB :memory: & Polars", "Valkyrie Data Contracts", "Air-Gapped Parquet Telemetry"],
  },
  {
    pillarId: "ai",
    label: { vi: "04 · Hệ thống AI & Agents", en: "04 · AI Systems & Agents" },
    accent: "#c084fc",
    items: ["FastAPI & AsyncIO", "Hybrid RAG (Vector + BM25)", "Obsidian Zero-Chunking", "MCP & A2UI v1.0", "Heimdall Multi-Agent & Playwright"],
  },
];
