// Module ID: 306
// Function ID: 307
// Dependencies: [30]

// Module 306
import get from "module_30" /* 30 */;

const enforcing = get.getEnforcing("StatusBarManager");
let closure_1 = null;

export default {
  getConstants() {
    let constants;
    if (null == constants) {
      constants = closure_0.getConstants();
    }
    return constants;
  },
  setColor(arg0, animated) {
    closure_0.setColor(arg0, animated);
  },
  setTranslucent(arg0) {
    closure_0.setTranslucent(arg0);
  },
  setStyle(arg0) {
    closure_0.setStyle(arg0);
  },
  setHidden(arg0) {
    closure_0.setHidden(arg0);
  }
};
