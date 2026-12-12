// Module ID: 7074
// Function ID: 7075
// Name: dropHandlers
// Dependencies: [7053, 7027, 7059, 7055]
// Exports: dropHandlers

// Module 7074 (dropHandlers)
import handlerIDToTag from "handlerIDToTag" /* 7027 */;
import react_nativeDefault from "react-native" /* 7053 */;
import selectProperties from "selectProperties" /* 7055 */;
import MountRegistry2 from "MountRegistry" /* 7059 */;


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
