// Module ID: 11559
// Function ID: 11560
// Name: conjureContextualComposerSurface
// Dependencies: [5553, 2]
// Exports: getConjureContextualComposerSurfaceForProject

// Module 11559 (conjureContextualComposerSurface)
import ConjureProjectTypes from "ConjureProjectTypes" /* 5553 */;
import size from "module_2" /* 2 */;

let set;

function defaultConjureContextualComposerSurface(introGuildId) {
  let str = "personal";
  if (null != introGuildId) {
    str = "server";
  }
  return str;
}
function mapSupportedSurface(arg0, arg1, arg2) {
  if (ConjureProjectTypes.ConjureSupportedSurface.PROFILE_WIDGET === arg0) {
    return "profile_widget";
  } else {
    if (ConjureProjectTypes.ConjureSupportedSurface.APP_CHANNEL !== arg0) {
      if (ConjureProjectTypes.ConjureSupportedSurface.ACTIVITY !== arg0) {
        if (ConjureProjectTypes.ConjureSupportedSurface.BOT !== arg0) {
          if (ConjureProjectTypes.ConjureSupportedSurface.APPLICATION_COMMANDS !== arg0) {
            if (ConjureProjectTypes.ConjureSupportedSurface.VOICE_CHANNEL === arg0) {
              return "voice_channel";
            } else if (ConjureProjectTypes.ConjureSupportedSurface.OVERLAY === arg0) {
              return "overlay";
            } else if (ConjureProjectTypes.ConjureSupportedSurface.AUTOMOD === arg0) {
              return "automod";
            } else {
              return null;
            }
          }
        }
        return "bot";
      }
    }
    let str6 = "app";
    if (null == arg1) {
      str6 = "app";
      if ("user" === arg2) {
        str6 = "personal";
      }
    }
    return str6;
  }
}
let closure_2 = ["app", "voice_channel", "profile_widget", "overlay", "automod", "bot", "personal"];
const result = size.fileFinishedImporting("modules/conjure/contextual_composer/conjureContextualComposerSurface.tsx");

export { defaultConjureContextualComposerSurface };
export function getConjureContextualComposerSurfaceForProject(project, currentGuildId) {
  let supported_surfaces1;
  let supported_surfaces;
  if (project != null) {
    supported_surfaces = project.supported_surfaces;
  }
  if (null != supported_surfaces) {
    if (project.supported_surfaces.length > 0) {
      supported_surfaces1 = project.supported_surfaces;
    }
    const _Set = Set;
    const self = this;
    const self2 = this;
    set = new Set();
    const tmp5 = supported_surfaces1[Symbol.iterator]();
    while (tmp5 !== undefined) {
      let install_scope;
      let tmp9 = mapSupportedSurface;
      if (project != null) {
        install_scope = project.install_scope;
      }
      let tmp9Result = tmp9(tmp7, currentGuildId, install_scope);
      if (null != tmp9Result) {
        let addResult = set.add(tmp12);
      }
      continue;
    }
    for (const item10038 of closure_2) {
      if (set.has(item10038)) {
        obj2.return();
        return item10038;
      }
    }
    return defaultConjureContextualComposerSurface(currentGuildId);
  }
  supported_surfaces1 = undefined;
  if (project != null) {
    supported_surfaces1 = project.preview_supported_surfaces;
  }
  if (supported_surfaces1 == null) {
    supported_surfaces1 = [];
  }
}
