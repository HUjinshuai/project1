const crudConfigs = {
  resources: {
    storageKey: "securityResourceCrud",
    menus: [
      {
        id: "perimeter",
        label: "周界系统",
        title: "周界系统设备台账",
        columns: [
          ["name", "设备名称"],
          ["model", "型号"],
          ["type", "设备类型"],
          ["online", "在线状态"],
          ["status", "设备状态"],
          ["area", "所属区域"],
          ["position", "安装位置"]
        ],
        rows: [
          { name: "周界摄像机-03", model: "IPC-4M", type: "枪机", online: "在线", status: "报警", area: "永嘉站", position: "防区-3" },
          { name: "电子围栏主机-01", model: "EF-800", type: "电子围栏", online: "在线", status: "报警", area: "永嘉站", position: "北侧围墙" },
          { name: "振动光纤主机-01", model: "VF-200", type: "振动光纤", online: "在线", status: "预警", area: "瑞安分输站", position: "防区-1" }
        ]
      },
      {
        id: "access",
        label: "门禁系统",
        title: "门禁状态、通行记录与权限下发",
        columns: [
          ["person", "人员姓名"],
          ["device", "设备名称"],
          ["event", "事件名称"],
          ["direction", "出入方向"],
          ["org", "人员组织"],
          ["card", "人员卡号"],
          ["status", "权限状态"]
        ],
        rows: [
          { person: "张工", device: "门禁入口-01", event: "刷卡通行", direction: "进", org: "永嘉站运维", card: "A10293", status: "已下发" },
          { person: "李工", device: "门禁入口-02", event: "人脸通行", direction: "出", org: "承包商", card: "C00821", status: "待复核" }
        ]
      },
      {
        id: "fire",
        label: "火灾报警系统",
        title: "火灾报警设备台账",
        columns: [["name", "设备名称"], ["model", "型号"], ["type", "品类"], ["online", "通信状态"], ["status", "本体工况"], ["area", "所属区域"], ["position", "精准点位"]],
        rows: [
          { name: "火灾报警主机-01", model: "FAS-900", type: "消防主机", online: "在线", status: "正常", area: "永嘉站", position: "站控室" },
          { name: "消防水压传感器-02", model: "WP-20", type: "水压传感器", online: "在线", status: "正常", area: "瓯海阀室", position: "消防泵房" }
        ]
      },
      {
        id: "broadcast",
        label: "防爆扩音系统",
        title: "防爆扩音设备与广播任务",
        columns: [["name", "设备名称"], ["model", "型号"], ["type", "品类"], ["online", "在线状态"], ["status", "设备工况"], ["area", "所属区域"], ["position", "安装点位"]],
        rows: [
          { name: "防爆扬声器-01", model: "EX-SPK-30", type: "扬声器", online: "在线", status: "正常", area: "永嘉站", position: "工艺区" },
          { name: "广播控制器-01", model: "BC-100", type: "控制器", online: "在线", status: "正常", area: "永嘉站", position: "站控室" }
        ]
      },
      {
        id: "analysis",
        label: "智能分析系统",
        title: "智能分析状态监控",
        columns: [["name", "设备名称"], ["model", "设备模型"], ["type", "设备类型"], ["online", "在线状态"], ["status", "设备状态"], ["area", "所在区域"], ["position", "安装位置"]],
        rows: [
          { name: "AI分析盒-01", model: "AI-BOX-8", type: "边缘分析", online: "在线", status: "正常", area: "永嘉站", position: "站控室" },
          { name: "人脸抓拍机-02", model: "FACE-4M", type: "人脸抓拍", online: "在线", status: "正常", area: "永嘉站", position: "门禁入口" }
        ]
      },
      {
        id: "methane",
        label: "激光甲烷系统",
        title: "激光甲烷设备管理",
        columns: [["name", "设备名称"], ["model", "型号"], ["type", "设备分类"], ["online", "通信状态"], ["status", "运行工况"], ["area", "所属区域"], ["position", "安装点位"]],
        rows: [
          { name: "激光云台-9", model: "LM-PTZ-9", type: "激光云台", online: "在线", status: "预警", area: "永嘉站", position: "工艺区" },
          { name: "甲烷探测器-02", model: "CH4-200", type: "甲烷探测", online: "在线", status: "正常", area: "永嘉站", position: "调压区" }
        ]
      },
      {
        id: "collector",
        label: "数据采集",
        title: "采集项实时监控与阈值配置",
        columns: [["device", "采集设备"], ["item", "采集项"], ["value", "当前值"], ["unit", "单位"], ["upper", "上限"], ["lower", "下限"], ["time", "采集时间"]],
        rows: [
          { device: "永嘉站激光云台-9", item: "甲烷浓度", value: "18", unit: "ppm", upper: "30", lower: "0", time: "10:18:36" },
          { device: "永嘉站激光云台-9", item: "设备温度", value: "36.2", unit: "℃", upper: "70", lower: "-20", time: "10:18:36" }
        ]
      },
      {
        id: "env",
        label: "动环主机",
        title: "动环主机与环境设备",
        columns: [["name", "设备名称"], ["model", "型号"], ["type", "设备分类"], ["online", "通信状态"], ["status", "运行工况"], ["area", "所属区域"], ["position", "安装点位"]],
        rows: [
          { name: "动环主机-01", model: "ENV-500", type: "动环主机", online: "在线", status: "正常", area: "永嘉站", position: "配电间" },
          { name: "温湿度传感器-01", model: "TH-100", type: "温湿度", online: "在线", status: "正常", area: "永嘉站", position: "站控室" }
        ]
      },
      {
        id: "network",
        label: "网络监测",
        title: "网络拓扑与交换机资源",
        columns: [["name", "设备名称"], ["ip", "IP地址"], ["type", "设备类型"], ["online", "在线状态"], ["status", "运行状态"], ["area", "所属区域"], ["position", "机柜位置"]],
        rows: [
          { name: "工业交换机-01", ip: "10.164.32.180", type: "交换机", online: "离线", status: "故障", area: "永嘉站", position: "站控室" },
          { name: "边缘网关-01", ip: "10.164.32.181", type: "网关", online: "在线", status: "正常", area: "永嘉站", position: "站控室" }
        ]
      },
      {
        id: "logs",
        label: "日志管理",
        title: "报警、登录、操作与故障日志",
        columns: [["type", "日志类型"], ["object", "对象"], ["action", "动作"], ["result", "结果"], ["user", "操作人"], ["time", "时间"], ["note", "备注"]],
        rows: [
          { type: "报警事件日志", object: "周界摄像机-03", action: "触发告警", result: "成功", user: "系统", time: "10:18:28", note: "周界入侵" },
          { type: "登录登出日志", object: "admin", action: "登录", result: "成功", user: "admin", time: "10:16:09", note: "Web控制台" }
        ]
      }
    ]
  },
  system: {
    storageKey: "securitySystemCrud",
    menus: [
      {
        id: "accounts",
        label: "账户人员",
        title: "账户人员管理",
        columns: [["name", "姓名"], ["account", "账号"], ["org", "组织"], ["role", "角色"], ["phone", "电话"], ["status", "状态"], ["note", "备注"]],
        rows: [
          { name: "省级值班员", account: "province_admin", org: "浙江省监管中心", role: "超级管理员", phone: "13800000001", status: "启用", note: "省级监管" },
          { name: "永嘉运维员", account: "yj_operator", org: "永嘉站", role: "永嘉站一般用户", phone: "13800000002", status: "启用", note: "站级运维" }
        ]
      },
      {
        id: "roles",
        label: "角色权限",
        title: "角色权限配置",
        columns: [["name", "角色名称"], ["level", "角色层级"], ["scope", "数据范围"], ["menus", "菜单权限"], ["status", "状态"], ["note", "备注"]],
        rows: [
          { name: "超级管理员", level: "系统级", scope: "全平台", menus: "全部模块", status: "内置", note: "禁止删除" },
          { name: "普通管理员", level: "作业区", scope: "授权组织", menus: "监管与配置", status: "启用", note: "可编辑" },
          { name: "永嘉站一般用户", level: "站级", scope: "永嘉站", menus: "查看与处置", status: "启用", note: "最小权限" }
        ]
      },
      {
        id: "deviceConfig",
        label: "设备配置",
        title: "设备接入配置",
        columns: [["name", "设备名称"], ["system", "所属系统"], ["protocol", "接入协议"], ["ip", "IP地址"], ["status", "配置状态"], ["sync", "同步状态"], ["note", "备注"]],
        rows: [
          { name: "周界摄像机-03", system: "视频监控", protocol: "GB28181", ip: "10.164.32.117", status: "已配置", sync: "已同步", note: "主码流" },
          { name: "激光云台-9", system: "激光甲烷", protocol: "HTTP/MQTT", ip: "10.164.32.209", status: "已配置", sync: "已同步", note: "含采集项" }
        ]
      },
      {
        id: "linkage",
        label: "联动规则",
        title: "告警联动规则",
        columns: [["name", "规则名称"], ["trigger", "触发条件"], ["action", "联动动作"], ["level", "等级"], ["status", "状态"], ["owner", "责任组织"], ["note", "备注"]],
        rows: [
          { name: "周界入侵联动", trigger: "周界报警", action: "弹窗视频/广播喊话/派单", level: "紧急", status: "启用", owner: "永嘉站", note: "自动执行" },
          { name: "甲烷预警联动", trigger: "甲烷浓度超限", action: "短信通知/视频回放", level: "重要", status: "启用", owner: "永嘉站", note: "需复核" }
        ]
      },
      {
        id: "mapConfig",
        label: "地图配置",
        title: "地图与 3D 模型配置",
        columns: [["name", "配置名称"], ["level", "地图层级"], ["target", "绑定对象"], ["type", "资源类型"], ["status", "状态"], ["version", "版本"], ["note", "备注"]],
        rows: [
          { name: "浙江省地图", level: "省级", target: "浙江省", type: "二维地图", status: "启用", version: "v1.2", note: "支持下钻" },
          { name: "永嘉站模型", level: "站级", target: "永嘉站", type: "3D模型", status: "启用", version: "v2.0", note: "点位已标注" }
        ]
      },
      {
        id: "gateway",
        label: "网关管理",
        title: "边缘网关管理",
        columns: [["name", "网关名称"], ["ip", "IP地址"], ["area", "所属区域"], ["online", "在线状态"], ["load", "负载"], ["status", "运行状态"], ["note", "备注"]],
        rows: [
          { name: "边缘网关-01", ip: "10.164.32.181", area: "永嘉站", online: "在线", load: "42%", status: "正常", note: "视频与门禁接入" },
          { name: "边缘网关-02", ip: "10.164.32.182", area: "永嘉站", online: "在线", load: "36%", status: "正常", note: "动环与采集接入" }
        ]
      },
      {
        id: "settings",
        label: "系统设置",
        title: "服务器监测阈值配置",
        columns: [["server", "服务器"], ["ip", "IP地址"], ["os", "操作系统"], ["cpu", "CPU阈值"], ["memory", "内存阈值"], ["disk", "磁盘阈值"], ["status", "状态"]],
        rows: [
          { server: "SEC-APP-01", ip: "10.164.32.11", os: "Linux", cpu: "85%", memory: "85%", disk: "90%", status: "启用" },
          { server: "SEC-VIDEO-02", ip: "10.164.32.21", os: "Linux", cpu: "80%", memory: "80%", disk: "90%", status: "启用" }
        ]
      },
      {
        id: "audit",
        label: "日志审计",
        title: "系统日志审计",
        columns: [["type", "日志类型"], ["object", "对象"], ["action", "动作"], ["result", "结果"], ["user", "操作人"], ["time", "时间"], ["note", "备注"]],
        rows: [
          { type: "登录登出", object: "admin", action: "登录系统", result: "成功", user: "admin", time: "10:18:10", note: "浏览器登录" },
          { type: "用户操作", object: "周界入侵告警", action: "确认告警", result: "成功", user: "值守员", time: "10:18:36", note: "转工单" }
        ]
      }
    ]
  }
};

crudConfigs.resources.menuTree = [
  { label: "周界系统", children: [{ id: "perimeter", label: "状态监控" }] },
  { label: "门禁系统", children: [{ id: "access", label: "状态监控" }, { id: "accessRecords", label: "通行记录" }, { id: "accessAuth", label: "权限下发" }] },
  { label: "火灾报警系统", children: [{ id: "fire", label: "设备台账" }] },
  { label: "防爆扩音系统", children: [{ id: "broadcast", label: "设备台账" }, { id: "broadcastTasks", label: "广播任务" }] },
  { label: "智能分析系统", children: [{ id: "analysis", label: "状态监控" }, { id: "analysisLive", label: "实时监控" }, { id: "faceCapture", label: "人脸抓拍" }, { id: "vehicleCapture", label: "车辆抓拍" }] },
  { label: "激光甲烷系统", children: [{ id: "methane", label: "设备管理" }] },
  { label: "数据采集", children: [{ id: "collector", label: "实时监控" }, { id: "collectorHistory", label: "历史查询" }, { id: "collectorConfig", label: "采集项配置" }] },
  { label: "动环主机", children: [{ id: "env", label: "设备管理" }] },
  { label: "网络监测", children: [{ id: "network", label: "网络监测" }, { id: "networkTopo", label: "网络拓扑" }, { id: "switchConfig", label: "交换机设置" }, { id: "networkAnalysis", label: "网络资源分析" }] },
  { label: "日志管理", children: [{ id: "logs", label: "报警事件日志" }, { id: "loginLogs", label: "登录登出日志" }, { id: "operationLogs", label: "系统操作日志" }, { id: "faultLogs", label: "系统故障日志" }] }
];

crudConfigs.resources.menus.push(
  {
    id: "accessRecords",
    label: "通行记录",
    title: "门禁通行记录",
    columns: [["person", "人员名称"], ["photo", "证件照片"], ["device", "设备名称"], ["event", "事件名称"], ["direction", "出入方向"], ["org", "人员组织"], ["time", "通行时间"]],
    rows: [
      { person: "张工", photo: "已采集", device: "门禁入口-01", event: "刷卡通行", direction: "进", org: "永嘉站运维", time: "10:16:22" },
      { person: "李工", photo: "已采集", device: "门禁入口-02", event: "人脸通行", direction: "出", org: "承包商", time: "09:58:10" }
    ]
  },
  {
    id: "accessAuth",
    label: "权限下发",
    title: "门禁权限下发",
    columns: [["person", "人员姓名"], ["access", "门禁权限"], ["face", "人脸权限"], ["card", "人员卡号"], ["cardAuth", "卡号权限"], ["status", "权限状态"], ["note", "备注"]],
    rows: [
      { person: "张工", access: "永嘉站主入口", face: "已下发", card: "A10293", cardAuth: "已下发", status: "已下发", note: "长期权限" },
      { person: "李工", access: "工艺区入口", face: "待复核", card: "C00821", cardAuth: "待下发", status: "待复核", note: "临时权限" }
    ]
  },
  {
    id: "broadcastTasks",
    label: "广播任务",
    title: "防爆扩音广播任务",
    columns: [["task", "任务名称"], ["device", "广播设备"], ["area", "广播区域"], ["status", "任务状态"], ["operator", "操作人"], ["time", "执行时间"], ["note", "备注"]],
    rows: [
      { task: "周界入侵喊话", device: "防爆扬声器-01", area: "防区-3", status: "执行中", operator: "系统", time: "10:18:30", note: "联动触发" },
      { task: "日常巡检广播", device: "广播控制器-01", area: "全站", status: "已完成", operator: "值守员", time: "09:00:00", note: "定时任务" }
    ]
  },
  {
    id: "analysisLive",
    label: "实时监控",
    title: "智能分析实时监控",
    columns: [["camera", "监控点位"], ["algorithm", "算法类型"], ["result", "识别结果"], ["level", "告警等级"], ["status", "联动状态"], ["time", "识别时间"], ["note", "备注"]],
    rows: [
      { camera: "周界摄像机-03", algorithm: "人员入侵", result: "疑似人员越界", level: "紧急", status: "已联动", time: "10:18:28", note: "已弹窗视频" },
      { camera: "门禁入口-01", algorithm: "人员聚集", result: "正常", level: "提示", status: "未触发", time: "10:17:12", note: "持续检测" }
    ]
  },
  {
    id: "faceCapture",
    label: "人脸抓拍",
    title: "人脸抓拍记录",
    columns: [["person", "人员名称"], ["device", "设备名称"], ["result", "识别结果"], ["similarity", "相似度"], ["org", "人员组织"], ["time", "抓拍时间"], ["note", "备注"]],
    rows: [
      { person: "张工", device: "人脸抓拍机-02", result: "白名单", similarity: "96.8%", org: "永嘉站运维", time: "10:16:20", note: "正常通行" },
      { person: "未知人员", device: "门禁入口-01", result: "未匹配", similarity: "42.1%", org: "-", time: "09:41:08", note: "需复核" }
    ]
  },
  {
    id: "vehicleCapture",
    label: "车辆抓拍",
    title: "车辆抓拍记录",
    columns: [["plate", "车牌号"], ["device", "设备名称"], ["direction", "进出方向"], ["result", "识别结果"], ["status", "放行状态"], ["time", "抓拍时间"], ["note", "备注"]],
    rows: [
      { plate: "浙C·A1234", device: "出入口卡口-01", direction: "进", result: "授权车辆", status: "已放行", time: "10:02:31", note: "施工车辆" },
      { plate: "浙C·U8891", device: "出入口卡口-01", direction: "出", result: "临时车辆", status: "待复核", time: "09:48:20", note: "访客车辆" }
    ]
  },
  {
    id: "collectorHistory",
    label: "历史查询",
    title: "数据采集历史查询",
    columns: [["item", "采集项目"], ["value", "数值"], ["unit", "单位"], ["device", "所属设备"], ["cycle", "统计周期"], ["time", "采集时间"], ["note", "备注"]],
    rows: [
      { item: "甲烷浓度", value: "18", unit: "ppm", device: "永嘉站激光云台-9", cycle: "日", time: "2026-06-16 10:18:36", note: "预警趋势" },
      { item: "光强", value: "78", unit: "%", device: "永嘉站激光云台-9", cycle: "日", time: "2026-06-16 10:18:36", note: "正常" }
    ]
  },
  {
    id: "collectorConfig",
    label: "采集项配置",
    title: "数据采集项阈值配置",
    columns: [["device", "设备名称"], ["item", "采集参数"], ["upper", "上限阈值"], ["lower", "下限阈值"], ["alarm", "告警策略"], ["status", "配置状态"], ["note", "备注"]],
    rows: [
      { device: "永嘉站激光云台-9", item: "甲烷浓度", upper: "30", lower: "0", alarm: "超上限告警", status: "已配置", note: "可复制到同类型设备" },
      { device: "永嘉站激光云台-9", item: "设备温度", upper: "70", lower: "-20", alarm: "上下限告警", status: "已配置", note: "默认模板" }
    ]
  },
  {
    id: "networkTopo",
    label: "网络拓扑",
    title: "网络拓扑节点",
    columns: [["node", "节点名称"], ["ip", "IP地址"], ["type", "节点类型"], ["parent", "上级节点"], ["online", "在线状态"], ["status", "链路状态"], ["note", "备注"]],
    rows: [
      { node: "核心交换机-01", ip: "10.164.32.1", type: "核心交换机", parent: "作业区专网", online: "在线", status: "正常", note: "主链路" },
      { node: "工业交换机-01", ip: "10.164.32.180", type: "接入交换机", parent: "核心交换机-01", online: "离线", status: "故障", note: "站控室" }
    ]
  },
  {
    id: "switchConfig",
    label: "交换机设置",
    title: "交换机端口与 VLAN 设置",
    columns: [["name", "交换机"], ["port", "端口"], ["vlan", "VLAN"], ["speed", "速率"], ["online", "端口状态"], ["status", "配置状态"], ["note", "备注"]],
    rows: [
      { name: "核心交换机-01", port: "GE0/1", vlan: "101", speed: "1000M", online: "在线", status: "已配置", note: "视频专网" },
      { name: "工业交换机-01", port: "GE0/8", vlan: "102", speed: "100M", online: "离线", status: "待检查", note: "周界设备" }
    ]
  },
  {
    id: "networkAnalysis",
    label: "网络资源分析",
    title: "网络资源分析",
    columns: [["target", "分析对象"], ["bandwidth", "带宽占用"], ["latency", "网络延迟"], ["loss", "丢包率"], ["status", "评估状态"], ["time", "统计时间"], ["note", "备注"]],
    rows: [
      { target: "视频监控链路", bandwidth: "68%", latency: "18ms", loss: "0.2%", status: "正常", time: "10:18:36", note: "带宽稳定" },
      { target: "周界安防链路", bandwidth: "42%", latency: "35ms", loss: "1.1%", status: "预警", time: "10:18:36", note: "需观察" }
    ]
  },
  {
    id: "loginLogs",
    label: "登录登出日志",
    title: "登录登出日志",
    columns: [["account", "账号"], ["user", "用户"], ["action", "动作"], ["ip", "登录IP"], ["result", "结果"], ["time", "时间"], ["note", "备注"]],
    rows: [
      { account: "admin", user: "超级管理员", action: "登录", ip: "10.164.32.10", result: "成功", time: "10:16:09", note: "Web控制台" },
      { account: "yj_operator", user: "永嘉运维员", action: "登出", ip: "10.164.32.22", result: "成功", time: "09:58:11", note: "正常退出" }
    ]
  },
  {
    id: "operationLogs",
    label: "系统操作日志",
    title: "系统操作日志",
    columns: [["module", "模块"], ["object", "对象"], ["action", "动作"], ["user", "操作人"], ["result", "结果"], ["time", "时间"], ["note", "备注"]],
    rows: [
      { module: "资源可视化", object: "激光云台-9", action: "修改阈值", user: "永嘉运维员", result: "成功", time: "10:12:28", note: "甲烷上限 30ppm" },
      { module: "事件中心", object: "周界入侵告警", action: "确认告警", user: "值守员", result: "成功", time: "10:18:36", note: "已派单" }
    ]
  },
  {
    id: "faultLogs",
    label: "系统故障日志",
    title: "系统故障日志",
    columns: [["system", "系统"], ["object", "对象"], ["fault", "故障类型"], ["level", "等级"], ["status", "处置状态"], ["time", "发生时间"], ["note", "备注"]],
    rows: [
      { system: "网络监测", object: "工业交换机-01", fault: "设备离线", level: "重要", status: "处理中", time: "10:02:19", note: "已生成工单" },
      { system: "视频监控", object: "视频服务-02", fault: "CPU超阈值", level: "预警", status: "已确认", time: "09:48:33", note: "待扩容评估" }
    ]
  }
);

const pageEl = document.querySelector("[data-crud-page]");

if (pageEl) {
  initCrudPage(pageEl.dataset.crudPage);
}

function initCrudPage(pageName) {
  const config = crudConfigs[pageName];
  const menuEl = document.querySelector("#crudMenu");
  const tableEl = document.querySelector("#crudTable");
  const titleEl = document.querySelector("#crudTitle");
  const summaryEl = document.querySelector("#crudSummary");
  const formEl = document.querySelector("#crudForm");
  const formTitleEl = document.querySelector("#crudFormTitle");
  const keywordEl = document.querySelector("#crudKeyword");
  const saved = JSON.parse(localStorage.getItem(config.storageKey) || "null");
  const state = {
    activeId: config.menus[0].id,
    expandedGroups: new Set(),
    editingIndex: -1,
    keyword: "",
    data: mergeDefaultData(config, saved)
  };

  menuEl.innerHTML = renderCrudMenu(config);

  menuEl.addEventListener("click", (event) => {
    const parent = event.target.closest("[data-menu-parent]");
    if (parent) {
      const group = parent.dataset.menuParent;
      if (state.expandedGroups.has(group)) state.expandedGroups.delete(group);
      else state.expandedGroups.add(group);
      renderMenu();
      return;
    }
    const item = event.target.closest("[data-menu-id]");
    if (!item) return;
    state.activeId = item.dataset.menuId;
    state.editingIndex = -1;
    state.keyword = "";
    keywordEl.value = "";
    render();
  });

  document.querySelector("#crudSearch").addEventListener("click", () => {
    state.keyword = keywordEl.value.trim();
    renderTable();
  });

  document.querySelector("#crudReset").addEventListener("click", () => {
    state.keyword = "";
    state.editingIndex = -1;
    keywordEl.value = "";
    render();
  });

  document.querySelector("#crudCreate").addEventListener("click", () => {
    state.editingIndex = -1;
    renderForm();
  });

  document.querySelector("#crudExport").addEventListener("click", () => {
    showCrudToast("已生成当前列表导出任务");
  });

  tableEl.addEventListener("click", (event) => {
    const editBtn = event.target.closest("[data-edit-index]");
    const deleteBtn = event.target.closest("[data-delete-index]");
    if (editBtn) {
      state.editingIndex = Number(editBtn.dataset.editIndex);
      renderForm();
    }
    if (deleteBtn) {
      const index = Number(deleteBtn.dataset.deleteIndex);
      if (confirm("确认删除该记录吗？")) {
        state.data[state.activeId].splice(index, 1);
        persist();
        state.editingIndex = -1;
        render();
        showCrudToast("记录已删除");
      }
    }
  });

  formEl.addEventListener("submit", (event) => {
    event.preventDefault();
    const menu = getActiveMenu();
    const values = Object.fromEntries(new FormData(formEl));
    const normalized = Object.fromEntries(menu.columns.map(([key]) => [key, values[key] || ""]));
    if (state.editingIndex >= 0) {
      state.data[state.activeId][state.editingIndex] = normalized;
      showCrudToast("记录已更新");
    } else {
      state.data[state.activeId].unshift(normalized);
      showCrudToast("记录已新增");
    }
    state.editingIndex = -1;
    persist();
    render();
  });

  formEl.addEventListener("reset", () => {
    state.editingIndex = -1;
    setTimeout(renderForm, 0);
  });

  function getActiveMenu() {
    return config.menus.find((menu) => menu.id === state.activeId);
  }

  function getRows() {
    const rows = state.data[state.activeId] || [];
    if (!state.keyword) return rows;
    return rows.filter((row) => Object.values(row).some((value) => String(value).includes(state.keyword)));
  }

  function persist() {
    localStorage.setItem(config.storageKey, JSON.stringify(state.data));
  }

  function render() {
    renderMenu();
    renderTable();
    renderForm();
  }

  function renderMenu() {
    menuEl.querySelectorAll("[data-menu-id]").forEach((item) => {
      item.classList.toggle("active", item.dataset.menuId === state.activeId);
    });
    menuEl.querySelectorAll("[data-menu-parent]").forEach((item) => {
      const group = item.dataset.menuParent;
      const isOpen = state.expandedGroups.has(group);
      item.classList.toggle("open", isOpen);
      let next = item.nextElementSibling;
      while (next && next.matches("[data-menu-id]")) {
        next.classList.toggle("collapsed", !isOpen);
        next = next.nextElementSibling;
      }
    });
  }

  function renderTable() {
    const menu = getActiveMenu();
    const rows = getRows();
    titleEl.textContent = menu.title;
    summaryEl.innerHTML = `<span>当前菜单：${menu.label}</span><span>记录数：${rows.length}</span><span>支持：查询 / 新增 / 编辑 / 删除 / 导出</span>`;
    tableEl.innerHTML = `
      <thead>
        <tr>${menu.columns.map(([, label]) => `<th>${label}</th>`).join("")}<th>操作</th></tr>
      </thead>
      <tbody>
        ${rows.map((row) => {
          const originalIndex = state.data[state.activeId].indexOf(row);
          return `<tr>${menu.columns.map(([key]) => `<td>${formatCell(row[key])}</td>`).join("")}<td><button class="table-action" data-edit-index="${originalIndex}" type="button">编辑</button><button class="table-action danger" data-delete-index="${originalIndex}" type="button">删除</button></td></tr>`;
        }).join("") || `<tr><td colspan="${menu.columns.length + 1}" class="empty-cell">暂无数据</td></tr>`}
      </tbody>
    `;
  }

  function renderForm() {
    const menu = getActiveMenu();
    const row = state.editingIndex >= 0 ? state.data[state.activeId][state.editingIndex] : {};
    formTitleEl.textContent = state.editingIndex >= 0 ? `编辑：${menu.label}` : `新增：${menu.label}`;
    formEl.innerHTML = `
      ${menu.columns.map(([key, label]) => `<label>${label}<input name="${key}" value="${escapeAttribute(row[key] || "")}" required /></label>`).join("")}
      <div class="crud-form-actions">
        <button type="submit">${state.editingIndex >= 0 ? "保存修改" : "新增记录"}</button>
        <button type="reset">清空表单</button>
      </div>
    `;
  }

  render();
}

function mergeDefaultData(config, saved) {
  const defaults = Object.fromEntries(config.menus.map((menu) => [menu.id, menu.rows.map((row) => ({ ...row }))]));
  return { ...defaults, ...(saved || {}) };
}

function renderCrudMenu(config) {
  if (!config.menuTree) {
    return config.menus.map((menu) => `<li data-menu-id="${menu.id}">${menu.label}</li>`).join("");
  }
  return config.menuTree.map((group) => {
    const childIds = group.children.map((child) => child.id).join(",");
    return `
      <li class="menu-parent" data-menu-parent="${group.label}" data-menu-children="${childIds}">${group.label}</li>
      ${group.children.map((child) => `<li class="menu-child" data-menu-id="${child.id}">${child.label}</li>`).join("")}
    `;
  }).join("");
}

function formatCell(value) {
  const text = String(value ?? "");
  if (["在线", "正常", "启用", "成功", "已下发", "已同步", "已配置"].includes(text)) return `<span class="ok">${text}</span>`;
  if (["报警", "故障", "离线", "紧急"].includes(text)) return `<span class="hot">${text}</span>`;
  if (["预警", "待复核", "处理中", "重要"].includes(text)) return `<span class="warn">${text}</span>`;
  return text;
}

function escapeAttribute(value) {
  return String(value).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function showCrudToast(message) {
  let toast = document.querySelector("#crudToast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "crudToast";
    toast.className = "crud-toast";
    document.body.append(toast);
  }
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 1800);
}
