// Module ID: 7034
// Function ID: 7035
// Name: dropHandlers
// Dependencies: [7013, 6987, 7019, 7015]
// Exports: dropHandlers

// Module 7034 (dropHandlers)
import handlerIDToTag from "handlerIDToTag" /* 6987 */;
import react_nativeDefault from "react-native" /* 7013 */;
import selectProperties from "selectProperties" /* 7015 */;
import MountRegistry2 from "MountRegistry" /* 7019 */;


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
