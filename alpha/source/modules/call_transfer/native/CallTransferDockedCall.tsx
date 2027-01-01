// Module ID: 12287
// Function ID: 12288
// Name: CallTransferDockedCall
// Dependencies: [12288, 12290, 12291, 12292, 1456, 504, 2]
// Exports: getDockCandidate, getDockedCall, useDockedSessionId, useIsHeldElsewhere, useRemoteControlsSessionId

// Module 12287 (CallTransferDockedCall)
import ApexExperiment from "ApexExperiment" /* 1456 */;
import MobileRTCV2Experiment2 from "MobileRTCV2Experiment" /* 12290 */;
import CallTransferExperiment3 from "CallTransferExperiment" /* 12291 */;
import CallTransferSession from "CallTransferSession" /* 12292 */;
import CallTransferStore from "CallTransferStore" /* 12288 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

const f105978 = () => {
  const CallTransferExperiment = CallTransferExperiment3.CallTransferExperiment;
  let tmp5 = null;
  const obj = { location: CallTransferDock };
  const tmp = channelId;
  const tmp4 = CallTransferDock;
  if (CallTransferExperiment.getConfig(obj, CallTransferExperiment3.NO_EXPOSURE).enabled) {
    const MobileRTCV2Experiment = tmp2(12290).MobileRTCV2Experiment;
    let otherDeviceCall = null;
    const obj2 = { location: tmp4 };
    if (MobileRTCV2Experiment.getConfig(obj2, CallTransferExperiment3.NO_EXPOSURE).enabled) {
      const tmp2Result = CallTransferSession;
      otherDeviceCall = tmp2Result.getOtherDeviceCall(tmp);
    }
    tmp5 = otherDeviceCall;
  }
  let sessionId;
  if (tmp5 != null) {
    sessionId = tmp5.sessionId;
  }
  if (sessionId == null) {
    sessionId = null;
  }
  return sessionId;
};
const CallTransferDock = "CallTransferDock";
let items = [...CallTransferSession.OTHER_DEVICE_CALL_STORES, ApexExperiment.ApexExperimentStore];
const items1 = [];
items1[HermesBuiltin.arraySpread(items1, items, 0)] = CallTransferStore;
const result = size.fileFinishedImporting("modules/call_transfer/native/CallTransferDockedCall.tsx");

export function getDockCandidate(channelId) {
  const MobileRTCV2Experiment = MobileRTCV2Experiment2.MobileRTCV2Experiment;
  let otherDeviceCall = null;
  const obj = { location: CallTransferDock };
  if (MobileRTCV2Experiment.getConfig(obj, CallTransferExperiment3.NO_EXPOSURE).enabled) {
    const tmpResult = CallTransferSession;
    otherDeviceCall = tmpResult.getOtherDeviceCall(channelId);
  }
  return otherDeviceCall;
}
export function getDockedCall(channelId) {
  const CallTransferExperiment = CallTransferExperiment3.CallTransferExperiment;
  let tmp4 = null;
  const obj = { location: CallTransferDock };
  const tmp3 = CallTransferDock;
  if (CallTransferExperiment.getConfig(obj, CallTransferExperiment3.NO_EXPOSURE).enabled) {
    const MobileRTCV2Experiment = tmp(12290).MobileRTCV2Experiment;
    let otherDeviceCall = null;
    const obj2 = { location: tmp3 };
    if (MobileRTCV2Experiment.getConfig(obj2, CallTransferExperiment3.NO_EXPOSURE).enabled) {
      const tmpResult = CallTransferSession;
      otherDeviceCall = tmpResult.getOtherDeviceCall(channelId);
    }
    tmp4 = otherDeviceCall;
  }
  return tmp4;
}
export const DOCK_STORES = items;
export function useDockedSessionId(channelId) {
  _require = channelId;
  items = [channelId];
  const obj = require("get initialized");
  return obj.useStateFromStores(items, f105978, items);
}
export function useIsHeldElsewhere(channelId) {
  _require = channelId;
  let obj = require("get initialized");
  items = [channelId];
  return null != obj.useStateFromStores(items, f105978, items);
}
export function useRemoteControlsSessionId(channelId) {
  _require = channelId;
  let obj = require("get initialized");
  items = [channelId];
  return obj.useStateFromStores(items1, () => {
    const CallTransferExperiment = CallTransferExperiment3.CallTransferExperiment;
    let tmp5 = null;
    const obj = { location: CallTransferDock };
    const tmp = channelId;
    if (CallTransferExperiment.getConfig(obj, CallTransferExperiment3.NO_EXPOSURE).enabled) {
      const MobileRTCV2Experiment = tmp2(12290).MobileRTCV2Experiment;
      let otherDeviceCall = null;
      const obj2 = { location: CallTransferDock };
      if (MobileRTCV2Experiment.getConfig(obj2, CallTransferExperiment3.NO_EXPOSURE).enabled) {
        const tmp2Result = CallTransferSession;
        otherDeviceCall = tmp2Result.getOtherDeviceCall(tmp);
      }
      tmp5 = otherDeviceCall;
    }
    let sessionId;
    if (tmp5 != null) {
      sessionId = tmp5.sessionId;
    }
    let tmp8 = null;
    if (null != sessionId) {
      tmp8 = null;
      if (CallTransferStore.supportsRemoteControls(sessionId)) {
        const CallTransferExperiment2 = tmp2(12291).CallTransferExperiment;
        tmp8 = null;
        const obj3 = { location: CallTransferDock };
        if (CallTransferExperiment2.getConfig(obj3, CallTransferExperiment3.NO_EXPOSURE).remoteControls) {
          tmp8 = sessionId;
        }
      }
    }
    return tmp8;
  }, items);
}
