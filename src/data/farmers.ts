import { Farmer } from '@/types';

export const farmers: Farmer[] = [
  {
    id: 'f1',
    villageId: 'v1',
    name: '张建国',
    address: '东河村一组23号',
    householdType: '一般农户',
    memberCount: 4,
    members: [
      { id: 'm1', name: '张建国', relation: '户主', idCard: '420101197801011234', age: 47, gender: '男', phone: '13812345678' },
      { id: 'm2', name: '李秀英', relation: '配偶', idCard: '420101198003152345', age: 45, gender: '女', phone: '13987654321' },
      { id: 'm3', name: '张明辉', relation: '子女', idCard: '420101200506203456', age: 20, gender: '男', phone: '13711223344' },
      { id: 'm4', name: '张明月', relation: '子女', idCard: '420101200809104567', age: 17, gender: '女', phone: '13622334455' },
    ],
    houses: [
      { id: 'h1', area: 180, structure: '砖混结构', buildYear: 2015, address: '东河村一组23号' },
    ],
    farmlands: [
      { id: 'fl1', area: 8.5, location: '东坡地', landType: '耕地', contractEnd: '2030-12-31' },
      { id: 'fl2', area: 3.2, location: '西洼地', landType: '耕地', contractEnd: '2030-12-31' },
    ],
    assistances: [
      { id: 'a1', assistant: '王主任', measures: '产业帮扶-水稻种植指导', startDate: '2023-03-01', status: '进行中' },
    ],
  },
  {
    id: 'f2',
    villageId: 'v1',
    name: '刘德财',
    address: '东河村二组15号',
    householdType: '低保户',
    memberCount: 2,
    members: [
      { id: 'm5', name: '刘德财', relation: '户主', idCard: '420101196502015678', age: 60, gender: '男', phone: '13533445566' },
      { id: 'm6', name: '刘王氏', relation: '配偶', idCard: '420101196805126789', age: 57, gender: '女', phone: '13444556677' },
    ],
    houses: [
      { id: 'h2', area: 90, structure: '土木结构', buildYear: 1995, address: '东河村二组15号' },
    ],
    farmlands: [
      { id: 'fl3', area: 4.0, location: '南坝地', landType: '耕地', contractEnd: '2030-12-31' },
    ],
    assistances: [
      { id: 'a2', assistant: '李书记', measures: '低保保障+医疗救助', startDate: '2020-01-01', status: '进行中' },
    ],
  },
  {
    id: 'f3',
    villageId: 'v2',
    name: '陈志强',
    address: '西平村三组8号',
    householdType: '养殖大户',
    memberCount: 5,
    members: [
      { id: 'm7', name: '陈志强', relation: '户主', idCard: '420102197511207890', age: 50, gender: '男', phone: '13355667788' },
      { id: 'm8', name: '王秀兰', relation: '配偶', idCard: '420102197708158901', age: 48, gender: '女', phone: '13266778899' },
      { id: 'm9', name: '陈伟', relation: '子女', idCard: '420102200203109012', age: 23, gender: '男', phone: '13177889900' },
      { id: 'm10', name: '陈婷', relation: '子女', idCard: '420102200407259123', age: 21, gender: '女', phone: '13088990011' },
      { id: 'm11', name: '陈老爷', relation: '父亲', idCard: '420102195012019234', age: 75, gender: '男', phone: '-' },
    ],
    houses: [
      { id: 'h3', area: 220, structure: '框架结构', buildYear: 2018, address: '西平村三组8号' },
    ],
    farmlands: [
      { id: 'fl4', area: 12.0, location: '北岗地', landType: '耕地', contractEnd: '2030-12-31' },
      { id: 'fl5', area: 5.0, location: '东河湾', landType: '林地', contractEnd: '2035-06-30' },
    ],
    assistances: [],
  },
  {
    id: 'f4',
    villageId: 'v3',
    name: '赵小满',
    address: '南山村一组32号',
    householdType: '脱贫户',
    memberCount: 3,
    members: [
      { id: 'm12', name: '赵小满', relation: '户主', idCard: '420103198204150345', age: 43, gender: '男', phone: '15912345678' },
      { id: 'm13', name: '孙小梅', relation: '配偶', idCard: '420103198506200456', age: 40, gender: '女', phone: '15823456789' },
      { id: 'm14', name: '赵乐乐', relation: '子女', idCard: '420103201008100567', age: 15, gender: '男', phone: '-' },
    ],
    houses: [
      { id: 'h4', area: 140, structure: '砖混结构', buildYear: 2020, address: '南山村一组32号' },
    ],
    farmlands: [
      { id: 'fl6', area: 6.0, location: '南山腰', landType: '耕地', contractEnd: '2030-12-31' },
    ],
    assistances: [
      { id: 'a3', assistant: '黄队长', measures: '脱贫巩固-茶叶种植帮扶', startDate: '2021-06-01', status: '已完成' },
      { id: 'a4', assistant: '黄队长', measures: '教育帮扶-子女助学', startDate: '2022-09-01', status: '进行中' },
    ],
  },
  {
    id: 'f5',
    villageId: 'v5',
    name: '周大发',
    address: '中心村二组56号',
    householdType: '种植大户',
    memberCount: 6,
    members: [
      { id: 'm15', name: '周大发', relation: '户主', idCard: '420105197010010678', age: 54, gender: '男', phone: '13699887766' },
      { id: 'm16', name: '吴桂芳', relation: '配偶', idCard: '420105197203150789', age: 52, gender: '女', phone: '13588776655' },
      { id: 'm17', name: '周建国', relation: '子女', idCard: '420105199505200890', age: 29, gender: '男', phone: '13477665544' },
      { id: 'm18', name: '周建梅', relation: '子女', idCard: '420105199808100901', age: 26, gender: '女', phone: '13366554433' },
      { id: 'm19', name: '周老根', relation: '父亲', idCard: '420105194801011012', age: 77, gender: '男', phone: '-' },
      { id: 'm20', name: '周小宇', relation: '孙子女', idCard: '420105202006151123', age: 5, gender: '男', phone: '-' },
    ],
    houses: [
      { id: 'h5', area: 280, structure: '框架结构', buildYear: 2022, address: '中心村二组56号' },
    ],
    farmlands: [
      { id: 'fl7', area: 25.0, location: '中心坝', landType: '耕地', contractEnd: '2030-12-31' },
      { id: 'fl8', area: 10.0, location: '南湖边', landType: '耕地', contractEnd: '2030-12-31' },
      { id: 'fl9', area: 8.0, location: '东山坡', landType: '园地', contractEnd: '2032-09-30' },
    ],
    assistances: [],
  },
  {
    id: 'f6',
    villageId: 'v4',
    name: '吴明辉',
    address: '北岗村一组12号',
    householdType: '一般农户',
    memberCount: 3,
    members: [
      { id: 'm21', name: '吴明辉', relation: '户主', idCard: '420104198812201234', age: 37, gender: '男', phone: '13955667788' },
      { id: 'm22', name: '郑小燕', relation: '配偶', idCard: '420104199009152345', age: 35, gender: '女', phone: '13844556677' },
      { id: 'm23', name: '吴思琪', relation: '子女', idCard: '420104201503103456', age: 10, gender: '女', phone: '-' },
    ],
    houses: [
      { id: 'h6', area: 160, structure: '砖混结构', buildYear: 2016, address: '北岗村一组12号' },
    ],
    farmlands: [
      { id: 'fl10', area: 7.5, location: '北岗下', landType: '耕地', contractEnd: '2030-12-31' },
    ],
    assistances: [],
  },
  {
    id: 'f7',
    villageId: 'v6',
    name: '郑长根',
    address: '永红村三组45号',
    householdType: '五保户',
    memberCount: 1,
    members: [
      { id: 'm24', name: '郑长根', relation: '户主', idCard: '420106195807104567', age: 67, gender: '男', phone: '13122334455' },
    ],
    houses: [
      { id: 'h7', area: 60, structure: '土木结构', buildYear: 1988, address: '永红村三组45号' },
    ],
    farmlands: [
      { id: 'fl11', area: 2.5, location: '东河头', landType: '耕地', contractEnd: '2030-12-31' },
    ],
    assistances: [
      { id: 'a5', assistant: '村委员', measures: '五保供养', startDate: '2018-01-01', status: '进行中' },
    ],
  },
  {
    id: 'f8',
    villageId: 'v2',
    name: '黄秀莲',
    address: '西平村一组28号',
    householdType: '监测户',
    memberCount: 4,
    members: [
      { id: 'm25', name: '黄秀莲', relation: '户主', idCard: '420102197511205678', age: 49, gender: '女', phone: '15722334455' },
      { id: 'm26', name: '林强', relation: '配偶', idCard: '420102197304156789', age: 52, gender: '男', phone: '15633445566' },
      { id: 'm27', name: '林浩', relation: '子女', idCard: '420102200807207890', age: 17, gender: '男', phone: '-' },
      { id: 'm28', name: '林奶奶', relation: '母亲', idCard: '420102195001108901', age: 75, gender: '女', phone: '-' },
    ],
    houses: [
      { id: 'h8', area: 110, structure: '土木结构', buildYear: 1998, address: '西平村一组28号' },
    ],
    farmlands: [
      { id: 'fl12', area: 5.0, location: '西洼里', landType: '耕地', contractEnd: '2030-12-31' },
    ],
    assistances: [
      { id: 'a6', assistant: '张队长', measures: '防返贫监测帮扶', startDate: '2023-09-01', status: '进行中' },
    ],
  },
];
