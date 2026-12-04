// Module ID: 7804
// Function ID: 7805
// Name: FrameTraceGrantStore
// Dependencies: [504, 572, 2]

// Module 7804 (FrameTraceGrantStore)
import get_initializedDefault from "get initialized" /* 504 */;
import DispatcherDefault from "Dispatcher" /* 572 */;
import size from "module_2" /* 2 */;

const React = null;
const Store = get_initializedDefault.Store;
class FrameTraceGrantStore extends Store {
  getGrant() {
    let grant = null;
    if (null != _null) {
      const _Date = Date;
      grant = null;
      if (_null.expiresAt > Date.now()) {
        grant = _null.grant;
      }
    }
    return grant;
  }
  getExpiresAt() {
    let expiresAt = null;
    if (null != _null) {
      expiresAt = _null.expiresAt;
    }
    return expiresAt;
  }
}
const prototype = FrameTraceGrantStore.prototype;
const obj = {
  FRAME_TRACE_GRANT_FETCH_SUCCESS: function handleFetchSuccess(grant) {
    let c0 = { grant: grant.grant, expiresAt: grant.expiresAt };
  },
  LOGOUT: function handleLogout() {
    if (null == c0) {
      return false;
    } else {
      c0 = null;
    }
  }
};
const frameTraceGrantStore = new FrameTraceGrantStore(DispatcherDefault, obj);
const result = size.fileFinishedImporting("modules/frames/timing/FrameTraceGrantStore.tsx");

export default frameTraceGrantStore;
