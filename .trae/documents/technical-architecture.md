## 1. 架构设计

```mermaid
graph TB
    subgraph "前端层"
        A["React SPA"] --> B["路由管理 (React Router)"]
        A --> C["状态管理 (Zustand)"]
        A --> D["UI组件库 (Tailwind CSS)"]
        A --> E["图表库 (Recharts)"]
        A --> F["动画 (CSS + Framer Motion)"]
    end
    subgraph "数据层"
        G["Mock数据引擎"] --> H["模拟玩家数据"]
        G --> I["模拟副本数据"]
        G --> J["模拟交易数据"]
        G --> K["模拟联赛数据"]
    end
    A --> G
```

## 2. 技术说明
- **前端框架**：React@18 + TypeScript + Vite
- **样式方案**：Tailwind CSS@3 + CSS变量主题系统
- **状态管理**：Zustand（轻量级全局状态）
- **路由方案**：React Router DOM v6
- **图表库**：Recharts（热力图、折线图、雷达图）
- **动画库**：Framer Motion（页面过渡、交互反馈）
- **PDF导出**：html2canvas + jsPDF
- **图标库**：lucide-react
- **初始化工具**：vite-init（react-ts模板）
- **后端**：无（纯前端Mock数据模拟）

## 3. 路由定义
| 路由 | 用途 |
|------|------|
| `/` | 时光大厅 - 首页概览 |
| `/workshop` | 时光工坊 - 碎片与合成 |
| `/dungeon` | 时光副本 - 探索与冒险 |
| `/league` | 时光联赛 - 对战与竞技 |
| `/market` | 时空集市 - 交易与定价 |
| `/guild` | 公会大厅 - 建筑与贡献 |
| `/leaderboard` | 排行榜 - 全服排名 |
| `/report` | 时光报告 - 数据与导出 |

## 4. 数据模型

### 4.1 数据模型定义

```mermaid
erDiagram
    "Player" ||--o{ "Hourglass" : "owns"
    "Player" ||--o{ "Fragment" : "collects"
    "Player" ||--o{ "LeagueRecord" : "has"
    "Player" }o--|| "Guild" : "belongs_to"
    "Hourglass" ||--o{ "Affix" : "has"
    "Hourglass" }o--o{ "Fragment" : "composed_of"
    "Guild" ||--o{ "GuildBuilding" : "has"
    "GuildBuilding" }o--|| "BuildingType" : "type_of"
    "Dungeon" ||--o{ "DungeonEvent" : "triggers"
    "MarketListing" }o--|| "Player" : "seller"
    "MarketListing" }o--o{ "Hourglass" : "sells_hourglass"
    "MarketListing" }o--o{ "Fragment" : "sells_fragment"

    Player {
        string id PK
        string name
        number level
        number artisanMastery
        number leaguePoints
        number guildContribution
    }

    Fragment {
        string id PK
        string era
        string quality
        number power
        string name
    }

    Hourglass {
        string id PK
        string name
        number timePower
        string quality
        number specialEffectRate
        string[] affixes
    }

    Affix {
        string id PK
        string name
        string type
        number value
    }

    Guild {
        string id PK
        string name
        number level
        number memberCount
    }

    GuildBuilding {
        string id PK
        string type
        number level
        number upgradeProgress
    }

    Dungeon {
        string id PK
        string era
        string name
        string difficulty
        number timeFlowRate
    }

    DungeonEvent {
        string id PK
        string type
        string description
        number impactLevel
    }

    MarketListing {
        string id PK
        string sellerId
        number price
        number suggestedMin
        number suggestedMax
        boolean sold
    }

    LeagueRecord {
        string id PK
        number rank
        number wins
        number losses
        number totalScore
    }
```

### 4.2 模拟数据策略
- 玩家数据：预生成50+模拟玩家，含不同等级和收藏
- 碎片数据：6个时代（远古、中古、帝国、工业、信息、未来），4种品质（普通、精良、稀有、传奇）
- 沙漏数据：20+预设沙漏模板，含不同词缀组合
- 副本数据：18个副本（每时代3个），含不同难度和事件池
- 联赛数据：模拟赛季战绩和对战历史
- 交易数据：近7天模拟成交记录用于定价建议
- 公会数据：5个模拟公会，含建筑等级和成员

## 5. 关键算法

### 5.1 沙漏合成算法
```
时光掌控力 = Σ(碎片品质系数 × 碎片能量值) × 排列加成 × 工匠熟练度加成
特效触发概率 = 基础概率 × (1 + 稀有碎片数量 × 0.15) × (1 + 工匠熟练度 × 0.02)
稀有词缀概率 = 特效触发概率 × 0.3 × (1 + 传奇碎片数 × 0.25)
```

### 5.2 联赛匹配算法
```
匹配分数 = 联赛积分 × 0.4 + 沙漏平均掌控力 × 0.3 + 胜率 × 0.3
匹配范围 = ±匹配分数 × 0.2
```

### 5.3 交易定价建议
```
近7天均价 = Σ(同类成交价) / 成交笔数
建议下限 = 近7天均价 × 0.8
建议上限 = 近7天均价 × 1.2
```
