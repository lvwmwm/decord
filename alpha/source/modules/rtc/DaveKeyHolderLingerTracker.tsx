// Module ID: 5550
// Function ID: 5551
// Name: DaveKeyHolderLingerTracker
// Dependencies: [5455, 2]

// Module 5550 (DaveKeyHolderLingerTracker)
import TimeUtils from "TimeUtils" /* 5455 */;
import size from "module_2" /* 2 */;

let set = new Set();
let result = size.fileFinishedImporting("modules/rtc/DaveKeyHolderLingerTracker.tsx");
class DaveKeyHolderLingerTracker {
  constructor() {
    let TimeStampProducer = arg0;
    if (arg0 === undefined) {
      TimeStampProducer = TimeUtils.TimeStampProducer;
    }
    const merged = Object.assign({ keyHolders: null, inCall: null, everInCall: null, open: null, summary: null });
    merged[0] = set;
    merged[1] = set;
    set = new Set();
    merged[2] = set;
    merged[3] = new Map();
    merged[4] = { beforeJoin: { count: 0, totalDuration: 0, maxDuration: 0 }, afterLeave: { count: 0, totalDuration: 0, maxDuration: 0 } };
    merged.timestampProducer = TimeStampProducer;
    new Map();
    return merged;
  }
  keyHoldersChanged(keyHolders) {
    this.keyHolders = keyHolders;
    this.update();
  }
  inCallUsersChanged(items) {
    const self = this;
    this.inCall = new Set(items);
    const inCall = this.inCall;
    new Set(items);
    const item = inCall.forEach((item) => {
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
    const item = open.forEach((item, index) => self.close(index, item, closure_0));
    return this.summary;
  }
  update() {
    const self = this;
    const timestampProducer = this.timestampProducer;
    const start = timestampProducer.now();
    let open = this.open;
    const item = open.forEach((item, index) => {
      const keyHolders = self.keyHolders;
      let hasItem = keyHolders.has(index);
      if (hasItem) {
        const inCall = obj.inCall;
        hasItem = !inCall.has(index);
      }
      if (!hasItem) {
        self.close(index, item, start);
      }
    });
    let keyHolders = this.keyHolders;
    const item1 = keyHolders.forEach((item) => {
      let everInCall;
      const inCall = self.inCall;
      let hasItem = inCall.has(item);
      if (!hasItem) {
        const open = tmp.open;
        hasItem = open.has(item);
      }
      if (!hasItem) {
        const open2 = tmp.open;
        const obj = { start, afterLeave: everInCall.has(item) };
        everInCall = tmp.everInCall;
        set = open2.set;
        const result = set(item, obj);
      }
    });
  }
  close(arg0, afterLeave, arg2) {
    const open = this.open;
    open.delete(arg0);
    const summary = this.summary;
    const tmp2 = afterLeave.afterLeave ? summary.afterLeave : summary.beforeJoin;
    const diff = arg2 - afterLeave.start;
    tmp2.count = tmp2.count + 1;
    tmp2.totalDuration = tmp2.totalDuration + diff;
    tmp2.maxDuration = Math.max(tmp2.maxDuration, diff);
  }
}
const prototype = DaveKeyHolderLingerTracker.prototype;

export default DaveKeyHolderLingerTracker;
