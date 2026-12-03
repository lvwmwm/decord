// Module ID: 20355
// Function ID: 20356
// Name: MessageQueueManager
// Dependencies: [7522, 6472, 2]

// Module 20355 (MessageQueueManager)
import MessageQueueDefault from "MessageQueue" /* 6472 */;
import AutomaticLifecycleManager from "AutomaticLifecycleManager" /* 7522 */;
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
