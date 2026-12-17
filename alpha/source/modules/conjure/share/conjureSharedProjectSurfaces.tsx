// Module ID: 12014
// Function ID: 12015
// Name: conjureSharedProjectSurfaces
// Dependencies: [5496, 4454, 1114, 2]
// Exports: conjureSharedProjectPrimaryType, conjureSharedProjectTypeLabel, conjureSharedProjectTypes

// Module 12014 (conjureSharedProjectSurfaces)
import intl2 from "intl" /* 1114 */;
import _modDef4454 from "module_4454" /* 4454 */;
import ConjureProjectTypes from "ConjureProjectTypes" /* 5496 */;
import size from "module_2" /* 2 */;

let set;

const f103724 = (item) => closure_1_2[item];
let closure_2 = { [ConjureProjectTypes.ConjureSupportedSurface.APP_CHANNEL]: "app", [ConjureProjectTypes.ConjureSupportedSurface.VOICE_CHANNEL]: "app", [ConjureProjectTypes.ConjureSupportedSurface.ACTIVITY]: "app", [ConjureProjectTypes.ConjureSupportedSurface.OVERLAY]: "overlay", [ConjureProjectTypes.ConjureSupportedSurface.PROFILE_WIDGET]: "profile_widget", [ConjureProjectTypes.ConjureSupportedSurface.BOT]: "bot", [ConjureProjectTypes.ConjureSupportedSurface.APPLICATION_COMMANDS]: "bot", [ConjureProjectTypes.ConjureSupportedSurface.AUTOMOD]: "automod" };
let closure_3 = ["app", "overlay", "profile_widget", "bot", "automod"];
let closure_4 = ["app", "bot", "profile_widget", "overlay", "automod"];
const obj = { app: _modDef4454.BM4Ymz, overlay: _modDef4454["0mGHfU"], profile_widget: _modDef4454.Jipr29, bot: _modDef4454.EbvC13, automod: _modDef4454.tiMvei };
const result = size.fileFinishedImporting("modules/conjure/share/conjureSharedProjectSurfaces.tsx");

export function conjureSharedProjectTypes(supported_surfaces) {
  set = new Set(supported_surfaces.map(f103724));
  return closure_3.filter((item) => set.has(item));
}
export function conjureSharedProjectPrimaryType(arr) {
  set = new Set(arr.map(f103724));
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
