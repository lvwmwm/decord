// Module ID: 7041
// Function ID: 7042
// Name: dropHandlers
// Dependencies: [7020, 6994, 7026, 7022]
// Exports: dropHandlers

// Module 7041 (dropHandlers)
import handlerIDToTag from "handlerIDToTag" /* 6994 */;
import react_nativeDefault from "react-native" /* 7020 */;
import selectProperties from "selectProperties" /* 7022 */;
import MountRegistry2 from "MountRegistry" /* 7026 */;


export function dropHandlers(attachedGestures) {
  attachedGestures = attachedGestures.attachedGestures;
  for (const item10006 of attachedGestures) {
    let obj = react_nativeDefault;
    let dropGestureHandlerResult = obj.dropGestureHandler(item10006.handlerTag);
    let obj2 = handlerIDToTag;
    let unregisterHandlerResult = obj2.unregisterHandler(item10006.handlerTag, item10006.config.testId);
    let MountRegistry = MountRegistry2.MountRegistry;
    let gestureWillUnmountResult = MountRegistry.gestureWillUnmount(item10006);
    continue;
  }
  const obj3 = selectProperties;
  const result = obj3.scheduleFlushOperations();
}
