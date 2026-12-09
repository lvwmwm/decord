// Module ID: 18762
// Function ID: 18763
// Name: useVoicePanelDockMicLive
// Dependencies: [19, 5053, 504, 11647, 13374, 13375, 1659, 5751, 2]
// Exports: default

// Module 18762 (useVoicePanelDockMicLive)
import timing_timing from "timing/timing" /* 5751 */;
import react from "react" /* 19 */;
import ChannelStore from "ChannelStore" /* 5053 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, importDefault, set;

let result = size.fileFinishedImporting("modules/voice_panel/native/dock/useVoicePanelDockMicLive.tsx");

export default function useVoicePanelDockMicLive(channelId) {
  let closure_1;
  let sharedValue;
  _require = channelId;
  const tmp2 = sharedValue;
  const items = [ChannelStore];
  const obj = require("get initialized");
  const stateFromStores = obj.useStateFromStores(items, () => ChannelStore.getChannel(channelId));
  const obj2 = require("CallTransferDockedCall");
  const isHeldElsewhere = obj2.useIsHeldElsewhere(channelId);
  const obj3 = require("VoiceActionUtils");
  const tmp5 = obj3.createMuteHandler(require("useMuteStates")(stateFromStores)).mute || isHeldElsewhere;
  importDefault = tmp5;
  let num = 1;
  const useSharedValue = tmp(tmp2[6]).useSharedValue;
  require("module_1659");
  if (tmp5) {
    num = 0;
  }
  sharedValue = useSharedValue(num);
  const items1 = [tmp5, sharedValue];
  const effect = react.useEffect(() => {
    let num = 1;
    set = sharedValue.set;
    const withTiming = timing_timing.withTiming;
    timing_timing;
    if (closure_1) {
      num = 0;
    }
    const result = set(withTiming(num, { duration: 200 }));
  }, items1);
  return sharedValue;
};
