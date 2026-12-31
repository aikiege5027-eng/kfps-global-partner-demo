// Parameters 示例数据(骨架)。名称和值取自 UST 原 App 截图(2026-12-29 14:36 下载的快照),不是真实设备数据。
// 只有 Lift 和 Door 在截图里展开过,其余分类(Group、Car、Services、SpeedAccel、Shaft、Unbalance、Brake)截图里只有分类名,items 留空。
// 每个条目:{ name, value } 或带子组的 { group, items: [{ name, value }] }。
export const snapshot = { time: '29.12.2026 14:36:14' }

export const paramCategories = [
  { key: 'group', title: 'Group', items: [] },
  {
    key: 'lift', title: 'Lift',
    items: [
      { name: 'Parking Mode', value: 'No Parking' },
      { name: 'ManCarCallCancel', value: 'ON' },
      { name: 'MaxTimeCancelCC', value: '10 s' },
      { name: 'BlckCCNextFloor', value: 'ON' },
      { name: 'DerateModEnab', value: 'ON' },
      { group: 'HCDoorOpExit 1', items: [{ name: '#1', value: '100 s' }] },
      { group: 'HCDoorOpExit 2', items: [{ name: '#1', value: '100 s' }] },
    ],
  },
  {
    key: 'door', title: 'Door',
    items: [
      { name: 'HoldOpen Exit', value: '30 s' },
      { name: 'Final Timer', value: '0 s' },
      { name: 'Min Door Open', value: '10 s' },
      { group: 'HoldOpen Board', items: [{ name: '#1', value: '40 s' }, { name: '#2', value: '70 s' }, { name: '#3', value: '40 s' }] },
    ],
  },
  { key: 'car', title: 'Car', items: [] },
  { key: 'services', title: 'Services', items: [] },
  { key: 'speed', title: 'SpeedAccel', items: [] },
  { key: 'shaft', title: 'Shaft', items: [] },
  { key: 'unbalance', title: 'Unbalance', items: [] },
  { key: 'brake', title: 'Brake', items: [] },
]
