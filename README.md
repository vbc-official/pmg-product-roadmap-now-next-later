# Outcome-Driven Now-Next-Later Product Roadmaps (Xây dựng lộ trình sản phẩm Now-Next-Later định hướng kết quả)

> **Category / Danh mục:** Product Management & Agile | **Repository:** `vbc-official/pmg-product-roadmap-now-next-later` | **License:** MIT

- **EN:** Builds outcome-driven Now-Next-Later product roadmaps that communicate strategic intent, customer problems, and confidence horizons without trapping teams in brittle long-term Gantt date promises.
- **VI:** **Xây dựng lộ trình sản phẩm Now-Next-Later định hướng kết quả** - Thiết kế lộ trình sản phẩm Now-Next-Later tập trung vào kết quả kinh doanh, truyền đạt rõ định hướng chiến lược, vấn đề khách hàng và mức độ tin cậy mà không bị trói buộc vào mốc ngày Gantt cứng nhắc.

---

## 1. Overview & Core Capabilities / Tổng quan & Chức năng

This bilingual SEO skill equips AI agents and practitioners with a complete, repeatable execution workflow for **Outcome-Driven Now-Next-Later Product Roadmaps** (**Xây dựng lộ trình sản phẩm Now-Next-Later định hướng kết quả**):
1. **Input Schema Enforcement / Kiểm tra đầu vào:** Validates 4 required input fields before execution begins.
2. **Structured 5-Step Workflow / Quy trình 5 bước chuẩn:** Guides execution from discovery and standards checks through final deliverable generation.
3. **Guardrails & Quality Gate / Kiểm soát chất lượng:** Enforces domain rules, highlights common failure modes, and provides a 4-item verification checklist.

## 2. When to Use & Sample Prompts / Khi nào sử dụng & Câu lệnh mẫu

- Transitioning from a feature-factory timeline roadmap to an outcome-focused strategic roadmap.
- Presenting quarterly or half-year product direction to executives, sales, and customer success.
- Managing uncertainty where near-term work is scoped in detail while future bets remain flexible.
- Aligning multiple product squads around shared company objectives and measurable key results.

**Sample Prompts (EN / VI):**
- *"Use `pmg-product-roadmap-now-next-later` to execute Outcome-Driven Now-Next-Later Product Roadmaps for my current project."*
- *"Áp dụng skill `pmg-product-roadmap-now-next-later` (Xây dựng lộ trình sản phẩm Now-Next-Later định hướng kết quả) cho dự án hiện tại và xuất checklist nghiệm thu."*
- *"Generate the required input template and verification checklist for Outcome-Driven Now-Next-Later Product Roadmaps."*

## 3. Core Principles & Standards / Nguyên tắc & Tiêu chuẩn

- Organize around customer problems and business outcomes, not just a list of shipped features.
- Match detail to certainty: 'Now' has committed specs, 'Next' has explored problems, 'Later' holds strategic themes.
- Avoid fake precision: never attach exact calendar dates to unvalidated 'Next' or 'Later' items.
- Make trade-offs visible by explicitly linking every roadmap card to a strategic objective or metric.

## 4. Required Inputs / Dữ liệu đầu vào

| Input Field | Requirement & Format |
| :--- | :--- |
| **Company / Product Objectives (OKRs)** | Top 2 to 4 strategic goals and target metrics for the upcoming 2 to 4 quarters. |
| **Prioritized Initiatives & Discovery Queue** | Committed sprint/quarter work, upcoming discovery topics, and longer-term strategic bets. |
| **Audience & Cadence** | Primary readers (leadership, GTM, customers) and how often the roadmap is refreshed. |
| **Dependencies & Hard Deadlines** | True external commitments (regulatory dates, major conferences, partner launches) that constrain timing. |

**Sample JSON Payload (`input.json`):**
```json
{
  "Company / Product Objectives (OKRs)": "<Top 2 to 4 strategic goals and target metrics fo>",
  "Prioritized Initiatives & Discovery Queue": "<Committed sprint/quarter work, upcoming discover>",
  "Audience & Cadence": "<Primary readers (leadership, GTM, customers) and>",
  "Dependencies & Hard Deadlines": "<True external commitments (regulatory dates, maj>"
}
```

## 5. Step-by-Step Workflow / Quy trình thực hiện từng bước

### Step 1: Anchor Horizons to Confidence Levels
  - Define clear boundaries: Now (current cycle/quarter, committed), Next (1-2 quarters out, in discovery), Later (strategic horizon, directional).
  - State what level of commitment each column carries so sales and leadership do not treat 'Later' as a promise.

### Step 2: Frame Every Card as Problem + Outcome
  - Title each roadmap item by the user problem or capability outcome (e.g., 'Cut team onboarding from 5 days to 1 hour') rather than 'Build Wizard v2'.
  - Tag each card with its parent OKR, target persona, and current stage (Discovery, Scoping, Delivery, Measuring).

### Step 3: Map Dependencies and Capacity Balance
  - Highlight cross-team dependencies and true external deadlines in the 'Now' and 'Next' columns.
  - Check portfolio balance across Growth, Retention, Core Platform/Tech Debt, and Strategic Bets.

### Step 4: Create Audience-Specific Views
  - Maintain one source of truth with an internal detailed view (with risks and metrics) and a clean external/GTM view (omitting speculative dates).
  - Include a 'Recently Shipped & Measured' column to close the feedback loop on past bets.

### Step 5: Establish a Monthly Review Rhythm
  - Review 'Now' progress and metric outcomes monthly; promote validated 'Next' items only after discovery de-risking.
  - Archive or explicitly kill stale 'Later' items that no longer align with strategy.

## 6. Rules, Formulas & Guardrails / Quy tắc & Định mức kiểm soát

- Horizon Detail Rule: 'Now' items have PRDs/tickets; 'Next' items have problem briefs; 'Later' items have 2-sentence hypotheses.
- No Unvalidated Dates: External roadmaps must never show exact launch dates for items still in Discovery.
- Outcome Tagging: 100% of roadmap cards must link to a measurable objective or explicitly designated platform/compliance mandate.
- Capacity Realism: Limit 'Now' WIP to what teams can realistically finish and measure within the current cycle.

## 7. Common Pitfalls & Verification Checklist / Lỗi thường gặp & Checklist nghiệm thu

### Common Pitfalls to Avoid
- [!] Putting 40 tiny features into a Now-Next-Later board, turning it into a cluttered Jira dump.
- [!] Treating 'Next' as a dumping ground for every stakeholder request just to avoid saying no.
- [!] Never updating the roadmap after launch, leaving 'Now' items stale and losing stakeholder trust.
- [!] Hiding tech debt and platform reliability work instead of framing its customer impact (latency, uptime, velocity).

### Verification Checklist
- [ ] Outcome-driven Now-Next-Later roadmap organized by strategic themes and OKRs.
- [ ] Roadmap card template with Problem, Target Outcome, Stage, and Confidence level.
- [ ] Portfolio balance breakdown (Feature Growth vs. Retention vs. Platform Health).
- [ ] Internal vs. GTM communication guidelines and monthly refresh cadence.

## 8. Installation & Repository Layout / Hướng dẫn Cài đặt & Cấu trúc Kho

### Quick Install / Cài đặt nhanh
```bash
git clone https://github.com/vbc-official/pmg-product-roadmap-now-next-later.git
```

- **Antigravity Plugin:** Copy this repository into `%USERPROFILE%\.gemini\config\plugins\pmg-product-roadmap-now-next-later` (Windows) or `~/.gemini/config/plugins/pmg-product-roadmap-now-next-later` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** Copy `skills/pmg-product-roadmap-now-next-later/` into `.agents/skills/pmg-product-roadmap-now-next-later` or `.claude/skills/pmg-product-roadmap-now-next-later`.

### Repository Layout / Cấu trúc tệp
```text
pmg-product-roadmap-now-next-later/
├── SKILL.md                              # Bilingual EN/VI agent instruction specification
├── skills/pmg-product-roadmap-now-next-later/SKILL.md         # Plugin-compatible skill path
├── plugin.json                           # Antigravity plugin manifest
├── README.md                             # Bilingual EN/VI user & SEO guide
└── assets/icon.svg
```

## License / Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
