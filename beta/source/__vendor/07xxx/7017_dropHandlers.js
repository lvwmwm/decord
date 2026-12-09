// Module ID: 7017
// Function ID: 7018
// Name: dropHandlers
// Dependencies: [6996, 6970, 7002, 6998]
// Exports: dropHandlers

// Module 7017 (dropHandlers)
import handlerIDToTag from "handlerIDToTag" /* 6970 */;
import react_nativeDefault from "react-native" /* 6996 */;
import selectProperties from "selectProperties" /* 6998 */;
import MountRegistry2 from "MountRegistry" /* 7002 */;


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
