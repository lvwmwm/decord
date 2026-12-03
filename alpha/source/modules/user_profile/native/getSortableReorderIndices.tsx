// Module ID: 14733
// Function ID: 14734
// Name: getSortableReorderIndices
// Dependencies: [2]
// Exports: getSortableReorderIndices

// Module 14733 (getSortableReorderIndices)
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/user_profile/native/getSortableReorderIndices.tsx");

export function getSortableReorderIndices(memo, canceled) {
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
        const index = memo.indexOf(id);
        const index1 = memo.indexOf(targetId);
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
