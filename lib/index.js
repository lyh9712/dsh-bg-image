// @local/dsh-bg-image —— 纯客户端插件（web 背景图，带设置界面）。
// 服务端入口：无任何 host-side 行为，仅为满足 cordis loader 的插件解析。
// 前端逻辑在 ./client.js（package.json 的 "./client" 子路径导出）。
// 背景设置持久化在浏览器 localStorage（宿主 settings 白名单不可扩展，见 client.js 注释）。
function apply() {}
export { apply };
