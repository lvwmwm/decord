// Module ID: 7141
// Function ID: 7142
// Name: dropHandlers
// Dependencies: [7120, 7094, 7126, 7122]
// Exports: dropHandlers

// Module 7141 (dropHandlers)
import handlerIDToTag from "handlerIDToTag" /* 7094 */;
import react_nativeDefault from "react-native" /* 7120 */;
import selectProperties from "selectProperties" /* 7122 */;
import MountRegistry2 from "MountRegistry" /* 7126 */;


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
