// Module ID: 19050
// Function ID: 19051
// Name: conjurePendingViewPlacement
// Dependencies: [2]
// Exports: conjurePendingViewPlacementDiffers

// Module 19050 (conjurePendingViewPlacement)
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/views/conjurePendingViewPlacement.tsx");

export function conjurePendingViewPlacementDiffers(views, pending, arg2) {
  let obj = arg2;
  if (arg2 === undefined) {
    obj = {};
  }
  let flag = obj.personal;
  if (flag === undefined) {
    flag = false;
  }
  let tmp = null != views && null != pending;
  if (tmp) {
    let tmp2 = pending.activity !== views.mounts.activity;
    if (!tmp2) {
      tmp2 = !flag && pending.voiceChannel !== views.mounts.voiceChannel;
    }
    tmp = tmp2;
  }
  return tmp;
}
