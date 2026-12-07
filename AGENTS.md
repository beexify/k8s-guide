# AGENTS.md — Kubernetes Interactive Guide 開發規範

本 Repo 已接入 **Knowledge Atlas 統一靜態知識頁框架（`framework/v1`）**（`https://beexify.github.io/framework/v1/`）。

## AI 開發與擴充強制規則

1. **三層元件決策順序**：
   - **Tier 1（優先）**：頁面外殼（`#ka-header-mount`、`#ka-pager-mount`、`#ka-footer-mount`）、Hero（`.ka-hero`）、按鈕、標籤等基礎介面優先取用 `framework/v1` 的 `.ka-*` 共通元件。
   - **Tier 2（跨領域通用新元件）**：若環境有掛載 `beexify/beexify.github.io`，先收編進 `framework/v1/` 與 `/showcase/`；若未掛載，先以本 Repo 專屬前綴實作並加註 `/* TODO(ka-tier2): 待收編至 framework/v1/ */`，交付時附上待收編補丁清單。
   - **Tier 3（局部領域模擬器）**：Kubernetes 專屬舞台（叢集架構圖、Pod／ReplicaSet／Node 動畫、SVG 流量遮罩、Probe 掃描條、Gateway API 路由與 HPA 水位條）樣式與共用輔助函式置於 [`shared/k8s.css`](./shared/k8s.css) 與 [`shared/k8s.js`](./shared/k8s.js)（以及各課內嵌 `<style>`）；不得污染 `.ka-*` 命名空間，且不得撰寫裸元素重設規則覆蓋框架 `@layer`。所有顏色必讀 `--ka-*` Token 與 `--v1` / `--v2` / `--success` / `--warning` / `--error` 橋接變數，並同時支援淺色與深色模式。
2. **嚴格全站統一外殼**：不自訂 Header 客製按鈕或插槽；主題切換一律由總站 Header 控制，頁面透過 `shared/k8s.js` 監聽 `ka:themechange` 並轉發 `k8s-themechange` 重繪 SVG／圖表。
3. **新增課程 SOP**：
   - 於 `<lesson-slug>/index.html` 建立新課頁面（引入 `https://beexify.github.io/framework/v1/framework.css`、`../shared/k8s.css`、`../site.config.js`、`https://beexify.github.io/framework/v1/registry.js`、`https://beexify.github.io/framework/v1/ka.js`、`../shared/k8s.js`；設定 `<html lang="zh-Hant" data-ka-accent="blue">` 與 `<body data-ka-base=".." data-ka-page="<id>">`）。
   - 於 [`manifests/`](./manifests/) 新增對應的 `kubectl apply` YAML 範例，並於 [`site.config.js`](./site.config.js) 新增頁面對應物件；導覽選單與上下課切換列即會自動同步。
   - 同步確認總站 [`beexify/beexify.github.io`](https://github.com/beexify/beexify.github.io) 的 `framework/v1/registry.js` 中 `topicCount` 與 `updatedAt`。
