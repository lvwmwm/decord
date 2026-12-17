// Module ID: 11802
// Function ID: 11803
// Name: VoicePanelDockLayout
// Dependencies: [19, 5521, 8093, 11803, 504, 11805, 1636, 11809, 2]
// Exports: useChannelDockHeight, useVoicePanelDockHeight

// Module 11802 (VoicePanelDockLayout)
import useSafeAreaInsetsDefault from "useSafeAreaInsets" /* 1636 */;
import VoicePanelDockConstants from "VoicePanelDockConstants" /* 11803 */;
import react from "react" /* 19 */;
import RTCConnectionStore from "RTCConnectionStore" /* 5521 */;
import VoicePanelStore from "VoicePanelStore" /* 8093 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, importDefault;

let tmp6;
const MainTabsNavigatorPanelContextDefault = tmp6(11809);
const f103237 = (voicePanelsWithDock) => voicePanelsWithDock.voicePanelsWithDock.size > 0;
const f103238 = () => {
  const tmp = closure_0 && null != RTCConnectionStore.getChannelId();
  return tmp;
};
const f103239 = () => {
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
const f103241 = (voicePanelsWithDock) => {
  const arr = Array.from(voicePanelsWithDock.voicePanelsWithDock);
  return arr.some((item) => {
    const voicePanelsPIP = voicePanelsWithDock.voicePanelsPIP;
    return voicePanelsPIP.has(item);
  });
};
function useChatDockHeight() {
  let closure_0;
  let closure_1;
  let tmp = VoicePanelStore(f103237);
  _require = tmp;
  let obj = require("get initialized");
  const items = [RTCConnectionStore];
  const items1 = [tmp];
  const stateFromStores = obj.useStateFromStores(items, f103238, items1);
  const obj2 = require("get initialized");
  importDefault = obj2.useStateFromStores(require("CallTransferDockedCall").DOCK_STORES, f103239);
  const tmp4 = VoicePanelStore((voicePanelsWithDock) => {
    let hasItem = null != closure_1;
    if (hasItem) {
      voicePanelsWithDock = voicePanelsWithDock.voicePanelsWithDock;
      hasItem = voicePanelsWithDock.has(tmp);
    }
    return hasItem;
  });
  VoicePanelStore(f103241);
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
  const tmp = VoicePanelStore(f103237);
  _require = tmp;
  const items = [RTCConnectionStore];
  const items1 = [tmp];
  const obj = require("get initialized");
  const stateFromStores = obj.useStateFromStores(items, f103238, items1);
  const obj2 = require("get initialized");
  importDefault = obj2.useStateFromStores(require("CallTransferDockedCall").DOCK_STORES, f103239);
  const tmp3 = VoicePanelStore((voicePanelsWithDock) => {
    let hasItem = null != closure_1;
    if (hasItem) {
      voicePanelsWithDock = voicePanelsWithDock.voicePanelsWithDock;
      hasItem = voicePanelsWithDock.has(tmp);
    }
    return hasItem;
  });
  VoicePanelStore(f103241);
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
