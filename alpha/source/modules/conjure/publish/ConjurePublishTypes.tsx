// Module ID: 11044
// Function ID: 11045
// Name: ConjurePublishTypes
// Dependencies: [2]
// Exports: conjureProjectHasBuild, isConjureLive, isConjurePublishAdding, resolveFallbackConjurePublishStatus

// Module 11044 (ConjurePublishTypes)
import size from "module_2" /* 2 */;

function inferConjurePublishStatus(supported_surfaces, preview_ready) {
  let preview_app_channels;
  if (null != supported_surfaces) {
    preview_ready = undefined;
    if (preview_ready != null) {
      preview_ready = preview_ready.preview_ready;
    }
    if (false !== preview_ready) {
      let tmp5;
      supported_surfaces = supported_surfaces.supported_surfaces;
      let num;
      if (supported_surfaces != null) {
        num = supported_surfaces.length;
      }
      if (num == null) {
        num = 0;
      }
      const prop = supported_surfaces.preview_supported_surfaces;
      let num3;
      if (prop != null) {
        num3 = prop.length;
      }
      if (num3 == null) {
        num3 = 0;
      }
      let tmp3 = num3 > 0;
      if (!tmp3) {
        let preview_ready1;
        if (preview_ready != null) {
          preview_ready1 = preview_ready.preview_ready;
        }
        tmp3 = true === preview_ready1;
      }
      if (num > 0) {
        let str = "not_live";
        if (num > 0) {
          str = "live_current";
        }
        const obj = { publishState: str, surface: null, previewAppChannels: preview_app_channels };
        preview_app_channels = undefined;
        if (preview_ready != null) {
          preview_app_channels = preview_ready.preview_app_channels;
        }
        if (preview_app_channels == null) {
          preview_app_channels = [];
        }
        tmp5 = obj;
      } else {
        tmp5 = null;
      }
      return tmp5;
    }
  }
  return null;
}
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
export { inferConjurePublishStatus };
export function resolveFallbackConjurePublishStatus(liveStatus, cachedStatus, project, integrationStatus) {
  if (null != liveStatus) {
    return liveStatus;
  } else {
    let tmp6;
    const tmp5 = inferConjurePublishStatus(project, integrationStatus);
    if (null == cachedStatus) {
      tmp6 = tmp5;
    } else {
      tmp6 = cachedStatus;
      if ("nothing_built" === cachedStatus.publishState) {
        tmp6 = cachedStatus;
      }
    }
    return tmp6;
  }
}
export const CONJURE_PUBLISH_PROGRESS_STAGES = ["preparing", "approval", "approved_by_grant", "setup", "build", "deploy", "discord", "activating"];
