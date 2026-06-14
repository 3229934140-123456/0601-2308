## 1. 架构设计

```mermaid
graph TB
    subgraph "前端层"
        A["React 18 + TypeScript"]
        B["React Router 路由"]
        C["Zustand 状态管理"]
        D["Tailwind CSS 样式"]
        E["Lucide React 图标"]
    end
    
    subgraph "数据层"
        F["Mock 模拟数据"]
        G["LocalStorage 本地存储"]
    end
    
    subgraph "组件层"
        H["布局组件"]
        I["业务组件"]
        J["通用组件"]
    end
    
    A --> B
    A --> C
    A --> D
    A --> E
    A --> H
    A --> I
    A --> J
    C --> F
    C --> G
```

## 2. 技术描述

- **前端框架**：React 18 + TypeScript
- **构建工具**：Vite 5
- **路由管理**：react-router-dom 6
- **状态管理**：zustand
- **样式方案**：Tailwind CSS 3
- **图标库**：lucide-react
- **图表库**：recharts
- **数据模拟**：Mock 数据 + localStorage 持久化

## 3. 路由定义

| 路由 | 页面 | 说明 |
|------|------|------|
| / | 首页地图 | 数据概览、地图、待办、预警、活动 |
| /farmers | 农户档案 | 农户列表、详情、筛选 |
| /matters | 事项办理 | 事项登记、进度跟踪 |
| /industry | 产业台账 | 种养殖台账、统计 |
| /notices | 通知统计 | 通知发布、阅读回执、导出 |

## 4. 数据模型

### 4.1 数据实体关系

```mermaid
erDiagram
    VILLAGE ||--o{ FARMER : "包含"
    FARMER ||--o{ FAMILY_MEMBER : "有"
    FARMER ||--o{ HOUSE : "有"
    FARMER ||--o{ FARMLAND : "有"
    FARMER ||--o{ ASSISTANCE : "有"
    FARMER ||--o{ MATTER : "申请"
    FARMER ||--o{ INDUSTRY : "经营"
    VILLAGE ||--o{ NOTICE : "发布"
    
    VILLAGE {
        string id PK
        string name
        string location
        int population
        float area
    }
    
    FARMER {
        string id PK
        string villageId FK
        string name
        string address
        int memberCount
        string householdType
    }
    
    FAMILY_MEMBER {
        string id PK
        string farmerId FK
        string name
        string relation
        string idCard
        int age
        string gender
        string phone
    }
    
    HOUSE {
        string id PK
        string farmerId FK
        float area
        string structure
        int buildYear
        string address
    }
    
    FARMLAND {
        string id PK
        string farmerId FK
        float area
        string location
        string landType
        string contractPeriod
    }
    
    ASSISTANCE {
        string id PK
        string farmerId FK
        string assistant
        string measures
        string startDate
        string status
    }
    
    MATTER {
        string id PK
        string farmerId FK
        string type
        string title
        string status
        string applyDate
        string processNodes
    }
    
    INDUSTRY {
        string id PK
        string farmerId FK
        string category
        string name
        float scale
        string unit
        string marketTime
    }
    
    NOTICE {
        string id PK
        string villageId FK
        string title
        string content
        string publishDate
        int readCount
        int totalCount
    }
```

### 4.2 状态管理结构

```typescript
// 村组
interface Village {
  id: string;
  name: string;
  population: number;
  farmlandArea: number;
  farmerCount: number;
  mapPath?: string;
}

// 农户
interface Farmer {
  id: string;
  villageId: string;
  name: string;
  address: string;
  householdType: string;
  memberCount: number;
  members: FamilyMember[];
  houses: House[];
  farmlands: Farmland[];
  assistances: Assistance[];
}

// 家庭成员
interface FamilyMember {
  id: string;
  name: string;
  relation: string;
  idCard: string;
  age: number;
  gender: '男' | '女';
  phone: string;
}

// 住房
interface House {
  id: string;
  area: number;
  structure: string;
  buildYear: number;
  address: string;
}

// 耕地
interface Farmland {
  id: string;
  area: number;
  location: string;
  landType: string;
  contractEnd: string;
}

// 帮扶信息
interface Assistance {
  id: string;
  assistant: string;
  measures: string;
  startDate: string;
  status: string;
}

// 办理事项
interface Matter {
  id: string;
  farmerId: string;
  farmerName: string;
  type: '低保' | '宅基地' | '证明开具' | '其他';
  title: string;
  status: '待受理' | '办理中' | '已完成' | '已驳回';
  applyDate: string;
  currentNode: number;
  nodes: MatterNode[];
}

interface MatterNode {
  name: string;
  status: 'pending' | 'active' | 'done';
  date?: string;
  remark?: string;
}

// 产业
interface Industry {
  id: string;
  farmerId: string;
  farmerName: string;
  villageId: string;
  category: '种植' | '养殖';
  name: string;
  scale: number;
  unit: string;
  marketTime: string;
}

// 通知
interface Notice {
  id: string;
  title: string;
  content: string;
  publishDate: string;
  publisher: string;
  scope: string;
  readCount: number;
  totalCount: number;
  isRead: boolean;
}
```

## 5. 项目结构

```
src/
├── components/          # 通用组件
│   ├── Layout/         # 布局组件
│   ├── Sidebar.tsx
│   ├── Header.tsx
│   └── Card.tsx
│   └── Modal.tsx
│   └── Table.tsx
│   └── StatusBadge.tsx
├── pages/              # 页面组件
│   ├── Home/          # 首页
│   │   ├── index.tsx
│   │   ├── StatsCards.tsx
│   │   ├── VillageMap.tsx
│   │   ├── TodoList.tsx
│   │   ├── WarningList.tsx
│   │   └── RecentActivity.tsx
│   ├── Farmers/       # 农户档案
│   │   ├── index.tsx
│   │   ├── FarmerList.tsx
│   │   ├── FarmerDetail.tsx
│   │   └── FilterBar.tsx
│   ├── Matters/       # 事项办理
│   │   ├── index.tsx
│   │   ├── MatterList.tsx
│   │   ├── MatterDetail.tsx
│   │   └── MatterForm.tsx
│   ├── Industry/       # 产业台账
│   │   ├── index.tsx
│   │   ├── PlantingList.tsx
│   │   ├── BreedingList.tsx
│   │   └── IndustryStats.tsx
│   └── Notices/        # 通知统计
│       ├── index.tsx
│       ├── NoticeList.tsx
│       ├── NoticeForm.tsx
│       └── StatsExport.tsx
├── store/              # 状态管理
│   ├── useVillageStore.ts
│   ├── useFarmerStore.ts
│   ├── useMatterStore.ts
│   ├── useIndustryStore.ts
│   └── useNoticeStore.ts
├── data/               # Mock数据
│   ├── villages.ts
│   ├── farmers.ts
│   ├── matters.ts
│   ├── industries.ts
│   └── notices.ts
├── types/              # 类型定义
│   └── index.ts
├── utils/              # 工具函数
│   ├── export.ts
│   └── format.ts
├── App.tsx
├── main.tsx
└── index.css
```

## 6. 核心功能实现方案

### 6.1 地图展示
- 使用 SVG 绘制简化版村级地图
- 按人口/面积用不同深浅的绿色系填充
- 悬浮显示村组详情，点击跳转筛选

### 6.2 数据导出
- 使用前端导出 CSV/Excel 格式
- 支持农户名册、事项统计表、产业统计表导出

### 6.3 异常筛选
- 多条件组合筛选
- 支持按状态、时间、类型等维度筛选
- 高亮显示异常数据

### 6.4 进度跟踪
- 时间线组件展示办理流程
- 节点状态标识（待办/进行中/已完成）
