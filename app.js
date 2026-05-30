const tabs = [
  { id: "province", label: "综合态势", url: "index.html" },
  { id: "map", label: "地图应用", url: "map.html" },
  { id: "station", label: "站级态势", url: "station.html" },
  { id: "zone", label: "防区平面图", url: "zone.html" },
  { id: "video", label: "视频监控", url: "video.html" },
  { id: "events", label: "事件中心", url: "events.html" },
  { id: "resources", label: "资源可视化", url: "resources.html" },
  { id: "devices", label: "设备管理", url: "devices.html" },
  { id: "settings", label: "系统管理", url: "settings.html" }
];

const organization = {
  浙江省: {
    杭州市: { 西湖区: ["西湖计量站"], 萧山区: ["萧山门站", "临浦阀室"] },
    宁波市: { 鄞州区: ["鄞州分输站"], 北仑区: ["北仑阀室", "大碶计量站"] },
    温州市: {
      永嘉县: ["永嘉输气站", "桥头阀室", "瓯北分输站"],
      瓯海区: ["瓯海阀室"],
      瑞安市: ["瑞安分输站"],
      乐清市: ["乐清门站"],
      平阳县: ["平阳计量站"],
      龙湾区: ["龙湾无人站"]
    },
    嘉兴市: { 南湖区: ["南湖门站"] },
    绍兴市: { 越城区: ["越城分输站"] },
    金华市: { 婺城区: ["婺城阀室"] },
    台州市: { 椒江区: ["椒江计量站"] },
    丽水市: { 莲都区: ["莲都门站"] }
  }
};

const cityMap = [
  { name: "杭州市", count: 16, status: "green", x: 48, y: 22 },
  { name: "宁波市", count: 12, status: "green", x: 69, y: 34 },
  { name: "温州市", count: 18, status: "red", x: 55, y: 76 },
  { name: "嘉兴市", count: 9, status: "green", x: 57, y: 14 },
  { name: "绍兴市", count: 8, status: "yellow", x: 55, y: 36 },
  { name: "金华市", count: 11, status: "green", x: 40, y: 49 },
  { name: "台州市", count: 7, status: "yellow", x: 67, y: 59 },
  { name: "丽水市", count: 5, status: "green", x: 42, y: 70 }
];

const stations = [
  { name: "永嘉输气站", city: "温州市", district: "永嘉县", type: "输气站", status: "red", risk: 96, alarms: 3, x: 35, y: 32 },
  { name: "桥头阀室", city: "温州市", district: "永嘉县", type: "阀室", status: "green", risk: 42, alarms: 0, x: 68, y: 30 },
  { name: "瓯北分输站", city: "温州市", district: "永嘉县", type: "分输站", status: "yellow", risk: 68, alarms: 1, x: 55, y: 70 },
  { name: "瓯海阀室", city: "温州市", district: "瓯海区", type: "阀室", status: "green", risk: 38, alarms: 0, x: 45, y: 58 },
  { name: "瑞安分输站", city: "温州市", district: "瑞安市", type: "分输站", status: "yellow", risk: 72, alarms: 1, x: 58, y: 72 },
  { name: "乐清门站", city: "温州市", district: "乐清市", type: "门站", status: "green", risk: 26, alarms: 0, x: 72, y: 30 },
  { name: "平阳计量站", city: "温州市", district: "平阳县", type: "计量站", status: "gray", risk: 50, alarms: 0, x: 30, y: 36 },
  { name: "龙湾无人站", city: "温州市", district: "龙湾区", type: "无人站", status: "green", risk: 31, alarms: 0, x: 76, y: 62 }
];

const systems = [
  ["周界安防", 128, 125, 3, "97.7%"],
  ["视频监控", 312, 304, 8, "97.4%"],
  ["消防设备", 137, 137, 0, "100%"],
  ["门禁人员", 46, 45, 1, "97.8%"],
  ["气体监测", 58, 56, 2, "96.5%"],
  ["环境动环", 96, 94, 2, "97.9%"],
  ["工艺测点", 368, 365, 3, "99.2%"],
  ["通信边缘", 44, 43, 1, "97.7%"]
];

const defaultDevices = [
  ["DEV-001", "周界摄像机-03", "视频监控", "枪机", "永嘉输气站", "防区-3", "在线", "报警", "良好", "10:42:22", "10.164.32.117"],
  ["DEV-002", "电子围栏主机-01", "周界安防", "电子围栏", "永嘉输气站", "防区-3", "在线", "报警", "良好", "10:42:20", "10.164.32.101"],
  ["DEV-003", "可燃气体探测器-02", "气体监测", "可燃气体", "永嘉输气站", "工艺区", "在线", "预警", "良好", "10:42:18", "10.164.32.132"],
  ["DEV-004", "火灾报警主机-01", "消防设备", "消防主机", "永嘉输气站", "站控室", "在线", "正常", "良好", "10:42:16", "10.164.32.140"],
  ["DEV-005", "门禁控制器-01", "门禁人员", "门禁控制器", "永嘉输气站", "门禁入口", "在线", "正常", "良好", "10:42:14", "10.164.32.150"],
  ["DEV-006", "智能电表-01", "环境动环", "智能电表", "永嘉输气站", "配电间", "在线", "正常", "良好", "10:42:12", "10.164.32.160"],
  ["DEV-007", "压力变送器-01", "工艺测点", "压力", "永嘉输气站", "调压区", "在线", "正常", "良好", "10:42:10", "10.164.32.170"],
  ["DEV-008", "工业交换机-01", "通信边缘", "交换机", "永嘉输气站", "站控室", "离线", "故障", "中断", "09:48:02", "10.164.32.180"],
  ["DEV-009", "消防水压传感器-02", "消防设备", "水压传感器", "瓯海阀室", "消防泵房", "在线", "正常", "良好", "10:41:58", "10.164.33.121"],
  ["DEV-010", "振动光纤主机-01", "周界安防", "振动光纤", "瑞安分输站", "防区-1", "在线", "预警", "一般", "10:41:51", "10.164.34.102"],
  ["DEV-011", "温湿度传感器-01", "环境动环", "温湿度", "瓯海阀室", "配电间", "在线", "正常", "良好", "10:41:42", "10.164.33.161"],
  ["DEV-012", "流量计-01", "工艺测点", "流量", "瑞安分输站", "计量区", "在线", "正常", "良好", "10:41:36", "10.164.34.171"],
  ["DEV-013", "声光报警器-01", "广播联动", "声光报警器", "龙湾无人站", "门禁入口", "在线", "正常", "良好", "10:41:22", "10.164.35.190"],
  ["DEV-014", "巡检机器人-01", "巡检辅助", "巡检机器人", "永嘉输气站", "工艺区", "在线", "正常", "良好", "10:41:10", "10.164.32.200"]
].map(([id, name, category, type, station, zone, online, alarm, signal, heartbeat, ip]) => ({
  id, name, category, type, province: "浙江省", city: "温州市", district: station === "永嘉输气站" ? "永嘉县" : `${station.slice(0, 2)}区`, station, zone,
  access: "已接入", online, running: online === "离线" ? "故障" : "运行", alarm, config: "已配置", signal, heartbeat, ip
}));

const defaultEvents = [
  ["E20260529001", "永嘉输气站", "防区-3", "周界摄像机-03", "周界入侵", "紧急", "待确认", "10:42:18"],
  ["E20260529002", "瑞安分输站", "防区-1", "振动光纤主机-01", "设备离线", "重要", "处置中", "10:31:06"],
  ["E20260529003", "瓯海阀室", "配电间", "温湿度传感器-01", "温湿度异常", "一般", "已确认", "09:58:44"],
  ["E20260529004", "永嘉输气站", "工艺区", "可燃气体探测器-02", "气体预警", "重要", "待复核", "09:16:21"],
  ["E20260529005", "龙湾无人站", "门禁入口", "门禁控制器-01", "门禁异常", "一般", "已关闭", "08:47:09"],
  ["E20260529006", "永嘉输气站", "配电间", "工业交换机-01", "通信异常", "重要", "处置中", "08:32:42"],
  ["E20260529007", "桥头阀室", "站控室", "火灾报警主机-01", "消防主机自检", "提示", "已关闭", "08:12:18"],
  ["E20260529008", "瓯北分输站", "调压区", "压力变送器-01", "压力波动", "一般", "已确认", "07:56:31"],
  ["E20260529009", "平阳计量站", "计量区", "流量计-01", "设备离线", "重要", "待确认", "07:31:26"]
].map(([id, station, zone, device, type, level, status, time]) => ({ id, station, zone, device, type, level, status, time }));

const metricPoints = [
  ["压力", "2.36", "MPa", "green"],
  ["瞬时流量", "326", "m³/h", "green"],
  ["可燃气体", "6", "%LEL", "yellow"],
  ["环境温度", "24.6", "°C", "green"],
  ["环境湿度", "58", "%", "green"],
  ["供电电压", "220", "V", "green"]
];

const state = {
  activeTab: document.body.dataset.page || "province",
  hierarchy: JSON.parse(localStorage.getItem("stationHierarchy") || '{"province":"浙江省","city":"","district":"","station":""}'),
  devicePage: 1,
  eventPage: 1,
  pageSize: 6,
  deviceFilters: { keyword: "", category: "", status: "" },
  eventFilters: { keyword: "", level: "", status: "" }
};

let devices = loadData("stationDevices", defaultDevices);
let events = loadData("stationEvents", defaultEvents);

const workspace = document.querySelector("#workspace");
const tabsEl = document.querySelector("#tabs");
const topActions = document.querySelector(".top-actions");
const drawer = document.querySelector("#drawer");
const drawerMask = document.querySelector("#drawerMask");
const drawerTitle = document.querySelector("#drawerTitle");
const drawerBody = document.querySelector("#drawerBody");
const fullscreenToggle = document.querySelector("#fullscreenToggle");

function loadData(key, fallback) {
  const saved = localStorage.getItem(key);
  return saved ? JSON.parse(saved) : fallback.map((item) => ({ ...item }));
}

function saveData(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function persistHierarchy() {
  localStorage.setItem("stationHierarchy", JSON.stringify(state.hierarchy));
}

function options(values, selected, allLabel = "") {
  const list = allLabel ? [`<option value="">${allLabel}</option>`] : [];
  return list.concat(values.map((item) => `<option value="${item}" ${item === selected ? "selected" : ""}>${item}</option>`)).join("");
}

function renderTabs() {
  tabsEl.innerHTML = tabs.map((tab) => `<a class="tab ${tab.id === state.activeTab ? "active" : ""}" href="./${tab.url}">${tab.label}</a>`).join("");
}

function renderHierarchy() {
  const province = "浙江省";
  const cities = Object.keys(organization[province]);
  const districts = state.hierarchy.city ? Object.keys(organization[province][state.hierarchy.city]) : [];
  const stationNames = state.hierarchy.city && state.hierarchy.district ? organization[province][state.hierarchy.city][state.hierarchy.district] : [];
  let controls = document.querySelector("#hierarchyControls");
  if (!controls) {
    controls = document.createElement("div");
    controls.id = "hierarchyControls";
    controls.className = "hierarchy-controls";
    topActions.prepend(controls);
  }
  controls.innerHTML = `
    <select data-hierarchy="province">${options([province], province)}</select>
    <select data-hierarchy="city">${options(cities, state.hierarchy.city, "全部市")}</select>
    <select data-hierarchy="district">${options(districts, state.hierarchy.district, "全部区")}</select>
    <select data-hierarchy="station">${options(stationNames, state.hierarchy.station, "全部场站")}</select>
  `;
}

function panel(title, body, className = "", extra = "") {
  return `<section class="panel ${className}"><div class="panel-title"><span>${title}</span>${extra}</div><div class="panel-body">${body}</div></section>`;
}

function badge(value) {
  const className = ["报警", "紧急", "故障", "离线", "中断", "高", "高风险", "严重", "未处置"].includes(value) ? "red"
    : ["预警", "重要", "一般", "待确认", "待复核", "处置中", "中", "中风险", "次要"].includes(value) ? "yellow"
      : ["在线", "正常", "运行", "良好", "已接入", "已配置", "已关闭", "已确认"].includes(value) ? "green" : "blue";
  return `<span class="badge ${className}">${value}</span>`;
}

function statCards(items, className = "") {
  return `<div class="stats-row ${className}">${items.map((item) => `<div class="stat-card ${item.type || ""}"><small>${item.label}</small><strong>${item.value}</strong>${item.note ? `<em>${item.note}</em>` : ""}</div>`).join("")}</div>`;
}

function systemList(limit = systems.length) {
  return `<ul class="system-list">${systems.slice(0, limit).map((item) => `<li class="system-item"><div><strong>${item[0]}</strong><div class="system-meta">总数 ${item[1]} | 在线 ${item[2]} | 离线 ${item[3]}</div></div><span class="badge ${item[3] ? "yellow" : "green"}">${item[4]}</span></li>`).join("")}</ul>`;
}

function eventList(limit = 5) {
  return `<ul class="event-list">${events.slice(0, limit).map((item) => `<li class="event-item" data-event-detail="${item.id}"><div><strong>${item.type}</strong><div class="event-meta">${item.station} | ${item.zone} | ${item.time}</div></div>${badge(item.level)}</li>`).join("")}</ul>`;
}

function barChart(values = [58, 70, 46, 82, 64, 92, 76, 68, 90, 72, 88, 96]) {
  return `<div class="bar-chart">${values.map((height) => `<span class="bar" style="height:${height}%"></span>`).join("")}</div>`;
}

function techTable(headers, rows, className = "") {
  return `<table class="tech-table ${className}"><thead><tr>${headers.map((item) => `<th>${item}</th>`).join("")}</tr></thead><tbody>${rows.map((row) => `<tr>${row.map((item) => `<td>${item}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
}

function progress(value, type = "green") {
  return `<span class="progress ${type}"><i style="width:${value}%"></i></span>`;
}

function hiStatGrid(items) {
  return `<div class="hi-stat-grid">${items.map((item) => `<div class="hi-stat ${item.type || ""}"><span>${item.label}</span><strong>${item.value}</strong><em>${item.unit || ""}</em></div>`).join("")}</div>`;
}

function footerStatus() {
  return `<div class="screen-footer"><strong>系统运行状态</strong><span>${badge("正常")} 网络状态</span><span>${badge("正常")} 数据采集</span><span>${badge("正常")} 视频服务</span><span>${badge("正常")} 存储服务</span><span>${badge("正常")} 告警服务</span><span>平台版本：V2.3.1</span><span>技术支持：400-888-1234</span></div>`;
}

function lineTrend(labels = ["10:00", "12:00", "14:00", "16:00", "18:00", "20:00", "22:00", "00:00", "02:00", "04:00", "06:00", "08:00", "10:00"]) {
  const points = [23, 46, 61, 74, 55, 49, 58, 41, 36, 46, 40, 55, 60];
  return `<div class="hi-chart"><svg viewBox="0 0 760 210" preserveAspectRatio="none">
    ${[0, 1, 2, 3, 4].map((i) => `<line x1="38" x2="742" y1="${30 + i * 38}" y2="${30 + i * 38}" />`).join("")}
    <polyline class="line red" points="${points.map((v, i) => `${38 + i * 58},${182 - v * 1.8}`).join(" ")}" />
    <polyline class="line orange" points="${points.map((v, i) => `${38 + i * 58},${190 - (v * 0.48 + 16) * 1.8}`).join(" ")}" />
    <polyline class="line green" points="${points.map((v, i) => `${38 + i * 58},${190 - (v * 0.25 + 9) * 1.8}`).join(" ")}" />
    ${points.map((v, i) => `<circle class="dot red" cx="${38 + i * 58}" cy="${182 - v * 1.8}" r="3" />`).join("")}
  </svg><div class="axis-labels">${labels.map((item) => `<span>${item}</span>`).join("")}</div></div>`;
}

function stationAerial() {
  const points = [
    ["周界防区-3", "red", 17, 16], ["摄像机-03", "green", 44, 15], ["门禁入口", "green", 82, 18],
    ["消防泵房", "green", 22, 39], ["压力测点", "green", 58, 42], ["可燃气体-02", "yellow", 82, 50],
    ["配电柜-01", "green", 21, 68], ["通信网关", "green", 44, 74], ["流量计", "green", 56, 58]
  ];
  return `<div class="aerial-map">
    <div class="guard-line"></div><div class="road road-v"></div><div class="road road-h"></div>
    <div class="building office"></div><div class="building power"></div><div class="process-yard"></div><div class="pipe-rack"></div>
    ${points.map(([label, status, x, y]) => `<button type="button" class="aerial-point ${status}" style="left:${x}%;top:${y}%;" data-event-detail="E20260529001"><i></i><span>${label}</span></button>`).join("")}
  </div>`;
}

function zhejiangMap() {
  const items = [
    ["嘉兴", 31, "green", 53, 20], ["杭州", 56, "green", 40, 35], ["绍兴", 38, "green", 54, 35],
    ["宁波", 52, "green", 70, 43], ["金华", 45, "green", 43, 55], ["台州", 40, "green", 67, 62],
    ["丽水", 24, "green", 39, 72], ["温州", 64, "red", 57, 76]
  ];
  return `<div class="zhejiang-map">
    <div class="province-land"></div><div class="coast-glow"></div>
    ${items.map(([name, value, status, x, y]) => `<button class="city-node ${status}" style="left:${x}%;top:${y}%;" data-drill-city="${name}市" type="button"><i></i><strong>${name}</strong><b>${value}</b></button>`).join("")}
    <div class="map-legend"><strong>图例</strong><span><i class="ok"></i>正常(&gt;90%)</span><span><i class="warn"></i>注意(70%-90%)</span><span><i class="bad"></i>严重(&lt;30%)</span><span><i class="off"></i>离线</span></div>
  </div>`;
}

function countyStationMap() {
  const nodes = [
    ["永嘉输气站", "red", 14, 44, "报警 1"], ["桥头阀室", "yellow", 34, 63, "预警 1"],
    ["瓯北分输站", "green", 52, 49, "正常 1"], ["上塘门站", "green", 78, 47, "正常 1"]
  ];
  return `<div class="county-map">
    <div class="county-land"></div><div class="pipe-route"></div>
    ${["岩头镇", "枫林镇", "大若岩镇", "碧莲镇", "上塘镇", "瓯北街道", "桥下镇", "温州市区"].map((name, index) => `<span class="town-label t${index}">${name}</span>`).join("")}
    ${nodes.map(([name, status, x, y, note]) => `<button type="button" class="station-node ${status}" style="left:${x}%;top:${y}%;" data-drill-station="${name}"><i></i><span><strong>${name}</strong><b>${note}</b></span></button>`).join("")}
    <div class="station-count"><strong>场站统计</strong><span>正常 <b class="ok-text">20</b></span><span>预警 <b class="warn-text">2</b></span><span>报警 <b class="hot">1</b></span><span>离线 0</span><span>合计 23</span></div>
    <div class="map-tools"><button>+</button><button>-</button><button>□</button></div>
  </div>`;
}

function breadcrumb() {
  const parts = ["浙江省", state.hierarchy.city, state.hierarchy.district, state.hierarchy.station].filter(Boolean);
  return `<div class="breadcrumbs">${parts.map((part, index) => `<button type="button" data-breadcrumb="${index}">${part}</button>`).join("<span>›</span>")}</div>`;
}

function getFilteredStations() {
  return stations.filter((item) => (!state.hierarchy.city || item.city === state.hierarchy.city) && (!state.hierarchy.district || item.district === state.hierarchy.district));
}

function regionalMap() {
  if (state.hierarchy.station) return stationPlan();
  if (state.hierarchy.district) {
    const list = getFilteredStations();
    return `<div class="regional-map district-map"><div class="map-shape district-shape"></div>${list.map((item) => `<button class="map-marker ${item.status}" style="left:${item.x}%;top:${item.y}%;" data-drill-station="${item.name}" type="button"><b>${item.alarms}</b><span>${item.name}</span></button>`).join("")}</div>`;
  }
  if (state.hierarchy.city) {
    const districts = Object.keys(organization.浙江省[state.hierarchy.city]);
    return `<div class="regional-map city-map"><div class="map-shape city-shape"></div>${districts.map((name, index) => `<button class="region-badge ${index === 0 ? "red" : "green"}" style="left:${25 + index % 3 * 22}%;top:${24 + Math.floor(index / 3) * 28}%;" data-drill-district="${name}" type="button"><strong>${name}</strong><small>${index + 2} 个场站</small></button>`).join("")}</div>`;
  }
  return `<div class="regional-map province-map"><div class="map-shape province-shape"></div>${cityMap.map((item) => `<button class="region-badge ${item.status}" style="left:${item.x}%;top:${item.y}%;" data-drill-city="${item.name}" type="button"><strong>${item.name}</strong><small>${item.count} 个场站</small></button>`).join("")}</div>`;
}

function stationPlan() {
  const markers = [
    ["周界防区-3", "red", 22, 26], ["摄像机-03", "red", 31, 35], ["门禁入口", "green", 42, 74],
    ["消防泵房", "green", 68, 22], ["可燃气体-02", "yellow", 69, 45], ["配电柜-01", "yellow", 26, 61],
    ["压力测点", "green", 58, 35], ["流量计", "green", 75, 62], ["通信网关", "green", 53, 76]
  ];
  return `<div class="station-plan-map"><div class="station-boundary"></div><div class="station-building building-a"></div><div class="station-building building-b"></div><div class="pipe-network"></div>${markers.map(([label, status, x, y]) => `<button type="button" class="station-device ${status}" style="left:${x}%;top:${y}%;" data-label="${label}" data-event-detail="E20260529001"></button>`).join("")}</div>`;
}

function renderProvince() {
  const deviceRows = [
    ["SCADA终端", "1,256", "1,230", "26", "8", `${progress(98)}97.93%`],
    ["RTU/PLC", "1,142", "1,114", "28", "6", `${progress(97)}97.55%`],
    ["压力变送器", "2,358", "2,305", "53", "12", `${progress(97)}97.75%`],
    ["温度变送器", "1,987", "1,953", "34", "9", `${progress(97)}97.75%`],
    ["流量计", "1,102", "1,076", "26", "7", `${progress(98)}97.64%`],
    ["可燃气体探测器", "3,245", "3,156", "89", "25", `${progress(97)}97.26%`],
    ["视频设备", "2,876", "2,795", "81", "11", `${progress(97)}97.16%`]
  ];
  const riskRows = [
    ["1", "温州永嘉分输站", "<b class='hot'>86.5</b>", badge("高风险")],
    ["2", "台州玉环分输站", "<b class='warn-text'>72.3</b>", badge("高风险")],
    ["3", "温州瑞安分输站", "<b class='warn-text'>68.7</b>", badge("高风险")],
    ["4", "金华义乌分输站", "58.1", badge("中风险")],
    ["5", "宁波慈溪分输站", "54.2", badge("中风险")],
    ["6", "绍兴上虞分输站", "52.6", badge("中风险")],
    ["7", "嘉兴平湖分输站", "<b class='ok-text'>46.3</b>", badge("低风险")]
  ];
  const eventRows = [
    ["10:18:28", "工艺报警", "温州永嘉分输站", "过滤器压差高高报警", badge("高")],
    ["10:17:53", "设备报警", "台州玉环分输站", "压缩机2#振动高报警", badge("高")],
    ["10:17:19", "安全报警", "温州瑞安分输站", "可燃气体浓度报警", badge("高")],
    ["10:16:45", "设备报警", "金华义乌分输站", "阀门开度异常报警", badge("中")],
    ["10:16:12", "工艺报警", "宁波鄞州分输站", "出口压力低低报警", badge("中")],
    ["10:15:37", "通信报警", "绍兴上虞分输站", "RTU通信中断", badge("中")]
  ];
  workspace.innerHTML = `<div class="hi-screen province-screen">
    <div class="left-stack">
      ${panel("场站综合概况", `<div class="panel-corner-time">更新时间：10:18:20</div>${hiStatGrid([{ label: "场站总数", value: "286", unit: "座" }, { label: "在线场站", value: "278", unit: "座", type: "good" }, { label: "离线场站", value: "8", unit: "座", type: "bad" }, { label: "正常运行", value: "264", unit: "座", type: "good" }, { label: "告警场站", value: "12", unit: "座", type: "warn" }, { label: "隐患场站", value: "10", unit: "座", type: "bad" }, { label: "今日报警", value: "136", unit: "起" }, { label: "今日事件", value: "89", unit: "起" }, { label: "今日巡检", value: "156", unit: "次" }])}`)}
      ${panel("设备概况", techTable(["设备类别", "总数", "在线", "离线", "告警", "正常率"], deviceRows, "device-table"))}
      ${panel("运营概况", hiStatGrid([{ label: "输气管线总长", value: "5,892.6", unit: "km" }, { label: "场站设计输量", value: "1,256.8", unit: "10⁴m³/h" }, { label: "今日输气量", value: "3,256.8", unit: "10⁴m³" }, { label: "累计输气量", value: "1,256,860", unit: "10⁴m³", type: "warn" }, { label: "压缩机组总数", value: "68", unit: "台" }, { label: "压缩机运行", value: "42", unit: "台" }]))}
    </div>
    <div class="center-stack">
      ${panel("浙江省场站分布", zhejiangMap(), "main-map-panel")}
      ${panel("近24小时报警趋势", lineTrend(), "trend-panel")}
    </div>
    <div class="right-stack">
      ${panel("报警分类统计（近24小时）", `<div class="donut-card"><div class="donut big"><span>总数<br><b>136</b><small>起</small></span></div><ul class="legend-list large"><li><i class="dot red"></i>工艺报警 <b>56</b> 41.18%</li><li><i class="dot orange"></i>设备报警 <b>42</b> 30.88%</li><li><i class="dot yellow"></i>安全报警 <b>18</b> 13.24%</li><li><i class="dot green"></i>环境报警 <b>12</b> 8.82%</li><li><i class="dot gray"></i>通信报警 <b>8</b> 5.88%</li></ul></div>`)}
      ${panel("风险排行（按风险评分）", techTable(["排行", "场站名称", "风险评分", "风险等级"], riskRows, "rank-table"))}
      ${panel("实时事件", techTable(["时间", "事件类型", "场站名称", "事件描述", "级别"], eventRows, "event-table"))}
    </div>
    ${footerStatus()}
  </div>`;
}

function renderMap() {
  const riskRows = [["1", "永嘉输气站", badge("高"), "92", "高压报警(3)"], ["2", "桥头阀室", badge("中"), "68", "设备异常(2)"], ["3", "瓯北分输站", badge("中"), "55", "泄漏风险(1)"], ["4", "上塘门站", badge("低"), "32", "无"], ["5", "碧莲门站", badge("低"), "28", "无"]];
  const alarmRows = [["10:17:42", "永嘉输气站", badge("高"), "高压报警", "未处理"], ["10:14:08", "永嘉输气站", badge("高"), "可燃气体报警", "未处理"], ["10:11:35", "桥头阀室", badge("中"), "阀门异常", "未处理"], ["10:09:27", "碧莲门站", badge("中"), "压力超限", "未处理"], ["10:06:53", "瓯北分输站", badge("低"), "通讯中断", "未处理"]];
  const orderRows = [["W0202505280017", "故障处理", "永嘉输气站", badge("高"), "处理中", "01:23"], ["W0202505280016", "隐患整改", "桥头阀室", badge("中"), "处理中", "02:15"], ["W0202505280014", "设备维修", "瓯北分输站", badge("中"), "待处理", "00:00"], ["W0202505280013", "巡检缺陷", "上塘门站", badge("中"), "处理中", "00:35"]];
  workspace.innerHTML = `<div class="hi-screen county-screen">
    <div class="left-stack">
      ${panel("永嘉县场站概况", hiStatGrid([{ label: "场站总数", value: "23", unit: "座" }, { label: "在线场站", value: "22", unit: "座", type: "good" }, { label: "设备总数", value: "1,286", unit: "台" }, { label: "今日报警", value: "12", unit: "条", type: "bad" }, { label: "今日工单", value: "18", unit: "条" }, { label: "今日巡检", value: "32", unit: "次" }]))}
      ${panel("设备分类在线率", techTable(["设备类型", "在线数/总数", "在线率"], systems.slice(0, 8).map((item, index) => [item[0], `${item[2]} / ${item[1]}`, `${progress(index > 4 ? 88 : 94, index > 4 ? "yellow" : "green")}${item[4]}`]), "device-table"))}
      ${panel("运营概况（今日）", `<ul class="ops-list"><li><span>输气总量</span><b>126.35 万m³</b><em>同比 ▲8.21%</em></li><li><span>分输总量</span><b>98.76 万m³</b><em>同比 ▲6.13%</em></li><li><span>站点巡检</span><b>32 次</b><em>完成率 88.89%</em></li><li><span>设备启停</span><b>启16次 / 停8次</b></li><li><span>安全运行时长</span><b>358天12小时</b></li></ul>`)}
    </div>
    <div class="center-stack">
      ${panel("永嘉县无人场站地图应用", `${breadcrumb()}${countyStationMap()}`, "main-map-panel county-map-panel")}
      ${panel("场站报警趋势", lineTrend(["05-27 10:00", "12:00", "14:00", "16:00", "18:00", "20:00", "22:00", "05-28 00:00", "02:00", "04:00", "06:00", "08:00", "10:00"]), "trend-panel")}
    </div>
    <div class="right-stack">
      ${panel("风险场站排行（Top 5）", techTable(["排名", "场站名称", "风险等级", "风险值", "主要风险"], riskRows, "rank-table"))}
      ${panel("实时报警（未处理 5 条）", techTable(["报警时间", "场站名称", "报警级别", "报警类型", "状态"], alarmRows, "event-table"))}
      ${panel("待处理工单（未完成 6 条）", techTable(["工单编号", "工单类型", "场站名称", "优先级", "状态", "超时"], orderRows, "event-table"))}
    </div>
    ${footerStatus()}
  </div>`;
}

function renderStation() {
  const typeRows = [
    ["视频监控", "18", "<b class='ok-text'>18</b>", "0", "0", badge("正常")],
    ["周界防范", "16", "<b class='ok-text'>15</b>", "<b class='hot'>1</b>", "0", badge("告警")],
    ["门禁管理", "6", "<b class='ok-text'>6</b>", "0", "0", badge("正常")],
    ["环境监测", "12", "<b class='ok-text'>11</b>", "<b class='hot'>1</b>", "0", badge("告警")],
    ["工艺仪表", "28", "<b class='ok-text'>28</b>", "0", "0", badge("正常")],
    ["可燃气体", "8", "<b class='ok-text'>7</b>", "<b class='hot'>1</b>", "0", badge("告警")],
    ["消防系统", "10", "<b class='ok-text'>10</b>", "0", "0", badge("正常")],
    ["通信网络", "6", "<b class='ok-text'>6</b>", "0", "0", badge("正常")]
  ];
  const alarmRows = [
    ["2025-05-28 10:29:57", "周界防范", "周界防区-3 触发", "严重", "未处置"],
    ["2025-05-28 10:29:12", "可燃气体", "可燃气体-02 超限", "重要", "未处置"],
    ["2025-05-28 10:25:41", "环境监测", "温度变送器-01 高", "次要", "已处置"],
    ["2025-05-28 10:22:33", "工艺仪表", "压力测点-02 低低", "重要", "已处置"],
    ["2025-05-28 10:18:05", "通信网络", "通信网关-01 离线", "次要", "已处置"]
  ];
  workspace.innerHTML = `<div class="hi-screen station-screen">
    <div class="left-stack station-left">
      ${panel("场站设备总览", hiStatGrid([{ label: "设备总数", value: "128", unit: "台" }, { label: "在线设备", value: "124", unit: "台", type: "good" }, { label: "告警设备", value: "1", unit: "台", type: "bad" }, { label: "离线设备", value: "3", unit: "台" }]))}
      ${panel("设备分类状态", techTable(["设备类型", "总数", "在线", "告警", "离线", "状态"], typeRows, "device-table"))}
      ${panel("远程联动控制", controlButtons())}
    </div>
    <div class="center-stack station-center">
      ${panel("永嘉输气站 场站总平面图", stationAerial(), "aerial-panel")}
      ${panel("设备状态趋势（近24小时）", lineTrend(["10:30", "12:30", "14:30", "16:30", "18:30", "20:30", "00:30", "02:30", "04:30", "06:30", "08:30", "10:30"]), "trend-panel")}
    </div>
    <div class="right-stack station-right">
      ${panel("实时告警", techTable(["告警时间", "告警类型", "告警名称", "告警级别", "状态"], alarmRows, "event-table"))}
      ${panel("重点测点", `<div class="metric-grid hi-metrics">${metricPoints.map(([label, value, unit, status]) => `<div class="metric-card ${status}"><small>${label}</small><strong>${value}</strong><em>${unit}</em><span>${status === "yellow" ? "预警" : "正常"}</span></div>`).join("")}</div>`)}
      ${panel("处置时间轴", `<ul class="timeline hi-timeline"><li><b>10:29:57</b><span>周界防区-3 触发</span><em>自动告警</em></li><li><b>10:30:01</b><span>告警推送至值班人员</span><em>系统推送</em></li><li><b>10:30:08</b><span>值班人员确认告警</span><em>人工确认</em></li><li><b>10:30:18</b><span>启动视频联动</span><em>联动执行</em></li><li><b>10:30:25</b><span>现场核实处理中</span><em>处理中</em></li></ul>`)}
    </div>
    ${footerStatus()}
  </div>`;
}

function controlButtons() {
  return `<div class="control-grid">${["声光报警", "广播喊话", "开启照明", "门禁锁定", "防区布防", "远程开关"].map((label, index) => `<button class="control-button ${index === 0 || index === 3 ? "danger" : ""}" data-toast="${label} 指令已提交" type="button">${label}</button>`).join("")}</div>`;
}

function timeline() {
  return `<ul class="timeline"><li class="timeline-item"><span>10:42 设备触发报警</span>${badge("报警")}</li><li class="timeline-item"><span>10:42 自动定位防区</span>${badge("已确认")}</li><li class="timeline-item"><span>10:43 已推送值班员</span>${badge("处置中")}</li></ul>`;
}

function renderZone() {
  workspace.innerHTML = `<div class="view grid-map">
    ${panel("防区树", `<ul class="tree-list">${["全部防区", "防区-1 入口", "防区-2 办公楼", "防区-3 水塔区", "防区-4 北侧围墙", "防区-5 工艺区", "防区-6 东侧围墙", "防区-7 调压区", "防区-8 南侧围墙"].map((label, index) => `<li class="tree-item"><span>${label}</span>${badge(index === 3 ? "报警" : "正常")}</li>`).join("")}</ul>`)}
    ${panel("永嘉输气站防区平面图", stationPlan(), "map-panel")}
    ${panel("点位详情", `<div class="detail-grid"><div class="detail-cell"><small>设备名称</small>周界摄像机-03</div><div class="detail-cell"><small>所属防区</small>防区-3</div><div class="detail-cell"><small>在线状态</small>${badge("在线")}</div><div class="detail-cell"><small>当前状态</small>${badge("报警")}</div><div class="detail-cell"><small>最近心跳</small>10:42:22</div><div class="detail-cell"><small>IP 地址</small>10.164.32.117</div></div><div class="actions top-gap"><button class="primary-button" data-event-detail="E20260529001" type="button">关联事件</button><button class="ghost-button" data-toast="防区布撤防操作已记录" type="button">布防/撤防</button><button class="ghost-button" data-toast="工单已派发" type="button">派发工单</button></div>`)}
  </div>`;
}

function renderVideo() {
  workspace.innerHTML = `<div class="view grid-video">
    ${panel("点位树", `<ul class="tree-list">${["永嘉输气站", "全景球机-01", "防区-3", "工艺区全景", "门禁入口", "调压区", "配电间", "周界东侧", "站控室"].map((label, index) => `<li class="tree-item"><span>${label}</span>${badge(index === 2 ? "报警" : "在线")}</li>`).join("")}</ul>`)}
    ${panel("监控占位墙", `<div class="monitor-wall">${["周界防区-3", "工艺区全景", "门禁入口", "消防泵房", "调压区", "站控室"].map((label, index) => `<div class="monitor-placeholder ${index === 0 ? "alarm" : ""}"><span>${label}</span><b>LIVE</b><i></i></div>`).join("")}</div>`, "monitor-main")}
    ${panel("告警联动", `${eventList(4)}<div class="actions top-gap"><button class="primary-button" data-event-detail="E20260529001" type="button">处置事件</button><button class="ghost-button" data-toast="截图任务已完成" type="button">截图</button><button class="ghost-button" data-toast="回放窗口已打开" type="button">回放</button></div>`)}
    ${panel("远程云台与巡航", `<div class="ptz-layout"><div class="ptz-dial">${["↑", "←", "●", "→", "↓"].map((symbol) => `<button data-toast="云台指令 ${symbol} 已发送" type="button">${symbol}</button>`).join("")}</div><div class="ptz-sliders"><label>变倍 <input type="range" min="1" max="10" value="4"></label><label>焦距 <input type="range" min="1" max="10" value="6"></label><label>巡航速度 <input type="range" min="1" max="10" value="5"></label></div></div>`, "video-wide")}
  </div>`;
}

function field(label, values, id = "") {
  return `<div class="field"><label>${label}</label><select ${id ? `id="${id}"` : ""}>${values.map((item) => `<option value="${item.startsWith("全部") ? "" : item}">${item}</option>`).join("")}</select></div>`;
}

function renderResources() {
  workspace.innerHTML = `<div class="resource-grid">
    ${panel("资源运行总览", statCards([{ label: "设备资源", value: "1,189" }, { label: "在线设备", value: "1,169", type: "good" }, { label: "离线设备", value: "20", type: "bad" }, { label: "存储容量", value: "68TB" }, { label: "服务器", value: "24" }, { label: "服务组件", value: "46", type: "good" }], "compact"), "resource-kpis")}
    ${panel("设备类型占比", `<div class="donut"></div><ul class="legend-list"><li><i class="dot green"></i>工艺测点 31%</li><li><i class="dot blue"></i>视频监控 26%</li><li><i class="dot yellow"></i>周界消防 22%</li></ul>`)}
    ${panel("业务数据存储趋势", barChart([42, 44, 48, 52, 56, 61, 59, 66, 68, 72, 76, 82]), "resource-wide")}
    ${panel("服务器运维状态", `<div class="metric-grid"><div class="metric-card green"><small>CPU 占用率</small><strong>26</strong><em>%</em></div><div class="metric-card green"><small>内存占用率</small><strong>43</strong><em>%</em></div><div class="metric-card yellow"><small>磁盘使用率</small><strong>72</strong><em>%</em></div><div class="metric-card green"><small>网络延迟</small><strong>18</strong><em>ms</em></div></div>`)}
    ${panel("设备健康统计", systemList(8), "resource-wide")}
    ${panel("资源异常排行", eventList(5))}
  </div>`;
}

function paginate(list, page) {
  const pages = Math.max(1, Math.ceil(list.length / state.pageSize));
  const current = Math.min(page, pages);
  return { current, pages, rows: list.slice((current - 1) * state.pageSize, current * state.pageSize) };
}

function pager(kind, current, pages, total) {
  return `<div class="pager"><span>共 ${total} 条</span><button type="button" data-page-kind="${kind}" data-page="${Math.max(1, current - 1)}" ${current === 1 ? "disabled" : ""}>‹</button>${Array.from({ length: pages }, (_, index) => `<button type="button" class="${index + 1 === current ? "active" : ""}" data-page-kind="${kind}" data-page="${index + 1}">${index + 1}</button>`).join("")}<button type="button" data-page-kind="${kind}" data-page="${Math.min(pages, current + 1)}" ${current === pages ? "disabled" : ""}>›</button></div>`;
}

function filteredDevices() {
  const { keyword, category, status } = state.deviceFilters;
  return devices.filter((item) => (!keyword || `${item.name}${item.id}${item.station}`.includes(keyword)) && (!category || item.category === category) && (!status || item.online === status || item.alarm === status));
}

function renderDevices() {
  const list = filteredDevices();
  const page = paginate(list, state.devicePage);
  state.devicePage = page.current;
  workspace.innerHTML = `<div class="view management-view">
    ${panel("设备资源总览", statCards([{ label: "设备总数", value: devices.length }, { label: "在线设备", value: devices.filter((item) => item.online === "在线").length, type: "good" }, { label: "离线设备", value: devices.filter((item) => item.online === "离线").length, type: "bad" }, { label: "报警设备", value: devices.filter((item) => item.alarm === "报警").length, type: "bad" }, { label: "预警设备", value: devices.filter((item) => item.alarm === "预警").length, type: "warn" }, { label: "设备大类", value: new Set(devices.map((item) => item.category)).size }], "compact"))}
    ${panel("设备管理", `<div class="table-toolbar"><input id="deviceKeyword" value="${state.deviceFilters.keyword}" placeholder="搜索设备名称、编号或场站"><select id="deviceCategory">${options([...new Set(devices.map((item) => item.category))], state.deviceFilters.category, "全部设备分类")}</select><select id="deviceStatus">${options(["在线", "离线", "正常", "预警", "报警"], state.deviceFilters.status, "全部状态")}</select><button class="primary-button" data-device-query type="button">查询</button><button class="ghost-button" data-device-reset type="button">重置</button><button class="primary-button" data-device-add type="button">新增设备</button></div>
      <div class="table-wrap"><table class="table"><thead><tr><th>设备编号</th><th>设备名称</th><th>设备分类</th><th>所属场站</th><th>防区</th><th>在线</th><th>运行</th><th>报警</th><th>通信</th><th>最近心跳</th><th>操作</th></tr></thead><tbody>${page.rows.map((item) => `<tr><td>${item.id}</td><td>${item.name}</td><td>${item.category}</td><td>${item.station}</td><td>${item.zone}</td><td>${badge(item.online)}</td><td>${badge(item.running)}</td><td>${badge(item.alarm)}</td><td>${badge(item.signal)}</td><td>${item.heartbeat}</td><td><div class="row-actions"><button data-device-detail="${item.id}" type="button">详情</button><button data-device-edit="${item.id}" type="button">编辑</button><button class="danger-text" data-device-delete="${item.id}" type="button">删除</button></div></td></tr>`).join("") || `<tr><td colspan="11" class="empty">暂无符合条件的设备</td></tr>`}</tbody></table></div>${pager("device", page.current, page.pages, list.length)}`)}
  </div>`;
}

function filteredEvents() {
  const { keyword, level, status } = state.eventFilters;
  return events.filter((item) => (!keyword || `${item.id}${item.station}${item.device}${item.type}`.includes(keyword)) && (!level || item.level === level) && (!status || item.status === status));
}

function renderEvents() {
  const list = filteredEvents();
  const page = paginate(list, state.eventPage);
  state.eventPage = page.current;
  workspace.innerHTML = `<div class="view management-view">
    ${panel("事件运行概况", statCards([{ label: "事件总数", value: events.length }, { label: "紧急报警", value: events.filter((item) => item.level === "紧急").length, type: "bad" }, { label: "待确认", value: events.filter((item) => item.status === "待确认").length, type: "warn" }, { label: "处置中", value: events.filter((item) => item.status === "处置中").length }, { label: "已关闭", value: events.filter((item) => item.status === "已关闭").length, type: "good" }, { label: "闭环率", value: "94%", type: "good" }], "compact"))}
    ${panel("事件中心", `<div class="table-toolbar"><input id="eventKeyword" value="${state.eventFilters.keyword}" placeholder="搜索事件编号、场站、设备或类型"><select id="eventLevel">${options(["紧急", "重要", "一般", "提示"], state.eventFilters.level, "全部等级")}</select><select id="eventStatus">${options(["待确认", "已确认", "处置中", "待复核", "已关闭"], state.eventFilters.status, "全部状态")}</select><button class="primary-button" data-event-query type="button">查询</button><button class="ghost-button" data-event-reset type="button">重置</button><button class="primary-button" data-event-add type="button">新增事件</button></div>
      <div class="table-wrap"><table class="table"><thead><tr><th>事件编号</th><th>场站</th><th>防区</th><th>触发设备</th><th>类型</th><th>等级</th><th>时间</th><th>状态</th><th>操作</th></tr></thead><tbody>${page.rows.map((item) => `<tr><td>${item.id}</td><td>${item.station}</td><td>${item.zone}</td><td>${item.device}</td><td>${item.type}</td><td>${badge(item.level)}</td><td>${item.time}</td><td>${badge(item.status)}</td><td><div class="row-actions"><button data-event-detail="${item.id}" type="button">详情</button><button data-event-edit="${item.id}" type="button">编辑</button><button class="danger-text" data-event-delete="${item.id}" type="button">删除</button></div></td></tr>`).join("") || `<tr><td colspan="9" class="empty">暂无符合条件的事件</td></tr>`}</tbody></table></div>${pager("event", page.current, page.pages, list.length)}`)}
  </div>`;
}

function renderSettings() {
  workspace.innerHTML = `<div class="view grid-two">
    ${panel("系统管理菜单", `<ul class="tree-list">${["组织管理", "用户管理", "角色管理", "场站管理", "防区管理", "设备配置", "告警规则", "联动规则", "日志审计"].map((item, index) => `<li class="tree-item ${index === 0 ? "selected" : ""}"><span>${item}</span>${badge("配置")}</li>`).join("")}</ul>`)}
    ${panel("组织管理", `<div class="table-toolbar"><input placeholder="请输入组织名称"><button class="primary-button" data-toast="查询完成" type="button">查询</button><button class="primary-button" data-toast="新增组织窗口已打开" type="button">新增组织</button></div><table class="table"><thead><tr><th>组织名称</th><th>组织层级</th><th>上级组织</th><th>下属场站</th><th>负责人</th><th>状态</th><th>操作</th></tr></thead><tbody>${[["浙江省监管中心", "省级", "-", "86", "省级值班员"], ["温州市监管中心", "市级", "浙江省监管中心", "18", "温州调度员"], ["永嘉县运维中心", "区级", "温州市监管中心", "3", "永嘉运维员"], ["永嘉输气站", "场站级", "永嘉县运维中心", "-", "远程值守员"]].map((item) => `<tr>${item.map((value) => `<td>${value}</td>`).join("")}<td>${badge("正常")}</td><td><div class="row-actions"><button data-toast="编辑窗口已打开" type="button">编辑</button><button data-toast="详情窗口已打开" type="button">详情</button></div></td></tr>`).join("")}</tbody></table>`)}
  </div>`;
}

function openDrawer(title, body, eyebrow = "详情") {
  drawerTitle.textContent = title;
  drawerBody.innerHTML = body;
  drawer.querySelector(".eyebrow").textContent = eyebrow;
  drawer.classList.add("open");
  drawerMask.classList.add("open");
  drawer.setAttribute("aria-hidden", "false");
}

function closeDrawer() {
  drawer.classList.remove("open");
  drawerMask.classList.remove("open");
  drawer.setAttribute("aria-hidden", "true");
}

function openEventDetail(id) {
  const item = events.find((event) => event.id === id) || events[0];
  openDrawer(`${item.type} · ${item.level}`, `<div class="detail-grid"><div class="detail-cell"><small>事件编号</small>${item.id}</div><div class="detail-cell"><small>事件状态</small>${badge(item.status)}</div><div class="detail-cell"><small>所属场站</small>${item.station}</div><div class="detail-cell"><small>所属防区</small>${item.zone}</div><div class="detail-cell"><small>触发设备</small>${item.device}</div><div class="detail-cell"><small>发生时间</small>${item.time}</div></div>${timeline()}<div class="actions"><button class="primary-button" data-toast="事件已确认" type="button">确认事件</button><button class="ghost-button" data-toast="事件已派单" type="button">派单处置</button><button class="ghost-button" data-toast="事件已标记误报" type="button">标记误报</button></div>`, "事件详情");
}

function openDeviceDetail(id) {
  const item = devices.find((device) => device.id === id);
  openDrawer(item.name, `<div class="detail-grid"><div class="detail-cell"><small>设备编号</small>${item.id}</div><div class="detail-cell"><small>设备分类</small>${item.category}</div><div class="detail-cell"><small>所属场站</small>${item.station}</div><div class="detail-cell"><small>所属防区</small>${item.zone}</div><div class="detail-cell"><small>在线状态</small>${badge(item.online)}</div><div class="detail-cell"><small>运行状态</small>${badge(item.running)}</div><div class="detail-cell"><small>报警状态</small>${badge(item.alarm)}</div><div class="detail-cell"><small>通信质量</small>${badge(item.signal)}</div><div class="detail-cell"><small>最近心跳</small>${item.heartbeat}</div><div class="detail-cell"><small>IP 地址</small>${item.ip}</div></div><h3 class="subheading">近 24 小时状态趋势</h3><div class="chart-line"></div><div class="actions"><button class="primary-button" data-toast="地图定位完成" type="button">地图定位</button><button class="ghost-button" data-toast="配置参数已同步" type="button">同步配置</button></div>`, "设备详情");
}

function openDeviceForm(id = "") {
  const item = devices.find((device) => device.id === id) || { id: `DEV-${String(devices.length + 1).padStart(3, "0")}`, name: "", category: "周界安防", type: "", station: "永嘉输气站", zone: "防区-1", online: "在线", alarm: "正常", signal: "良好", heartbeat: "10:42:00", ip: "10.164.32." };
  openDrawer(id ? "编辑设备" : "新增设备", `<form class="drawer-form" data-device-form="${id}">${formInput("设备编号", "id", item.id, true)}${formInput("设备名称", "name", item.name)}${formSelect("设备分类", "category", [...new Set(defaultDevices.map((device) => device.category))], item.category)}${formInput("设备类型", "type", item.type)}${formSelect("所属场站", "station", stations.map((station) => station.name), item.station)}${formInput("所属防区", "zone", item.zone)}${formSelect("在线状态", "online", ["在线", "离线"], item.online)}${formSelect("报警状态", "alarm", ["正常", "预警", "报警"], item.alarm)}${formSelect("通信质量", "signal", ["良好", "一般", "较差", "中断"], item.signal)}${formInput("IP 地址", "ip", item.ip)}<button class="primary-button" type="submit">保存设备</button></form>`, id ? "编辑设备" : "新增设备");
}

function openEventForm(id = "") {
  const item = events.find((event) => event.id === id) || { id: `E${Date.now()}`, station: "永嘉输气站", zone: "防区-1", device: "电子围栏主机-01", type: "周界入侵", level: "一般", status: "待确认", time: "10:42:00" };
  openDrawer(id ? "编辑事件" : "新增事件", `<form class="drawer-form" data-event-form="${id}">${formInput("事件编号", "id", item.id, true)}${formSelect("所属场站", "station", stations.map((station) => station.name), item.station)}${formInput("所属防区", "zone", item.zone)}${formInput("触发设备", "device", item.device)}${formInput("事件类型", "type", item.type)}${formSelect("事件等级", "level", ["紧急", "重要", "一般", "提示"], item.level)}${formSelect("事件状态", "status", ["待确认", "已确认", "处置中", "待复核", "已关闭"], item.status)}${formInput("发生时间", "time", item.time)}<button class="primary-button" type="submit">保存事件</button></form>`, id ? "编辑事件" : "新增事件");
}

function formInput(label, name, value, readonly = false) {
  return `<label>${label}<input name="${name}" value="${value}" ${readonly ? "readonly" : ""} required></label>`;
}

function formSelect(label, name, values, selected) {
  return `<label>${label}<select name="${name}">${options(values, selected)}</select></label>`;
}

function showToast(message) {
  let toast = document.querySelector("#toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "toast";
    toast.className = "toast";
    document.body.append(toast);
  }
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 1800);
}

function updateFullscreenToggle() {
  if (!fullscreenToggle) return;
  const isFullscreen = Boolean(document.fullscreenElement || document.webkitFullscreenElement);
  fullscreenToggle.classList.toggle("active", isFullscreen);
  fullscreenToggle.setAttribute("aria-label", isFullscreen ? "退出全屏" : "进入全屏");
  fullscreenToggle.setAttribute("title", isFullscreen ? "退出全屏" : "进入全屏");
}

async function toggleFullscreen() {
  const canFullscreen = document.fullscreenEnabled || document.webkitFullscreenEnabled || document.documentElement.webkitRequestFullscreen;
  if (!canFullscreen) {
    showToast("当前浏览器不支持全屏模式");
    return;
  }
  try {
    if (document.fullscreenElement || document.webkitFullscreenElement) {
      if (document.exitFullscreen) await document.exitFullscreen();
      else document.webkitExitFullscreen();
    } else {
      if (document.documentElement.requestFullscreen) await document.documentElement.requestFullscreen();
      else document.documentElement.webkitRequestFullscreen();
    }
  } catch (error) {
    showToast("请允许浏览器进入全屏");
  }
}

function render() {
  renderTabs();
  renderHierarchy();
  const pages = { province: renderProvince, map: renderMap, station: renderStation, zone: renderZone, video: renderVideo, events: renderEvents, resources: renderResources, devices: renderDevices, settings: renderSettings };
  pages[state.activeTab]();
}

document.addEventListener("change", (event) => {
  const hierarchy = event.target.dataset.hierarchy;
  if (!hierarchy) return;
  state.hierarchy[hierarchy] = event.target.value;
  if (hierarchy === "city") Object.assign(state.hierarchy, { district: "", station: "" });
  if (hierarchy === "district") state.hierarchy.station = "";
  persistHierarchy();
  render();
});

document.addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.target;
  const values = Object.fromEntries(new FormData(form));
  if (form.matches("[data-device-form]")) {
    const index = devices.findIndex((item) => item.id === values.id);
    const saved = { ...devices[index], ...values, province: "浙江省", city: "温州市", district: "永嘉县", access: "已接入", running: values.online === "离线" ? "故障" : "运行", config: "已配置", heartbeat: devices[index]?.heartbeat || "10:42:00" };
    if (index >= 0) devices[index] = saved; else devices.unshift(saved);
    saveData("stationDevices", devices);
    closeDrawer();
    renderDevices();
    showToast("设备保存成功");
  }
  if (form.matches("[data-event-form]")) {
    const index = events.findIndex((item) => item.id === values.id);
    if (index >= 0) events[index] = values; else events.unshift(values);
    saveData("stationEvents", events);
    closeDrawer();
    renderEvents();
    showToast("事件保存成功");
  }
});

document.addEventListener("click", (event) => {
  const target = event.target.closest("button, [data-event-detail], [data-device-detail]");
  if (!target) return;
  if (target.dataset.toast) showToast(target.dataset.toast);
  if (target.dataset.drillCity) Object.assign(state.hierarchy, { city: target.dataset.drillCity, district: "", station: "" });
  if (target.dataset.drillDistrict) Object.assign(state.hierarchy, { district: target.dataset.drillDistrict, station: "" });
  if (target.dataset.drillStation) state.hierarchy.station = target.dataset.drillStation;
  if (target.dataset.drillCity || target.dataset.drillDistrict || target.dataset.drillStation) { persistHierarchy(); render(); }
  if (target.dataset.breadcrumb !== undefined) {
    const index = Number(target.dataset.breadcrumb);
    if (index < 3) state.hierarchy.station = "";
    if (index < 2) state.hierarchy.district = "";
    if (index < 1) state.hierarchy.city = "";
    persistHierarchy();
    render();
  }
  if (target.dataset.eventDetail) openEventDetail(target.dataset.eventDetail);
  if (target.dataset.deviceDetail) openDeviceDetail(target.dataset.deviceDetail);
  if (target.hasAttribute("data-device-add")) openDeviceForm();
  if (target.dataset.deviceEdit) openDeviceForm(target.dataset.deviceEdit);
  if (target.dataset.deviceDelete && confirm("确认删除该设备吗？")) {
    devices = devices.filter((item) => item.id !== target.dataset.deviceDelete);
    saveData("stationDevices", devices);
    renderDevices();
    showToast("设备已删除");
  }
  if (target.hasAttribute("data-event-add")) openEventForm();
  if (target.dataset.eventEdit) openEventForm(target.dataset.eventEdit);
  if (target.dataset.eventDelete && confirm("确认删除该事件吗？")) {
    events = events.filter((item) => item.id !== target.dataset.eventDelete);
    saveData("stationEvents", events);
    renderEvents();
    showToast("事件已删除");
  }
  if (target.hasAttribute("data-device-query")) {
    state.deviceFilters = { keyword: document.querySelector("#deviceKeyword").value.trim(), category: document.querySelector("#deviceCategory").value, status: document.querySelector("#deviceStatus").value };
    state.devicePage = 1;
    renderDevices();
  }
  if (target.hasAttribute("data-device-reset")) { state.deviceFilters = { keyword: "", category: "", status: "" }; state.devicePage = 1; renderDevices(); }
  if (target.hasAttribute("data-event-query")) {
    state.eventFilters = { keyword: document.querySelector("#eventKeyword").value.trim(), level: document.querySelector("#eventLevel").value, status: document.querySelector("#eventStatus").value };
    state.eventPage = 1;
    renderEvents();
  }
  if (target.hasAttribute("data-event-reset")) { state.eventFilters = { keyword: "", level: "", status: "" }; state.eventPage = 1; renderEvents(); }
  if (target.dataset.pageKind === "device") { state.devicePage = Number(target.dataset.page); renderDevices(); }
  if (target.dataset.pageKind === "event") { state.eventPage = Number(target.dataset.page); renderEvents(); }
});

document.querySelector("#closeDrawer").addEventListener("click", closeDrawer);
drawerMask.addEventListener("click", closeDrawer);
document.querySelector("#alarmBell").addEventListener("click", () => openEventDetail(events[0].id));
document.querySelector("#levelSwitch").addEventListener("click", () => { window.location.href = state.activeTab === "station" ? "./index.html" : "./station.html"; });
if (fullscreenToggle) fullscreenToggle.addEventListener("click", toggleFullscreen);
document.addEventListener("fullscreenchange", updateFullscreenToggle);
document.addEventListener("webkitfullscreenchange", updateFullscreenToggle);

function tickClock() {
  const now = new Date();
  document.querySelector("#clock").textContent = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}:${String(now.getSeconds()).padStart(2, "0")}`;
}

render();
updateFullscreenToggle();
tickClock();
setInterval(tickClock, 1000);
