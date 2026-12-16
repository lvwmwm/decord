// Module ID: 20253
// Function ID: 20254
// Name: useChannelFloatingCTAContent
// Dependencies: [19, 2138, 5515, 563, 14598, 18983, 5146, 2]
// Exports: default

// Module 20253 (useChannelFloatingCTAContent)
import dismissible_content from "dismissible_content" /* 5146 */;
import react from "react" /* 19 */;
import MediaEngineStore from "MediaEngineStore" /* 2138 */;
import RTCConnectionStore from "RTCConnectionStore" /* 5515 */;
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
