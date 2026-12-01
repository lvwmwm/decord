// Module ID: 17809
// Function ID: 17810
// Name: isActivityPermanentCustomStatus
// Dependencies: [6016, 2]
// Exports: isActivityPermanentCustomStatus

// Module 17809 (isActivityPermanentCustomStatus)
import ActivityTypes from "ActivityTypes" /* 6016 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/custom_status/utils/isActivityPermanentCustomStatus.tsx");

export function isActivityPermanentCustomStatus(type) {
  let tmp = type.type === ActivityTypes.ActivityTypes.CUSTOM_STATUS;
  if (tmp) {
    const timestamps = type.timestamps;
    let end;
    if (timestamps != null) {
      end = timestamps.end;
    }
    tmp = null == end;
  }
  return tmp;
}
