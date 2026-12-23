// Module ID: 1878
// Function ID: 1879
// Dependencies: [1879, 1837, 1715]
// Exports: updateLayoutAnimations

// Module 1878
import _mod1715 from "module_1715" /* 1715 */;
import startMapper from "startMapper" /* 1837 */;
import animationsManagerNative from "animationsManagerNative" /* 1879 */;

let closure_0 = [];
let closure_1 = [];
let update = {
  update(arg0, arg1) {
    const obj = animationsManagerNative;
    const result = obj.initializeLayoutAnimationsManager();
    const tmp2 = arg1;
    if (tmp2) {
      closure_1.push(arg0);
    } else {
      closure_0.push(arg0);
    }
    if (closure_0.length + closure_1.length === 1) {
      const self = this;
      this.flush();
    }
  },
  flush() {
    const obj = startMapper;
    const result = obj.configureLayoutAnimationBatch(closure_0.concat(closure_1));
    closure_0.length = 0;
    closure_1.length = 0;
  }
};

export const updateLayoutAnimations = (viewTag, type, __initData, arg3, sharedTransitionTag) => {
  let serializable;
  const obj = { viewTag, type, config: serializable, sharedTransitionTag };
  serializable = undefined;
  update = update.update;
  if (__initData) {
    const obj2 = _mod1715;
    serializable = obj2.createSerializable(__initData);
  }
  return update(obj, arg3);
};
