// 这是一个用于快速启动的简化版示例配置文件
// 此处省略/注释掉了一些不常用的功能
// 如需全功能示例，请参考 `uptime.config.full.ts`

// 请勿编辑此行
import { MaintenanceConfig, PageConfig, WorkerConfig } from './types/config'

const pageConfig: PageConfig = {
  // 状态页的标题
  title: "TokenPlus 监控状态页",
  // 状态页头部显示的链接，可以将 `highlight` 设置为 `true` 来高亮显示
  links: [
    { link: 'https://tokenplus.io', label: 'TokenPlus' },
    { link: 'https://www.tokenplus.io', label: 'TokenPlus (WWW)' }, 
  ],
}

const workerConfig: WorkerConfig = {
  // 在这里定义所有的监控项
  monitors: [
    // 第一个监控项：TokenPlus 主站
    {
      // `id` 必须是唯一的，如果 `id` 保持不变，历史数据将被保留
      id: 'tokenplus_main',
      // `name` 用于在状态页显示以及报警消息中提示
      name: 'TokenPlus 主域名',
      // `method` 必须是有效的 HTTP 方法
      method: 'GET',
      // `target` 是要监控的有效 URL
      target: 'https://tokenplus.io',
      // [可选] `tooltip` 仅用于在状态页鼠标悬停时显示的提示文本
      tooltip: '监控 TokenPlus 主站连通性',
      // [可选] `statusPageLink` 仅用于在状态页上作为可点击的链接
      statusPageLink: 'https://tokenplus.io',
      // [可选] `expectedCodes` 是可接受的 HTTP 响应状态码数组，如果未指定，默认接受所有 2xx 状态码
      expectedCodes: [200],
      // [可选] `timeout` 超时时间（毫秒），10秒即 10000
      timeout: 10000,
      // [可选] 需要发送的请求头
      // headers: {
      //   'User-Agent': 'Uptimeflare',
      // },
    },
    // 第二个监控项：TokenPlus WWW 站点
    {
      id: 'tokenplus_www',
      name: 'TokenPlus WWW',
      method: 'GET',
      target: 'https://www.tokenplus.io',
      tooltip: '监控 TokenPlus WWW域名连通性',
      statusPageLink: 'https://www.tokenplus.io',
      expectedCodes: [200],
      timeout: 10000,
    },
  ],
  // [可选] 报警通知设置
  notification: {
    // [可选] Webhook 报警设置，如果不配置，将不会发送任何报警通知
    // 更多信息请参阅 Wiki: https://github.com/lyc8503/UptimeFlare/wiki/Setup-notification
    // webhook: {
    //   // [必填] Webhook URL (例如: 钉钉/飞书/Telegram 机器人的 API 地址)
    //   url: 'https://api.telegram.org/bot123456:ABCDEF/sendMessage',
    //   // [可选] HTTP 方法，payloadType=param 时默认为 'GET'，其他情况默认为 'POST'
    //   // method: 'POST',
    //   // [可选] 需要发送的请求头
    //   // headers: {
    //   //    foo: 'bar',
    //   // },
    //   // [必填] 指定如何对 payload 进行编码
    //   // 必须是 'param', 'json' 或 'x-www-form-urlencoded' 之一
    //   // 'param': 将 url 编码的 payload 附加到 URL 的查询参数中
    //   // 'json': 将 json payload 作为请求体 POST，设置 content-type 头为 'application/json'
    //   // 'x-www-form-urlencoded': 将 url 编码的 payload 作为请求体 POST，设置 content-type 头为 'x-www-form-urlencoded'
    //   payloadType: 'json',
    //   // [必填] 要发送的 payload (载荷)
    //   // $MSG 将会被自动替换为人类可读的报警消息文本
    //   payload: {
    //     msgtype: "text",
    //     text: {
    //         content: "监控报警: $MSG"
    //     }
    //   },
    //   // [可选] 调用此 webhook 的超时时间（毫秒），默认为 5000
    //   timeout: 10000,
    // },
    // [可选] 报警消息中使用的时区，默认为 "Etc/GMT"
    timeZone: 'Asia/Shanghai',
    // [可选] 发送通知前的宽限期（分钟）
    // 只有在初次失败后，监控项连续 N 次检查都处于宕机状态时，才会发送报警
    // 如果未指定，只要检测到失败就会立即发送报警
    gracePeriod: 5,
  },
}

// 您可以在这里定义多个维护计划
// 在维护期间，状态页上会显示一条警告信息
// 此外，相关的宕机报警通知（如果有的话）将被跳过
// 如果您不需要此功能，直接留空数组即可

const maintenances: MaintenanceConfig[] = [
  // 示例维护配置（当前已注释，如需使用请取消外层注释并修改参数）
  /*
  {
    // [可选] 受此维护影响的监控项 IDs
    monitors: ['tokenplus_main', 'tokenplus_www'],
    // [可选] 状态页提示标题，未指定则默认为 "Scheduled Maintenance" (计划维护)
    title: '系统升级维护',
    // 维护的详细描述，将显示在状态页上
    body: '我们正在进行服务器软件升级，期间可能无法访问。',
    // 维护的开始时间，使用 UNIX 时间戳或 ISO 8601 格式
    start: '2026-07-21T00:00:00+08:00',
    // [可选] 维护的结束时间，使用 UNIX 时间戳或 ISO 8601 格式
    // 如果未指定，则认为该维护正在持续进行中
    end: '2026-07-21T02:00:00+08:00',
    // [可选] 状态页上维护警告的颜色，默认为 "yellow" (黄色)
    color: 'blue',
  },
  */
]

// 请勿编辑此行
export { maintenances, pageConfig, workerConfig }
