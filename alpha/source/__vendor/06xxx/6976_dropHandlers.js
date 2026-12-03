// Module ID: 6976
// Function ID: 6977
// Name: dropHandlers
// Dependencies: [6955, 6929, 6961, 6957]
// Exports: dropHandlers

// Module 6976 (dropHandlers)
import handlerIDToTag from "handlerIDToTag" /* 6929 */;
import react_nativeDefault from "react-native" /* 6955 */;
import selectProperties from "selectProperties" /* 6957 */;
import MountRegistry2 from "MountRegistry" /* 6961 */;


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
