// Module ID: 13433
// Function ID: 13434
// Name: VoicePanelDockSlotStore
// Dependencies: [19, 5451, 560, 11697, 504, 2]
// Exports: useShareVoicePanelDockState, useVoicePanelDockState

// Module 13433 (VoicePanelDockSlotStore)
import react_mod from "react" /* 19 */;
import RTCConnectionStore from "RTCConnectionStore" /* 5451 */;
import module_560 from "module_560" /* 560 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, dockState;

let react = react_mod;
let closure_4 = module_560.create(() => ({ dockState: null }));
const context = react.createContext(false);
const result = size.fileFinishedImporting("modules/voice_panel/native/dock/VoicePanelDockSlotStore.tsx");

export function useShareVoicePanelDockState(channelId) {
  let closure_2;
  _require = channelId;
  channelId = channelId.channelId;
  let obj = require("CallTransferDockedCall");
  const isHeldElsewhere = obj.useIsHeldElsewhere(channelId);
  const items = [RTCConnectionStore];
  const items1 = [channelId];
  const obj2 = require("get initialized");
  const tmp2 = obj2.useStateFromStores(items, () => RTCConnectionStore.getChannelId() === channelId, items1) || isHeldElsewhere;
  react = tmp2;
  const items2 = [channelId, tmp2];
  const layoutEffect = react.useLayoutEffect(() => {
    const tmp = closure_2;
    if (tmp) {
      const obj = { dockState };
      closure_4.setState(obj);
    }
  }, items2);
  const items3 = [channelId];
  const layoutEffect1 = react.useLayoutEffect(() => () => {
    dockState = closure_2_4.getState().dockState;
    channelId = undefined;
    const obj = closure_2_4;
    if (dockState != null) {
      channelId = dockState.channelId;
    }
    if (channelId === closure_1_1) {
      obj.setState({ dockState: null });
    }
  }, items3);
}
export const VoicePanelDockHiddenContext = context;
export function useVoicePanelDockState() {
  return closure_4((dockState) => dockState.dockState);
}
