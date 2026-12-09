// Module ID: 7019
// Function ID: 7020
// Name: dropHandlers
// Dependencies: [6998, 6972, 7004, 7000]
// Exports: dropHandlers

// Module 7019 (dropHandlers)
import handlerIDToTag from "handlerIDToTag" /* 6972 */;
import react_nativeDefault from "react-native" /* 6998 */;
import selectProperties from "selectProperties" /* 7000 */;
import MountRegistry2 from "MountRegistry" /* 7004 */;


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
