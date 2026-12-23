// Module ID: 20582
// Function ID: 20583
// Name: useSoundboardCoachmark
// Dependencies: [32, 19, 5250, 2140, 5594, 5595, 19284, 504, 14876, 20449, 9111, 5234, 9913, 20468, 2]
// Exports: default

// Module 20582 (useSoundboardCoachmark)
import useControlsLockDefault from "useControlsLock" /* 20468 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import ChannelStore from "ChannelStore" /* 5250 */;
import MediaEngineStore from "MediaEngineStore" /* 2140 */;
import RTCConnectionStore from "RTCConnectionStore" /* 5594 */;
import SortedVoiceStateStore from "SortedVoiceStateStore" /* 5595 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

const result = size.fileFinishedImporting("modules/video_calls/native/useSoundboardCoachmark.tsx");

export default function useSoundboardCoachmark(arg0, selectedIndex) {
  let channel;
  let channelId;
  let closure_0;
  let deaf;
  let tmp16;
  let tmp17;
  _require = arg0;
  let tmp = _require;
  let tmp2 = dependencyMap;
  const obj = require("SoundboardMobileNUXExperiment");
  let enabled = obj.useSoundboardMobileNUXConfig({ location: "useIsSoundboardNuxEligible" }).enabled;
  let items = [RTCConnectionStore];
  const obj2 = require("get initialized");
  const stateFromStores = obj2.useStateFromStores(items, () => {
    const tmp2 = null != closure_0 && channelId.getChannelId() === tmp;
    return tmp2;
  });
  let items1 = [SortedVoiceStateStore];
  const obj3 = require("get initialized");
  const stateFromStores1 = obj3.useStateFromStores(items1, () => {
    const tmp2 = null != closure_0 && SortedVoiceStateStore.countVoiceStatesForChannel(tmp) >= 2;
    return tmp2;
  });
  const items2 = [ChannelStore];
  const obj4 = require("get initialized");
  const stateFromStores2 = obj4.useStateFromStores(items2, () => channel.getChannel(closure_0));
  const obj5 = require("canChannelUseSoundboard");
  const canChannelUseSoundboard = obj5.useCanChannelUseSoundboard(stateFromStores2);
  const items3 = [MediaEngineStore];
  const obj6 = require("get initialized");
  const stateFromStores3 = obj6.useStateFromStores(items3, () => deaf.isDeaf());
  const tmp5 = ChannelStore;
  if (enabled) {
    enabled = stateFromStores;
  }
  if (enabled) {
    enabled = stateFromStores1;
  }
  if (enabled) {
    enabled = canChannelUseSoundboard;
  }
  if (enabled) {
    enabled = !stateFromStores3;
  }
  const items4 = [tmp5];
  const tmpResult = tmp(504);
  const stateFromStores4 = tmpResult.useStateFromStores(items4, () => ChannelStore.getChannel(closure_0));
  const tmpResult5 = tmp(20449);
  const stageCTAProps = tmpResult5.useStageCTAProps(stateFromStores4);
  const tmpResult6 = tmp(20449);
  const floatingCTAProps = tmpResult6.useFloatingCTAProps(stateFromStores4);
  const tmpResult7 = tmp(9111);
  if (enabled) {
    enabled = tmpResult7.useDerivedStateFromSharedValue(selectedIndex, (hidden) => !hidden.hidden && !hidden.drawerMode);
  }
  if (enabled) {
    enabled = !(null != stageCTAProps || null != floatingCTAProps);
  }
  const items5 = [enabled];
  const memo = react.useMemo(() => {
    let items1;
    const tmp = enabled;
    if (tmp) {
      const items = [enabled(dependencyMap[11]).DismissibleContent.SOUNDBOARD_MOBILE_COACHMARK_NUX];
      items1 = items;
    } else {
      items1 = [];
    }
    return items1;
  }, items5);
  const tmpResult8 = tmp(9913);
  [tmp16, tmp17] = tmpResult8.useSelectedDismissibleContent(memo, { bypassAutoDismiss: true, deduplicateImpressions: true });
  _slicedToArray(tmpResult8.useSelectedDismissibleContent(memo, { bypassAutoDismiss: true, deduplicateImpressions: true }), 2);
  const tmp18 = tmp16 === tmp(5234).DismissibleContent.SOUNDBOARD_MOBILE_COACHMARK_NUX;
  let closure_1 = tmp18;
  const tmp19 = useControlsLockDefault();
  let closure_2 = tmp19;
  const items6 = [tmp18, tmp19];
  const effect = react.useEffect(() => {
    if (closure_1) {
      closure_2.lock();
    } else {
      closure_2.unlock();
    }
  }, items6);
  const items7 = [tmp18, tmp17];
  return items7;
};
