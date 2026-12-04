// Module ID: 8959
// Function ID: 8960
// Name: ICYMIAnalyticsItemId
// Dependencies: [8942, 8951, 2]
// Exports: getDehydratedAnalyticsItemId, getListAnalyticsItemId

// Module 8959 (ICYMIAnalyticsItemId)
import ICYMITypes from "ICYMITypes" /* 8942 */;
import size from "module_2" /* 2 */;

let tmp;
const parseWaterwheelsCard = tmp(8951);
const result = size.fileFinishedImporting("modules/icymi/ICYMIAnalyticsItemId.tsx");

export function getDehydratedAnalyticsItemId(type) {
  let id;
  if (type.type !== ICYMITypes.ICYMIItemTypes.DISCOVER_ITEM) {
    return type.id;
  } else {
    const data = type.data;
    let item;
    if (data != null) {
      item = data.item;
    }
    if (null != item) {
      if (typeof item === "object") {
        if ("id" in item) {
          if ("type" in item) {
            ({ id, type } = item);
            let tmp5 = null;
            if (typeof id === "string") {
              tmp5 = null;
              if (typeof type === "string") {
                tmp5 = null;
                const tmpResult = parseWaterwheelsCard;
                if (tmpResult.isTypedWaterwheelsId(id, type)) {
                  tmp5 = id;
                }
              }
            }
            return tmp5;
          }
        }
      }
    }
    return null;
  }
}
export function getListAnalyticsItemId(data) {
  let id;
  if ("waterwheelsItem" === data.data.kind) {
    id = data.data.card.id;
  } else {
    id = data.id;
  }
  return id;
}
