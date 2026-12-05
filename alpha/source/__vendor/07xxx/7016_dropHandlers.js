// Module ID: 7016
// Function ID: 7017
// Name: dropHandlers
// Dependencies: [6995, 6969, 7001, 6997]
// Exports: dropHandlers

// Module 7016 (dropHandlers)
import handlerIDToTag from "handlerIDToTag" /* 6969 */;
import react_nativeDefault from "react-native" /* 6995 */;
import selectProperties from "selectProperties" /* 6997 */;
import MountRegistry2 from "MountRegistry" /* 7001 */;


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
