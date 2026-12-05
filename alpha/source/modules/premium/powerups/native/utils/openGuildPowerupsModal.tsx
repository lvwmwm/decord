// Module ID: 13351
// Function ID: 13352
// Name: openGuildPowerupsModal
// Dependencies: [5362, 5754, 13352, 2124, 2]
// Exports: default

// Module 13351 (openGuildPowerupsModal)
import asyncRequire from "asyncRequire" /* 2124 */;
import NavigationRouteUtils from "NavigationRouteUtils" /* 5362 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5754 */;
import size from "module_2" /* 2 */;

let combined;

const guild_powerups_modal_key = "guild_powerups_modal_key";
let c5 = 0;
const result = size.fileFinishedImporting("modules/premium/powerups/native/utils/openGuildPowerupsModal.tsx");

export default function openGuildPowerupsModal(navigationParams) {
  navigationParams = navigationParams.navigationParams;
  const merged = Object.assign(navigationParams, Object.assign({ navigationParams: 0 }));
  let tmp3 = guild_powerups_modal_key;
  if (null != merged.autoOpenPerkId) {
    if (null != combined) {
      NavigationRouteUtils;
    }
    const sum = c5 + 1;
    c5 = sum;
    const _HermesInternal = HermesInternal;
    combined = "" + tmp2 + "_auto_open_" + sum;
    tmp3 = combined;
  }
  const pushLazy = ModalActionCreatorsDefault.pushLazy;
  ModalActionCreatorsDefault;
  const obj2 = { modalKey: tmp3 };
  const tmp13 = asyncRequire(13352, dependencyMap.paths);
  const merged1 = Object.assign(merged);
  pushLazy(tmp13, obj2, tmp3, navigationParams);
};
