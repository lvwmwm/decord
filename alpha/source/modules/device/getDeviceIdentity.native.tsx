// Module ID: 19123
// Function ID: 19124
// Name: getDeviceIdentity
// Dependencies: [5256, 19124, 1382, 19122, 2]
// Exports: getDeviceIdentity

// Module 19123 (getDeviceIdentity)
import PlatformUtils from "PlatformUtils" /* 1382 */;
import DeviceUtils from "DeviceUtils" /* 5256 */;
import DeviceType from "DeviceType" /* 19122 */;
import normalizeDeviceModel2 from "normalizeDeviceModel" /* 19124 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/device/getDeviceIdentity.native.tsx");

export function getDeviceIdentity() {
  let deviceModel;
  let normalizeDeviceModel;
  let oS;
  let parseDeviceType;
  let tmpResult10;
  const obj = DeviceUtils;
  let deviceName = obj.getDeviceName();
  if (deviceName == null) {
    deviceName = null;
  }
  const obj2 = { name: deviceName, model: normalizeDeviceModel(deviceModel), os: oS, type: parseDeviceType(tmpResult10.getDeviceType()) };
  normalizeDeviceModel = normalizeDeviceModel2.normalizeDeviceModel;
  normalizeDeviceModel2;
  deviceModel = null;
  const tmpResult6 = PlatformUtils;
  if (!tmpResult6.isIOS()) {
    const tmpResult7 = DeviceUtils;
    deviceModel = tmpResult7.getDeviceModel();
  }
  const tmpResult8 = PlatformUtils;
  oS = tmpResult8.getOS();
  if (oS == null) {
    oS = null;
  }
  parseDeviceType = DeviceType.parseDeviceType;
  DeviceType;
  tmpResult10 = DeviceUtils;
  return resolve(obj2);
}
