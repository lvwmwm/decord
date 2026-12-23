// Module ID: 19541
// Function ID: 19542
// Name: conjurePendingViewPlacement
// Dependencies: [2]
// Exports: conjurePendingViewPlacementDiffers

// Module 19541 (conjurePendingViewPlacement)
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/views/conjurePendingViewPlacement.tsx");

export function conjurePendingViewPlacementDiffers(views1, pending, arg2) {
  let obj = arg2;
  if (arg2 === undefined) {
    obj = {};
  }
  let flag = obj.personal;
  if (flag === undefined) {
    flag = false;
  }
  let tmp = null != views1 && null != pending;
  if (tmp) {
    let tmp2 = pending.activity !== views1.mounts.activity;
    if (!tmp2) {
      tmp2 = !flag && pending.voiceChannel !== views1.mounts.voiceChannel;
    }
    tmp = tmp2;
  }
  return tmp;
}
