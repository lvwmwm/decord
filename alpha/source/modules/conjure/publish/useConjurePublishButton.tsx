// Module ID: 19390
// Function ID: 19391
// Name: useConjurePublishButton
// Dependencies: [19, 10955, 1114, 4434, 2]
// Exports: default

// Module 19390 (useConjurePublishButton)
import intl5 from "intl" /* 1114 */;
import useConjurePublishActionDefault from "useConjurePublishAction" /* 10955 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/publish/useConjurePublishButton.tsx");

export default function useConjurePublishButton(arg0, arg1, arg2, arg3) {
  let str4;
  let closure_0 = arg1;
  let closure_1 = arg2;
  let closure_2 = arg3;
  const items = [arg1, arg3, arg2];
  const memo = react.useMemo(() => ({ guildId, platform, busy }), items);
  const tmp4 = useConjurePublishActionDefault(arg0, memo, true);
  let str;
  if (tmp4 != null) {
    str = tmp4.state;
  }
  if (str == null) {
    str = "hidden";
  }
  let safetyHold;
  if (tmp4 != null) {
    const status = tmp4.status;
    if (status != null) {
      safetyHold = status.safetyHold;
    }
  }
  const obj = { publishOptions: memo, publish: tmp4, state: str, variant: str4, text: null, hint: null, pendingChanges: null };
  str4 = "primary";
  if (tmp6 || "up_to_date" === str || "auto_synced" === str) {
    str4 = "secondary";
  }
  if (tmp6 || "up_to_date" === str || "auto_synced" === str) {
    let stringResult;
    if (true !== safetyHold) {
      const intl = intl5.intl;
      stringResult = intl.string(tmp2(4434).kAfbEN);
    }
    obj.text = stringResult;
    let failure;
    if (tmp4 != null) {
      failure = tmp4.failure;
    }
    if (failure == null) {
      let stringResult1;
      if (true === safetyHold) {
        const intl4 = intl5.intl;
        stringResult1 = intl4.string(tmp2(4434).ebqlWe);
      } else {
        stringResult1 = null;
        if ("auto_synced" === str) {
          const intl3 = intl5.intl;
          stringResult1 = intl3.string(tmp2(4434).W4LzCY);
        }
      }
      failure = stringResult1;
    }
    obj.hint = failure;
    let tmp16 = null != tmp4;
    if (tmp16) {
      let isUpdate = tmp4.isUpdate;
      if (!isUpdate) {
        const status2 = tmp4.status;
        let publishState;
        if (status2 != null) {
          publishState = status2.publishState;
        }
        isUpdate = "not_live" === publishState;
      }
      tmp16 = isUpdate;
    }
    obj.pendingChanges = tmp16;
    return obj;
  }
  let label;
  if (tmp4 != null) {
    label = tmp4.label;
  }
  if (label == null) {
    const intl2 = intl5.intl;
    label = intl2.string(tmp2(4434)["120EFN"]);
  }
  stringResult = label;
};
