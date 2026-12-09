// Module ID: 20369
// Function ID: 20370
// Name: PollsInteractionManager
// Dependencies: [11779, 7580, 2]

// Module 20369 (PollsInteractionManager)
import PollsInteractionStore from "PollsInteractionStore" /* 11779 */;
import AutomaticLifecycleManager from "AutomaticLifecycleManager" /* 7580 */;
import size from "module_2" /* 2 */;

const clearAllPollState = PollsInteractionStore.clearAllPollState;
class PollsInteractionManager extends AutomaticLifecycleManager {
  constructor() {
    const applyArgumentsResult = HermesBuiltin.applyArguments(this, new.target);
    applyArgumentsResult.actions = {
      LOGOUT() {
        return clearAllPollState();
      }
    };
    return applyArgumentsResult;
  }
}
const pollsInteractionManager = new PollsInteractionManager();
const result = size.fileFinishedImporting("modules/polls/PollsInteractionManager.tsx");

export default pollsInteractionManager;
