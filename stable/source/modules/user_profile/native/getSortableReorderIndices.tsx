// Module ID: 14915
// Function ID: 14916
// Name: getSortableReorderIndices
// Dependencies: [2]
// Exports: getSortableReorderIndices

// Module 14915 (getSortableReorderIndices)
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/user_profile/native/getSortableReorderIndices.tsx");

export function getSortableReorderIndices(gameIds, canceled) {
  let id;
  let targetId;
  let targetPosition;
  ({ id, targetId, targetPosition } = canceled);
  if (!canceled.canceled) {
    if (null != id) {
      if (null != targetId) {
        if ("before" !== targetPosition) {
          if ("after" !== targetPosition) {
            return null;
          }
        }
        const index = gameIds.indexOf(id);
        const index1 = gameIds.indexOf(targetId);
        if (-1 !== index) {
          if (-1 !== index1) {
            let sum = index1;
            if ("before" !== targetPosition) {
              sum = index1 + 1;
            }
            let diff = sum;
            if (sum > index) {
              diff = sum - 1;
            }
            let tmp7 = null;
            if (diff !== index) {
              tmp7 = { dragIndex: index, dropIndex: diff };
              const obj = { dragIndex: index, dropIndex: diff };
            }
            return tmp7;
          }
        }
        return null;
      }
    }
  }
  return null;
}
