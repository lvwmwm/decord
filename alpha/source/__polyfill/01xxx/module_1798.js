// Module ID: 1798
// Function ID: 1799
// Dependencies: [32, 41, 42, 1675, 1799, 1800, 1801, 1768, 1672, 1802]

// Module 1798
import _createClassDefault from "_createClass" /* 42 */;
import _mod1672 from "module_1672" /* 1672 */;
import _mod1675 from "module_1675" /* 1675 */;
import _mod1768 from "module_1768" /* 1768 */;
import _modDef1799 from "module_1799" /* 1799 */;
import _modDef1800 from "module_1800" /* 1800 */;
import _modDef1801 from "module_1801" /* 1801 */;
import _modDef1802 from "module_1802" /* 1802 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import _classCallCheck from "_classCallCheck" /* 41 */;

class CSSManager {
  constructor(_getViewInfoResult, name) {
    let reactViewName;
    let shadowNodeWrapper;
    let viewTag;
    ({ shadowNodeWrapper, viewTag, reactViewName } = _getViewInfoResult);
    if (reactViewName === undefined) {
      reactViewName = "RCTView";
    }
    let str = name;
    if (name === undefined) {
      str = "";
    }
    _classCallCheck(this, CSSManager);
    this.cssCallbacksManager = null;
    this.hadTransitionLastUpdate = false;
    this.viewTag = viewTag;
    const obj = _mod1675;
    const compoundComponentName = obj.getCompoundComponentName(reactViewName, str);
    const obj2 = _mod1675;
    this.propsBuilder = obj2.getPropsBuilder(compoundComponentName);
    this.cssAnimationsManager = new _modDef1799(shadowNodeWrapper, viewTag, compoundComponentName);
    new _modDef1799(shadowNodeWrapper, viewTag, compoundComponentName);
    this.cssTransitionsManager = new _modDef1800(shadowNodeWrapper, viewTag);
    new _modDef1800(shadowNodeWrapper, viewTag);
    this.cssPseudoStylesManager = new _modDef1801(shadowNodeWrapper, viewTag, this.propsBuilder, compoundComponentName);
    new _modDef1801(shadowNodeWrapper, viewTag, this.propsBuilder, compoundComponentName);
  }
}
const entry = {
  key: "update",
  value: function update(iter) {
    let buildResult;
    let tmp4;
    let tmp5;
    let obj = arg1;
    if (arg1 === undefined) {
      obj = {};
    }
    const self = this;
    const obj2 = _mod1768;
    const tmp3 = _slicedToArray(obj2.filterCSSAndStyleProperties(iter), 4);
    [tmp4, tmp5] = tmp3;
    let tmp8 = null !== tmp4;
    const cssAnimationsManager = this.cssAnimationsManager;
    const tmp6 = tmp3[2];
    const tmp7 = tmp3[3];
    const result = cssAnimationsManager.hasAttachedAnimations();
    const obj3 = _mod1768;
    const tmp11 = _slicedToArray(obj3.splitCSSCallbacks(obj), 2);
    this.syncCallbacks(tmp11[0], tmp11[1]);
    if (!tmp8) {
      if (null === tmp5) {
        const cssTransitionsManager = self.cssTransitionsManager;
        let tmp17 = buildResult;
        if (tmp17) {
          if (!tmp8) {
            tmp8 = result;
          }
          if (!tmp8) {
            let IS_ANDROID = tmp(1675).IS_ANDROID;
            if (IS_ANDROID) {
              IS_ANDROID = null !== tmp5 || tmp15;
            }
            tmp8 = IS_ANDROID;
          }
          tmp17 = tmp8;
        }
        if (tmp17) {
          const tmpResult = _mod1672;
          tmpResult.setViewStyle(self.viewTag, buildResult);
        }
        const cssAnimationsManager2 = self.cssAnimationsManager;
        cssAnimationsManager2.update(tmp4, tmp13);
        const cssPseudoStylesManager = self.cssPseudoStylesManager;
        cssPseudoStylesManager.update(tmp6, tmp5);
        self.hadTransitionLastUpdate = null !== tmp5;
      }
    }
    const propsBuilder = self.propsBuilder;
    buildResult = propsBuilder.build(tmp7);
  }
};
const items = [
  entry,
  {
    key: "unmountCleanup",
    value: function unmountCleanup() {
      const self = this;
      if (this.cssCallbacksManager != null) {
        this.cssCallbacksManager.retire();
      }
      const cssAnimationsManager = self.cssAnimationsManager;
      cssAnimationsManager.unmountCleanup();
      const cssTransitionsManager = self.cssTransitionsManager;
      cssTransitionsManager.unmountCleanup();
      const cssPseudoStylesManager = self.cssPseudoStylesManager;
      cssPseudoStylesManager.unmountCleanup();
    }
  },
  {
    key: "syncCallbacks",
    value: function syncCallbacks(arg0, arg1) {
      const self = this;
      if (!this.cssCallbacksManager) {
        if (!arg0) {
          if (!arg1) {
            return { animationEventMask: 0, transitionEventMask: 0 };
          }
        }
        const self2 = this;
        const self3 = this;
        self.cssCallbacksManager = new _modDef1802(self.viewTag);
        const tmp3 = new _modDef1802(self.viewTag);
      }
      const cssCallbacksManager = self.cssCallbacksManager;
      const result = cssCallbacksManager.syncAnimationCallbacks(arg0);
      const cssCallbacksManager2 = self.cssCallbacksManager;
      const result1 = cssCallbacksManager2.syncTransitionCallbacks(arg1);
      const obj = { animationEventMask: cssCallbacksManager3.getAnimationEventMask(), transitionEventMask: cssCallbacksManager4.getTransitionEventMask() };
      return obj;
    }
  }
];

export default _createClassDefault(CSSManager, items);
