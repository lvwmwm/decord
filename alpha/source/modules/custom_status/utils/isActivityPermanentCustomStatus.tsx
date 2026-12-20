// Module ID: 18678
// Function ID: 18679
// Name: isActivityPermanentCustomStatus
// Dependencies: [5689, 2]
// Exports: isActivityPermanentCustomStatus

// Module 18678 (isActivityPermanentCustomStatus)
import ActivityTypes from "ActivityTypes" /* 5689 */;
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
