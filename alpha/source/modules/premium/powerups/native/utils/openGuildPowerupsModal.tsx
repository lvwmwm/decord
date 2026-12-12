// Module ID: 13505
// Function ID: 13506
// Name: openGuildPowerupsModal
// Dependencies: [5415, 5809, 13506, 2125, 2]
// Exports: default

// Module 13505 (openGuildPowerupsModal)
import asyncRequire from "asyncRequire" /* 2125 */;
import NavigationRouteUtils from "NavigationRouteUtils" /* 5415 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5809 */;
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
  const tmp13 = asyncRequire(13506, dependencyMap.paths);
  const merged1 = Object.assign(merged);
  pushLazy(tmp13, obj2, tmp3, navigationParams);
};
