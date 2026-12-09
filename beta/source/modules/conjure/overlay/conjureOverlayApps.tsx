// Module ID: 15526
// Function ID: 15527
// Name: conjureOverlayApps
// Dependencies: [5371, 2]
// Exports: isConjureOverlayApp, isConjureServerOverlayApp

// Module 15526 (conjureOverlayApps)
import ConjureProjectTypes from "ConjureProjectTypes" /* 5371 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/overlay/conjureOverlayApps.tsx");

export function isConjureOverlayApp(install_scope) {
  let tmp = "user" === install_scope.install_scope;
  if (tmp) {
    const supported_surfaces = install_scope.supported_surfaces;
    let hasItem;
    if (supported_surfaces != null) {
      hasItem = supported_surfaces.includes(ConjureProjectTypes.ConjureSupportedSurface.OVERLAY);
    }
    tmp = true === hasItem;
  }
  if (tmp) {
    tmp = null != install_scope.overlay_widget;
  }
  return tmp;
}
export function isConjureServerOverlayApp(install_scope) {
  let tmp = "guild" === install_scope.install_scope && null != install_scope.guild_id;
  if (tmp) {
    const supported_surfaces = install_scope.supported_surfaces;
    let hasItem;
    if (supported_surfaces != null) {
      hasItem = supported_surfaces.includes(ConjureProjectTypes.ConjureSupportedSurface.OVERLAY);
    }
    tmp = true === hasItem;
  }
  if (tmp) {
    tmp = null != install_scope.overlay_widget;
  }
  return tmp;
}
