// Module ID: 7237
// Function ID: 7238
// Name: dropHandlers
// Dependencies: [7216, 7190, 7222, 7218]
// Exports: dropHandlers

// Module 7237 (dropHandlers)
import handlerIDToTag from "handlerIDToTag" /* 7190 */;
import react_nativeDefault from "react-native" /* 7216 */;
import selectProperties from "selectProperties" /* 7218 */;
import MountRegistry2 from "MountRegistry" /* 7222 */;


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
