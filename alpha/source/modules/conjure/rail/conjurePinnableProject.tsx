// Module ID: 11181
// Function ID: 11182
// Name: conjurePinnableProject
// Dependencies: [5553, 2]
// Exports: canPinConjureProjectToRail

// Module 11181 (conjurePinnableProject)
import ConjureProjectTypes from "ConjureProjectTypes" /* 5553 */;
import size from "module_2" /* 2 */;

const items = [ConjureProjectTypes.ConjureSupportedSurface.APP_CHANNEL, ConjureProjectTypes.ConjureSupportedSurface.VOICE_CHANNEL, ConjureProjectTypes.ConjureSupportedSurface.ACTIVITY];
const set = new Set(items);
const result = size.fileFinishedImporting("modules/conjure/rail/conjurePinnableProject.tsx");

export function canPinConjureProjectToRail(project, arg1) {
  const f102702 = (item) => set.has(item);
  let tmp = null != project && "user" === project.install_scope;
  if (tmp) {
    const obj = ConjureProjectTypes;
    tmp = !obj.isExternalAppProject(project);
  }
  if (tmp) {
    let tmp4 = arg1;
    if (null == arg1) {
      const supported_surfaces = project.supported_surfaces;
      let tmp5 = null != supported_surfaces && supported_surfaces.some(f102702);
      if (!tmp5) {
        const preview_supported_surfaces = project.preview_supported_surfaces;
        tmp5 = null != preview_supported_surfaces && preview_supported_surfaces.some(f102702);
        null != preview_supported_surfaces && preview_supported_surfaces.some(f102702);
      }
      tmp4 = tmp5;
    }
    tmp = tmp4;
  }
  return tmp;
}
