// Module ID: 8990
// Function ID: 8991
// Name: DiscoverRequestState
// Dependencies: [2]
// Exports: reduceDiscoverSnapshot

// Module 8990 (DiscoverRequestState)
import size from "module_2" /* 2 */;

class DiscoverRequestGuard {
  constructor() {
    return Object.assign({ session: 0, commit: 0, gate: 0, gateEnabled: null });
  }
  observeGate(waterwheelsDiscoverEnabled) {
    const self = this;
    self.gateEnabled = waterwheelsDiscoverEnabled;
    if (true === this.gateEnabled && !waterwheelsDiscoverEnabled) {
      self.gate = self.gate + 1;
    }
    return true === this.gateEnabled && !waterwheelsDiscoverEnabled;
  }
  resetSession() {
    this.session = this.session + 1;
    this.commit = this.commit + 1;
  }
  commitPicker() {
    this.commit = this.commit + 1;
  }
  capture(id, authSessionIdHash) {
    let tmp = id;
    if (id === undefined) {
      tmp = null;
    }
    let tmp2 = authSessionIdHash;
    if (authSessionIdHash === undefined) {
      tmp2 = null;
    }
    return { userId: tmp, authSessionIdHash: tmp2, session: this.session, commit: this.commit, gate: this.gate };
  }
  matches(session) {
    const self = this;
    return session.session === this.session && session.commit === self.commit && session.gate === self.gate;
  }
  canRun(session, waterwheelsDiscoverEnabled) {
    const self = this;
    let tmp = waterwheelsDiscoverEnabled;
    this.observeGate(waterwheelsDiscoverEnabled);
    if (waterwheelsDiscoverEnabled) {
      tmp = session.session === self.session;
    }
    if (tmp) {
      tmp = session.gate === self.gate;
    }
    return tmp;
  }
  canApply(arg0, arg1) {
    const self = this;
    const tmp = this.canRun(arg0, arg1) && self.matches(arg0);
    return tmp;
  }
}
const prototype = DiscoverRequestGuard.prototype;
const EMPTY_DISCOVER_SNAPSHOT = { status: "idle", items: [], hasSnapshot: false, loadId: null };
const prototype2 = DiscoverRequestGuard.prototype;
const result = size.fileFinishedImporting("modules/icymi/DiscoverRequestState.tsx");

export const DISCOVER_SNAPSHOT_MAX_AGE_MS = 1800000;
export { DiscoverRequestGuard };
export const discoverRequestGuard = Object.assign({ session: 0, commit: 0, gate: 0, gateEnabled: null });
export { EMPTY_DISCOVER_SNAPSHOT };
export function reduceDiscoverSnapshot(tmp2Result4, type) {
  let loadId;
  let obj;
  let retryAfterAt;
  type = type.type;
  if ("reset" === type) {
    return obj;
  } else if ("commit" === type) {
    let tmp11;
    if (type.enabled) {
      const obj2 = { status: "loading" };
      const merged = Object.assign(tmp2Result4);
      tmp11 = obj2;
    } else {
      tmp11 = obj;
    }
    return tmp11;
  } else if ("start" === type) {
    const obj3 = { status: "loading" };
    const merged1 = Object.assign(tmp2Result4);
    return obj3;
  } else if ("success" === type) {
    const obj4 = { status: "success", items: type.items, hasSnapshot: true, loadId, loadedAt: Date.now() };
    if ("none" !== type.loadId) {
      loadId = type.loadId;
    } else {
      loadId = null;
    }
    const _Date = Date;
    return obj4;
  } else if ("error" === type) {
    obj = { status: "error", retryAfterAt };
    const merged2 = Object.assign(tmp2Result4);
    retryAfterAt = type.retryAfterAt;
    if (retryAfterAt == null) {
      retryAfterAt = null;
    }
    return obj;
  }
}
