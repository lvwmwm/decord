// Module ID: 18022
// Function ID: 18023
// Name: getChannelAppLaunchTarget
// Dependencies: [4950, 5033, 6995, 1071, 6891, 6907, 5742, 2]
// Exports: default

// Module 18022 (getChannelAppLaunchTarget)
import getURLForApplicationDefault from "getURLForApplication" /* 5742 */;
import AgeGateUtils from "AgeGateUtils" /* 6891 */;
import ChannelStore from "ChannelStore" /* 4950 */;
import PermissionStore from "PermissionStore" /* 5033 */;
import FramesConstants from "FramesConstants" /* 6995 */;
import Constants from "Constants" /* 1071 */;
import size from "module_2" /* 2 */;

let hasOwnProperty;
let metroImportAll;
let metroImportDefault;
let metroRequire;
({ getFrameSurfaceForChannel: hasOwnProperty, makeFrameId: metroRequire } = FramesConstants);
({ ChannelTypes: metroImportDefault, Permissions: metroImportAll } = Constants);
const result = size.fileFinishedImporting("modules/frames/getChannelAppLaunchTarget.tsx");

export default function getChannelAppLaunchTarget(arg0) {
  const channel = ChannelStore.getChannel(arg0);
  if (null == channel) {
    return null;
  } else if (channel.type !== metroImportDefault.GUILD_APP) {
    return null;
  } else {
    const application_id = channel.application_id;
    const tmp13 = hasOwnProperty(channel);
    let tmp2 = null;
    if (null != application_id) {
      tmp2 = null;
      if (null != tmp13) {
        let tmp5 = null;
        if (PermissionStore.can(metroImportAll.VIEW_CHANNEL, channel)) {
          let tmp8 = null;
          const obj = AgeGateUtils;
          const tmp6 = require;
          if (!obj.isChannelContentGated(channel)) {
            tmp8 = null;
            const tmp6Result = tmp6(6907);
            if (!tmp6Result.isChannelSpoilerGated(channel)) {
              tmp8 = null;
              if (null != getURLForApplicationDefault(application_id)) {
                tmp8 = { frameId: metroRequire(application_id, tmp13), applicationId: application_id, surface: tmp13 };
                const obj2 = { frameId: metroRequire(application_id, tmp13), applicationId: application_id, surface: tmp13 };
              }
            }
          }
          tmp5 = tmp8;
        }
        tmp2 = tmp5;
      }
    }
    return tmp2;
  }
};
