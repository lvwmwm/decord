// Module ID: 19213
// Function ID: 19214
// Name: conjurePlanExperienceSurfaces
// Dependencies: [1113, 4338, 5371, 18902, 19214, 2]
// Exports: conjurePlanDesignExperienceId, conjurePlanExperiencePlacement

// Module 19213 (conjurePlanExperienceSurfaces)
import intl2 from "intl" /* 1113 */;
import _modDef4338 from "module_4338" /* 4338 */;
import ConjureProjectTypes from "ConjureProjectTypes" /* 5371 */;
import conjurePlanDesign from "conjurePlanDesign" /* 19214 */;
import size from "module_2" /* 2 */;

let result = size.fileFinishedImporting("modules/conjure/plan/conjurePlanExperienceSurfaces.tsx");

export function conjurePlanExperiencePlacement(proposal, experience) {
  let surfaces;
  let surfaces2;
  if ("frame" !== experience.kind) {
    return null;
  } else {
    const intl = intl2.intl;
    let closure_0 = intl.string(_modDef4338["6/3tGY"]);
    let items = [];
    const surfaces3 = experience.surfaces;
    const tmp6 = importDefault;
    if (surfaces3.includes(ConjureProjectTypes.ConjureSupportedSurface.APP_CHANNEL)) {
      let app_channels;
      let app_channel_names = proposal.app_channel_names;
      if (app_channel_names == null) {
        app_channel_names = [];
      }
      if (null != experience.app_channels) {
        if (experience.app_channels.length > 0) {
          app_channels = experience.app_channels;
        }
        items = app_channels.map((description) => {
          let str2;
          const name = description.name;
          if (description.description != null) {
            str2 = str.trim();
          }
          if (str2 == null) {
            str2 = "";
          }
          const obj = { name, description: str2 };
          if ("" === str2) {
            str2 = closure_0;
          }
          return obj;
        });
      }
      if (app_channel_names.length > 0) {
        app_channels = app_channel_names.map((name) => ({ name }));
      } else {
        let obj = { name: tmp6(18902)(experience.name) };
        app_channels = [obj];
      }
    }
    const obj2 = { channels: items, launchableAnywhere: surfaces.includes(ConjureProjectTypes.ConjureSupportedSurface.ACTIVITY), usableInVoice: surfaces2.includes(ConjureProjectTypes.ConjureSupportedSurface.VOICE_CHANNEL) };
    surfaces = experience.surfaces;
    surfaces2 = experience.surfaces;
    return obj2;
  }
}
export function conjurePlanDesignExperienceId(experiences) {
  const obj = conjurePlanDesign;
  const result = obj.conjurePlanDesignSurface(experiences);
  let tmp2 = null;
  if (null != result) {
    experiences = experiences.experiences;
    let id;
    if (experiences != null) {
      const found = experiences.find((surfaces) => {
        surfaces = surfaces.surfaces;
        return surfaces.includes(result);
      });
      if (found != null) {
        id = found.id;
      }
    }
    if (id == null) {
      id = null;
    }
    tmp2 = id;
  }
  return tmp2;
}
