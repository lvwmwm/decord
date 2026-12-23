// Module ID: 16097
// Function ID: 16098
// Name: LabsFeedbackPrompts
// Dependencies: [1114, 2274, 2]

// Module 16097 (LabsFeedbackPrompts)
import intl2 from "intl" /* 1114 */;
import _modDef2274 from "module_2274" /* 2274 */;
import size from "module_2" /* 2 */;

let obj = {
  value: "confusing",
  label() {
    const intl = intl2.intl;
    return intl.string(_modDef2274.cQb7Tx);
  }
};
const items = [
  obj,
  {
    value: "broken",
    label() {
      const intl = intl2.intl;
      return intl.string(_modDef2274["W4X+SP"]);
    }
  },
  {
    value: "not_useful",
    label() {
      const intl = intl2.intl;
      return intl.string(_modDef2274["IM+dUv"]);
    }
  },
  {
    value: "too_much_change",
    label() {
      const intl = intl2.intl;
      return intl.string(_modDef2274.FAlAEW);
    }
  },
  {
    value: "other",
    label() {
      const intl = intl2.intl;
      return intl.string(_modDef2274.lrmdGY);
    }
  }
];
const obj2 = {
  question() {
    const intl = intl2.intl;
    return intl.string(_modDef2274.SOcnt7);
  },
  placeholder() {
    const intl = intl2.intl;
    return intl.string(_modDef2274["e2/EOC"]);
  },
  maxLength: 1000
};
const obj3 = {
  promptVersion: 1,
  rating: {
    question(labName) {
      const intl = intl2.intl;
      const obj = { labName };
      return intl.formatToPlainString(_modDef2274["40Q5lb"], obj);
    },
    lowLabel() {
      const intl = intl2.intl;
      return intl.string(_modDef2274.KbWvPG);
    },
    highLabel() {
      const intl = intl2.intl;
      return intl.string(_modDef2274["/FWUxt"]);
    }
  },
  choices: {
    question() {
      const intl = intl2.intl;
      return intl.string(_modDef2274["5R786S"]);
    },
    selectMode: "single",
    options: items
  }
};
const result = size.fileFinishedImporting("modules/discord_labs/feedback/LabsFeedbackPrompts.tsx");

export const RATING_VALUES = ["1", "2", "3", "4", "5"];
export const FEEDBACK_TEXT_MAX_LENGTH = 1000;
export const GENERIC_CHOICES = items;
export const GENERIC_TEXT_STEP = obj2;
export const GENERIC_FEEDBACK_PROMPT = obj3;
