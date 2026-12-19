// Module ID: 10966
// Function ID: 10967
// Name: conjurePreviewModes
// Dependencies: [7901, 5454, 10967, 10968, 10970, 2]
// Exports: previewBotInstallBlocksMode, previewCapabilitiesFromSurfaces, previewModeAvailability, profileSurfaceAvailability, profileWidgetState, requiresPermissionReview, resolvePreviewMode, showsFramePreview

// Module 10966 (conjurePreviewModes)
import conjurePreviewFrameSurfaces from "conjurePreviewFrameSurfaces" /* 7901 */;
import applicationWidgetSurfaces from "applicationWidgetSurfaces" /* 10968 */;
import ApplicationWidgetConfigSurface from "ApplicationWidgetConfigSurface" /* 10970 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

let obj = {
  frame(hasFrame) {
    return hasFrame.hasFrame;
  },
  widget(dependencyMap) {
    return dependencyMap.hasProfileWidget;
  },
  overlay(hasOverlay) {
    return true === hasOverlay.hasOverlay;
  },
  bot(hasBotDm) {
    return true === hasBotDm.hasBotDm;
  }
};
let result = size.fileFinishedImporting("modules/conjure/preview/conjurePreviewModes.tsx");

export function previewCapabilitiesFromSurfaces(previewSupportedSurfaces, arg1) {
  let botDmResolvable;
  let legacy;
  let obj2;
  let widgetResolvable;
  ({ legacy, widgetResolvable, botDmResolvable } = arg1);
  let tmp = legacy;
  if (null != previewSupportedSurfaces) {
    tmp = legacy;
    if (0 !== previewSupportedSurfaces.length) {
      obj = { hasFrame: obj2.declaresPreviewFrame(previewSupportedSurfaces), hasProfileWidget: widgetResolvable, hasBotDm: botDmResolvable };
      obj2 = conjurePreviewFrameSurfaces;
      if (widgetResolvable) {
        widgetResolvable = previewSupportedSurfaces.includes(tmp3(5454).ConjureSupportedSurface.PROFILE_WIDGET);
      }
      if (botDmResolvable) {
        const hasItem = previewSupportedSurfaces.includes(tmp3(5454).ConjureSupportedSurface.BOT) || previewSupportedSurfaces.includes(tmp3(5454).ConjureSupportedSurface.APPLICATION_COMMANDS);
        botDmResolvable = hasItem;
      }
      tmp = obj;
    }
  }
  return tmp;
}
export function previewModeAvailability(installScope) {
  let first;
  let str;
  _require = installScope;
  const prop = require("ConjurePreviewMode").CONJURE_PREVIEW_MODE_ORDER;
  const found = prop.filter((item) => obj[item](installScope));
  obj = { modes: found, defaultMode: first, showModeSwitch: found.length > 1, profileState: str };
  first = found[0];
  if (first == null) {
    first = null;
  }
  installScope = installScope.installScope;
  if ("user" !== installScope) {
    let str4 = "available";
    if ("guild" === installScope) {
      str4 = "available";
      if (true === tmp3) {
        str4 = "unavailable-not-authorized";
      }
    }
    str = str4;
  } else {
    str = "unavailable-authorization-revoked";
  }
  return obj;
}
export function profileWidgetState(installScope) {
  let str;
  installScope = installScope.installScope;
  if ("user" !== installScope) {
    let str4 = "available";
    if ("guild" === installScope) {
      str4 = "available";
      if (true === tmp2) {
        str4 = "unavailable-not-authorized";
      }
    }
    str = str4;
  } else {
    str = "unavailable-authorization-revoked";
  }
  return str;
}
export function resolvePreviewMode(arg0, result2) {
  let defaultMode = arg0;
  if (null == arg0) {
    defaultMode = result2.defaultMode;
  } else {
    const modes = result2.modes;
  }
  return defaultMode;
}
export function showsFramePreview(modes, arg1) {
  let hasItem = "frame" === arg1;
  if (hasItem) {
    modes = modes.modes;
    hasItem = modes.includes("frame");
  }
  if (!hasItem) {
    hasItem = 0 === modes.modes.length;
  }
  return hasItem;
}
export function profileSurfaceAvailability(surfaces) {
  obj = surfaces;
  if (surfaces === undefined) {
    obj = {};
  }
  const obj2 = applicationWidgetSurfaces;
  let result = obj2.hasApplicationWidgetCard(obj);
  const tmp2 = null != obj[ApplicationWidgetConfigSurface.ApplicationWidgetConfigSurface.MINI_PROFILE];
  const obj3 = { hasMainCard: result, hasPopoutCard: tmp2, hasAny: result };
  if (!result) {
    result = tmp2;
  }
  return obj3;
}
export function requiresPermissionReview(arg0) {
  let botPermissionsChanged;
  let installScope;
  let integrationInstalled;
  let previewReady;
  ({ previewReady, integrationInstalled } = arg0);
  let tmp = !previewReady;
  ({ installScope, botPermissionsChanged } = arg0);
  if (previewReady) {
    tmp = null == integrationInstalled;
  }
  let tmp3 = !tmp;
  if (tmp3) {
    let tmp4 = botPermissionsChanged;
    if (!tmp4) {
      tmp4 = "user" !== installScope && !integrationInstalled;
    }
    tmp3 = tmp4;
  }
  return tmp3;
}
export function previewBotInstallBlocksMode(activeMode, arg1) {
  let botPermissionsChanged;
  let installScope;
  let integrationInstalled;
  let previewReady;
  let tmp = "bot" === activeMode;
  if (tmp) {
    obj = { botPermissionsChanged: false };
    const merged = Object.assign(arg1);
    ({ previewReady, integrationInstalled } = obj);
    let tmp5 = !previewReady;
    ({ installScope, botPermissionsChanged } = obj);
    if (previewReady) {
      tmp5 = null == integrationInstalled;
    }
    let tmp7 = !tmp5;
    if (tmp7) {
      let tmp8 = botPermissionsChanged;
      if (!tmp8) {
        tmp8 = "user" !== installScope && !integrationInstalled;
      }
      tmp7 = tmp8;
    }
    tmp = tmp7;
  }
  return tmp;
}
