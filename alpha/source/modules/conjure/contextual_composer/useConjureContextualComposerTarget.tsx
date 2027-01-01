// Module ID: 11370
// Function ID: 11371
// Name: useConjureContextualComposerTarget
// Dependencies: [32, 19, 11371, 11357, 11372, 2]
// Exports: default

// Module 11370 (useConjureContextualComposerTarget)
import conjureTarget from "conjureTarget" /* 11357 */;
import useConjureProjects from "useConjureProjects" /* 11371 */;
import conjureCreateForm from "conjureCreateForm" /* 11372 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/contextual_composer/useConjureContextualComposerTarget.tsx");

export default function useConjureContextualComposerTarget(surface, ConjureProjectServerChange) {
  let closure_129_1;
  let tmp6;
  const tmp = "profile_widget" === surface.surface || "personal" === surface.surface;
  let obj = useConjureProjects;
  const conjureEligibleGuilds = obj.useConjureEligibleGuilds(ConjureProjectServerChange);
  let str2 = surface.guildId;
  surface = surface.surface;
  if (str2 == null) {
    str2 = "";
  }
  const combined = "" + surface + ":" + str2;
  [tmp6, closure_129_1] = react.useState(null);
  let key;
  _slicedToArray(react.useState(null), 2);
  const obj2 = react;
  if (tmp6 != null) {
    key = tmp6.key;
  }
  let target = null;
  if (key === combined) {
    target = tmp6.target;
  }
  const items = [combined];
  const callback = obj2.useCallback((target) => {
    const obj = { key: combined, target };
    closure_1_1(obj);
  }, items);
  if (tmp) {
    const obj3 = { target: conjureTarget.CONJURE_TARGET_USER, guilds: [], canChangeTarget: false, effectiveGuildId: null, setTarget: callback };
    return obj3;
  } else {
    let guildId;
    if (null != surface.guildId) {
      const tmp2Result = conjureCreateForm;
      if (tmp2Result.isConjureEligibleGuild(conjureEligibleGuilds, surface.guildId)) {
        guildId = surface.guildId;
      }
      let tmp11 = guildId;
      if (null != target) {
        if (target === conjureTarget.CONJURE_TARGET_USER) {
          tmp11 = target;
        } else {
          tmp11 = guildId;
          conjureCreateForm;
        }
      }
      let tmp12 = null;
      if (null != tmp11) {
        tmp12 = null;
        if (tmp11 !== conjureTarget.CONJURE_TARGET_USER) {
          tmp12 = tmp11;
        }
      }
      return { target: tmp11, guilds: conjureEligibleGuilds, canChangeTarget: conjureEligibleGuilds.length > 0, effectiveGuildId: tmp12, setTarget: callback };
    }
    if ("overlay" === surface.surface) {
      guildId = tmp2(11357).CONJURE_TARGET_USER;
    } else {
      guildId = null;
    }
  }
};
