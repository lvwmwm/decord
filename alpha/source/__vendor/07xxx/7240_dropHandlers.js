// Module ID: 7240
// Function ID: 7241
// Name: dropHandlers
// Dependencies: [7219, 7193, 7225, 7221]
// Exports: dropHandlers

// Module 7240 (dropHandlers)
import handlerIDToTag from "handlerIDToTag" /* 7193 */;
import react_nativeDefault from "react-native" /* 7219 */;
import selectProperties from "selectProperties" /* 7221 */;
import MountRegistry2 from "MountRegistry" /* 7225 */;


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
