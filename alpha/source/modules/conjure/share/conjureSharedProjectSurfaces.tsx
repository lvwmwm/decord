// Module ID: 11774
// Function ID: 11775
// Name: conjureSharedProjectSurfaces
// Dependencies: [5371, 4338, 1113, 2]
// Exports: conjureSharedProjectPrimaryType, conjureSharedProjectTypeLabel, conjureSharedProjectTypes

// Module 11774 (conjureSharedProjectSurfaces)
import intl2 from "intl" /* 1113 */;
import _modDef4338 from "module_4338" /* 4338 */;
import ConjureProjectTypes from "ConjureProjectTypes" /* 5371 */;
import size from "module_2" /* 2 */;

let set;

const f101800 = (item) => closure_1_2[item];
let closure_2 = { [ConjureProjectTypes.ConjureSupportedSurface.APP_CHANNEL]: "app", [ConjureProjectTypes.ConjureSupportedSurface.VOICE_CHANNEL]: "app", [ConjureProjectTypes.ConjureSupportedSurface.ACTIVITY]: "app", [ConjureProjectTypes.ConjureSupportedSurface.OVERLAY]: "overlay", [ConjureProjectTypes.ConjureSupportedSurface.PROFILE_WIDGET]: "profile_widget", [ConjureProjectTypes.ConjureSupportedSurface.BOT]: "bot", [ConjureProjectTypes.ConjureSupportedSurface.APPLICATION_COMMANDS]: "bot", [ConjureProjectTypes.ConjureSupportedSurface.AUTOMOD]: "automod" };
let closure_3 = ["app", "overlay", "profile_widget", "bot", "automod"];
let closure_4 = ["app", "bot", "profile_widget", "overlay", "automod"];
const obj = { app: _modDef4338.BM4Ymz, overlay: _modDef4338["0mGHfU"], profile_widget: _modDef4338.Jipr29, bot: _modDef4338.EbvC13, automod: _modDef4338.tiMvei };
const result = size.fileFinishedImporting("modules/conjure/share/conjureSharedProjectSurfaces.tsx");

export function conjureSharedProjectTypes(supported_surfaces) {
  set = new Set(supported_surfaces.map(f101800));
  return closure_3.filter((item) => set.has(item));
}
export function conjureSharedProjectPrimaryType(arr) {
  set = new Set(arr.map(f101800));
  let first = closure_4.filter((item) => set.has(item))[0];
  if (first == null) {
    first = null;
  }
  return first;
}
export function conjureSharedProjectTypeLabel(type) {
  const intl = intl2.intl;
  return intl.string(obj[type]);
}
