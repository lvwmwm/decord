// Module ID: 12159
// Function ID: 12160
// Name: VoicePanelDockLayout
// Dependencies: [19, 5595, 8179, 12160, 504, 12162, 1637, 12168, 2]
// Exports: useChannelDockHeight, useVoicePanelDockHeight

// Module 12159 (VoicePanelDockLayout)
import useSafeAreaInsetsDefault from "useSafeAreaInsets" /* 1637 */;
import VoicePanelDockConstants from "VoicePanelDockConstants" /* 12160 */;
import react from "react" /* 19 */;
import RTCConnectionStore from "RTCConnectionStore" /* 5595 */;
import VoicePanelStore from "VoicePanelStore" /* 8179 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, importDefault;

let tmp6;
const MainTabsNavigatorPanelContextDefault = tmp6(12168);
const f105534 = (voicePanelsWithDock) => voicePanelsWithDock.voicePanelsWithDock.size > 0;
const f105535 = () => {
  const tmp = closure_0 && null != RTCConnectionStore.getChannelId();
  return tmp;
};
const f105536 = () => {
  const obj = closure_0(dependencyMap[5]);
  const dockedCall = obj.getDockedCall();
  let channelId;
  if (dockedCall != null) {
    channelId = dockedCall.channelId;
  }
  if (channelId == null) {
    channelId = null;
  }
  return channelId;
};
const f105538 = (voicePanelsWithDock) => {
  const arr = Array.from(voicePanelsWithDock.voicePanelsWithDock);
  return arr.some((item) => {
    const voicePanelsPIP = voicePanelsWithDock.voicePanelsPIP;
    return voicePanelsPIP.has(item);
  });
};
function useChatDockHeight() {
  let closure_0;
  let closure_1;
  let tmp = VoicePanelStore(f105534);
  _require = tmp;
  let obj = require("get initialized");
  const items = [RTCConnectionStore];
  const items1 = [tmp];
  const stateFromStores = obj.useStateFromStores(items, f105535, items1);
  const obj2 = require("get initialized");
  importDefault = obj2.useStateFromStores(require("CallTransferDockedCall").DOCK_STORES, f105536);
  const tmp4 = VoicePanelStore((voicePanelsWithDock) => {
    let hasItem = null != closure_1;
    if (hasItem) {
      voicePanelsWithDock = voicePanelsWithDock.voicePanelsWithDock;
      hasItem = voicePanelsWithDock.has(tmp);
    }
    return hasItem;
  });
  VoicePanelStore(f105538);
  const bottom = useSafeAreaInsetsDefault().bottom;
  if (!stateFromStores) {
    let num;
    if (!tmp4) {
      num = 0;
    }
    let num2 = 0;
    if (!react.useContext(MainTabsNavigatorPanelContextDefault).isNavigatorPanelsBesideChannelList) {
      num2 = num;
    }
    return num2;
  }
  num = getVoicePanelDockHeight(bottom);
}
const getVoicePanelDockHeight = VoicePanelDockConstants.getVoicePanelDockHeight;
const result = size.fileFinishedImporting("modules/voice_panel/native/dock/VoicePanelDockLayout.tsx");

export function useVoicePanelDockHeight() {
  let closure_0;
  let closure_1;
  const tmp = VoicePanelStore(f105534);
  _require = tmp;
  const items = [RTCConnectionStore];
  const items1 = [tmp];
  const obj = require("get initialized");
  const stateFromStores = obj.useStateFromStores(items, f105535, items1);
  const obj2 = require("get initialized");
  importDefault = obj2.useStateFromStores(require("CallTransferDockedCall").DOCK_STORES, f105536);
  const tmp3 = VoicePanelStore((voicePanelsWithDock) => {
    let hasItem = null != closure_1;
    if (hasItem) {
      voicePanelsWithDock = voicePanelsWithDock.voicePanelsWithDock;
      hasItem = voicePanelsWithDock.has(tmp);
    }
    return hasItem;
  });
  VoicePanelStore(f105538);
  const bottom = useSafeAreaInsetsDefault().bottom;
  if (!stateFromStores) {
    let num;
    if (!tmp3) {
      num = 0;
    }
    return num;
  }
  num = getVoicePanelDockHeight(bottom);
}
export { useChatDockHeight };
export function useChannelDockHeight() {
  let num = 0;
  const tmp = useChatDockHeight();
  if (react.useContext(MainTabsNavigatorPanelContextDefault).isInMainTabs) {
    num = tmp;
  }
  return num;
}
