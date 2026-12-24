// 由 coverage-audit/rebuild/*.json 生成（只读清单）：15 个节点的知识卡冻结范围、KP→题ID 映射与真题证据链接。
// 供回归测试断言“严格卡内覆盖、KP 全覆盖、每档 10 题、无重复、来源符合”。
export interface RebuiltModuleCoverage {
  title: string;
  /** exam：挑战关全为 408/04735 真题；exam+nowcoder：挑战关为 408/04735 真题 + 牛客网真题·难题 */
  challengeKind: 'exam' | 'exam+nowcoder';
  kps: { id: string; name: string }[];
  tiers: { basic: string[]; improve: string[]; challenge: string[] };
  questionKps: Record<string, string[]>;
  /** 非复用题（教材同步新补 / 卡内自编过渡题）的题 ID，已如实标注来源 */
  authored: { basic: string[]; improve: string[] };
  /** 挑战关题目 evidenceUrl（真题/牛客题原帖链接） */
  evidence: Record<string, string>;
}

export const REBUILT_COVERAGE: {
  ds: Record<number, RebuiltModuleCoverage>;
  db: Record<number, RebuiltModuleCoverage>;
  network: Record<number, RebuiltModuleCoverage>;
} = {
  "ds": {
    "1": {
      "title": "复杂度与线性表",
      "challengeKind": "exam",
      "kps": [
        {
          "id": "K1",
          "name": "数据结构三要素：逻辑结构、存储结构、在某种存储结构上定义的操作（算法，如插入、删除、查找）"
        },
        {
          "id": "K2",
          "name": "逻辑结构分类：集合、线性结构（一对一）、树形结构（一对多）、图形结构（多对多）"
        },
        {
          "id": "K3",
          "name": "存储结构分类：顺序存储（数组）、链式存储（指针）、索引存储、散列存储"
        },
        {
          "id": "K4",
          "name": "时间复杂度分析规则：只保留最高阶项、忽略常数；顺序语句取最大，嵌套循环相乘，循环变量翻倍/减半通常为 O(log n)"
        },
        {
          "id": "K5",
          "name": "典型程序结构复杂度对照：无循环 O(1)、单层循环 O(n)、双层循环 O(n²)、折半缩减 O(log n)"
        },
        {
          "id": "K6",
          "name": "空间复杂度概念：衡量算法运行过程中所需辅助存储空间随问题规模 n 的变化（卡内 sub 与标题隐含要点）"
        },
        {
          "id": "K7",
          "name": "顺序表按位置访问 O(1)：随机存取，给定下标即可直接定位"
        },
        {
          "id": "K8",
          "name": "单链表按位置查找 O(n)：不能随机存取，必须从头结点沿 next 指针逐个遍历"
        },
        {
          "id": "K9",
          "name": "顺序表插入/删除移动次数：插入平均移动约 n/2 个元素、共 n+1 个插入位置，整体 O(n)"
        },
        {
          "id": "K10",
          "name": "链表插入/删除复杂度：已知前驱时改指针 O(1)，位置未知仍需从头查找 O(n)"
        },
        {
          "id": "K11",
          "name": "存储密度对比：顺序表高（只存数据），单链表较低（每个结点还要存指针域）"
        },
        {
          "id": "K12",
          "name": "链表指针操作：插入“先连后断” s->next=p->next; p->next=s；删除后继 p->next=q->next; free(q)"
        },
        {
          "id": "K13",
          "name": "头结点作用：不存有效数据且始终存在，使首位置插入/删除与中间结点操作一致，无需单独修改头指针"
        }
      ],
      "tiers": {
        "basic": [
          "ds1b01",
          "ds1b02",
          "ds1b04",
          "ds1b05",
          "ds1b06",
          "ds1b07",
          "ds1b08",
          "ds1b09",
          "ds1b10",
          "ds1b11"
        ],
        "improve": [
          "ds1i02",
          "ds1i03",
          "ds1i08",
          "ds1i09",
          "ds1i10",
          "ds1i11",
          "ds1i12",
          "ds1i13",
          "ds1i14",
          "ds1i15"
        ],
        "challenge": [
          "ds1c01",
          "ds1c02",
          "ds1c03",
          "ds1c04",
          "ds1c05",
          "ds1c08",
          "ds1c09",
          "ds1c11",
          "ds1c12",
          "ds1c13"
        ]
      },
      "questionKps": {
        "ds1b01": [
          "K1"
        ],
        "ds1b02": [
          "K2"
        ],
        "ds1b04": [
          "K4",
          "K5"
        ],
        "ds1b05": [
          "K6"
        ],
        "ds1b06": [
          "K7"
        ],
        "ds1b07": [
          "K9"
        ],
        "ds1b08": [
          "K8"
        ],
        "ds1b09": [
          "K13"
        ],
        "ds1b10": [
          "K9"
        ],
        "ds1b11": [
          "K3"
        ],
        "ds1i02": [
          "K8",
          "K10"
        ],
        "ds1i03": [
          "K2"
        ],
        "ds1i08": [
          "K9"
        ],
        "ds1i09": [
          "K11"
        ],
        "ds1i10": [
          "K10"
        ],
        "ds1i11": [
          "K10"
        ],
        "ds1i12": [
          "K12"
        ],
        "ds1i13": [
          "K7",
          "K8",
          "K10",
          "K11"
        ],
        "ds1i14": [
          "K4"
        ],
        "ds1i15": [
          "K12"
        ],
        "ds1c01": [
          "K4",
          "K5"
        ],
        "ds1c02": [
          "K4",
          "K5"
        ],
        "ds1c03": [
          "K4",
          "K5"
        ],
        "ds1c04": [
          "K4",
          "K5"
        ],
        "ds1c05": [
          "K12"
        ],
        "ds1c08": [
          "K9"
        ],
        "ds1c09": [
          "K7"
        ],
        "ds1c11": [
          "K4",
          "K5"
        ],
        "ds1c12": [
          "K4",
          "K5"
        ],
        "ds1c13": [
          "K12"
        ]
      },
      "authored": {
        "basic": [
          "ds1b11"
        ],
        "improve": [
          "ds1i11",
          "ds1i12",
          "ds1i13",
          "ds1i14",
          "ds1i15"
        ]
      },
      "evidence": {
        "ds1c11": "https://csgraduates.com/study_methods/408quiz/2011/",
        "ds1c12": "https://csgraduates.com/study_methods/408quiz/2014/",
        "ds1c13": "https://csgraduates.com/study_methods/408quiz/2021/"
      }
    },
    "2": {
      "title": "栈、队列与串",
      "challengeKind": "exam",
      "kps": [
        {
          "id": "K1",
          "name": "栈的定义与 LIFO 特性：只允许在栈顶插入和删除，后进先出"
        },
        {
          "id": "K2",
          "name": "顺序栈 top 指针操作：top 初值 -1；入栈先 top++ 再放元素，出栈先取元素再 top--"
        },
        {
          "id": "K3",
          "name": "栈的典型应用：递归调用、括号匹配、表达式求值"
        },
        {
          "id": "K4",
          "name": "出栈序列合法性判断：按 LIFO 约束辨识可能/不可能序列（先出较大元素后，更小元素保持原相对顺序）"
        },
        {
          "id": "K5",
          "name": "队列定义与 FIFO 特性：队尾入队、队头出队，先进先出"
        },
        {
          "id": "K6",
          "name": "循环队列队空条件：front == rear（少用一个单元）"
        },
        {
          "id": "K7",
          "name": "循环队列队满条件：(rear + 1) % M == front"
        },
        {
          "id": "K8",
          "name": "循环队列元素个数公式：(rear - front + M) % M（rear 在 front 前面时必须加 M 再取模）"
        },
        {
          "id": "K9",
          "name": "循环队列入队指针更新：rear = (rear + 1) % M 后放元素"
        },
        {
          "id": "K10",
          "name": "空串与空格串：空串长度为 0；空格串由空格字符组成、长度大于 0"
        },
        {
          "id": "K11",
          "name": "子串定义：串中任意个连续字符组成的子序列；串是数据元素为字符的特殊线性表"
        },
        {
          "id": "K12",
          "name": "模式匹配复杂度对比：朴素 BF 最坏 O(n×m)；KMP 借助 next 数组使主串指针不回溯，时间 O(n+m)"
        },
        {
          "id": "K13",
          "name": "KMP 过程计算：next/nextval 数组、匹配比较次数、失配后模式串滑动距离"
        }
      ],
      "tiers": {
        "basic": [
          "ds2b01",
          "ds2b02",
          "ds2b03",
          "ds2b04",
          "ds2b05",
          "ds2b06",
          "ds2b07",
          "ds2b08",
          "ds2b09",
          "ds2b10"
        ],
        "improve": [
          "ds2i01",
          "ds2i04",
          "ds2i05",
          "ds2i06",
          "ds2i07",
          "ds2i08",
          "ds2i09",
          "ds2i11",
          "ds2i12",
          "ds2i13"
        ],
        "challenge": [
          "ds2c01",
          "ds2c02",
          "ds2c03",
          "ds2c04",
          "ds2c06",
          "ds2c07",
          "ds2c08",
          "ds2c09",
          "ds2c10",
          "ds2c11"
        ]
      },
      "questionKps": {
        "ds2b01": [
          "K1"
        ],
        "ds2b02": [
          "K4"
        ],
        "ds2b03": [
          "K2"
        ],
        "ds2b04": [
          "K5"
        ],
        "ds2b05": [
          "K6"
        ],
        "ds2b06": [
          "K7"
        ],
        "ds2b07": [
          "K8"
        ],
        "ds2b08": [
          "K9"
        ],
        "ds2b09": [
          "K10"
        ],
        "ds2b10": [
          "K11"
        ],
        "ds2i01": [
          "K8"
        ],
        "ds2i04": [
          "K11"
        ],
        "ds2i05": [
          "K11"
        ],
        "ds2i06": [
          "K1"
        ],
        "ds2i07": [
          "K2"
        ],
        "ds2i08": [
          "K3"
        ],
        "ds2i09": [
          "K8"
        ],
        "ds2i11": [
          "K2"
        ],
        "ds2i12": [
          "K12"
        ],
        "ds2i13": [
          "K3",
          "K5"
        ],
        "ds2c01": [
          "K1",
          "K4"
        ],
        "ds2c02": [
          "K3"
        ],
        "ds2c03": [
          "K4",
          "K5"
        ],
        "ds2c04": [
          "K4"
        ],
        "ds2c06": [
          "K4"
        ],
        "ds2c07": [
          "K3"
        ],
        "ds2c08": [
          "K3"
        ],
        "ds2c09": [
          "K12",
          "K13"
        ],
        "ds2c10": [
          "K12",
          "K13"
        ],
        "ds2c11": [
          "K6",
          "K9"
        ]
      },
      "authored": {
        "basic": [],
        "improve": [
          "ds2i11",
          "ds2i12",
          "ds2i13"
        ]
      },
      "evidence": {
        "ds2c11": "https://csgraduates.com/study_methods/408quiz/2011/"
      }
    },
    "3": {
      "title": "树与二叉树",
      "challengeKind": "exam",
      "kps": [
        {
          "id": "K1",
          "name": "树的基本概念：结点的度=拥有的子树（孩子）个数；n 个结点的树边数为 n-1"
        },
        {
          "id": "K2",
          "name": "二叉树层/满二叉树结点数上界：第 i 层最多 2^(i-1)，深度 k 最多 2^k-1"
        },
        {
          "id": "K3",
          "name": "叶子数 n0 与度为 2 结点数 n2 满足 n0=n2+1（边数 e=n-1=n1+2n2 推导）"
        },
        {
          "id": "K4",
          "name": "完全二叉树按层编号：左孩子 2i、右孩子 2i+1、双亲 ⌊i/2⌋"
        },
        {
          "id": "K5",
          "name": "前序遍历：根→左→右（首元素是根）"
        },
        {
          "id": "K6",
          "name": "中序遍历：左→根→右"
        },
        {
          "id": "K7",
          "name": "后序遍历：左→右→根（末元素是根）"
        },
        {
          "id": "K8",
          "name": "层序遍历：按层从左到右，借助队列实现"
        },
        {
          "id": "K9",
          "name": "由前序+中序或中序+后序可唯一还原二叉树；仅前序+后序一般不能唯一确定"
        },
        {
          "id": "K10",
          "name": "哈夫曼树构建：每次选权值最小的两棵树合并，新根权值为两者之和"
        },
        {
          "id": "K11",
          "name": "含 n 个叶子的哈夫曼树共 2n-1 个结点，且没有度为 1 的结点"
        },
        {
          "id": "K12",
          "name": "WPL = 所有合并产生的新权值之和（最小带权路径长度）"
        },
        {
          "id": "K13",
          "name": "哈夫曼编码是前缀编码，任一编码都不是另一编码的前缀，可据此译码"
        },
        {
          "id": "K14",
          "name": "二叉排序树结构性质：左子树所有结点 < 根 < 右子树所有结点，中序遍历得递增序列"
        },
        {
          "id": "K15",
          "name": "二叉排序树查找效率：平均 O(log n)，退化成单支树时最坏 O(n)"
        }
      ],
      "tiers": {
        "basic": [
          "ds3b01",
          "ds3b02",
          "ds3b03",
          "ds3b04",
          "ds3b05",
          "ds3b06",
          "ds3b07",
          "ds3b08",
          "ds3b09",
          "ds3b10"
        ],
        "improve": [
          "ds3i02",
          "ds3i03",
          "ds3i04",
          "ds3i05",
          "ds3i06",
          "ds3i08",
          "ds3i09",
          "ds3i11",
          "ds3i12",
          "ds3i13"
        ],
        "challenge": [
          "ds3c02",
          "ds3c04",
          "ds3c05",
          "ds3c06",
          "ds3c07",
          "ds3c08",
          "ds3c09",
          "ds3c10",
          "ds3c11",
          "ds3c12"
        ]
      },
      "questionKps": {
        "ds3b01": [
          "K1"
        ],
        "ds3b02": [
          "K2"
        ],
        "ds3b03": [
          "K2"
        ],
        "ds3b04": [
          "K3"
        ],
        "ds3b05": [
          "K5"
        ],
        "ds3b06": [
          "K6"
        ],
        "ds3b07": [
          "K7"
        ],
        "ds3b08": [
          "K8"
        ],
        "ds3b09": [
          "K1"
        ],
        "ds3b10": [
          "K4"
        ],
        "ds3i02": [
          "K3"
        ],
        "ds3i03": [
          "K3"
        ],
        "ds3i04": [
          "K3"
        ],
        "ds3i05": [
          "K9"
        ],
        "ds3i06": [
          "K9"
        ],
        "ds3i08": [
          "K3"
        ],
        "ds3i09": [
          "K4"
        ],
        "ds3i11": [
          "K14"
        ],
        "ds3i12": [
          "K15"
        ],
        "ds3i13": [
          "K10"
        ],
        "ds3c02": [
          "K10"
        ],
        "ds3c04": [
          "K5",
          "K6"
        ],
        "ds3c05": [
          "K13"
        ],
        "ds3c06": [
          "K2",
          "K11"
        ],
        "ds3c07": [
          "K11"
        ],
        "ds3c08": [
          "K12"
        ],
        "ds3c09": [
          "K6"
        ],
        "ds3c10": [
          "K8",
          "K9"
        ],
        "ds3c11": [
          "K9"
        ],
        "ds3c12": [
          "K2",
          "K4"
        ]
      },
      "authored": {
        "basic": [],
        "improve": [
          "ds3i11",
          "ds3i12",
          "ds3i13"
        ]
      },
      "evidence": {
        "ds3c11": "https://csgraduates.com/study_methods/408quiz/2012/",
        "ds3c12": "https://csgraduates.com/study_methods/408quiz/2009/"
      }
    },
    "4": {
      "title": "图",
      "challengeKind": "exam",
      "kps": [
        {
          "id": "K1",
          "name": "无向图边数上界 n(n-1)/2；所有顶点度数之和 = 2e"
        },
        {
          "id": "K2",
          "name": "有向图弧数上界 n(n-1)；入度之和 = 出度之和 = e"
        },
        {
          "id": "K3",
          "name": "存储结构：邻接矩阵对称、O(n²) 适合稠密图；邻接表 O(n+e) 适合稀疏图"
        },
        {
          "id": "K4",
          "name": "DFS 用栈/递归、BFS 用队列；邻接表下遍历时间 O(n+e)，可求连通分量"
        },
        {
          "id": "K5",
          "name": "含 n 个顶点的连通图，生成树有 n-1 条边"
        },
        {
          "id": "K6",
          "name": "Prim：从顶点集合向外扩、每次加最小边，O(n²)，适合稠密图"
        },
        {
          "id": "K7",
          "name": "Kruskal：边按权值排序并用并查集防环，O(e log e)，适合稀疏图"
        },
        {
          "id": "K8",
          "name": "最小生成树可能不唯一，但最小权值和（代价）唯一"
        },
        {
          "id": "K9",
          "name": "Dijkstra：单源最短路，按当前距离最小顶点逐步确定，不能处理负权边"
        },
        {
          "id": "K10",
          "name": "Floyd：求每对顶点最短路，三重循环 O(n³)"
        },
        {
          "id": "K11",
          "name": "拓扑排序：每次输出入度为 0 的顶点并删去出边；能拓扑排序当且仅当是 DAG"
        }
      ],
      "tiers": {
        "basic": [
          "ds4b01",
          "ds4b02",
          "ds4b03",
          "ds4b04",
          "ds4b05",
          "ds4b06",
          "ds4b07",
          "ds4b08",
          "ds4b09",
          "ds4b10"
        ],
        "improve": [
          "ds4i03",
          "ds4i05",
          "ds4i06",
          "ds4i08",
          "ds4i11",
          "ds4i12",
          "ds4i13",
          "ds4i14",
          "ds4i15",
          "ds4i16"
        ],
        "challenge": [
          "ds4c01",
          "ds4c02",
          "ds4c03",
          "ds4c04",
          "ds4c06",
          "ds4c08",
          "ds4c09",
          "ds4c11",
          "ds4c12",
          "ds4c13"
        ]
      },
      "questionKps": {
        "ds4b01": [
          "K1"
        ],
        "ds4b02": [
          "K2"
        ],
        "ds4b03": [
          "K1"
        ],
        "ds4b04": [
          "K2"
        ],
        "ds4b05": [
          "K3"
        ],
        "ds4b06": [
          "K3"
        ],
        "ds4b07": [
          "K3"
        ],
        "ds4b08": [
          "K4"
        ],
        "ds4b09": [
          "K4"
        ],
        "ds4b10": [
          "K5"
        ],
        "ds4i03": [
          "K1",
          "K5"
        ],
        "ds4i05": [
          "K4"
        ],
        "ds4i06": [
          "K4"
        ],
        "ds4i08": [
          "K11"
        ],
        "ds4i11": [
          "K6"
        ],
        "ds4i12": [
          "K7"
        ],
        "ds4i13": [
          "K8"
        ],
        "ds4i14": [
          "K9"
        ],
        "ds4i15": [
          "K10"
        ],
        "ds4i16": [
          "K2"
        ],
        "ds4c01": [
          "K11",
          "K3"
        ],
        "ds4c02": [
          "K11"
        ],
        "ds4c03": [
          "K8",
          "K6",
          "K7"
        ],
        "ds4c04": [
          "K11",
          "K4"
        ],
        "ds4c06": [
          "K11"
        ],
        "ds4c08": [
          "K4",
          "K6",
          "K7"
        ],
        "ds4c09": [
          "K11",
          "K4"
        ],
        "ds4c11": [
          "K1",
          "K5"
        ],
        "ds4c12": [
          "K4"
        ],
        "ds4c13": [
          "K4"
        ]
      },
      "authored": {
        "basic": [],
        "improve": [
          "ds4i11",
          "ds4i12",
          "ds4i13",
          "ds4i14",
          "ds4i15",
          "ds4i16"
        ]
      },
      "evidence": {
        "ds4c11": "https://csgraduates.com/study_methods/408quiz/2009/",
        "ds4c12": "https://csgraduates.com/study_methods/408quiz/2012/",
        "ds4c13": "https://csgraduates.com/study_methods/408quiz/2015/"
      }
    },
    "5": {
      "title": "查找与排序",
      "challengeKind": "exam",
      "kps": [
        {
          "id": "K1",
          "name": "顺序查找：ASL=(n+1)/2，适用于无序表"
        },
        {
          "id": "K2",
          "name": "折半查找要求有序+顺序存储；最多比较 ⌊log₂n⌋+1 次"
        },
        {
          "id": "K3",
          "name": "散列：除留余数法 H(key)=key mod p；装填因子 α=记录数/表长，α 越大越易冲突"
        },
        {
          "id": "K4",
          "name": "冲突解决：线性探测依次试 d+1、d+2…；链地址法把同义词挂到同一链表"
        },
        {
          "id": "K5",
          "name": "直接插入排序：平均/最坏 O(n²)，已有序 O(n)，空间 O(1)，稳定；基本有序时接近 O(n)"
        },
        {
          "id": "K6",
          "name": "冒泡排序：平均/最坏 O(n²)，空间 O(1)，稳定"
        },
        {
          "id": "K7",
          "name": "快速排序：平均 O(n log n)，最坏 O(n²)，空间 O(log n)，不稳定；第一趟划分后块间有序"
        },
        {
          "id": "K8",
          "name": "简单选择排序：O(n²)，空间 O(1)，不稳定"
        },
        {
          "id": "K9",
          "name": "堆排序：O(n log n)，空间 O(1)，不稳定；堆是完全二叉树、可顺序存储"
        },
        {
          "id": "K10",
          "name": "归并排序：O(n log n)，空间 O(n)，稳定"
        }
      ],
      "tiers": {
        "basic": [
          "ds5b01",
          "ds5b02",
          "ds5b03",
          "ds5b04",
          "ds5b05",
          "ds5b06",
          "ds5b07",
          "ds5b08",
          "ds5b09",
          "ds5b10"
        ],
        "improve": [
          "ds5i02",
          "ds5i05",
          "ds5i06",
          "ds5i07",
          "ds5i08",
          "ds5i09",
          "ds5i10",
          "ds5i11",
          "ds5i12",
          "ds5i13"
        ],
        "challenge": [
          "ds5c02",
          "ds5c03",
          "ds5c05",
          "ds5c06",
          "ds5c08",
          "ds5c11",
          "ds5c12",
          "ds5c13",
          "ds5c14",
          "ds5c15"
        ]
      },
      "questionKps": {
        "ds5b01": [
          "K1"
        ],
        "ds5b02": [
          "K2"
        ],
        "ds5b03": [
          "K2"
        ],
        "ds5b04": [
          "K3"
        ],
        "ds5b05": [
          "K3"
        ],
        "ds5b06": [
          "K3"
        ],
        "ds5b07": [
          "K5"
        ],
        "ds5b08": [
          "K6"
        ],
        "ds5b09": [
          "K7"
        ],
        "ds5b10": [
          "K10"
        ],
        "ds5i02": [
          "K2"
        ],
        "ds5i05": [
          "K5"
        ],
        "ds5i06": [
          "K7"
        ],
        "ds5i07": [
          "K2"
        ],
        "ds5i08": [
          "K10"
        ],
        "ds5i09": [
          "K9"
        ],
        "ds5i10": [
          "K8"
        ],
        "ds5i11": [
          "K4"
        ],
        "ds5i12": [
          "K6"
        ],
        "ds5i13": [
          "K8"
        ],
        "ds5c02": [
          "K4"
        ],
        "ds5c03": [
          "K9"
        ],
        "ds5c05": [
          "K3",
          "K4"
        ],
        "ds5c06": [
          "K2"
        ],
        "ds5c08": [
          "K7"
        ],
        "ds5c11": [
          "K8",
          "K7",
          "K9"
        ],
        "ds5c12": [
          "K9"
        ],
        "ds5c13": [
          "K5"
        ],
        "ds5c14": [
          "K8"
        ],
        "ds5c15": [
          "K2"
        ]
      },
      "authored": {
        "basic": [],
        "improve": [
          "ds5i11",
          "ds5i12",
          "ds5i13"
        ]
      },
      "evidence": {
        "ds5c11": "https://csgraduates.com/study_methods/408quiz/2012/",
        "ds5c12": "https://csgraduates.com/study_methods/408quiz/2009/",
        "ds5c13": "https://csgraduates.com/study_methods/408quiz/2009/",
        "ds5c14": "https://pgcode.cn/exams/408/years/2025/preview",
        "ds5c15": "https://csgraduates.com/study_methods/408quiz/2015/"
      }
    }
  },
  "db": {
    "1": {
      "title": "数据库系统与数据模型",
      "challengeKind": "exam+nowcoder",
      "kps": [
        {
          "id": "K1",
          "name": "DB（数据库）定义：长期存储在计算机内、有组织、可共享的数据集合"
        },
        {
          "id": "K2",
          "name": "DBMS 定义与定位：位于用户与操作系统之间的系统软件，负责数据定义、操纵、控制与维护"
        },
        {
          "id": "K3",
          "name": "DBS 组成与核心：数据库、DBMS、应用程序、DBA 和用户等构成，DBMS 是数据库系统的核心"
        },
        {
          "id": "K4",
          "name": "数据管理三阶段：人工管理 → 文件系统 → 数据库系统"
        },
        {
          "id": "K5",
          "name": "外模式：用户可见和使用的局部数据逻辑结构（用户视图），可有多个，对应视图"
        },
        {
          "id": "K6",
          "name": "模式（逻辑模式）：数据库全局数据逻辑结构，一个数据库只有一个"
        },
        {
          "id": "K7",
          "name": "内模式（存储模式）：数据物理存储结构，一个数据库只有一个"
        },
        {
          "id": "K8",
          "name": "外模式/模式映像：保证数据的逻辑独立性"
        },
        {
          "id": "K9",
          "name": "模式/内模式映像：保证数据的物理独立性"
        },
        {
          "id": "K10",
          "name": "E-R 图符号约定：矩形表示实体、椭圆表示属性、菱形表示联系"
        },
        {
          "id": "K11",
          "name": "实体联系类型：1:1、1:n、m:n 三种联系及其判断"
        },
        {
          "id": "K12",
          "name": "关系模型结构：用二维表表示数据及联系，行是元组、列是属性"
        },
        {
          "id": "K13",
          "name": "主键与外键：主键唯一标识元组且非空；外键引用另一关系的主键，取值为 NULL 或被参照主键值"
        },
        {
          "id": "K14",
          "name": "三类完整性：实体完整性（主键非空唯一）、参照完整性（外键取 NULL 或等于被参照主键）、用户定义完整性（NOT NULL/UNIQUE/CHECK 等）"
        },
        {
          "id": "K15",
          "name": "多个外模式的成因：不同用户关心不同部分数据，每个用户/应用可对应一个外模式（视图），方便使用并隐藏无关/敏感数据"
        }
      ],
      "tiers": {
        "basic": [
          "db1b01",
          "db1b02",
          "db1b03",
          "db1b04",
          "db1b05",
          "db1b06",
          "db1b07",
          "db1b08",
          "db1b09",
          "db1b10"
        ],
        "improve": [
          "db1i02",
          "db1i04",
          "db1i05",
          "db1i06",
          "db1i09",
          "db1i11",
          "db1i12",
          "db1i13",
          "db1i14",
          "db1i15"
        ],
        "challenge": [
          "db1c02",
          "db1c04",
          "db1c05",
          "db1c06",
          "db1c07",
          "db1c11",
          "db1c12",
          "db1c13",
          "db1c14",
          "db1c15"
        ]
      },
      "questionKps": {
        "db1b01": [
          "K3"
        ],
        "db1b02": [
          "K4"
        ],
        "db1b03": [
          "K2"
        ],
        "db1b04": [
          "K6"
        ],
        "db1b05": [
          "K7"
        ],
        "db1b06": [
          "K8"
        ],
        "db1b07": [
          "K9"
        ],
        "db1b08": [
          "K12"
        ],
        "db1b09": [
          "K12"
        ],
        "db1b10": [
          "K10"
        ],
        "db1i02": [
          "K3"
        ],
        "db1i04": [
          "K14"
        ],
        "db1i05": [
          "K9"
        ],
        "db1i06": [
          "K6"
        ],
        "db1i09": [
          "K13"
        ],
        "db1i11": [
          "K11"
        ],
        "db1i12": [
          "K13"
        ],
        "db1i13": [
          "K14"
        ],
        "db1i14": [
          "K14"
        ],
        "db1i15": [
          "K15"
        ],
        "db1c02": [
          "K5"
        ],
        "db1c04": [
          "K3"
        ],
        "db1c05": [
          "K10"
        ],
        "db1c06": [
          "K12"
        ],
        "db1c07": [
          "K1"
        ],
        "db1c11": [
          "K9"
        ],
        "db1c12": [
          "K14"
        ],
        "db1c13": [
          "K13"
        ],
        "db1c14": [
          "K14"
        ],
        "db1c15": [
          "K13"
        ]
      },
      "authored": {
        "basic": [],
        "improve": [
          "db1i11",
          "db1i12",
          "db1i13",
          "db1i14",
          "db1i15"
        ]
      },
      "evidence": {
        "db1c11": "https://www.educity.cn/tiku/10662517.html",
        "db1c12": "https://www.docin.com/touch_new/preview_new.do?id=4677847224",
        "db1c13": "https://www.nowcoder.com/questionTerminal/76e11dd90d764d50851c5b4518014878",
        "db1c14": "https://www.nowcoder.com/questionTerminal/ea83e222d04345d99c26c4a5a1a46e07",
        "db1c15": "https://www.nowcoder.com/questionTerminal/ee790aa685724be78b2cd679c70bd739"
      }
    },
    "2": {
      "title": "关系代数与 SQL 查询",
      "challengeKind": "exam+nowcoder",
      "kps": [
        {
          "id": "K1",
          "name": "关系代数五种基本运算：并 ∪、差 −、笛卡尔积 ×、选择 σ、投影 π"
        },
        {
          "id": "K2",
          "name": "集合运算语义与 SQL 对应：并去重（UNION）、差（EXCEPT/MINUS）、笛卡尔积（CROSS JOIN）"
        },
        {
          "id": "K3",
          "name": "选择 σ：按条件选取满足条件的元组（行），对应 SQL 的 WHERE"
        },
        {
          "id": "K4",
          "name": "投影 π：选取指定属性列并消除重复元组，对应 SELECT DISTINCT 列"
        },
        {
          "id": "K5",
          "name": "附加关系运算：交 ∩、连接 ⋈、除法 ÷（“对所有”查询）"
        },
        {
          "id": "K6",
          "name": "自然连接与等值连接的区别：自然连接同名属性等值并去掉重复同名列；普通等值连接不要求同名、不去重列"
        },
        {
          "id": "K7",
          "name": "SQL 查询执行顺序：FROM/JOIN → WHERE → GROUP BY → HAVING → SELECT → ORDER BY"
        },
        {
          "id": "K8",
          "name": "WHERE 与 HAVING 分工：WHERE 分组前筛行，HAVING 分组后筛组；聚合函数不能直接写在 WHERE 中"
        },
        {
          "id": "K9",
          "name": "GROUP BY 按列分组；ORDER BY 对结果排序（默认 ASC）"
        },
        {
          "id": "K10",
          "name": "DISTINCT 消除查询结果中的重复行"
        },
        {
          "id": "K11",
          "name": "BETWEEN 60 AND 80 包含边界；LIKE 模式匹配（% 任意长度串，_ 单个字符）"
        },
        {
          "id": "K12",
          "name": "空值判断：用 IS NULL / IS NOT NULL，不能写 = NULL 或 != NULL"
        },
        {
          "id": "K13",
          "name": "COUNT(*) 统计所有行；COUNT(列) 忽略该列为 NULL 的行；聚合统计行数"
        },
        {
          "id": "K14",
          "name": "多表连接写法：FROM A JOIN B ON 连接条件"
        },
        {
          "id": "K15",
          "name": "投影去重原因：关系是集合不能有重复元组，两行在保留列上值完全相同时重复行被去掉，结果元组数可能减少"
        }
      ],
      "tiers": {
        "basic": [
          "db2b01",
          "db2b02",
          "db2b03",
          "db2b04",
          "db2b05",
          "db2b06",
          "db2b07",
          "db2b08",
          "db2b09",
          "db2b11"
        ],
        "improve": [
          "db2i02",
          "db2i03",
          "db2i05",
          "db2i07",
          "db2i09",
          "db2i10",
          "db2i11",
          "db2i12",
          "db2i13",
          "db2i14"
        ],
        "challenge": [
          "db2c01",
          "db2c02",
          "db2c06",
          "db2c07",
          "db2c11",
          "db2c12",
          "db2c13",
          "db2c14",
          "db2c15",
          "db2c16"
        ]
      },
      "questionKps": {
        "db2b01": [
          "K1"
        ],
        "db2b02": [
          "K3"
        ],
        "db2b03": [
          "K4"
        ],
        "db2b04": [
          "K7"
        ],
        "db2b05": [
          "K10"
        ],
        "db2b06": [
          "K9"
        ],
        "db2b07": [
          "K13"
        ],
        "db2b08": [
          "K8"
        ],
        "db2b09": [
          "K9"
        ],
        "db2b11": [
          "K14"
        ],
        "db2i02": [
          "K8"
        ],
        "db2i03": [
          "K8"
        ],
        "db2i05": [
          "K12"
        ],
        "db2i07": [
          "K3"
        ],
        "db2i09": [
          "K13"
        ],
        "db2i10": [
          "K11"
        ],
        "db2i11": [
          "K6"
        ],
        "db2i12": [
          "K11"
        ],
        "db2i13": [
          "K2"
        ],
        "db2i14": [
          "K15"
        ],
        "db2c01": [
          "K5"
        ],
        "db2c02": [
          "K4"
        ],
        "db2c06": [
          "K2"
        ],
        "db2c07": [
          "K1",
          "K5"
        ],
        "db2c11": [
          "K13"
        ],
        "db2c12": [
          "K6"
        ],
        "db2c13": [
          "K2"
        ],
        "db2c14": [
          "K15"
        ],
        "db2c15": [
          "K12"
        ],
        "db2c16": [
          "K5",
          "K6"
        ]
      },
      "authored": {
        "basic": [
          "db2b11"
        ],
        "improve": [
          "db2i11",
          "db2i12",
          "db2i13",
          "db2i14"
        ]
      },
      "evidence": {
        "db2c11": "https://www.docin.com/touch_new/preview_new.do?id=4677847224",
        "db2c12": "https://www.nowcoder.com/questionTerminal/92662068661c44a9939e2ba800732e83",
        "db2c13": "https://www.nowcoder.com/questionTerminal/496ed15345934a929f2a1068830075d8",
        "db2c14": "https://www.nowcoder.com/questionTerminal/ad800e9de2614643b5e2799793c5d55e",
        "db2c15": "https://www.nowcoder.com/questionTerminal/3821948d3d484c3387c7392aed9f8dbb",
        "db2c16": "https://www.nowcoder.com/questionTerminal/deeed1287c9940cb9b00b77544bbcaea"
      }
    },
    "3": {
      "title": "SQL 更新、视图与完整性",
      "challengeKind": "exam+nowcoder",
      "kps": [
        {
          "id": "K1",
          "name": "INSERT 插入元组：INSERT INTO 表 VALUES(…)，列值须满足约束"
        },
        {
          "id": "K2",
          "name": "UPDATE 修改数据：UPDATE 表 SET 列=值 WHERE …，漏写 WHERE 会改全表"
        },
        {
          "id": "K3",
          "name": "DELETE 删除行：DELETE FROM 表 WHERE …，只删数据不删表结构"
        },
        {
          "id": "K4",
          "name": "DROP TABLE 删表：表结构和数据一起删除"
        },
        {
          "id": "K5",
          "name": "CREATE VIEW 定义视图：视图是虚表，不存储数据"
        },
        {
          "id": "K6",
          "name": "索引：CREATE INDEX … ON 表(列)，加速查询但增加更新开销"
        },
        {
          "id": "K7",
          "name": "视图作用：简化查询、提供逻辑独立性、保护敏感数据（安全性）"
        },
        {
          "id": "K8",
          "name": "视图数据来自基本表，基本表改变后视图查询结果随之改变"
        },
        {
          "id": "K9",
          "name": "视图可更新性限制：含聚合/GROUP BY/DISTINCT 的视图通常不能直接更新；WITH CHECK OPTION 要求经视图修改后仍满足视图条件"
        },
        {
          "id": "K10",
          "name": "实体完整性 PRIMARY KEY：主键非空且唯一，一张表最多一个主键"
        },
        {
          "id": "K11",
          "name": "参照完整性 FOREIGN KEY：外键取 NULL 或等于被参照关系的主键值"
        },
        {
          "id": "K12",
          "name": "用户定义完整性：NOT NULL / UNIQUE / CHECK / DEFAULT 按业务限制列值"
        },
        {
          "id": "K13",
          "name": "触发器：在 INSERT/UPDATE/DELETE 前后自动执行，可做跨表复杂校验"
        },
        {
          "id": "K14",
          "name": "GRANT / REVOKE 授权与收回，属于数据控制语言 DCL"
        }
      ],
      "tiers": {
        "basic": [
          "db3b01",
          "db3b02",
          "db3b03",
          "db3b04",
          "db3b06",
          "db3b07",
          "db3b08",
          "db3b09",
          "db3b10",
          "db3b11"
        ],
        "improve": [
          "db3i01",
          "db3i04",
          "db3i05",
          "db3i08",
          "db3i09",
          "db3i11",
          "db3i12",
          "db3i13",
          "db3i14",
          "db3i15"
        ],
        "challenge": [
          "db3c02",
          "db3c03",
          "db3c04",
          "db3c05",
          "db3c11",
          "db3c12",
          "db3c13",
          "db3c14",
          "db3c15",
          "db3c16"
        ]
      },
      "questionKps": {
        "db3b01": [
          "K1"
        ],
        "db3b02": [
          "K2"
        ],
        "db3b03": [
          "K3",
          "K4"
        ],
        "db3b04": [
          "K5"
        ],
        "db3b06": [
          "K10"
        ],
        "db3b07": [
          "K11"
        ],
        "db3b08": [
          "K12"
        ],
        "db3b09": [
          "K6"
        ],
        "db3b10": [
          "K14"
        ],
        "db3b11": [
          "K7"
        ],
        "db3i01": [
          "K3"
        ],
        "db3i04": [
          "K7",
          "K8"
        ],
        "db3i05": [
          "K10",
          "K11",
          "K12"
        ],
        "db3i08": [
          "K14"
        ],
        "db3i09": [
          "K14"
        ],
        "db3i11": [
          "K2"
        ],
        "db3i12": [
          "K9"
        ],
        "db3i13": [
          "K9"
        ],
        "db3i14": [
          "K12"
        ],
        "db3i15": [
          "K6"
        ],
        "db3c02": [
          "K14"
        ],
        "db3c03": [
          "K13"
        ],
        "db3c04": [
          "K12"
        ],
        "db3c05": [
          "K10",
          "K11",
          "K12"
        ],
        "db3c11": [
          "K6"
        ],
        "db3c12": [
          "K10"
        ],
        "db3c13": [
          "K4"
        ],
        "db3c14": [
          "K9",
          "K5"
        ],
        "db3c15": [
          "K5",
          "K7"
        ],
        "db3c16": [
          "K12"
        ]
      },
      "authored": {
        "basic": [
          "db3b11"
        ],
        "improve": [
          "db3i11",
          "db3i12",
          "db3i13",
          "db3i14",
          "db3i15"
        ]
      },
      "evidence": {
        "db3c02": "http://download.zikao365.com/shiti/202404166.pdf",
        "db3c03": "http://download.zikao365.com/shiti/202404166.pdf",
        "db3c04": "https://www.renrendoc.com/paper/543874501.html",
        "db3c05": "https://download.zikao365.com/shiti/202504714.pdf",
        "db3c11": "https://download.zikao365.com/shiti/202504714.pdf",
        "db3c12": "https://download.zikao365.com/shiti/202504714.pdf",
        "db3c13": "https://www.renrendoc.com/paper/543874497.html",
        "db3c14": "https://www.nowcoder.com/questionTerminal/25b23782c2c540d89f2ba24707964090",
        "db3c15": "https://www.nowcoder.com/questionTerminal/ef50aead158b4127aed9c9515808cd85",
        "db3c16": "https://www.nowcoder.com/questionTerminal/52b6aa8520e341ad82fce7700680cc94"
      }
    },
    "4": {
      "title": "函数依赖与范式",
      "challengeKind": "exam",
      "kps": [
        {
          "id": "K1",
          "name": "函数依赖 X→Y：X 值相同则 Y 值必相同"
        },
        {
          "id": "K2",
          "name": "完全函数依赖：X 的任何真子集都不能决定 Y"
        },
        {
          "id": "K3",
          "name": "部分函数依赖：存在 X 的真子集就能决定 Y"
        },
        {
          "id": "K4",
          "name": "传递函数依赖：X→Y、Y→Z，且 Y 不能决定 X"
        },
        {
          "id": "K5",
          "name": "1NF：每个属性值不可再分（原子）"
        },
        {
          "id": "K6",
          "name": "2NF：1NF + 非主属性完全依赖候选键（消除部分依赖）"
        },
        {
          "id": "K7",
          "name": "3NF：2NF + 非主属性不传递依赖候选键（消除传递依赖）"
        },
        {
          "id": "K8",
          "name": "BCNF：每个非平凡依赖 X→Y 的决定因素 X 是超键；3NF 不一定是 BCNF"
        },
        {
          "id": "K9",
          "name": "候选键与属性闭包求键：只出现在左部的属性必在候选键中，逐步闭包直到包含全部属性"
        },
        {
          "id": "K10",
          "name": "范式判定实例：由传递依赖判定最高范式（如 A→B、B→C 最高 2NF）"
        },
        {
          "id": "K11",
          "name": "模式分解与规范化：无损连接 + 保持函数依赖；目标是消除冗余和插入/删除/更新异常"
        },
        {
          "id": "K12",
          "name": "所有属性都是主属性则一定满足 3NF（但不一定是 BCNF）"
        }
      ],
      "tiers": {
        "basic": [
          "db4b01",
          "db4b02",
          "db4b03",
          "db4b04",
          "db4b05",
          "db4b06",
          "db4b07",
          "db4b08",
          "db4b09",
          "db4b10"
        ],
        "improve": [
          "db4i01",
          "db4i03",
          "db4i04",
          "db4i05",
          "db4i06",
          "db4i07",
          "db4i08",
          "db4i11",
          "db4i12",
          "db4i13"
        ],
        "challenge": [
          "db4c01",
          "db4c02",
          "db4c03",
          "db4c04",
          "db4c05",
          "db4c06",
          "db4c07",
          "db4c08",
          "db4c09",
          "db4c10"
        ]
      },
      "questionKps": {
        "db4b01": [
          "K1"
        ],
        "db4b02": [
          "K3"
        ],
        "db4b03": [
          "K2"
        ],
        "db4b04": [
          "K4"
        ],
        "db4b05": [
          "K5"
        ],
        "db4b06": [
          "K6"
        ],
        "db4b07": [
          "K7"
        ],
        "db4b08": [
          "K8"
        ],
        "db4b09": [
          "K11"
        ],
        "db4b10": [
          "K11"
        ],
        "db4i01": [
          "K11"
        ],
        "db4i03": [
          "K6"
        ],
        "db4i04": [
          "K9"
        ],
        "db4i05": [
          "K9"
        ],
        "db4i06": [
          "K9"
        ],
        "db4i07": [
          "K9"
        ],
        "db4i08": [
          "K9"
        ],
        "db4i11": [
          "K12"
        ],
        "db4i12": [
          "K8"
        ],
        "db4i13": [
          "K11"
        ],
        "db4c01": [
          "K7"
        ],
        "db4c02": [
          "K3"
        ],
        "db4c03": [
          "K9"
        ],
        "db4c04": [
          "K2"
        ],
        "db4c05": [
          "K10"
        ],
        "db4c06": [
          "K11"
        ],
        "db4c07": [
          "K9"
        ],
        "db4c08": [
          "K10"
        ],
        "db4c09": [
          "K9"
        ],
        "db4c10": [
          "K11"
        ]
      },
      "authored": {
        "basic": [],
        "improve": [
          "db4i11",
          "db4i12",
          "db4i13"
        ]
      },
      "evidence": {
        "db4c01": "http://download.zikao365.com/shiti/202404166.pdf",
        "db4c02": "http://download.zikao365.com/shiti/202404166.pdf",
        "db4c03": "http://download.zikao365.com/shiti/202404166.pdf",
        "db4c04": "https://www.renrendoc.com/paper/543874501.html",
        "db4c05": "https://www.renrendoc.com/paper/543874501.html",
        "db4c06": "https://www.renrendoc.com/paper/543874501.html",
        "db4c07": "https://download.zikao365.com/shiti/202504714.pdf",
        "db4c08": "https://download.zikao365.com/shiti/202504714.pdf",
        "db4c09": "https://www.renrendoc.com/paper/543874497.html",
        "db4c10": "https://www.renrendoc.com/paper/543874497.html"
      }
    },
    "5": {
      "title": "事务、并发、恢复与数据库设计",
      "challengeKind": "exam",
      "kps": [
        {
          "id": "K1",
          "name": "原子性 A：事务操作要么全做，要么全不做"
        },
        {
          "id": "K2",
          "name": "一致性 C：事务使数据库从一个一致状态转到另一个一致状态"
        },
        {
          "id": "K3",
          "name": "隔离性 I：并发事务的内部操作互不干扰"
        },
        {
          "id": "K4",
          "name": "持久性 D：事务提交后修改永久保存"
        },
        {
          "id": "K5",
          "name": "并发问题：丢失修改、读脏数据、不可重复读、幻读"
        },
        {
          "id": "K6",
          "name": "隔离级别由低到高：读未提交 → 读已提交 → 可重复读 → 串行化"
        },
        {
          "id": "K7",
          "name": "封锁相容性：S 锁（读锁）之间兼容；X 锁（写锁）与其他锁均不兼容"
        },
        {
          "id": "K8",
          "name": "死锁：两个事务互相等待对方资源形成循环等待"
        },
        {
          "id": "K9",
          "name": "日志与恢复：遵循先写日志后写数据（WAL）"
        },
        {
          "id": "K10",
          "name": "UNDO/REDO：未提交事务执行 UNDO 撤销，已提交事务执行 REDO 重做"
        },
        {
          "id": "K11",
          "name": "两段锁协议（2PL）：保证并发调度可串行化，但不能完全避免死锁"
        },
        {
          "id": "K12",
          "name": "数据库设计六阶段：需求分析 → 概念结构设计 → 逻辑结构设计 → 物理设计 → 数据库实施 → 运行维护"
        },
        {
          "id": "K13",
          "name": "需求分析成果：数据流图、数据字典"
        },
        {
          "id": "K14",
          "name": "阶段工具：概念设计用 E-R 图；逻辑设计把 E-R 图转关系模式；物理设计定存储结构、索引"
        },
        {
          "id": "K15",
          "name": "E-R 联系转换：1:n 在 n 端加 1 端主键外键；m:n 单独建关系、主键为双方主键组合；1:1 任一端加另一端主键外键"
        }
      ],
      "tiers": {
        "basic": [
          "db5b01",
          "db5b02",
          "db5b03",
          "db5b04",
          "db5b05",
          "db5b06",
          "db5b07",
          "db5b08",
          "db5b09",
          "db5b10"
        ],
        "improve": [
          "db5i02",
          "db5i03",
          "db5i07",
          "db5i08",
          "db5i09",
          "db5i11",
          "db5i12",
          "db5i13",
          "db5i14",
          "db5i15"
        ],
        "challenge": [
          "db5c01",
          "db5c03",
          "db5c04",
          "db5c05",
          "db5c06",
          "db5c07",
          "db5c08",
          "db5c09",
          "db5c11",
          "db5c13"
        ]
      },
      "questionKps": {
        "db5b01": [
          "K1",
          "K2",
          "K3",
          "K4"
        ],
        "db5b02": [
          "K1"
        ],
        "db5b03": [
          "K2"
        ],
        "db5b04": [
          "K3"
        ],
        "db5b05": [
          "K4"
        ],
        "db5b06": [
          "K5"
        ],
        "db5b07": [
          "K7"
        ],
        "db5b08": [
          "K9"
        ],
        "db5b09": [
          "K12"
        ],
        "db5b10": [
          "K14"
        ],
        "db5i02": [
          "K3"
        ],
        "db5i03": [
          "K3"
        ],
        "db5i07": [
          "K14"
        ],
        "db5i08": [
          "K14"
        ],
        "db5i09": [
          "K12"
        ],
        "db5i11": [
          "K6"
        ],
        "db5i12": [
          "K8"
        ],
        "db5i13": [
          "K10"
        ],
        "db5i14": [
          "K11"
        ],
        "db5i15": [
          "K13"
        ],
        "db5c01": [
          "K15"
        ],
        "db5c03": [
          "K12",
          "K13"
        ],
        "db5c04": [
          "K15"
        ],
        "db5c05": [
          "K7"
        ],
        "db5c06": [
          "K14"
        ],
        "db5c07": [
          "K2"
        ],
        "db5c08": [
          "K5"
        ],
        "db5c09": [
          "K14"
        ],
        "db5c11": [
          "K10"
        ],
        "db5c13": [
          "K11"
        ]
      },
      "authored": {
        "basic": [
          "db5b03"
        ],
        "improve": [
          "db5i11",
          "db5i12",
          "db5i13",
          "db5i14",
          "db5i15"
        ]
      },
      "evidence": {
        "db5c01": "http://download.zikao365.com/shiti/202404166.pdf",
        "db5c03": "https://www.renrendoc.com/paper/543874501.html",
        "db5c04": "https://www.renrendoc.com/paper/543874501.html",
        "db5c05": "https://www.renrendoc.com/paper/543874501.html",
        "db5c06": "https://download.zikao365.com/shiti/202504714.pdf",
        "db5c07": "https://download.zikao365.com/shiti/202504714.pdf",
        "db5c08": "https://download.zikao365.com/shiti/202504714.pdf",
        "db5c09": "https://www.renrendoc.com/paper/543874497.html",
        "db5c11": "https://zikaoe.cn/951.html",
        "db5c13": "http://download.zikao365.com/shiti/202510063.pdf"
      }
    }
  },
  "network": {
    "1": {
      "title": "网络概念与协议",
      "challengeKind": "exam+nowcoder",
      "kps": [
        {
          "id": "K1",
          "name": "计算机网络的定义：多台具有独立功能的计算机，通过通信设备和线路连接，在协议控制下实现资源共享和信息传递"
        },
        {
          "id": "K2",
          "name": "独立计算机：每台计算机都有自己的处理能力，不是一台主机的多个终端"
        },
        {
          "id": "K3",
          "name": "通信设备和线路：网卡、交换机、路由器、光纤、双绞线等，负责把数据送过去"
        },
        {
          "id": "K4",
          "name": "协议：通信双方共同遵守的规则，没有协议就无法交换信息"
        },
        {
          "id": "K5",
          "name": "通信子网：负责数据传输、转接、加工和交换等通信处理工作"
        },
        {
          "id": "K6",
          "name": "资源子网：负责信息处理、网络服务和资源共享"
        },
        {
          "id": "K7",
          "name": "语义：回答“交流什么”，报文字段表示请求还是响应、应完成的动作与响应"
        },
        {
          "id": "K8",
          "name": "语法：回答“如何交流”，数据的格式、编码和排列方式"
        },
        {
          "id": "K9",
          "name": "时序：回答“何时交流”，先发什么、后发什么，速度如何匹配"
        },
        {
          "id": "K10",
          "name": "概念辨析：“能上网”、网页和浏览器只是网络之上的应用现象，不等于网络完整定义"
        }
      ],
      "tiers": {
        "basic": [
          "q1b02",
          "q1b03",
          "q1b04",
          "q1b05",
          "q1b06",
          "q1b07",
          "q1b08",
          "q1b09",
          "q1b11",
          "q1b12"
        ],
        "improve": [
          "cn1i11",
          "cn1i12",
          "cn1i13",
          "cn1i14",
          "cn1i15",
          "cn1i16",
          "cn1i17",
          "cn1i18",
          "cn1i19",
          "cn1i20"
        ],
        "challenge": [
          "cn1c11",
          "cn1c12",
          "cn1c13",
          "cn1c14",
          "cn1c15",
          "cn1c16",
          "cn1c17",
          "cn1c18",
          "cn1c19",
          "cn1c20"
        ]
      },
      "questionKps": {
        "q1b02": [
          "K1",
          "K2"
        ],
        "q1b03": [
          "K4"
        ],
        "q1b04": [
          "K7",
          "K8",
          "K9"
        ],
        "q1b05": [
          "K7"
        ],
        "q1b06": [
          "K8"
        ],
        "q1b07": [
          "K9"
        ],
        "q1b08": [
          "K5"
        ],
        "q1b09": [
          "K6"
        ],
        "q1b11": [
          "K3"
        ],
        "q1b12": [
          "K1",
          "K10"
        ],
        "cn1i11": [
          "K2"
        ],
        "cn1i12": [
          "K3"
        ],
        "cn1i13": [
          "K4"
        ],
        "cn1i14": [
          "K5",
          "K6"
        ],
        "cn1i15": [
          "K7"
        ],
        "cn1i16": [
          "K8"
        ],
        "cn1i17": [
          "K9"
        ],
        "cn1i18": [
          "K1"
        ],
        "cn1i19": [
          "K10"
        ],
        "cn1i20": [
          "K7",
          "K8",
          "K9"
        ],
        "cn1c11": [
          "K9"
        ],
        "cn1c12": [
          "K6"
        ],
        "cn1c13": [
          "K9"
        ],
        "cn1c14": [
          "K1",
          "K2"
        ],
        "cn1c15": [
          "K1"
        ],
        "cn1c16": [
          "K5"
        ],
        "cn1c17": [
          "K1",
          "K5",
          "K6"
        ],
        "cn1c18": [
          "K3"
        ],
        "cn1c19": [
          "K7",
          "K8",
          "K9"
        ],
        "cn1c20": [
          "K4"
        ]
      },
      "authored": {
        "basic": [
          "q1b11",
          "q1b12"
        ],
        "improve": [
          "cn1i11",
          "cn1i12",
          "cn1i13",
          "cn1i14",
          "cn1i15",
          "cn1i16",
          "cn1i17",
          "cn1i18",
          "cn1i19",
          "cn1i20"
        ]
      },
      "evidence": {
        "cn1c11": "https://csgraduates.com/study_methods/408quiz/2020/ ; https://408.foreverlink.love/2020",
        "cn1c12": "https://www.nowcoder.com/questionTerminal/13011c9404c841d3ac553209aa31b09c",
        "cn1c13": "https://www.nowcoder.com/questionTerminal/51cdbc7f09ae44978405a463602e9b02",
        "cn1c14": "https://m.nowcoder.com/discuss/353149588402020352",
        "cn1c15": "https://m.nowcoder.com/discuss/353149588402020352",
        "cn1c16": "https://m.nowcoder.com/discuss/353149588402020352",
        "cn1c17": "https://blog.nowcoder.net/n/2e5d80a810e44fb298f8cc5aff80c0f4",
        "cn1c18": "https://blog.nowcoder.net/n/2e5d80a810e44fb298f8cc5aff80c0f4",
        "cn1c19": "https://blog.nowcoder.net/n/a1d1ffdfed804a7db92d9f0a125d1bae",
        "cn1c20": "https://blog.nowcoder.net/n/2e5d80a810e44fb298f8cc5aff80c0f4"
      }
    },
    "2": {
      "title": "网络分类与拓扑",
      "challengeKind": "exam+nowcoder",
      "kps": [
        {
          "id": "K1",
          "name": "LAN 局域网：覆盖 10—1000 m，典型场景为教室、校园、家庭"
        },
        {
          "id": "K2",
          "name": "MAN 城域网：覆盖 5—10 km，典型场景为城市政务网、城市宽带"
        },
        {
          "id": "K3",
          "name": "WAN 广域网：覆盖 100 km 以上，典型场景为跨省或国家骨干网"
        },
        {
          "id": "K4",
          "name": "按覆盖范围从小到大排序 LAN < MAN < WAN（反向反之）"
        },
        {
          "id": "K5",
          "name": "总线型拓扑：一根总线共享，常用 CSMA/CD，总线故障影响范围大"
        },
        {
          "id": "K6",
          "name": "星型拓扑：中心节点连接各站"
        },
        {
          "id": "K7",
          "name": "环型拓扑：闭合环路；单节点故障可能中断环路"
        },
        {
          "id": "K8",
          "name": "树型拓扑：星型的扩展，分层管理、便于扩展"
        },
        {
          "id": "K9",
          "name": "星型故障辨析：单条支路故障影响小，中心节点故障影响全网"
        },
        {
          "id": "K10",
          "name": "网络分类标准：可按覆盖范围、拓扑、传输介质等划分；“接入计算机多少”不是教材划分依据"
        }
      ],
      "tiers": {
        "basic": [
          "q2b01",
          "q2b02",
          "q2b03",
          "q2b04",
          "q2b05",
          "q2b06",
          "q2b07",
          "q2b08",
          "q2b09",
          "q2b10"
        ],
        "improve": [
          "cn2i01",
          "cn2i03",
          "cn2i10",
          "cn2i11",
          "cn2i12",
          "cn2i13",
          "cn2i14",
          "cn2i15",
          "cn2i16",
          "cn2i17"
        ],
        "challenge": [
          "cn2c11",
          "cn2c12",
          "cn2c13",
          "cn2c14",
          "cn2c15",
          "cn2c16",
          "cn2c17",
          "cn2c18",
          "cn2c19",
          "cn2c20"
        ]
      },
      "questionKps": {
        "q2b01": [
          "K4"
        ],
        "q2b02": [
          "K1"
        ],
        "q2b03": [
          "K2"
        ],
        "q2b04": [
          "K3"
        ],
        "q2b05": [
          "K1"
        ],
        "q2b06": [
          "K2"
        ],
        "q2b07": [
          "K3"
        ],
        "q2b08": [
          "K10"
        ],
        "q2b09": [
          "K10"
        ],
        "q2b10": [
          "K10"
        ],
        "cn2i01": [
          "K5"
        ],
        "cn2i03": [
          "K5"
        ],
        "cn2i10": [
          "K7"
        ],
        "cn2i11": [
          "K6"
        ],
        "cn2i12": [
          "K9"
        ],
        "cn2i13": [
          "K9"
        ],
        "cn2i14": [
          "K8"
        ],
        "cn2i15": [
          "K5"
        ],
        "cn2i16": [
          "K7"
        ],
        "cn2i17": [
          "K10"
        ],
        "cn2c11": [
          "K2"
        ],
        "cn2c12": [
          "K5"
        ],
        "cn2c13": [
          "K3"
        ],
        "cn2c14": [
          "K10"
        ],
        "cn2c15": [
          "K10"
        ],
        "cn2c16": [
          "K6"
        ],
        "cn2c17": [
          "K5"
        ],
        "cn2c18": [
          "K4"
        ],
        "cn2c19": [
          "K7"
        ],
        "cn2c20": [
          "K1"
        ]
      },
      "authored": {
        "basic": [],
        "improve": [
          "cn2i11",
          "cn2i12",
          "cn2i13",
          "cn2i14",
          "cn2i15",
          "cn2i16",
          "cn2i17"
        ]
      },
      "evidence": {
        "cn2c11": "https://m.nowcoder.com/discuss/353148439074643968",
        "cn2c12": "https://m.nowcoder.com/discuss/353148439074643968",
        "cn2c13": "https://m.nowcoder.com/discuss/353148439074643968",
        "cn2c14": "https://m.nowcoder.com/discuss/353147024050692096",
        "cn2c15": "https://m.nowcoder.com/discuss/353147024050692096",
        "cn2c16": "https://m.nowcoder.com/discuss/353147024050692096",
        "cn2c17": "https://www.nowcoder.com/questionTerminal/7a0372d955534e988951cecc9ca92e64",
        "cn2c18": "https://m.nowcoder.com/questionTerminal?uuid=ddcf4a227bf54b5ca119691b2e02e263",
        "cn2c19": "https://m.nowcoder.com/questionTerminal?uuid=2d94497829194a60aaa3e7f6a6cd7430",
        "cn2c20": "https://m.nowcoder.com/discuss/197185?page=0"
      }
    },
    "3": {
      "title": "性能指标与计算",
      "challengeKind": "exam+nowcoder",
      "kps": [
        {
          "id": "K1",
          "name": "数字信道带宽的定义与单位：每秒传输的二进制位数，单位 bit/s（bps），区别于 Hz、MB、ms"
        },
        {
          "id": "K2",
          "name": "速率量级与 Mbps 含义：1 Mbps = 1×10⁶ bit/s，100 Mbps = 100×10⁶ bit/s，不是 100 MB"
        },
        {
          "id": "K3",
          "name": "字节与比特换算：1 B = 8 bit，计算发送时延前先统一单位"
        },
        {
          "id": "K4",
          "name": "发送时延公式：发送时延 = 数据量 ÷ 发送速率；由数据量（文件大小）和发送速率（带宽）决定"
        },
        {
          "id": "K5",
          "name": "传播时延公式：传播时延 = 信道长度 ÷ 传播速度；与信道距离直接相关"
        },
        {
          "id": "K6",
          "name": "总时延构成与辨析：总时延 ≈ 发送时延 + 传播时延 + 处理时延；看清题目问的是“发送时延”还是“总时延”"
        },
        {
          "id": "K7",
          "name": "两类时延决定因素对比辨析：发送时延取决于文件大小/带宽，传播时延取决于距离（卡片“想一想”）"
        },
        {
          "id": "K8",
          "name": "时延综合计算：MB→Mbit 乘 8 再除以速率；s/ms 单位换算；典型错法是忘做 8 倍换算直接相除"
        },
        {
          "id": "K9",
          "name": "计算规范与易错提醒：先换单位再代公式，单位写全，别把 MB 当 Mbit"
        }
      ],
      "tiers": {
        "basic": [
          "q3b01",
          "q3b02",
          "q3b03",
          "q3b04",
          "q3b05",
          "q3b06",
          "q3b07",
          "q3b08",
          "q3b09",
          "q3b10"
        ],
        "improve": [
          "cn3i11",
          "cn3i12",
          "cn3i13",
          "cn3i14",
          "cn3i15",
          "cn3i16",
          "cn3i17",
          "cn3i18",
          "cn3i19",
          "cn3i20"
        ],
        "challenge": [
          "cn3c11",
          "cn3c12",
          "cn3c13",
          "cn3c14",
          "cn3c15",
          "cn3c16",
          "cn3c17",
          "cn3c18",
          "cn3c19",
          "cn3c20"
        ]
      },
      "questionKps": {
        "q3b01": [
          "K1"
        ],
        "q3b02": [
          "K2"
        ],
        "q3b03": [
          "K3"
        ],
        "q3b04": [
          "K4"
        ],
        "q3b05": [
          "K5"
        ],
        "q3b06": [
          "K6"
        ],
        "q3b07": [
          "K5",
          "K7"
        ],
        "q3b08": [
          "K4",
          "K7"
        ],
        "q3b09": [
          "K8"
        ],
        "q3b10": [
          "K2"
        ],
        "cn3i11": [
          "K3",
          "K4",
          "K8"
        ],
        "cn3i12": [
          "K3",
          "K8",
          "K9"
        ],
        "cn3i13": [
          "K4",
          "K5",
          "K6"
        ],
        "cn3i14": [
          "K5"
        ],
        "cn3i15": [
          "K4"
        ],
        "cn3i16": [
          "K2",
          "K3",
          "K8"
        ],
        "cn3i17": [
          "K1",
          "K2",
          "K3",
          "K9"
        ],
        "cn3i18": [
          "K4",
          "K5",
          "K7"
        ],
        "cn3i19": [
          "K6"
        ],
        "cn3i20": [
          "K3",
          "K4",
          "K9"
        ],
        "cn3c11": [
          "K4",
          "K8"
        ],
        "cn3c12": [
          "K6"
        ],
        "cn3c13": [
          "K5"
        ],
        "cn3c14": [
          "K4",
          "K8"
        ],
        "cn3c15": [
          "K7"
        ],
        "cn3c16": [
          "K3",
          "K4",
          "K5",
          "K8"
        ],
        "cn3c17": [
          "K1"
        ],
        "cn3c18": [
          "K2"
        ],
        "cn3c19": [
          "K3",
          "K9"
        ],
        "cn3c20": [
          "K4",
          "K6",
          "K8"
        ]
      },
      "authored": {
        "basic": [],
        "improve": [
          "cn3i11",
          "cn3i12",
          "cn3i13",
          "cn3i14",
          "cn3i15",
          "cn3i16",
          "cn3i17",
          "cn3i18",
          "cn3i19",
          "cn3i20"
        ]
      },
      "evidence": {
        "cn3c11": "https://m.nowcoder.com/questionTerminal?uuid=068ed07b266d478fa44b8e1a0aa0a990",
        "cn3c12": "https://m.nowcoder.com/questionTerminal?uuid=a92555380bca46a78b5d4588fa451dec",
        "cn3c13": "https://www.nowcoder.com/questionTerminal/c703019cf15b46919a0cbbb4c1f584a2",
        "cn3c14": "https://www.nowcoder.com/questionTerminal/2977f59d86304f74adb4488746808a37",
        "cn3c15": "https://www.nowcoder.com/questionTerminal/2977f59d86304f74adb4488746808a37",
        "cn3c16": "https://www.nowcoder.com/questionTerminal/c703019cf15b46919a0cbbb4c1f584a2",
        "cn3c17": "https://www.nowcoder.com/discuss/353148735398027264",
        "cn3c18": "https://www.nowcoder.com/discuss/353148512365912064",
        "cn3c19": "https://blog.nowcoder.net/n/c0bd82c3d47b495d8062447f93986097",
        "cn3c20": "https://www.nowcoder.com/questionTerminal/2977f59d86304f74adb4488746808a37"
      }
    },
    "4": {
      "title": "OSI 七层与 TCP/IP 四层",
      "challengeKind": "exam+nowcoder",
      "kps": [
        {
          "id": "K1",
          "name": "OSI 七层的名称与从下到上顺序（口诀：物数网传会表应）"
        },
        {
          "id": "K2",
          "name": "物理层（L1）：比特流传输；集线器、中继器在这一层"
        },
        {
          "id": "K3",
          "name": "数据链路层（L2）：成帧、相邻节点传输；交换机、MAC 在这一层"
        },
        {
          "id": "K4",
          "name": "网络层（L3）：寻址与路由选择；IP、ICMP 在这一层"
        },
        {
          "id": "K5",
          "name": "传输层（L4）：端到端传输；TCP/UDP 在这一层"
        },
        {
          "id": "K6",
          "name": "会话层（L5）：建立、管理和终止会话"
        },
        {
          "id": "K7",
          "name": "表示层（L6）：数据格式转换、加密解密、压缩"
        },
        {
          "id": "K8",
          "name": "应用层（L7）：面向应用，提供网络服务（HTTP、DNS 等）"
        },
        {
          "id": "K9",
          "name": "TCP/IP 四层的名称与从下到上顺序（网络接口层、网际层、传输层、应用层）"
        },
        {
          "id": "K10",
          "name": "TCP/IP 应用层 ↔ OSI 会话层 + 表示层 + 应用层（上三层合并）"
        },
        {
          "id": "K11",
          "name": "TCP/IP 传输层 ↔ OSI 传输层（一一对应）"
        },
        {
          "id": "K12",
          "name": "TCP/IP 网际层 ↔ OSI 网络层"
        },
        {
          "id": "K13",
          "name": "TCP/IP 网络接口层 ↔ OSI 物理层 + 数据链路层（下两层合并，非仅物理层）"
        }
      ],
      "tiers": {
        "basic": [
          "q4b01",
          "q4b02",
          "q4b03",
          "q4b04",
          "q4b05",
          "q4b06",
          "q4b07",
          "q4b08",
          "q4b09",
          "q4b10"
        ],
        "improve": [
          "cn4i01",
          "cn4i02",
          "cn4i04",
          "cn4i06",
          "cn4i08",
          "cn4i10",
          "cn4i11",
          "cn4i12",
          "cn4i13",
          "cn4i14"
        ],
        "challenge": [
          "cn4c01",
          "cn4c02",
          "cn4c03",
          "cn4c04",
          "cn4c11",
          "cn4c12",
          "cn4c13",
          "cn4c14",
          "cn4c15",
          "cn4c16"
        ]
      },
      "questionKps": {
        "q4b01": [
          "K1"
        ],
        "q4b02": [
          "K1",
          "K8"
        ],
        "q4b03": [
          "K1",
          "K2"
        ],
        "q4b04": [
          "K9"
        ],
        "q4b05": [
          "K13"
        ],
        "q4b06": [
          "K12"
        ],
        "q4b07": [
          "K5"
        ],
        "q4b08": [
          "K4"
        ],
        "q4b09": [
          "K2"
        ],
        "q4b10": [
          "K3"
        ],
        "cn4i01": [
          "K4"
        ],
        "cn4i02": [
          "K4",
          "K12"
        ],
        "cn4i04": [
          "K9"
        ],
        "cn4i06": [
          "K4"
        ],
        "cn4i08": [
          "K8"
        ],
        "cn4i10": [
          "K5"
        ],
        "cn4i11": [
          "K10"
        ],
        "cn4i12": [
          "K11"
        ],
        "cn4i13": [
          "K7"
        ],
        "cn4i14": [
          "K8"
        ],
        "cn4c01": [
          "K7"
        ],
        "cn4c02": [
          "K1",
          "K5"
        ],
        "cn4c03": [
          "K1",
          "K6"
        ],
        "cn4c04": [
          "K3"
        ],
        "cn4c11": [
          "K5"
        ],
        "cn4c12": [
          "K2",
          "K3",
          "K4"
        ],
        "cn4c13": [
          "K7"
        ],
        "cn4c14": [
          "K3"
        ],
        "cn4c15": [
          "K4"
        ],
        "cn4c16": [
          "K5"
        ]
      },
      "authored": {
        "basic": [],
        "improve": [
          "cn4i11",
          "cn4i12",
          "cn4i13",
          "cn4i14"
        ]
      },
      "evidence": {
        "cn4c11": "https://csgraduates.com/study_methods/408quiz/2009/",
        "cn4c12": "https://csgraduates.com/study_methods/408quiz/2016/",
        "cn4c13": "https://www.nowcoder.com/questionTerminal/1cf7d525785e437aac8674266d758f06",
        "cn4c14": "https://www.nowcoder.com/questionTerminal/9e2ee498edfe49ee963a379ae4eb40c1",
        "cn4c15": "https://www.nowcoder.com/questionTerminal/88546dcc6e4e4e3081357d7433a67306",
        "cn4c16": "https://www.nowcoder.com/questionTerminal/2c08d97cf47b4ef784e42b29aa0266d6"
      }
    },
    "5": {
      "title": "封装与设备归层",
      "challengeKind": "exam+nowcoder",
      "kps": [
        {
          "id": "K1",
          "name": "封装顺序与各层 PDU：报文→报文段→分组→帧→比特，数据单位与所属层一一对应"
        },
        {
          "id": "K2",
          "name": "加首部与解封装：发送时逐层加首部（数据链路层还加帧尾），接收时逐层去掉首部（链路层去帧尾）交给上层"
        },
        {
          "id": "K3",
          "name": "归层三步法：看对象（协议/设备/地址/数据单位）→找职责（传比特/成帧/寻址选路/端到端/面向应用）→落到层（先落 OSI，再映射到 TCP/IP 四层）"
        },
        {
          "id": "K4",
          "name": "物理层设备：集线器、中继器，只对比特信号做再生、放大"
        },
        {
          "id": "K5",
          "name": "数据链路层设备：交换机、网桥，按 MAC 地址转发帧"
        },
        {
          "id": "K6",
          "name": "网络层设备：路由器，按 IP 地址选路、转发分组"
        },
        {
          "id": "K7",
          "name": "传输层协议：TCP/UDP，端到端传输"
        },
        {
          "id": "K8",
          "name": "应用层协议：DNS、HTTP，直接为应用服务"
        },
        {
          "id": "K9",
          "name": "易错辨析：交换机按 MAC 地址工作属数据链路层，不能误判为网络层；按 IP 地址选路的是路由器"
        },
        {
          "id": "K10",
          "name": "物理层不参与封装：只把比特流送上传输介质，不添加协议首部；封装首部发生在链路层、网络层、传输层等上层"
        },
        {
          "id": "K11",
          "name": "归层地址判据（tip）：看比特→物理层，看 MAC→数据链路层，看 IP→网络层"
        }
      ],
      "tiers": {
        "basic": [
          "q5b01",
          "q5b02",
          "q5b03",
          "q5b04",
          "q5b05",
          "q5b06",
          "q5b07",
          "q5b08",
          "q5b09",
          "q5b11"
        ],
        "improve": [
          "cn5i01",
          "cn5i02",
          "cn5i09",
          "cn5i11",
          "cn5i12",
          "cn5i13",
          "cn5i14",
          "cn5i15",
          "cn5i16",
          "cn5i17"
        ],
        "challenge": [
          "cn5c01",
          "cn5c02",
          "cn5c12",
          "cn5c14",
          "cn5c15",
          "cn5c16",
          "cn5c17",
          "cn5c18",
          "cn5c19",
          "cn5c20"
        ]
      },
      "questionKps": {
        "q5b01": [
          "K1"
        ],
        "q5b02": [
          "K1"
        ],
        "q5b03": [
          "K1"
        ],
        "q5b04": [
          "K1",
          "K7"
        ],
        "q5b05": [
          "K1"
        ],
        "q5b06": [
          "K1"
        ],
        "q5b07": [
          "K4"
        ],
        "q5b08": [
          "K5"
        ],
        "q5b09": [
          "K6",
          "K9"
        ],
        "q5b11": [
          "K8"
        ],
        "cn5i01": [
          "K4"
        ],
        "cn5i02": [
          "K5",
          "K11"
        ],
        "cn5i09": [
          "K10"
        ],
        "cn5i11": [
          "K2"
        ],
        "cn5i12": [
          "K2"
        ],
        "cn5i13": [
          "K3"
        ],
        "cn5i14": [
          "K3",
          "K6"
        ],
        "cn5i15": [
          "K7"
        ],
        "cn5i16": [
          "K8"
        ],
        "cn5i17": [
          "K5",
          "K6",
          "K9",
          "K11"
        ],
        "cn5c01": [
          "K4",
          "K5",
          "K6"
        ],
        "cn5c02": [
          "K6"
        ],
        "cn5c12": [
          "K5",
          "K11"
        ],
        "cn5c14": [
          "K2"
        ],
        "cn5c15": [
          "K7",
          "K3"
        ],
        "cn5c16": [
          "K8"
        ],
        "cn5c17": [
          "K5"
        ],
        "cn5c18": [
          "K6",
          "K11"
        ],
        "cn5c19": [
          "K7"
        ],
        "cn5c20": [
          "K3",
          "K6"
        ]
      },
      "authored": {
        "basic": [
          "q5b07",
          "q5b08",
          "q5b11"
        ],
        "improve": [
          "cn5i11",
          "cn5i12",
          "cn5i13",
          "cn5i14",
          "cn5i15",
          "cn5i16",
          "cn5i17"
        ]
      },
      "evidence": {
        "cn5c12": "https://csgraduates.com/study_methods/408quiz/2009/",
        "cn5c14": "https://m.nowcoder.com/discuss/353147024050692096",
        "cn5c15": "https://m.nowcoder.com/discuss/353147024050692096",
        "cn5c16": "https://m.nowcoder.com/discuss/353147024050692096",
        "cn5c17": "https://m.nowcoder.com/discuss/353147024050692096",
        "cn5c18": "https://m.nowcoder.com/discuss/353147024050692096",
        "cn5c19": "https://m.nowcoder.com/discuss/353147024050692096",
        "cn5c20": "https://m.nowcoder.com/discuss/353147024050692096"
      }
    }
  }
};
