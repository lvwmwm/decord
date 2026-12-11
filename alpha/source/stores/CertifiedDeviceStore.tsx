// Module ID: 5606
// Function ID: 5607
// Name: CertifiedDeviceStore
// Dependencies: [1248, 5453, 5607, 510, 12, 504, 572, 2]

// Module 5606 (CertifiedDeviceStore)
import _modDef12 from "module_12" /* 12 */;
import get_initializedDefault from "get initialized" /* 504 */;
import Storage2 from "Storage" /* 510 */;
import DispatcherDefault from "Dispatcher" /* 572 */;
import Constants from "Constants" /* 5453 */;
import CertifiedDeviceStoreRemovalExperiment from "CertifiedDeviceStoreRemovalExperiment" /* 5607 */;
import ApexExperimentStore from "ApexExperimentStore" /* 1248 */;
import size from "module_2" /* 2 */;

const f90426 = (item) => {
  delete closure_1_7[item.id];
  return tmp;
};
const f90427 = (id) => {
  closure_1_7[id.id] = id;
  return id;
};
function handleSetAudioDevice(arg0) {
  const tmp2 = closure_8 && null != closure_7[tmp];
  if (tmp2) {
    const obj = CertifiedDeviceStoreRemovalExperiment;
    const isCertifiedDeviceStoreRemovalEnabled = obj.getIsCertifiedDeviceStoreRemovalEnabled("CertifiedDeviceStore.audioDeviceSelect", true);
  }
  return false;
}
const DeviceTypes = Constants.DeviceTypes;
const CertifiedDeviceStore_str = "CertifiedDeviceStore";
let closure_6 = {};
const metroImportDefault = {};
let closure_8 = false;
const Store = get_initializedDefault.Store;
class CertifiedDeviceStore extends Store {
  initialize() {
    const items = [ApexExperimentStore];
    this.syncWith(items, () => true);
    let tmp2 = dependencyMap;
    const Storage = Storage2.Storage;
    const value = Storage.get(CertifiedDeviceStore_str);
    if (null != value) {
      const arr2 = _modDef12;
      let item = arr2.forEach(value, (arr, arg1) => {
        const item = arr.forEach((type) => {
          const tmp = "audioinput" === type.type && type.hardwareMute;
          if (tmp) {
            type.hardwareMute = false;
          }
        });
        const tmp2 = closure_1_6;
        if (null != closure_1_6[arg1]) {
          const item1 = arr.forEach(f90426);
        }
        tmp2[arg1] = arr;
        const item2 = arr.forEach(f90427);
      });
    }
  }
  isCertified(found) {
    let tmp2;
    if (null != closure_7[found]) {
      const obj = CertifiedDeviceStoreRemovalExperiment;
      if (!obj.getIsCertifiedDeviceStoreRemovalEnabled("CertifiedDeviceStore", false)) {
        tmp2 = tmp;
      }
    }
    return null != tmp2;
  }
  getCertifiedDevice(inputDeviceId) {
    let tmp2;
    if (null != closure_7[inputDeviceId]) {
      const obj = CertifiedDeviceStoreRemovalExperiment;
      if (!obj.getIsCertifiedDeviceStoreRemovalEnabled("CertifiedDeviceStore", false)) {
        tmp2 = tmp;
      }
    }
    return tmp2;
  }
  getCertifiedDeviceName(inputDeviceId, name) {
    let combined = name;
    const certifiedDevice = this.getCertifiedDevice(inputDeviceId);
    if (null != certifiedDevice) {
      const _HermesInternal = HermesInternal;
      combined = "" + certifiedDevice.vendor.name + " " + certifiedDevice.model.name;
    }
    return combined;
  }
  getCertifiedDeviceByType(arg0) {
    let closure_0 = arg0;
    const arr = _modDef12;
    const found = arr.find(closure_7, (type) => type.type === closure_0);
    let tmp4;
    const tmp2 = closure_7;
    if (null != found) {
      let tmp6;
      if (null != tmp2[found.id]) {
        const obj = CertifiedDeviceStoreRemovalExperiment;
        if (!obj.getIsCertifiedDeviceStoreRemovalEnabled("CertifiedDeviceStore", false)) {
          tmp6 = tmp5;
        }
      }
      tmp4 = tmp6;
    }
    return tmp4;
  }
  isHardwareMute(arg0) {
    let tmp2;
    if (null != closure_7[arg0]) {
      const obj = CertifiedDeviceStoreRemovalExperiment;
      if (!obj.getIsCertifiedDeviceStoreRemovalEnabled("CertifiedDeviceStore", false)) {
        tmp2 = tmp;
      }
    }
    let flag2 = false;
    if (null != tmp2) {
      flag2 = tmp2.type === DeviceTypes.AUDIO_INPUT && tmp2.hardwareMute;
    }
    return flag2;
  }
  hasEchoCancellation(inputDeviceId) {
    let tmp2;
    if (null != closure_7[inputDeviceId]) {
      const obj = CertifiedDeviceStoreRemovalExperiment;
      if (!obj.getIsCertifiedDeviceStoreRemovalEnabled("CertifiedDeviceStore", false)) {
        tmp2 = tmp;
      }
    }
    let flag2 = false;
    if (null != tmp2) {
      flag2 = tmp2.type === DeviceTypes.AUDIO_INPUT && tmp2.echoCancellation;
    }
    return flag2;
  }
  hasNoiseSuppression(inputDeviceId) {
    let tmp2;
    if (null != closure_7[inputDeviceId]) {
      const obj = CertifiedDeviceStoreRemovalExperiment;
      if (!obj.getIsCertifiedDeviceStoreRemovalEnabled("CertifiedDeviceStore", false)) {
        tmp2 = tmp;
      }
    }
    let flag2 = false;
    if (null != tmp2) {
      flag2 = tmp2.type === DeviceTypes.AUDIO_INPUT && tmp2.noiseSuppression;
    }
    return flag2;
  }
  hasAutomaticGainControl(inputDeviceId) {
    let tmp2;
    if (null != closure_7[inputDeviceId]) {
      const obj = CertifiedDeviceStoreRemovalExperiment;
      if (!obj.getIsCertifiedDeviceStoreRemovalEnabled("CertifiedDeviceStore", false)) {
        tmp2 = tmp;
      }
    }
    let flag2 = false;
    if (null != tmp2) {
      flag2 = tmp2.type === DeviceTypes.AUDIO_INPUT && tmp2.automaticGainControl;
    }
    return flag2;
  }
  getVendor(arg0) {
    let tmp2;
    if (null != closure_7[arg0]) {
      const obj = CertifiedDeviceStoreRemovalExperiment;
      if (!obj.getIsCertifiedDeviceStoreRemovalEnabled("CertifiedDeviceStore", false)) {
        tmp2 = tmp;
      }
    }
    let vendor = null;
    if (null != tmp2) {
      vendor = tmp2.vendor;
    }
    return vendor;
  }
  getModel(arg0) {
    let tmp2;
    if (null != closure_7[arg0]) {
      const obj = CertifiedDeviceStoreRemovalExperiment;
      if (!obj.getIsCertifiedDeviceStoreRemovalEnabled("CertifiedDeviceStore", false)) {
        tmp2 = tmp;
      }
    }
    let model = null;
    if (null != tmp2) {
      model = tmp2.model;
    }
    return model;
  }
}
const prototype = CertifiedDeviceStore.prototype;
CertifiedDeviceStore.displayName = "CertifiedDeviceStore";
let obj = {
  CERTIFIED_DEVICES_SET: function handleSetCertifiedDevices(arg0) {
    let applicationId;
    let devices;
    ({ applicationId, devices } = arg0);
    if (null != closure_6[applicationId]) {
      const item = arr.forEach(f90426);
    }
    closure_6[applicationId] = devices;
    const item1 = devices.forEach(f90427);
    const Storage = Storage2.Storage;
    const result = Storage.set(CertifiedDeviceStore_str, tmp);
  },
  VOICE_CHANNEL_SELECT: function handleVoiceChannelSelect(channelId) {
    channelId = channelId.channelId;
    closure_8 = null != channelId;
    let isEmptyResult = null == channelId || channelId === channelId.currentVoiceChannelId;
    if (!isEmptyResult) {
      const obj = _modDef12;
      isEmptyResult = obj.isEmpty(closure_7);
    }
    if (!isEmptyResult) {
      const obj2 = CertifiedDeviceStoreRemovalExperiment;
      const isCertifiedDeviceStoreRemovalEnabled = obj2.getIsCertifiedDeviceStoreRemovalEnabled("CertifiedDeviceStore.voiceChannelSelect", true);
    }
    return false;
  },
  AUDIO_SET_INPUT_DEVICE: handleSetAudioDevice,
  AUDIO_SET_OUTPUT_DEVICE: handleSetAudioDevice
};
const certifiedDeviceStore = new CertifiedDeviceStore(DispatcherDefault, obj);
let result = size.fileFinishedImporting("stores/CertifiedDeviceStore.tsx");

export default certifiedDeviceStore;
