// Module ID: 19036
// Function ID: 19037
// Name: useConjureProjectLeave
// Dependencies: [19, 10797, 5365, 2]
// Exports: default

// Module 19036 (useConjureProjectLeave)
import RootNavigationRef from "RootNavigationRef" /* 5365 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;

const result = size.fileFinishedImporting("modules/conjure/builder/native/useConjureProjectLeave.tsx");

export default function useConjureProjectLeave(onBack) {
  let isShowing;
  ({ home: require, isShowing } = onBack);
  onBack = onBack.onBack;
  const onClose = onBack.onClose;
  const projectId = onBack.projectId;
  const ref = onBack.useRef(false);
  const ref2 = onBack.useRef({ isShowing, onBack });
  const layoutEffect = onBack.useLayoutEffect(() => {
    const obj = { isShowing, onBack };
    ref2.current = obj;
  });
  const callback = onBack.useCallback(() => {
    let current = ref.current;
    const tmp = ref;
    if (current) {
      const current2 = ref2.current;
      current = current2.isShowing();
    }
    if (current) {
      tmp.current = false;
      const current3 = ref2.current;
      current3.onBack();
    }
  }, []);
  let obj = require("conjureProjectLeaveRequests");
  const conjureProjectLeaveRequests = obj.useConjureProjectLeaveRequests(projectId, (type) => {
    if ("moved" === type.type) {
      ref.current = type.guildId !== require;
      callback();
    } else if (isShowing()) {
      onClose();
    }
  });
  const items = [callback];
  const effect = onBack.useEffect(() => {
    let obj = RootNavigationRef;
    let rootNavigationRef = obj.getRootNavigationRef();
    if (rootNavigationRef != null) {
      rootNavigationRef.addListener("state", callback);
    }
    return () => {
      const obj = require("RootNavigationRef");
      const rootNavigationRef = obj.getRootNavigationRef();
      if (rootNavigationRef != null) {
        rootNavigationRef.removeListener("state", callback);
      }
    };
  }, items);
};
