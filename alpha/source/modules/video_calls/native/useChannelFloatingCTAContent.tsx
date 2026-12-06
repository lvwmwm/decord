// Module ID: 19852
// Function ID: 19853
// Name: useChannelFloatingCTAContent
// Dependencies: [19, 2136, 5396, 563, 14351, 18631, 5019, 2]
// Exports: default

// Module 19852 (useChannelFloatingCTAContent)
import dismissible_content from "dismissible_content" /* 5019 */;
import react from "react" /* 19 */;
import MediaEngineStore from "MediaEngineStore" /* 2136 */;
import RTCConnectionStore from "RTCConnectionStore" /* 5396 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, importDefault;

const result = size.fileFinishedImporting("modules/video_calls/native/useChannelFloatingCTAContent.tsx");

export default function useChannelFloatingCTAContent(arg0) {
  let anyLocalVideoAutoDisabled;
  let closure_0;
  let closure_1;
  let stateFromStores;
  _require = arg0;
  let tmp = _require;
  let tmp2 = stateFromStores;
  let items = [RTCConnectionStore];
  const obj = require("useStateFromStores");
  stateFromStores = obj.useStateFromStores(items, () => {
    const tmp2 = null != closure_0 && RTCConnectionStore.getChannelId() === tmp;
    return tmp2;
  });
  const tmp4 = require("useGameConsoleAccounts")();
  importDefault = tmp4;
  const obj2 = require("SoundboardMobileNUXExperiment");
  if (stateFromStores) {
    stateFromStores = !obj2.useSoundboardMobileNUXConfig({ location: "useChannelFloatingCTAContent" }).enabled;
  }
  const items1 = [MediaEngineStore];
  const tmpResult = tmp(tmp2[3]);
  const stateFromStores1 = tmpResult.useStateFromStores(items1, () => anyLocalVideoAutoDisabled.isAnyLocalVideoAutoDisabled());
  const items2 = [stateFromStores1, tmp4, stateFromStores];
  return stateFromStores1.useMemo(() => {
    const items = [];
    const tmp = stateFromStores1;
    if (tmp) {
      items.push(dismissible_content.DismissibleContent.VOICE_PANEL_BAD_CONNECTION_CTA);
    }
    const tmp5 = stateFromStores;
    if (tmp5) {
      items.push(dismissible_content.DismissibleContent.SOUNDBOARD_MOBILE_FLOATING_CTA);
    }
    if (closure_1.some((twoWayLink) => twoWayLink.twoWayLink)) {
      items.push(dismissible_content.DismissibleContent.DONUT_MOBILE_NUX);
    }
    return items;
  }, items2);
};
