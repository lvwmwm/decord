// Module ID: 10968
// Function ID: 10969
// Name: applicationWidgetSurfaces
// Dependencies: [10969, 10970, 2]
// Exports: hasApplicationWidgetCard, isConjureContent

// Module 10968 (applicationWidgetSurfaces)
import ApplicationWidgetLayoutName from "ApplicationWidgetLayoutName" /* 10969 */;
import ApplicationWidgetConfigSurface from "ApplicationWidgetConfigSurface" /* 10970 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/user_profile/applicationWidgetSurfaces.tsx");

export function isConjureContent(arg0) {
  const tmp3 = arg0 === ApplicationWidgetLayoutName.ApplicationWidgetLayoutName.WIDGET_BOTTOM_CONJURE_GRID || arg0 === ApplicationWidgetLayoutName.ApplicationWidgetLayoutName.WIDGET_BOTTOM_CONJURE_DOUBLE_LINE_LIST || arg0 === ApplicationWidgetLayoutName.ApplicationWidgetLayoutName.WIDGET_BOTTOM_CONJURE_SINGLE_LINE_LIST;
  return tmp3;
}
export function hasApplicationWidgetCard(data) {
  const tmp = null != data[ApplicationWidgetConfigSurface.ApplicationWidgetConfigSurface.WIDGET_TOP] && null != data[ApplicationWidgetConfigSurface.ApplicationWidgetConfigSurface.WIDGET_BOTTOM] || false;
  return tmp;
}
