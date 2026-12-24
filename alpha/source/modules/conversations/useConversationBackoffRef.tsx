// Module ID: 12504
// Function ID: 12505
// Name: useConversationBackoffRef
// Dependencies: [19, 5971, 559, 572, 2]
// Exports: useConversationBackoffRef

// Module 12504 (useConversationBackoffRef)
import BackoffDefault from "Backoff" /* 559 */;
import DispatcherDefault from "Dispatcher" /* 572 */;
import react from "react" /* 19 */;
import ConversationConstants from "ConversationConstants" /* 5971 */;
import size from "module_2" /* 2 */;

let c3;
let closure_4;
({ FETCH_BACKOFF_MAX_MS: c3, FETCH_BACKOFF_MIN_MS: closure_4 } = ConversationConstants);
const result = size.fileFinishedImporting("modules/conversations/useConversationBackoffRef.tsx");

export function useConversationBackoffRef(items) {
  if (items === undefined) {
    items = [];
  }
  let ref;
  const useRef = react.useRef;
  const tmp = new ref(559)(closure_4, closure_3);
  ref = useRef(tmp);
  const effect = react.useEffect(() => {
    function reset() {
      const current = reset.current;
      current.succeed();
      reset.current = new ref(dependencyMap[2])(closure_2_4, closure_2_3);
      new ref(dependencyMap[2])(closure_2_4, closure_2_3);
    }
    let obj = ref(dependencyMap[3]);
    const subscription = obj.subscribe("CONNECTION_OPEN", reset);
    let obj2 = ref(dependencyMap[3]);
    const subscription1 = obj2.subscribe("LOGOUT", reset);
    return () => {
      const obj = DispatcherDefault;
      obj.unsubscribe("CONNECTION_OPEN", reset);
      const obj2 = DispatcherDefault;
      obj2.unsubscribe("LOGOUT", reset);
      const current = ref.current;
      current.succeed();
      ref.current = new BackoffDefault(React3, _false);
      new BackoffDefault(React3, _false);
    };
  }, items);
  return ref;
}
