// Module ID: 20417
// Function ID: 20418
// Name: PollsInteractionManager
// Dependencies: [11817, 7614, 2]

// Module 20417 (PollsInteractionManager)
import PollsInteractionStore from "PollsInteractionStore" /* 11817 */;
import AutomaticLifecycleManager from "AutomaticLifecycleManager" /* 7614 */;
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
