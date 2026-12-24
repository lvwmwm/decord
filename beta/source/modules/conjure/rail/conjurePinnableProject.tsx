// Module ID: 11176
// Function ID: 11177
// Name: conjurePinnableProject
// Dependencies: [5551, 2]
// Exports: canPinConjureProjectToRail

// Module 11176 (conjurePinnableProject)
import ConjureProjectTypes from "ConjureProjectTypes" /* 5551 */;
import size from "module_2" /* 2 */;

const items = [ConjureProjectTypes.ConjureSupportedSurface.APP_CHANNEL, ConjureProjectTypes.ConjureSupportedSurface.VOICE_CHANNEL, ConjureProjectTypes.ConjureSupportedSurface.ACTIVITY];
const set = new Set(items);
const result = size.fileFinishedImporting("modules/conjure/rail/conjurePinnableProject.tsx");

export function canPinConjureProjectToRail(project, arg1) {
  const f102552 = (item) => set.has(item);
  let tmp = null != project && "user" === project.install_scope;
  if (tmp) {
    const obj = ConjureProjectTypes;
    tmp = !obj.isExternalAppProject(project);
  }
  if (tmp) {
    let tmp4 = arg1;
    if (null == arg1) {
      const supported_surfaces = project.supported_surfaces;
      let tmp5 = null != supported_surfaces && supported_surfaces.some(f102552);
      if (!tmp5) {
        const preview_supported_surfaces = project.preview_supported_surfaces;
        tmp5 = null != preview_supported_surfaces && preview_supported_surfaces.some(f102552);
        null != preview_supported_surfaces && preview_supported_surfaces.some(f102552);
      }
      tmp4 = tmp5;
    }
    tmp = tmp4;
  }
  return tmp;
}
