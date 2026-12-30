// Module ID: 11156
// Function ID: 11157
// Name: conjurePendingViewPlacement
// Dependencies: [2]
// Exports: conjurePendingViewPlacementDiffers

// Module 11156 (conjurePendingViewPlacement)
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/views/conjurePendingViewPlacement.tsx");

export function conjurePendingViewPlacementDiffers(views, pendingPlacement, arg2) {
  let obj = arg2;
  if (arg2 === undefined) {
    obj = {};
  }
  let flag = obj.personal;
  if (flag === undefined) {
    flag = false;
  }
  let tmp = null != views && null != pendingPlacement;
  if (tmp) {
    let tmp2 = pendingPlacement.activity !== views.mounts.activity;
    if (!tmp2) {
      tmp2 = !flag && pendingPlacement.voiceChannel !== views.mounts.voiceChannel;
    }
    tmp = tmp2;
  }
  return tmp;
}
