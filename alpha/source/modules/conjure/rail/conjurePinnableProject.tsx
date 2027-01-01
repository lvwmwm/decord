// Module ID: 11052
// Function ID: 11053
// Name: conjurePinnableProject
// Dependencies: [5553, 8012, 2]
// Exports: canPinConjureProjectToRail, projectHasBotSurface, projectHasFrameSurface, projectHasOverlaySurface, projectHasProfileWidgetSurface, resolvePinnedAppLandingMode, resolvePinnedProjectLandingMode

// Module 11052 (conjurePinnableProject)
import ConjureProjectTypes from "ConjureProjectTypes" /* 5553 */;
import conjurePreviewTargets from "conjurePreviewTargets" /* 8012 */;
import size from "module_2" /* 2 */;

const f102469 = (item) => set.has(item);
const items = [ConjureProjectTypes.ConjureSupportedSurface.APP_CHANNEL, ConjureProjectTypes.ConjureSupportedSurface.VOICE_CHANNEL, ConjureProjectTypes.ConjureSupportedSurface.ACTIVITY];
const set = new Set(items);
const items1 = [ConjureProjectTypes.ConjureSupportedSurface.BOT, ConjureProjectTypes.ConjureSupportedSurface.APPLICATION_COMMANDS];
new Set(items1);
const result = size.fileFinishedImporting("modules/conjure/rail/conjurePinnableProject.tsx");

export function projectHasFrameSurface(supported_surfaces) {
  let tmp2 = null != supported_surfaces;
  if (tmp2) {
    supported_surfaces = supported_surfaces.supported_surfaces;
    let closure_0 = tmp;
    let tmp3 = null != supported_surfaces && supported_surfaces.some(f102469);
    if (!tmp3) {
      const preview_supported_surfaces = supported_surfaces.preview_supported_surfaces;
      closure_0 = tmp;
      tmp3 = null != preview_supported_surfaces && preview_supported_surfaces.some(f102469);
      null != preview_supported_surfaces && preview_supported_surfaces.some(f102469);
    }
    tmp2 = tmp3;
  }
  return tmp2;
}
export function projectHasBotSurface(project) {
  let tmp2 = null != project;
  if (tmp2) {
    const supported_surfaces = project.supported_surfaces;
    let closure_0 = tmp;
    let tmp3 = null != supported_surfaces && supported_surfaces.some(f102469);
    if (!tmp3) {
      const preview_supported_surfaces = project.preview_supported_surfaces;
      closure_0 = tmp;
      tmp3 = null != preview_supported_surfaces && preview_supported_surfaces.some(f102469);
      null != preview_supported_surfaces && preview_supported_surfaces.some(f102469);
    }
    tmp2 = tmp3;
  }
  return tmp2;
}
export function projectHasProfileWidgetSurface(project) {
  let tmp = null != project;
  if (tmp) {
    const supported_surfaces = project.supported_surfaces;
    let hasItem;
    if (supported_surfaces != null) {
      hasItem = supported_surfaces.includes(ConjureProjectTypes.ConjureSupportedSurface.PROFILE_WIDGET);
    }
    let tmp5 = true === hasItem;
    if (!tmp5) {
      const preview_supported_surfaces = project.preview_supported_surfaces;
      let hasItem1;
      if (preview_supported_surfaces != null) {
        hasItem1 = preview_supported_surfaces.includes(ConjureProjectTypes.ConjureSupportedSurface.PROFILE_WIDGET);
      }
      tmp5 = true === hasItem1;
    }
    tmp = tmp5;
  }
  return tmp;
}
export function projectHasOverlaySurface(supported_surfaces) {
  let tmp = null != supported_surfaces;
  if (tmp) {
    supported_surfaces = supported_surfaces.supported_surfaces;
    let hasItem;
    if (supported_surfaces != null) {
      hasItem = supported_surfaces.includes(ConjureProjectTypes.ConjureSupportedSurface.OVERLAY);
    }
    let tmp5 = true === hasItem;
    if (!tmp5) {
      const preview_supported_surfaces = supported_surfaces.preview_supported_surfaces;
      let hasItem1;
      if (preview_supported_surfaces != null) {
        hasItem1 = preview_supported_surfaces.includes(ConjureProjectTypes.ConjureSupportedSurface.OVERLAY);
      }
      tmp5 = true === hasItem1;
    }
    tmp = tmp5;
  }
  return tmp;
}
export function canPinConjureProjectToRail(project, arg1) {
  let tmp = null != project && "user" === project.install_scope;
  if (tmp) {
    const obj = ConjureProjectTypes;
    tmp = !obj.isExternalAppProject(project);
  }
  if (tmp) {
    let tmp4 = arg1;
    if (null == arg1) {
      let tmp7 = null != project;
      if (tmp7) {
        const supported_surfaces = project.supported_surfaces;
        let closure_0 = tmp12;
        let tmp5 = null != supported_surfaces && supported_surfaces.some(f102469);
        if (!tmp5) {
          const preview_supported_surfaces = project.preview_supported_surfaces;
          closure_0 = tmp12;
          tmp5 = null != preview_supported_surfaces && preview_supported_surfaces.some(f102469);
          null != preview_supported_surfaces && preview_supported_surfaces.some(f102469);
        }
        tmp7 = tmp5;
      }
      if (!tmp7) {
        let tmp9 = null != project;
        if (tmp9) {
          const supported_surfaces2 = project.supported_surfaces;
          closure_0 = tmp8;
          let tmp10 = null != supported_surfaces2 && supported_surfaces2.some(f102469);
          if (!tmp10) {
            const preview_supported_surfaces2 = project.preview_supported_surfaces;
            closure_0 = tmp8;
            tmp10 = null != preview_supported_surfaces2 && preview_supported_surfaces2.some(f102469);
            null != preview_supported_surfaces2 && preview_supported_surfaces2.some(f102469);
          }
          tmp9 = tmp10;
        }
        tmp7 = tmp9;
      }
      tmp4 = tmp7;
    }
    tmp = tmp4;
  }
  return tmp;
}
export function resolvePinnedAppLandingMode(found, order) {
  const obj = conjurePreviewTargets;
  const orderPreviewTargetsResult = obj.orderPreviewTargets(found, order);
  found = orderPreviewTargetsResult.find((mode) => "frame" === mode.mode || "bot" === mode.mode);
  let mode;
  if (found != null) {
    mode = found.mode;
  }
  let str = "frame";
  if ("bot" === mode) {
    str = "bot";
  }
  return str;
}
export function resolvePinnedProjectLandingMode(project, arr) {
  let tmp2 = null != project;
  if (tmp2) {
    const supported_surfaces = project.supported_surfaces;
    let closure_0 = tmp;
    let tmp3 = null != supported_surfaces && supported_surfaces.some(f102469);
    if (!tmp3) {
      const preview_supported_surfaces = project.preview_supported_surfaces;
      closure_0 = tmp;
      tmp3 = null != preview_supported_surfaces && preview_supported_surfaces.some(f102469);
      null != preview_supported_surfaces && preview_supported_surfaces.some(f102469);
    }
    tmp2 = tmp3;
  }
  let tmp6 = null != project;
  if (tmp6) {
    const supported_surfaces2 = project.supported_surfaces;
    closure_0 = tmp5;
    let tmp7 = null != supported_surfaces2 && supported_surfaces2.some(f102469);
    if (!tmp7) {
      const preview_supported_surfaces2 = project.preview_supported_surfaces;
      closure_0 = tmp5;
      tmp7 = null != preview_supported_surfaces2 && preview_supported_surfaces2.some(f102469);
      null != preview_supported_surfaces2 && preview_supported_surfaces2.some(f102469);
    }
    tmp6 = tmp7;
  }
  if (!tmp2) {
    if (tmp6) {
      return "bot";
    }
  }
  if (tmp2) {
    if (!tmp6) {
      return "frame";
    }
  }
  if (null != arr) {
    if (arr.length > 0) {
      const index = arr.indexOf("bot");
      arr.findIndex((item) => item.startsWith("frame-"));
      if (-1 !== index) {
        return "bot";
      }
    }
  }
  return "frame";
}
