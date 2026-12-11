// Module ID: 18789
// Function ID: 18790
// Name: getDeviceIdentity
// Dependencies: [5199, 18790, 1381, 18788, 2]
// Exports: getDeviceIdentity

// Module 18789 (getDeviceIdentity)
import PlatformUtils from "PlatformUtils" /* 1381 */;
import DeviceUtils from "DeviceUtils" /* 5199 */;
import DeviceType from "DeviceType" /* 18788 */;
import normalizeDeviceModel2 from "normalizeDeviceModel" /* 18790 */;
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
