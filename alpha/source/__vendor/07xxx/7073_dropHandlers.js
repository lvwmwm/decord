// Module ID: 7073
// Function ID: 7074
// Name: dropHandlers
// Dependencies: [7052, 7026, 7058, 7054]
// Exports: dropHandlers

// Module 7073 (dropHandlers)
import handlerIDToTag from "handlerIDToTag" /* 7026 */;
import react_nativeDefault from "react-native" /* 7052 */;
import selectProperties from "selectProperties" /* 7054 */;
import MountRegistry2 from "MountRegistry" /* 7058 */;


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
