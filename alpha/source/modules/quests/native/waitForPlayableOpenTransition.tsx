// Module ID: 19851
// Function ID: 19852
// Name: waitForPlayableOpenTransition
// Dependencies: [2]
// Exports: default

// Module 19851 (waitForPlayableOpenTransition)
import size from "module_2" /* 2 */;

let c4;

const result = size.fileFinishedImporting("modules/quests/native/waitForPlayableOpenTransition.tsx");

export default function waitForPlayableOpenTransition(addListener, arg1) {
  let closure_2;
  let timeout;
  const f137914 = () => {
    const isFocusedResult = closure_1_3 && !c4 && focused.isFocused();
    if (isFocusedResult) {
      c4 = true;
      closure_1_1(true);
    }
  };
  let closure_1 = arg1;
  let c3 = true;
  let closure_4 = false;
  let closure_5 = addListener.addListener("transitionEnd", (arg0) => {
    let focused;
    let timeout;
    const tmp2 = c3;
    if (tmp2) {
      const _clearTimeout = clearTimeout;
      clearTimeout(timeout);
      closure_4 = tmp6;
      closure_1(!tmp.closing);
      const tmp9 = closure_4;
      if (!tmp9) {
        const _clearTimeout2 = clearTimeout;
        clearTimeout(timeout);
        let isFocusedResult = c3 && !closure_4 && addListener.isFocused();
        if (isFocusedResult) {
          const _setTimeout = setTimeout;
          timeout = setTimeout(f137914, 1000);
        }
      }
    }
  });
  let closure_6 = addListener.addListener("focus", function armFallback() {
    let timeout;
    clearTimeout(timeout);
    const isFocusedResult = c3 && !closure_4 && addListener.isFocused();
    if (isFocusedResult) {
      const _setTimeout = setTimeout;
      timeout = setTimeout(f137914, 1000);
    }
  });
  let closure_7 = addListener.addListener("blur", function clearFallback() {
    clearTimeout(closure_2);
  });
  clearTimeout(timeout);
  let isFocusedResult = c3;
  if (isFocusedResult) {
    isFocusedResult = !closure_4;
  }
  if (isFocusedResult) {
    isFocusedResult = addListener.isFocused();
  }
  if (isFocusedResult) {
    let _setTimeout = setTimeout;
    timeout = setTimeout(f137914, 1000);
  }
  return () => {
    c3 = false;
    clearTimeout(closure_2);
    closure_5();
    closure_6();
    closure_7();
  };
};
