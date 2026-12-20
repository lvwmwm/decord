// Module ID: 11980
// Function ID: 11981
// Name: CallTransferDockedCall
// Dependencies: [11981, 11982, 11983, 1455, 504, 2]
// Exports: getDockCandidate, getDockedCall, useDockedSessionId, useIsHeldElsewhere

// Module 11980 (CallTransferDockedCall)
import ApexExperiment from "ApexExperiment" /* 1455 */;
import MobileRTCV2Experiment2 from "MobileRTCV2Experiment" /* 11981 */;
import CallTransferExperiment2 from "CallTransferExperiment" /* 11982 */;
import CallTransferSession from "CallTransferSession" /* 11983 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

const f103880 = () => {
  const CallTransferExperiment = CallTransferExperiment2.CallTransferExperiment;
  let tmp5 = null;
  const obj = { location: CallTransferDock };
  const tmp = channelId;
  const tmp4 = CallTransferDock;
  if (CallTransferExperiment.getConfig(obj, CallTransferExperiment2.NO_EXPOSURE).enabled) {
    const MobileRTCV2Experiment = tmp2(11981).MobileRTCV2Experiment;
    let otherDeviceCall = null;
    const obj2 = { location: tmp4 };
    if (MobileRTCV2Experiment.getConfig(obj2, CallTransferExperiment2.NO_EXPOSURE).enabled) {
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
const result = size.fileFinishedImporting("modules/call_transfer/native/CallTransferDockedCall.tsx");

export function getDockCandidate(channelId) {
  const MobileRTCV2Experiment = MobileRTCV2Experiment2.MobileRTCV2Experiment;
  let otherDeviceCall = null;
  const obj = { location: CallTransferDock };
  if (MobileRTCV2Experiment.getConfig(obj, CallTransferExperiment2.NO_EXPOSURE).enabled) {
    const tmpResult = CallTransferSession;
    otherDeviceCall = tmpResult.getOtherDeviceCall(channelId);
  }
  return otherDeviceCall;
}
export function getDockedCall(channelId) {
  const CallTransferExperiment = CallTransferExperiment2.CallTransferExperiment;
  let tmp4 = null;
  const obj = { location: CallTransferDock };
  const tmp3 = CallTransferDock;
  if (CallTransferExperiment.getConfig(obj, CallTransferExperiment2.NO_EXPOSURE).enabled) {
    const MobileRTCV2Experiment = tmp(11981).MobileRTCV2Experiment;
    let otherDeviceCall = null;
    const obj2 = { location: tmp3 };
    if (MobileRTCV2Experiment.getConfig(obj2, CallTransferExperiment2.NO_EXPOSURE).enabled) {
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
  return obj.useStateFromStores(items, f103880, items);
}
export function useIsHeldElsewhere(channelId) {
  _require = channelId;
  let obj = require("get initialized");
  items = [channelId];
  return null != obj.useStateFromStores(items, f103880, items);
}
