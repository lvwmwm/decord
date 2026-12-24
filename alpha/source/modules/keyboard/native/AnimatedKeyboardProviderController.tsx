// Module ID: 17001
// Function ID: 17002
// Name: AnimatedKeyboardProviderController
// Dependencies: [19, 21, 1662, 1651, 2]

// Module 17001 (AnimatedKeyboardProviderController)
import KeyboardChatScrollView from "KeyboardChatScrollView" /* 1651 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import module_1662_mod from "module_1662" /* 1662 */;
import size from "module_2" /* 2 */;

let result1;

let c2;
let c3;
({ jsx: c2, jsxs: c3 } = Fragment);
let module_1662 = module_1662_mod;
const mutable = module_1662.makeMutable(0);
module_1662 = module_1662_mod;
const mutable1 = module_1662.makeMutable(module_1662.KeyboardState.UNKNOWN);
let closure_6 = { code: "(function AnimatedKeyboardProviderControllerTsx1(e){let[animatedKeyboardState,workletKeyboardStateClosed,workletKeyboardStateOpen]=this.__closure;animatedKeyboardState.set(e.height===0?workletKeyboardStateClosed:workletKeyboardStateOpen);})" };
let closure_7 = { code: "(function AnimatedKeyboardProviderControllerTsx2(e){let[animatedKeyboardHeight]=this.__closure;animatedKeyboardHeight.set(e.height);})" };
let closure_8 = { code: "(function AnimatedKeyboardProviderControllerTsx3(e){let[animatedKeyboardState,workletKeyboardStateClosed,workletKeyboardStateOpen,animatedKeyboardHeight]=this.__closure;animatedKeyboardState.set(e.height===0?workletKeyboardStateClosed:workletKeyboardStateOpen);animatedKeyboardHeight.set(e.height);})" };
let closure_9 = react.memo(function ComponentInner() {
  let tmp;
  let tmp10;
  let tmp11;
  let tmp2;
  let tmp3;
  let tmp4;
  let tmp5;
  let tmp6;
  let tmp7;
  let tmp8;
  let tmp9;
  const CLOSED = module_1662.KeyboardState.CLOSED;
  const OPEN = module_1662.KeyboardState.OPEN;
  const items = [closure_6, mutable1, CLOSED, OPEN];
  let c0;
  let c1;
  let c2;
  [tmp, tmp2, tmp3, tmp4] = items;
  const obj2 = { onStart: AnimatedKeyboardProviderControllerTsx1, onMove: AnimatedKeyboardProviderControllerTsx2, onEnd: AnimatedKeyboardProviderControllerTsx3 };
  const obj = KeyboardChatScrollView;
  class AnimatedKeyboardProviderControllerTsx1 {
    constructor(arg0) {
      result = closure_0.set(0 === arg0.height ? closure_1 : closure_2);
      return;
    }
  }
  const items1 = [tmp2, tmp3, tmp4];
  AnimatedKeyboardProviderControllerTsx1.__closure = items1;
  AnimatedKeyboardProviderControllerTsx1.__workletHash = 939466115881;
  AnimatedKeyboardProviderControllerTsx1.__initData = tmp;
  const items2 = [closure_7, mutable];
  c0 = undefined;
  [tmp5, tmp6] = items2;
  class AnimatedKeyboardProviderControllerTsx2 {
    constructor(arg0) {
      result = closure_0.set(arg0.height);
      return;
    }
  }
  const items3 = [tmp6];
  AnimatedKeyboardProviderControllerTsx2.__closure = items3;
  AnimatedKeyboardProviderControllerTsx2.__workletHash = 2792046606466;
  AnimatedKeyboardProviderControllerTsx2.__initData = tmp5;
  const items4 = [closure_8, mutable1, CLOSED, OPEN, mutable];
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  let c3;
  [tmp7, tmp8, tmp9, tmp10, tmp11] = items4;
  class AnimatedKeyboardProviderControllerTsx3 {
    constructor(arg0) {
      result = closure_0.set(0 === arg0.height ? closure_1 : closure_2);
      result1 = closure_3.set(arg0.height);
      return;
    }
  }
  const items5 = [tmp8, tmp9, tmp10, tmp11];
  AnimatedKeyboardProviderControllerTsx3.__closure = items5;
  AnimatedKeyboardProviderControllerTsx3.__workletHash = 5423785301477;
  AnimatedKeyboardProviderControllerTsx3.__initData = tmp7;
  obj.useKeyboardHandler(obj2, []);
  return null;
});
let obj = {
  Component(children) {
    let items;
    const obj = { enabled: true, navigationBarTranslucent: true, preload: false, preserveEdgeToEdge: true, statusBarTranslucent: true, children: items };
    items = [children.children, ];
    const KeyboardProvider = KeyboardChatScrollView.KeyboardProvider;
    items[1] = React2(closure_9, {});
    return _false(KeyboardProvider, obj);
  },
  animatedKeyboardHeight: mutable,
  animatedKeyboardState: mutable1
};
let result = size.fileFinishedImporting("modules/keyboard/native/AnimatedKeyboardProviderController.tsx");

export default obj;
