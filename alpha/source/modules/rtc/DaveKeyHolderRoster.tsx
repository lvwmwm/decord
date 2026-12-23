// Module ID: 5700
// Function ID: 5701
// Name: DaveKeyHolderRoster
// Dependencies: [2]

// Module 5700 (DaveKeyHolderRoster)
import size from "module_2" /* 2 */;

let set = new Set();
const result = size.fileFinishedImporting("modules/rtc/DaveKeyHolderRoster.tsx");
class DaveKeyHolderRoster {
  constructor() {
    const merged = Object.assign({ lastSeq: 0, groups: null, pendingExecutes: null, installedSeq: 0, keyHolders: null });
    const items = [];
    const obj = { seq: 0, members: set, hasGroup: false };
    items[0] = obj;
    merged[1] = items;
    set = new Set();
    merged[2] = set;
    merged[4] = set;
    return merged;
  }
  mlsReset() {
    const sum = this.lastSeq + 1;
    this.lastSeq = sum;
    this.addGroup(sum, set, false);
    return this.recomputeKeyHolders();
  }
  mlsMessageSubmitted() {
    let sum;
    const obj = { seq: sum };
    sum = this.lastSeq + 1;
    this.lastSeq = sum;
    return obj;
  }
  mlsMessageProcessed(arg0, items, seq) {
    const self = this;
    const addGroup = this.addGroup;
    seq = seq.seq;
    set = new Set(items);
    addGroup(seq, set);
    if (0 === arg0) {
      self.install(seq.seq);
    }
    return self.recomputeKeyHolders();
  }
  executeSubmitted() {
    let sum;
    const obj = { seq: sum };
    sum = this.lastSeq + 1;
    this.lastSeq = sum;
    const pendingExecutes = this.pendingExecutes;
    pendingExecutes.add(obj);
    return obj;
  }
  executeAnswered(_secureFramesLastExecutedTransitionId, ignored, executeSubmittedResult) {
    const self = this;
    const pendingExecutes = this.pendingExecutes;
    let recomputeKeyHoldersResult = pendingExecutes.delete(executeSubmittedResult);
    if (recomputeKeyHoldersResult) {
      const tmp3 = 0 !== _secureFramesLastExecutedTransitionId && "ignored" !== ignored;
      if (tmp3) {
        self.install(executeSubmittedResult.seq);
      }
      recomputeKeyHoldersResult = self.recomputeKeyHolders();
    }
    return recomputeKeyHoldersResult;
  }
  transitionPrepareSubmitted() {
    let sum;
    const obj = { seq: sum };
    sum = this.lastSeq + 1;
    this.lastSeq = sum;
    return obj;
  }
  transitionPrepared(arg0, seq) {
    let recomputeKeyHoldersResult = 0 === arg0;
    if (recomputeKeyHoldersResult) {
      const self = this;
      this.install(seq.seq);
      recomputeKeyHoldersResult = this.recomputeKeyHolders();
    }
    return recomputeKeyHoldersResult;
  }
  reset() {
    const sum = this.lastSeq + 1;
    this.lastSeq = sum;
    this.addGroup(sum, set, false);
    this.install(this.lastSeq);
    const pendingExecutes = this.pendingExecutes;
    pendingExecutes.clear();
    return this.recomputeKeyHolders();
  }
  getPendingExecuteUsers() {
    const self = this;
    set = new Set();
    const upcomingExecutesResult = this.upcomingExecutes();
    const item = upcomingExecutesResult.forEach((seq) => {
      const keyAtResult = self.keyAt(seq.seq);
      return keyAtResult.forEach((item) => set.add(item));
    });
    return set;
  }
  hasNewestGroup() {
    return this.groups[this.groups.length - 1].hasGroup;
  }
  getNewestGroupUsers() {
    return this.keyAt(this.lastSeq);
  }
  getInstalledUsers() {
    return this.keyAt(this.installedSeq);
  }
  getKeyHolders() {
    return this.keyHolders;
  }
  addGroup(sum, set, arg2) {
    let closure_0 = sum;
    let flag = arg2;
    if (arg2 === undefined) {
      flag = true;
    }
    const self = this;
    if (sum >= this.groups[0].seq) {
      const groups = self.groups;
      const findIndexResult = groups.findIndex((seq) => seq.seq >= set);
      if (-1 === findIndexResult) {
        const groups1 = self.groups;
        const obj2 = { seq: sum, members: set, hasGroup: flag };
        groups1.push(obj2);
      } else {
        const groups2 = self.groups;
        let num = 0;
        const splice = groups2.splice;
        if (self.groups[findIndexResult].seq === sum) {
          num = 1;
        }
        const obj = { seq: sum, members: set, hasGroup: flag };
        splice(findIndexResult, num, obj);
      }
    }
  }
  install(arg0) {
    this.installedSeq = Math.max(this.installedSeq, arg0);
    this.prune();
  }
  keyAt(lastSeq) {
    let closure_0 = lastSeq;
    const groups = this.groups;
    const findLastResult = groups.findLast((seq) => seq.seq <= closure_0);
    let members;
    if (findLastResult != null) {
      members = findLastResult.members;
    }
    if (members == null) {
      members = set;
    }
    return members;
  }
  upcomingExecutes() {
    const self = this;
    const items = [...this.pendingExecutes];
    return items.filter((seq) => seq.seq > self.installedSeq);
  }
  prune() {
    const self = this;
    const items = [this.installedSeq];
    const upcomingExecutesResult = this.upcomingExecutes();
    HermesBuiltin.arraySpread(items, upcomingExecutesResult.map((seq) => seq.seq), 1);
    let closure_0 = min.apply(items);
    const groups = this.groups;
    const findLastResult = groups.findLast((seq) => seq.seq <= closure_0);
    let num;
    if (findLastResult != null) {
      num = findLastResult.seq;
    }
    if (num == null) {
      num = 0;
    }
    const groups1 = self.groups;
    self.groups = groups1.filter((seq) => seq.seq >= num);
  }
  recomputeKeyHolders() {
    const self = this;
    set = new Set(this.getInstalledUsers());
    let tmp2 = set;
    const upcomingExecutesResult = this.upcomingExecutes();
    for (const item10015 of upcomingExecutesResult) {
      let keyAtResult = self.keyAt(item10015.seq);
      let item = keyAtResult.forEach((item) => set.add(item));
      continue;
    }
    const keyAtResult1 = self.keyAt(self.lastSeq);
    const item1 = keyAtResult1.forEach((item) => set.add(item));
    const keyHolders = self.keyHolders;
    let flag = tmp2.size !== keyHolders.size;
    if (!flag) {
      const items = [];
      HermesBuiltin.arraySpread(items, tmp2, 0);
      flag = !items.every((item) => keyHolders.has(item));
    }
    if (flag) {
      if (0 === tmp2.size) {
        tmp2 = set;
      }
      self.keyHolders = tmp2;
      flag = true;
    }
    return flag;
  }
}
const prototype = DaveKeyHolderRoster.prototype;

export default DaveKeyHolderRoster;
