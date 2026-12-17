// Module ID: 7159
// Function ID: 7160
// Name: dropHandlers
// Dependencies: [7138, 7112, 7144, 7140]
// Exports: dropHandlers

// Module 7159 (dropHandlers)
import handlerIDToTag from "handlerIDToTag" /* 7112 */;
import react_nativeDefault from "react-native" /* 7138 */;
import selectProperties from "selectProperties" /* 7140 */;
import MountRegistry2 from "MountRegistry" /* 7144 */;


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
