// Module ID: 12363
// Function ID: 12364
// Name: conjureSharedProjectSurfaces
// Dependencies: [5553, 4499, 1114, 2]
// Exports: conjureSharedProjectPrimaryType, conjureSharedProjectTypeLabel, conjureSharedProjectTypes

// Module 12363 (conjureSharedProjectSurfaces)
import intl2 from "intl" /* 1114 */;
import _modDef4499 from "module_4499" /* 4499 */;
import ConjureProjectTypes from "ConjureProjectTypes" /* 5553 */;
import size from "module_2" /* 2 */;

let set;

const f105574 = (item) => closure_1_2[item];
let closure_2 = { [ConjureProjectTypes.ConjureSupportedSurface.APP_CHANNEL]: "app", [ConjureProjectTypes.ConjureSupportedSurface.VOICE_CHANNEL]: "app", [ConjureProjectTypes.ConjureSupportedSurface.ACTIVITY]: "app", [ConjureProjectTypes.ConjureSupportedSurface.OVERLAY]: "overlay", [ConjureProjectTypes.ConjureSupportedSurface.PROFILE_WIDGET]: "profile_widget", [ConjureProjectTypes.ConjureSupportedSurface.BOT]: "bot", [ConjureProjectTypes.ConjureSupportedSurface.APPLICATION_COMMANDS]: "bot", [ConjureProjectTypes.ConjureSupportedSurface.AUTOMOD]: "automod" };
let closure_3 = ["app", "overlay", "profile_widget", "bot", "automod"];
let closure_4 = ["app", "bot", "profile_widget", "overlay", "automod"];
const obj = { app: _modDef4499.BM4Ymz, overlay: _modDef4499["0mGHfU"], profile_widget: _modDef4499.Jipr29, bot: _modDef4499.EbvC13, automod: _modDef4499.tiMvei };
const result = size.fileFinishedImporting("modules/conjure/share/conjureSharedProjectSurfaces.tsx");

export function conjureSharedProjectTypes(items) {
  set = new Set(items.map(f105574));
  return closure_3.filter((item) => set.has(item));
}
export function conjureSharedProjectPrimaryType(supported_surfaces) {
  set = new Set(supported_surfaces.map(f105574));
  let first = closure_4.filter((item) => set.has(item))[0];
  if (first == null) {
    first = null;
  }
  return first;
}
export function conjureSharedProjectTypeLabel(primaryType) {
  const intl = intl2.intl;
  return intl.string(obj[primaryType]);
}
