// Module ID: 7068
// Function ID: 7069
// Name: dropHandlers
// Dependencies: [7047, 7021, 7053, 7049]
// Exports: dropHandlers

// Module 7068 (dropHandlers)
import handlerIDToTag from "handlerIDToTag" /* 7021 */;
import react_nativeDefault from "react-native" /* 7047 */;
import selectProperties from "selectProperties" /* 7049 */;
import MountRegistry2 from "MountRegistry" /* 7053 */;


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
