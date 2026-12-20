// Module ID: 12167
// Function ID: 12168
// Name: codedLinkQueue
// Dependencies: [12168, 3, 2]
// Exports: queueMessageInviteFetch, queueMessageLinkFetch, queueProfileFrameFetch

// Module 12167 (codedLinkQueue)
import module_12168 from "module_12168" /* 12168 */;
import Logger from "Logger" /* 3 */;
import size from "module_2" /* 2 */;

let tmp;
let tmp2;
class RemovableQueue {
  constructor() {
    const merged = Object.assign({ tasks: null });
    merged[0] = [];
    return merged;
  }
  enqueue(run, options) {
    const self = this;
    if (options === undefined) {
      options = {};
    }
    function cancel() {
      const tasks = self.tasks;
      const index = tasks.indexOf(obj2);
      const tmp = self;
      if (-1 !== index) {
        const tasks1 = tmp.tasks;
        tasks1.splice(index, 1);
      }
      obj2.stop();
      const onCancel = obj.onCancel;
      if (onCancel != null) {
        onCancel();
      }
    }
    const obj2 = {
      run,
      options,
      stop() {
        const signal = obj.signal;
        let removed;
        if (signal != null) {
          removed = signal.removeEventListener("abort", cancel);
        }
        return removed;
      }
    };
    let signal = options.signal;
    let aborted;
    if (signal != null) {
      aborted = signal.aborted;
    }
    if (aborted) {
      let onCancel = options.onCancel;
      if (onCancel != null) {
        onCancel();
      }
    } else {
      let tasks = this.tasks;
      tasks.push(obj2);
      const signal2 = options.signal;
      if (signal2 != null) {
        const listener = signal2.addEventListener("abort", cancel, { once: true });
      }
    }
  }
  dequeue() {
    const tasks = this.tasks;
    const arr = tasks.shift();
    if (arr != null) {
      arr.stop();
    }
    let run;
    if (arr != null) {
      run = arr.run;
    }
    return run;
  }
  filter(arg0) {
    let closure_0 = arg0;
    const tasks = this.tasks;
    const found = tasks.filter((item) => {
      closure_0 = item;
      const entries = Object.entries(closure_0);
      return entries.every((item) => {
        let tmp;
        let tmp2;
        [tmp, tmp2] = item;
        return options.options[tmp] === tmp2;
      });
    });
    return found.map((run) => run.run);
  }
}
Object.defineProperty(RemovableQueue.prototype, "size", {
  get: function size() {
    return this.tasks.length;
  },
  set: undefined
});
class MessageLinkQueue extends module_12168 {
  constructor() {
    const obj = { concurrency: 5, intervalCap: 10, interval: 2000, queueClass: RemovableQueue };
    const tmp2 = new tmp(obj, new.target);
    return tmp2;
  }
  fetch(arg0, signal, arg2) {
    let self = this;
    let closure_1 = arg2;
    function cancel() {

    }
    const items = [, ];
    const obj = {
      signal,
      onCancel() {
        cancel();
        if (self.isPaused) {
          if (0 === self.size) {
            self.start();
            self.pause();
          }
        } else {
          self.start();
        }
      }
    };
    const promise = new Promise((arg0, arg1) => {
      closure_1 = arg1;
      cancel = function cancel() {
        if (undefined !== closure_1) {
          cancel(tmp);
        } else {
          const _Object = Object;
          const _Error = Error;
          self = this;
          const self2 = this;
          const error = new Error("Message link lookup cancelled");
          closure_1(assign(error, { code: "ABORTED" }));
        }
      };
    });
    items[0] = this.add(arg0, obj);
    items[1] = promise;
    return Promise.race(items);
  }
}
const prototype = MessageLinkQueue.prototype;
const importDefaultResult11 = new Logger("codedLinkQueue");
let obj = { concurrency: 5, intervalCap: 10, interval: 2000, queueClass: RemovableQueue };
const importDefaultResult12 = new Logger(obj, tmp2);
let obj2 = { concurrency: 5, intervalCap: 10, interval: 2000, queueClass: RemovableQueue };
let closure_3 = new tmp(obj2, tmp2);
const obj3 = { concurrency: 5, intervalCap: 10, interval: 2000, queueClass: RemovableQueue };
const tmp3 = new tmp(obj2, tmp2);
let closure_4 = new this(obj3, tmp2);
const tmp8 = new this(obj3, tmp2);
importDefaultResult12.on("add", () => {
  if (importDefaultResult12.size > 0) {
    importDefaultResult11.warn("Message link fetch queue backlog:", tmp.size);
  }
});
const result = size.fileFinishedImporting("modules/coded_links/codedLinkQueue.tsx");

export { MessageLinkQueue };
export function queueMessageLinkFetch(arg0, signal) {
  return importDefaultResult12.fetch(arg0, signal);
}
export function queueMessageInviteFetch(arg0, signal, arg2) {
  return closure_3.fetch(arg0, signal, arg2);
}
export function queueProfileFrameFetch(arg0, signal) {
  return closure_4.fetch(arg0, signal);
}
