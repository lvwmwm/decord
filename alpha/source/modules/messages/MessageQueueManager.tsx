// Module ID: 20244
// Function ID: 20245
// Name: MessageQueueManager
// Dependencies: [7563, 6511, 2]

// Module 20244 (MessageQueueManager)
import MessageQueueDefault from "MessageQueue" /* 6511 */;
import AutomaticLifecycleManager from "AutomaticLifecycleManager" /* 7563 */;
import size from "module_2" /* 2 */;

class MessageQueueManager extends AutomaticLifecycleManager {
  constructor() {
    const applyArgumentsResult = HermesBuiltin.applyArguments(this, new.target);
    applyArgumentsResult.actions = { LOGOUT: applyArgumentsResult.handleLogout };
    return applyArgumentsResult;
  }
  handleLogout() {
    const obj = MessageQueueDefault;
    obj.clear();
  }
}
const prototype = MessageQueueManager.prototype;
const messageQueueManager = new MessageQueueManager();
const result = size.fileFinishedImporting("modules/messages/MessageQueueManager.tsx");

export default messageQueueManager;
