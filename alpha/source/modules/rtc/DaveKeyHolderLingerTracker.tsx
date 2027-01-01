// Module ID: 5702
// Function ID: 5703
// Name: DaveKeyHolderLingerTracker
// Dependencies: [5607, 2]
// Exports: classifyDaveLinger

// Module 5702 (DaveKeyHolderLingerTracker)
import TimeUtils from "TimeUtils" /* 5607 */;
import size from "module_2" /* 2 */;

let set = new Set();
let result = size.fileFinishedImporting("modules/rtc/DaveKeyHolderLingerTracker.tsx");
class DaveKeyHolderLingerTracker {
  constructor() {
    let TimeStampProducer = arg0;
    if (arg0 === undefined) {
      TimeStampProducer = TimeUtils.TimeStampProducer;
    }
    const merged = Object.assign({ keyHolders: null, voiceStateUsers: null, everInCall: null, open: null, gateway: null, installed: null, newest: null, hasNewestGroup: true, pending: null, gatewayLost: null, voiceLost: null, longestDuration: 0, endedByWsDrop: false, removals: null, summary: null });
    merged[0] = set;
    merged[1] = set;
    set = new Set();
    merged[2] = set;
    merged[3] = new Map();
    merged[4] = set;
    merged[5] = set;
    merged[6] = set;
    merged[8] = set;
    new Map();
    merged[9] = new Map();
    new Map();
    merged[10] = new Map();
    new Map();
    merged[13] = new Map();
    const obj = { beforeJoin: { count: 0, totalDuration: 0, maxDuration: 0 }, afterLeave: { count: 0, totalDuration: 0, maxDuration: 0 }, classes: { group_stall: { count: 0, totalDuration: 0, maxDuration: 0 }, client_execute: { count: 0, totalDuration: 0, maxDuration: 0 }, presence: { count: 0, totalDuration: 0, maxDuration: 0 }, unknown: { count: 0, totalDuration: 0, maxDuration: 0 } } };
    merged[14] = obj;
    merged.timestampProducer = TimeStampProducer;
    new Map();
    return merged;
  }
  rosterChanged(keyHolders, installedUsers, newestGroupUsers, pendingExecuteUsers, arg4) {
    const self = this;
    let closure_1 = keyHolders;
    let closure_2 = installedUsers;
    let closure_0 = newestGroupUsers;
    let tmp = pendingExecuteUsers;
    if (pendingExecuteUsers === undefined) {
      tmp = set;
    }
    let obj = arg4;
    if (arg4 === undefined) {
      obj = {};
    }
    let flag = obj.hasNewestGroup;
    if (flag == null) {
      flag = true;
    }
    self.hasNewestGroup = flag;
    self.pending = tmp;
    self.newest = newestGroupUsers;
    const open = self.open;
    const item = open.forEach((detail, index) => {
      const installed = self.installed;
      detail.installed = installed.has(index);
      detail.detail.in_newest_group_at_end = set.has(index);
      const hasItem = set.has(index) && null != detail.removalTransition;
      if (hasItem) {
        detail.removalTransition = undefined;
        detail.readdedAfterRemoval = true;
        const _Object = Object;
        const merged = Object.assign(detail.detail, { commit_ms: "constructor", commit_callback_ms: "Error", ready_ms: "AnalyticEvents", execute_received_ms: "httpServerLocation", execute_answered_ms: "borderRadius" });
      }
    });
    self.installed = installedUsers;
    let str = obj.keyLossReason;
    const keyHoldersChanged = self.keyHoldersChanged;
    if (str == null) {
      str = "reset";
    }
    keyHoldersChanged(keyHolders, str);
    const open1 = self.open;
    const item1 = open1.forEach((item, index) => {
      item.installed = set3.has(index);
    });
    let removals = self.removals;
    const item2 = removals.forEach((item, index) => {
      const hasItem = set2.has(index) && !set.has(index);
      if (!hasItem) {
        const removals = self.removals;
        removals.delete(index);
      }
    });
  }
  proposalsReceived() {
    const timestampProducer = this.timestampProducer;
    let closure_0 = timestampProducer.now();
    const open = this.open;
    const item = open.forEach((detail) => {
      detail = detail.detail;
      if (detail.proposal_ms == null) {
        detail.proposal_ms = closure_0 - detail.start;
      }
      const detail2 = detail.detail;
      detail2.proposal_batches = detail2.proposal_batches + 1;
    });
  }
  removalObserved(arg0, transitionId, steps) {
    let obj2;
    const self = this;
    const removals = this.removals;
    const obj = { transitionId, steps: obj2 };
    obj2 = {};
    set = removals.set;
    const merged = Object.assign(steps);
    const result = set(arg0, obj);
    const open = this.open;
    const value = open.get(arg0);
    const tmp4 = null != value && null == value.removalTransition;
    if (tmp4) {
      value.removalTransition = transitionId;
      self.setSteps(value, steps);
    }
  }
  transitionStep(arg0, arg1) {
    const self = this;
    let closure_1 = arg0;
    let closure_0 = arg1;
    const removals = this.removals;
    const item = removals.forEach((transitionId) => {
      if (transitionId.transitionId === closure_1) {
        const _Object = Object;
        const merged = Object.assign(transitionId.steps, closure_0);
      }
    });
    const open = this.open;
    const item1 = open.forEach((removalTransition) => {
      if (removalTransition.removalTransition === closure_1) {
        self.setSteps(removalTransition, closure_0);
      }
    });
  }
  setSteps(value, steps) {
    const keys = Object.keys(steps);
    const iter = keys[Symbol.iterator]();
    const nextResult = iter.next();
    while (iter !== undefined) {
      let tmp4 = steps[nextResult];
      if (null != tmp4) {
        value.detail[tmp3] = tmp5 - value.start;
      }
      continue;
    }
  }
  transitionApplied() {
    const open = this.open;
    const item = open.forEach((detail) => {
      detail = detail.detail;
      detail.transitions_applied = +detail.transitions_applied + 1;
      return +detail.transitions_applied;
    });
  }
  heartbeat(value) {
    let closure_0 = value;
    const open = this.open;
    const item = open.forEach((detail) => {
      detail.detail.max_heartbeat_rtt_ms = Math.max(detail.detail.max_heartbeat_rtt_ms, require);
    });
  }
  socketDisconnected() {
    this.endedByWsDrop = true;
  }
  reset() {
    const self = this;
    const timestampProducer = this.timestampProducer;
    let closure_0 = timestampProducer.now();
    const open = this.open;
    const item = open.forEach((item, index) => self.close(index, item, closure_0, "reset"));
  }
  gatewayUsersChanged(_userIds) {
    const self = this;
    set = new Set(_userIds);
    const timestampProducer = this.timestampProducer;
    let closure_0 = timestampProducer.now();
    let gateway = this.gateway;
    const item = gateway.forEach((item) => {
      if (!set.has(item)) {
        const gatewayLost = self.gatewayLost;
        const result = gatewayLost.set(item, closure_0);
      }
    });
    const open = this.open;
    const item1 = open.forEach((detail, index) => {
      let hasItem = set.has(index);
      if (hasItem) {
        const gateway = self.gateway;
        hasItem = !gateway.has(index);
      }
      if (hasItem) {
        detail.detail.presence_returned = true;
      }
    });
    const item2 = set.forEach((item) => {
      const gatewayLost = self.gatewayLost;
      gatewayLost.delete(item);
      const everInCall = self.everInCall;
      everInCall.add(item);
    });
    this.gateway = set;
    this.update();
  }
  keyHoldersChanged(keyHolders, reset) {
    let str = reset;
    if (reset === undefined) {
      str = "reset";
    }
    this.keyHolders = keyHolders;
    this.update(str);
  }
  voiceStateUsersChanged(items) {
    const self = this;
    set = new Set(items);
    const timestampProducer = this.timestampProducer;
    let closure_0 = timestampProducer.now();
    const voiceStateUsers = this.voiceStateUsers;
    const item = voiceStateUsers.forEach((item) => {
      if (!set.has(item)) {
        const voiceLost = self.voiceLost;
        const result = voiceLost.set(item, closure_0);
      }
    });
    const item1 = set.forEach((item) => {
      const voiceLost = self.voiceLost;
      return voiceLost.delete(item);
    });
    this.voiceStateUsers = set;
    const voiceStateUsers1 = this.voiceStateUsers;
    const item2 = voiceStateUsers1.forEach((item) => {
      const everInCall = self.everInCall;
      return everInCall.add(item);
    });
    this.update();
  }
  finish() {
    const self = this;
    const timestampProducer = this.timestampProducer;
    let closure_0 = timestampProducer.now();
    const open = this.open;
    const item = open.forEach((item, index) => self.close(index, item, closure_0, "session_end"));
    return this.summary;
  }
  isPresent(arg0) {
    const voiceStateUsers = this.voiceStateUsers;
    let hasItem = voiceStateUsers.has(arg0);
    if (!hasItem) {
      const gateway = this.gateway;
      hasItem = gateway.has(arg0);
    }
    return hasItem;
  }
  update() {
    let start;
    const self = this;
    let str = arg0;
    if (arg0 === undefined) {
      str = "reset";
    }
    let closure_0;
    let timestampProducer = self.timestampProducer;
    let nowResult = timestampProducer.now();
    let c2 = nowResult;
    let open = self.open;
    let item = open.forEach((item, index) => {
      const keyHolders = self.keyHolders;
      const tmp = keyHolders.has(index) && !self.isPresent(index);
      if (!tmp) {
        const close = obj.close;
        close(index, item, c2, "presence_returned");
      }
    });
    let keyHolders = self.keyHolders;
    const item1 = keyHolders.forEach((item) => {
      let absolute;
      let installed;
      let newest;
      let obj3;
      let str2;
      let tmp6;
      if (!self.isPresent(item)) {
        const open = obj.open;
        if (!open.has(item)) {
          const everInCall = obj.everInCall;
          const hasItem = everInCall.has(item);
          const gatewayLost = obj.gatewayLost;
          const value = gatewayLost.get(item);
          const voiceLost = obj.voiceLost;
          const value4 = voiceLost.get(item);
          const open2 = obj.open;
          const obj2 = { start, afterLeave: hasItem, installed: installed.has(item), detail: obj3 };
          installed = obj.installed;
          str = "before_join";
          set = open2.set;
          if (hasItem) {
            str = "after_leave";
          }
          const installed2 = obj.installed;
          obj3 = { class: "unknown", direction: str, proposal_batches: 0, key_source: str2, presence_first_lost: tmp6, presence_lost_gap_ms: absolute, presence_returned: false, in_newest_group_at_end: newest.has(item), transitions_applied: 0, ended_by_ws_drop: false, max_heartbeat_rtt_ms: 0, max_event_loop_lag_ms: 0, end_reason: "session_end" };
          str2 = "installed";
          if (!installed2.has(item)) {
            const pending = obj.pending;
            let str3 = "newest_group";
            if (pending.has(item)) {
              str3 = "pending_execute";
            }
            str2 = str3;
          }
          tmp6 = undefined;
          if (null != value4) {
            if (null != value) {
              let str4 = "both";
              if (value4 !== value) {
                let str5 = "gateway";
                if (value4 < value) {
                  str5 = "voice_state";
                }
                str4 = str5;
              }
              tmp6 = str4;
            }
          }
          absolute = undefined;
          if (null != value4) {
            if (null != value) {
              const _Math = Math;
              absolute = Math.abs(value4 - value);
            }
          }
          newest = obj.newest;
          const result = set(item, obj2);
          const removals = obj.removals;
          const value5 = removals.get(item);
          const open3 = obj.open;
          const value6 = open3.get(item);
          if (null != value5) {
            value6.removalTransition = value5.transitionId;
            self.setSteps(value6, value5.steps);
          }
        }
      }
    });
    if (self.open.size > 0) {
      if (null == self.timer) {
        closure_0 = nowResult + 1000;
        const _setInterval = setInterval;
        self.timer = setInterval(() => {
          const timestampProducer = self.timestampProducer;
          const nowResult = timestampProducer.now();
          const open = self.open;
          const item = open.forEach((detail) => {
            detail.detail.max_event_loop_lag_ms = Math.max(detail.detail.max_event_loop_lag_ms, closure_0 - closure_0);
          });
          closure_0 = nowResult + 1000;
        }, 1000);
      }
    }
  }
  close(arg0, detail, arg2, end_reason) {
    const self = this;
    let str = "unknown";
    let str2 = "unknown";
    detail = detail.detail;
    if (this.hasNewestGroup) {
      let tmp5;
      const newest = self.newest;
      const hasItem = newest.has(arg0);
      let tmp3 = null != detail.removalTransition;
      const installed = detail.installed;
      if (!tmp3) {
        tmp3 = true === detail.readdedAfterRemoval;
      }
      let num = detail.detail.proposal_batches;
      const commit_ms = detail.detail.commit_ms;
      let execute_answered_ms = detail.detail.execute_answered_ms;
      const diff = arg2 - detail.start;
      if (num === undefined) {
        num = 0;
      }
      if (!hasItem) {
        let str5;
        if (!hasItem) {
          if (tmp3) {
            if (null != commit_ms) {
              const _Math = Math;
              const bound = Math.max(0, commit_ms);
              const _Math2 = Math;
              if (execute_answered_ms == null) {
                execute_answered_ms = diff;
              }
              let str3 = "client_execute";
              if (bound > max(0, execute_answered_ms - bound)) {
                let str4 = "presence";
                if (num > 0) {
                  str4 = "group_stall";
                }
                str3 = str4;
              }
              tmp5 = str3;
            }
          }
        }
        if (!hasItem) {
          if (hasItem) {
            str = "presence";
          }
          str5 = str;
        } else {
          str5 = "group_stall";
        }
        tmp5 = str5;
      } else {
        tmp5 = str;
      }
      str2 = tmp5;
    }
    detail.class = str2;
    const open = self.open;
    open.delete(arg0);
    const summary = self.summary;
    const tmp9 = detail.afterLeave ? summary.afterLeave : summary.beforeJoin;
    const diff1 = arg2 - detail.start;
    tmp9.count = tmp9.count + 1;
    tmp9.totalDuration = tmp9.totalDuration + diff1;
    tmp9.maxDuration = Math.max(tmp9.maxDuration, diff1);
    detail.detail.end_reason = end_reason;
    let endedByWsDrop = "session_end" === end_reason;
    const detail2 = detail.detail;
    if (endedByWsDrop) {
      endedByWsDrop = self.endedByWsDrop;
    }
    detail2.ended_by_ws_drop = endedByWsDrop;
    const detail3 = detail.detail;
    if (!detail3.presence_returned) {
      detail3.presence_returned = "presence_returned" === end_reason;
    }
    if (diff1 > 5000) {
      self.summary.classes[detail.detail.class].count = self.summary.classes[detail.detail.class].count + 1;
      self.summary.classes[detail.detail.class].totalDuration = self.summary.classes[detail.detail.class].totalDuration + diff1;
      const _Math3 = Math;
      self.summary.classes[detail.detail.class].maxDuration = Math.max(self.summary.classes[detail.detail.class].maxDuration, diff1);
      if (diff1 > self.longestDuration) {
        self.longestDuration = diff1;
        const summary2 = self.summary;
        const obj = {};
        const merged = Object.assign(detail.detail);
        summary2.longest = obj;
      }
    }
    const tmp13 = 0 === self.open.size && null != self.timer;
    if (tmp13) {
      const _clearInterval = clearInterval;
      clearInterval(self.timer);
      self.timer = undefined;
    }
  }
}
const prototype = DaveKeyHolderLingerTracker.prototype;

export default DaveKeyHolderLingerTracker;
export const DAVE_LONG_LINGER_THRESHOLD_MS = 5000;
export function classifyDaveLinger(arg0, arg1, arg2, arg3, commitMs) {
  let str3;
  let num = arg3;
  if (arg3 === undefined) {
    num = 0;
  }
  if (arg0) {
    if (arg2) {
      return "unknown";
    }
  }
  if (!arg0) {
    if (arg2) {
      commitMs = undefined;
      if (commitMs != null) {
        commitMs = commitMs.commitMs;
      }
      if (null != commitMs) {
        const _Math = Math;
        const bound = Math.max(0, commitMs.commitMs);
        let endMs = commitMs.executeAnsweredMs;
        const _Math2 = Math;
        if (endMs == null) {
          endMs = commitMs.endMs;
        }
        let str = "client_execute";
        if (bound > max(0, endMs - bound)) {
          let str2 = "presence";
          if (num > 0) {
            str2 = "group_stall";
          }
          str = str2;
        }
        return str;
      }
    }
  }
  if (!arg0) {
    let str4 = "unknown";
    if (arg0) {
      str4 = "presence";
    }
    str3 = str4;
  } else {
    str3 = "group_stall";
  }
  return str3;
}
