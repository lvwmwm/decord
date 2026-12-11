// Module ID: 13472
// Function ID: 13473
// Name: openGuildPowerupsModal
// Dependencies: [5413, 5806, 13473, 2125, 2]
// Exports: default

// Module 13472 (openGuildPowerupsModal)
import asyncRequire from "asyncRequire" /* 2125 */;
import NavigationRouteUtils from "NavigationRouteUtils" /* 5413 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5806 */;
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
  const tmp13 = asyncRequire(13473, dependencyMap.paths);
  const merged1 = Object.assign(merged);
  pushLazy(tmp13, obj2, tmp3, navigationParams);
};
