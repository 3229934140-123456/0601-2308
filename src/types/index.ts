export interface Village {
  id: string;
  name: string;
  population: number;
  farmlandArea: number;
  farmerCount: number;
  mapColor: string;
  mapPath: string;
}

export interface FamilyMember {
  id: string;
  name: string;
  relation: string;
  idCard: string;
  age: number;
  gender: '男' | '女';
  phone: string;
}

export interface House {
  id: string;
  area: number;
  structure: string;
  buildYear: number;
  address: string;
}

export interface Farmland {
  id: string;
  area: number;
  location: string;
  landType: string;
  contractEnd: string;
}

export interface Assistance {
  id: string;
  assistant: string;
  measures: string;
  startDate: string;
  status: string;
}

export interface Farmer {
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

export interface MatterNode {
  name: string;
  status: 'pending' | 'active' | 'done';
  date?: string;
  remark?: string;
}

export type MatterType = '低保' | '宅基地' | '证明开具' | '其他';
export type MatterStatus = '待受理' | '办理中' | '已完成' | '已驳回';

export interface Matter {
  id: string;
  farmerId: string;
  farmerName: string;
  villageId: string;
  type: MatterType;
  title: string;
  status: MatterStatus;
  applyDate: string;
  currentNode: number;
  nodes: MatterNode[];
  description: string;
}

export type IndustryCategory = '种植' | '养殖';

export interface Industry {
  id: string;
  farmerId: string;
  farmerName: string;
  villageId: string;
  category: IndustryCategory;
  name: string;
  scale: number;
  unit: string;
  marketTime: string;
}

export interface Notice {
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

export interface Warning {
  id: string;
  type: 'warning' | 'danger' | 'info';
  title: string;
  description: string;
  date: string;
}

export interface Activity {
  id: string;
  title: string;
  date: string;
  type: string;
}

export interface Todo {
  id: string;
  title: string;
  type: string;
  deadline: string;
  priority: 'high' | 'medium' | 'low';
}
