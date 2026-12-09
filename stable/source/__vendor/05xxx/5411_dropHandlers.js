// Module ID: 5411
// Function ID: 5412
// Name: dropHandlers
// Dependencies: [5390, 5364, 5396, 5392]
// Exports: dropHandlers

// Module 5411 (dropHandlers)
import handlerIDToTag from "handlerIDToTag" /* 5364 */;
import react_nativeDefault from "react-native" /* 5390 */;
import selectProperties from "selectProperties" /* 5392 */;
import MountRegistry2 from "MountRegistry" /* 5396 */;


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
