// Module ID: 7020
// Function ID: 7021
// Name: dropHandlers
// Dependencies: [6999, 6973, 7005, 7001]
// Exports: dropHandlers

// Module 7020 (dropHandlers)
import handlerIDToTag from "handlerIDToTag" /* 6973 */;
import react_nativeDefault from "react-native" /* 6999 */;
import selectProperties from "selectProperties" /* 7001 */;
import MountRegistry2 from "MountRegistry" /* 7005 */;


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
