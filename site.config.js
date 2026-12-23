/**
 * Knowledge Atlas Child Site Configuration for Kubernetes Interactive Guide.
 * Single source of truth for top header dropdown navigation, prev/next lesson pager,
 * recent visits tracking, and cross-repo switcher (`accent: 'blue'`).
 */
window.KA_SITE = {
  id: 'k8s-guide',
  title: 'Kubernetes Interactive Guide',
  zhTitle: 'Kubernetes 從無到有部署圖解',
  accent: 'blue',
  repoUrl: 'https://github.com/beexify/k8s-guide',
  navMode: 'dropdown',
  showPager: true,
  pages: [
    {
      id: 'home',
      title: '從無到有全景地圖',
      shortTitle: '首頁地圖',
      path: 'index.html'
    },
    {
      id: '01',
      title: '第 1 課：叢集架構與第一個 Pod',
      shortTitle: '01 叢集與 Pod',
      path: '01-cluster-and-pod/index.html'
    },
    {
      id: '02',
      title: '第 2 課：ConfigMap、Secret 與三大 Probe',
      shortTitle: '02 設定與 Probe',
      path: '02-config-and-probes/index.html'
    },
    {
      id: '03',
      title: '第 3 課：Deployment 更新策略（雙視角）',
      shortTitle: '03 Deployment',
      path: '03-deployment/index.html'
    },
    {
      id: '04',
      title: '第 4 課：Service 導流與 EndpointSlice',
      shortTitle: '04 Service',
      path: '04-service-networking/index.html'
    },
    {
      id: '05',
      title: '第 5 課：Gateway API 路由與金絲雀分流',
      shortTitle: '05 Gateway API',
      path: '05-gateway-api/index.html'
    },
    {
      id: '06',
      title: '第 6 課：HPA 自動擴縮與故障重啟自癒',
      shortTitle: '06 HPA 與自癒',
      path: '06-hpa-and-self-healing/index.html'
    },
    {
      id: '07',
      title: '第 7 課：從 0 到上線完整部署實戰沙盒',
      shortTitle: '07 實戰總演練',
      path: '07-end-to-end-deploy/index.html'
    }
  ]
};
