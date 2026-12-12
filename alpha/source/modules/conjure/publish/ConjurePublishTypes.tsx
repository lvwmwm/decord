// Module ID: 10836
// Function ID: 10837
// Name: ConjurePublishTypes
// Dependencies: [2]
// Exports: conjureProjectHasBuild, isConjureLive, isConjurePublishAdding

// Module 10836 (ConjurePublishTypes)
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/publish/ConjurePublishTypes.tsx");

export function isConjureLive(publishState) {
  return "live_outdated" === publishState || "live_current" === publishState || "live_auto_synced" === publishState;
}
export function isConjurePublishAdding(publishStatus, publishAdds) {
  let tmp = publishAdds;
  if (publishAdds == null) {
    let tmp3 = null != publishStatus;
    if (tmp3) {
      const publishState = publishStatus.publishState;
      tmp3 = !("live_outdated" === publishState || "live_current" === publishState || "live_auto_synced" === publishState);
      const tmp4 = "live_outdated" === publishState || "live_current" === publishState || "live_auto_synced" === publishState;
    }
    tmp = tmp3;
  }
  return tmp;
}
export function conjureProjectHasBuild(preview_supported_surfaces, publishState) {
  let tmp2;
  if (null != publishState) {
    tmp2 = "nothing_built" !== publishState;
  } else {
    const prop = preview_supported_surfaces.preview_supported_surfaces;
    let num;
    if (prop != null) {
      num = prop.length;
    }
    if (num == null) {
      num = 0;
    }
    tmp2 = num > 0;
    if (!tmp2) {
      const supported_surfaces = preview_supported_surfaces.supported_surfaces;
      let num3;
      if (supported_surfaces != null) {
        num3 = supported_surfaces.length;
      }
      if (num3 == null) {
        num3 = 0;
      }
      tmp2 = num3 > 0;
    }
  }
  return tmp2;
}
export const CONJURE_PUBLISH_PROGRESS_STAGES = ["preparing", "approval", "approved_by_grant", "setup", "build", "deploy", "discord", "activating"];
