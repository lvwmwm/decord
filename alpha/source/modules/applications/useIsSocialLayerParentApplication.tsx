// Module ID: 8077
// Function ID: 8078
// Name: useIsSocialLayerParentApplication
// Dependencies: [19, 1071, 8078, 2]
// Exports: default, getIsSocialLayerParentApplication

// Module 8077 (useIsSocialLayerParentApplication)
import Constants from "Constants" /* 1071 */;
import ApplicationFlagUtils from "ApplicationFlagUtils" /* 8078 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const ApplicationFlags = Constants.ApplicationFlags;
const result = size.fileFinishedImporting("modules/applications/useIsSocialLayerParentApplication.tsx");

export default function useIsSocialLayerParentApplication(arg0) {
  let closure_0 = arg0;
  const items = [arg0];
  return react.useMemo(() => {
    const obj = ApplicationFlagUtils;
    return obj.hasApplicationFlag(closure_0, ApplicationFlags.PARENT);
  }, items);
};
export function getIsSocialLayerParentApplication(application) {
  const obj = ApplicationFlagUtils;
  return obj.hasApplicationFlag(application, ApplicationFlags.PARENT);
}
