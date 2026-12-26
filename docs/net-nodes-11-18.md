# 计算机网络技术 W3—W4 细分 8 节点（11—18，刘五苟《计算机网络技术》）
原文件 `src/data/network-w34.ts` 现有 11—15 共 5 个节点，需要拆成 8 个更细节点并重写为两个文件：
- `src/data/network-w3.ts` export `NET_W3_MODULES`：id 11—14
- `src/data/network-w4.ts` export `NET_W4_MODULES`：id 15—18
- 之后由主流程修改 `network-w34.ts` 组合导出，Agent 不要直接改 `network-w34.ts` 或 `subjects.ts`。

| id | no | 标题 | 教材范围 | 官方考纲 id | 题目 ID 前缀 |
|---|---|---|---|---|---|
| 11 | 11 | IPv4 地址与分类 | 第4章 IPv4 地址、分类与私有地址 | net-08 | net11 |
| 12 | 12 | 子网掩码与子网划分 | 第4章 子网掩码、CIDR、子网计算 | net-09 | net12 |
| 13 | 13 | ARP 与 ICMP | 第4章 ARP 地址解析、ICMP 差错与询问 | net-10 | net13 |
| 14 | 14 | 路由转发与静态路由 | 第4章 路由表、最长前缀匹配、静态路由 | net-11 | net14 |
| 15 | 15 | 传输层与 UDP | 第5章 传输层服务、端口、UDP | net-14, net-18 | net15 |
| 16 | 16 | TCP 连接、可靠传输与拥塞控制 | 第5章 TCP 握手挥手、可靠/流量/拥塞控制 | net-15, net-16, net-17 | net16 |
| 17 | 17 | DNS、HTTP/HTTPS 与电子邮件 | 第6章 DNS、HTTP/HTTPS、SMTP/POP3/IMAP | net-19, net-20, net-21 | net17 |
| 18 | 18 | 网络安全与无线局域网 | 第7—8章 安全目标、加密、防火墙、802.11 | net-22, net-23, net-24, net-25 | net18 |

建议先读原 `network-w34.ts` 的 5 个节点，把原题按知识点拆入新节点，再用新题补齐每节点每档 10 题。每个节点只考本行范围。
