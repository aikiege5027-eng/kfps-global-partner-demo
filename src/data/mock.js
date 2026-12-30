// Mock 数据。文案取自 Figma 稿;设备号/名称为示例。

// 设备总览与设备列表,取自实际 App(中文版录屏第一屏 + 英文版截图)。设备名和标签在中英文界面里都是英文。
export const overview = { total: 1248, device247: 856, onlineRate: '68.6%' }

const D = (id, name, is247, status, cloud) => ({ id: String(id), name, is247, status, cloud })
export const devices = [
  D(452636457, 'North Tower A - 01', true, 'Offline', true),
  D(452636458, 'North Tower A - 02', true, 'Online', true),
  D(452636459, 'North Tower B - 01', true, 'Online', true),
  D(452636460, 'South Lobby Escalator - 01', false, 'Unprovisioned', true),
  D(452636461, 'South Lobby Escalator - 02', false, 'Unprovisioned', false),
  D(452636462, 'West Office Lift - 03', false, 'Online', false),
  D(452636463, 'West Office Lift - 05', true, 'Online', true),
  D(452636464, 'Service Elevator - B1', false, 'Offline', true),
  D(452636465, 'Parking Access Lift - 01', true, 'Online', false),
  D(452636466, 'Shopping Mall Escalator - E1', false, 'Online', false),
  D(452636467, 'Shopping Mall Escalator - E2', false, 'Offline', true),
  D(452636468, 'Residential Tower C - 11', true, 'Online', true),
  D(452636469, 'Residential Tower C - 12', true, 'Offline', true),
  D(452636470, 'Freight Elevator - G1', false, 'Unprovisioned', false),
  D(452636471, 'Hotel Guest Lift - 08', true, 'Online', true),
  D(452636472, 'Hotel Service Lift - S2', false, 'Online', false),
]

export const deviceDetail = {
  name: 'L6 Device Name',
  signal: '-65 dBm',
  address: 'Room 303, Tower A, Fuli Center, Shangpu Road, Taijiang District, Fuzhou City, 361000',
  contract: 'Effective',
  updatedAt: '2025-12-01 02:10:48',
  realtime: {
    floor: '1F',
    floorQueue: '[5]',
    speed: '2',
    serviceMode: 'Normal',
    doorA: 'Closed',
    doorB: 'Open',
    gateArea: 'At the area',
  },
}

export const events = [
  { type: 'fault', code: '0048', time: '2025-12-12 12:12:12', text: 'The elevator doors cannot close', restored: false },
  { type: 'fault', code: '0048', time: '2025-12-12 12:12:12', text: 'Abnormal movement of the cabin', restored: true },
  { type: 'mode', code: 'Mode Change', time: '2025-12-12 12:12:12', text: 'Maintenance Mode - Normal' },
]

// 取自实际 App 截图(个人信息页)
export const profile = { account: 'meijuan.ge@kone.com', version: '1.1.0' }
