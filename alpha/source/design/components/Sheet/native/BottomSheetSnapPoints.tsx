// Module ID: 7820
// Function ID: 7821
// Name: BottomSheetSnapPoints
// Dependencies: [2]
// Exports: getContentSizeSnapPoints, getRotationResyncIndex, getScrollableSnapPoints, getStartHeightContentMaxHeight, isRotationResyncEnabled, resolveDroppedStartHeight, shouldRecordRotationRestingIndex

// Module 7820 (BottomSheetSnapPoints)
import size from "module_2" /* 2 */;

let tmp2;
let items = [{ code: "(function shouldRecordRotationRestingIndex_BottomSheetSnapPointsTsx1({snapPointCount:snapPointCount,hasRestingIndex:hasRestingIndex}){return snapPointCount>1||!hasRestingIndex;})" }];
[tmp2] = items;
function shouldRecordRotationRestingIndex(snapPointCount) {
  return snapPointCount.snapPointCount > 1 || !snapPointCount.hasRestingIndex;
}
shouldRecordRotationRestingIndex.__workletHash = 8419350611645;
shouldRecordRotationRestingIndex.__initData = tmp2;
const result = size.fileFinishedImporting("design/components/Sheet/native/BottomSheetSnapPoints.tsx");

export function resolveDroppedStartHeight(droppedStartHeight) {
  let contentHeight;
  let startHeight;
  let tmp2;
  ({ contentHeight, startHeight } = droppedStartHeight);
  if (droppedStartHeight.droppedStartHeight === startHeight) {
    tmp2 = startHeight;
  } else {
    tmp2 = null;
    if (null != contentHeight) {
      tmp2 = null;
    }
  }
  return tmp2;
}
export function getContentSizeSnapPoints(startHeight) {
  startHeight = startHeight.startHeight;
  if (!startHeight.forceFullHeight) {
    let items;
    if (startHeight.droppedStartHeight !== startHeight) {
      items = [startHeight];
    }
    return items;
  }
  items = [];
}
export function getScrollableSnapPoints(isScreenReaderEnabled) {
  let maxHeight;
  let startHeight;
  ({ startHeight, maxHeight } = isScreenReaderEnabled);
  if (!isScreenReaderEnabled.isScreenReaderEnabled) {
    if (!isScreenReaderEnabled.startExpanded) {
      if (!isScreenReaderEnabled.hasEverExpanded) {
        let items;
        if (startHeight < maxHeight) {
          items = [startHeight, maxHeight];
        }
        return items;
      }
    }
  }
  const items1 = [maxHeight];
  items = items1;
}
export function getRotationResyncIndex(arg0) {
  let settledIndex;
  let snapPointCount;
  ({ settledIndex, snapPointCount } = arg0);
  if (settledIndex >= 0) {
    if (snapPointCount > 0) {
      const diff = snapPointCount - 1;
      let bound = diff;
      if (!tmp) {
        const _Math = Math;
        bound = Math.min(settledIndex, diff);
      }
      return bound;
    }
  }
  return null;
}
export function isRotationResyncEnabled(isAndroid) {
  let keepsStartHeightAfterExpanding;
  let resyncOnRotation;
  ({ resyncOnRotation, keepsStartHeightAfterExpanding } = isAndroid);
  if (resyncOnRotation) {
    resyncOnRotation = isAndroid.isAndroid;
  }
  if (!resyncOnRotation) {
    resyncOnRotation = keepsStartHeightAfterExpanding;
  }
  return resyncOnRotation;
}
export { shouldRecordRotationRestingIndex };
export const START_SNAP_POINT_INDEX_THRESHOLD = 0.01;
export function getStartHeightContentMaxHeight(fullHeight) {
  fullHeight = fullHeight.fullHeight;
  if (fullHeight.hasStartSnapPoint) {
    if (fullHeight.isAtStartSnapPoint) {
      const _Math = Math;
      const bound = Math.max(tmp - tmp2, 0);
      let bound1 = bound;
      if (null != fullHeight) {
        const _Math2 = Math;
        bound1 = Math.min(bound, fullHeight);
      }
      return bound1;
    }
  }
  return fullHeight;
}
