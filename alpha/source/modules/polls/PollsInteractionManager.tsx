// Module ID: 20675
// Function ID: 20676
// Name: PollsInteractionManager
// Dependencies: [11933, 7705, 2]

// Module 20675 (PollsInteractionManager)
import PollsInteractionStore from "PollsInteractionStore" /* 11933 */;
import AutomaticLifecycleManager from "AutomaticLifecycleManager" /* 7705 */;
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
