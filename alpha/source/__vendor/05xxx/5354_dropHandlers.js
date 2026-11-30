// Module ID: 5354
// Function ID: 5355
// Name: dropHandlers
// Dependencies: [5333, 5307, 5339, 5335]
// Exports: dropHandlers

// Module 5354 (dropHandlers)
import handlerIDToTag from "handlerIDToTag" /* 5307 */;
import react_nativeDefault from "react-native" /* 5333 */;
import selectProperties from "selectProperties" /* 5335 */;
import MountRegistry2 from "MountRegistry" /* 5339 */;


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
