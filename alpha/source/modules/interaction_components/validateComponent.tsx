// Module ID: 8684
// Function ID: 8685
// Name: validateComponent
// Dependencies: [2123, 6172, 1113, 38, 2]
// Exports: default

// Module 8684 (validateComponent)
import _modDef38 from "module_38" /* 38 */;
import Server from "Server" /* 2123 */;
import InteractionComponentUtils from "InteractionComponentUtils" /* 6172 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/interaction_components/validateComponent.tsx");

export default function validateComponent(type, type2, modal) {
  let maxLength;
  let maxValues;
  let maxValues2;
  let maxValues3;
  let minLength;
  let minValues;
  let minValues2;
  let minValues3;
  let required3;
  if (null != type2) {
    _modDef38(type2.type === type.type, "component type matches state");
  }
  type = type.type;
  if (Server.ComponentType.BUTTON !== type) {
    if (Server.ComponentType.MENU_ACTION_ITEM !== type) {
      let formatToPlainStringResult3;
      if (Server.ComponentType.STRING_SELECT !== type) {
        if (Server.ComponentType.USER_SELECT !== type) {
          if (Server.ComponentType.ROLE_SELECT !== type) {
            if (Server.ComponentType.MENTIONABLE_SELECT !== type) {
              if (Server.ComponentType.CHANNEL_SELECT !== type) {
                if (Server.ComponentType.TEXT_INPUT === type) {
                  ({ minLength, maxLength, required: required3 } = type);
                  if (null != type2) {
                    let formatToPlainStringResult;
                    if (0 !== type2.value.length) {
                      if (type2.value.length < minLength) {
                        const intl9 = tmp4(1113).intl;
                        const range = { min: minLength, max: maxLength };
                        formatToPlainStringResult = intl9.formatToPlainString(tmp4(1113).t.ONSqYd, range);
                      } else {
                        formatToPlainStringResult = null;
                      }
                    }
                    return formatToPlainStringResult;
                  }
                  let stringResult = null;
                  if (required3) {
                    const intl10 = tmp4(1113).intl;
                    stringResult = intl10.string(tmp4(1113).t.eJEUvD);
                  }
                  formatToPlainStringResult = stringResult;
                } else if (Server.ComponentType.FILE_UPLOAD === type) {
                  let formatToPlainStringResult1;
                  ({ minValues: minValues2, maxValues: maxValues2 } = type);
                  let num3;
                  const required2 = type.required;
                  if (type2 != null) {
                    num3 = type2.uploadIds.length;
                  }
                  if (num3 == null) {
                    num3 = 0;
                  }
                  if (0 === num3) {
                    let stringResult1 = null;
                    if (required2) {
                      const intl8 = tmp4(1113).intl;
                      stringResult1 = intl8.string(tmp4(1113).t.eJEUvD);
                    }
                    formatToPlainStringResult1 = stringResult1;
                  } else if (num3 < minValues2) {
                    const intl7 = tmp4(1113).intl;
                    const obj2 = { minValues: minValues2 };
                    formatToPlainStringResult1 = intl7.formatToPlainString(tmp4(1113).t.pmAt62, obj2);
                  } else {
                    formatToPlainStringResult1 = null;
                    if (num3 > maxValues2) {
                      const intl6 = tmp4(1113).intl;
                      const obj3 = { maxValues: maxValues2 };
                      formatToPlainStringResult1 = intl6.formatToPlainString(tmp4(1113).t.dy6viJ, obj3);
                    }
                  }
                  return formatToPlainStringResult1;
                } else if (Server.ComponentType.RADIO_GROUP === type) {
                  let stringResult2;
                  if (null == type2) {
                    stringResult2 = null;
                    if (tmp12) {
                      const intl5 = tmp4(1113).intl;
                      stringResult2 = intl5.string(tmp4(1113).t.eJEUvD);
                    }
                  } else {
                    stringResult2 = null;
                  }
                  return stringResult2;
                } else if (Server.ComponentType.CHECKBOX_GROUP === type) {
                  let formatToPlainStringResult2;
                  ({ minValues, maxValues } = type);
                  let num;
                  const required = type.required;
                  if (type2 != null) {
                    num = type2.values.length;
                  }
                  if (num == null) {
                    num = 0;
                  }
                  if (0 === num) {
                    let stringResult3 = null;
                    if (required) {
                      const intl4 = tmp4(1113).intl;
                      stringResult3 = intl4.string(tmp4(1113).t.eJEUvD);
                    }
                    formatToPlainStringResult2 = stringResult3;
                  } else if (num < minValues) {
                    const intl3 = tmp4(1113).intl;
                    const obj4 = { count: minValues };
                    formatToPlainStringResult2 = intl3.formatToPlainString(tmp4(1113).t.Jmwzdx, obj4);
                  } else {
                    formatToPlainStringResult2 = null;
                    if (num > maxValues) {
                      const intl2 = tmp4(1113).intl;
                      const obj = { count: maxValues };
                      formatToPlainStringResult2 = intl2.formatToPlainString(tmp4(1113).t.LDvfRP, obj);
                    }
                  }
                  return formatToPlainStringResult2;
                } else if (Server.ComponentType.CHECKBOX === type) {
                  return null;
                } else if (Server.ComponentType.COLOR_PICKER === type) {
                  let stringResult4 = null;
                  if (type.required) {
                    let value;
                    if (type2 != null) {
                      value = type2.value;
                    }
                    stringResult4 = null;
                    if (null == value) {
                      const intl = tmp4(1113).intl;
                      stringResult4 = intl.string(tmp4(1113).t.eJEUvD);
                    }
                  }
                  return stringResult4;
                } else {
                  _modDef38(false, "missing validator for this component");
                }
              }
            }
          }
        }
      }
      ({ minValues: minValues3, maxValues: maxValues3 } = type);
      let num7 = 0;
      const required4 = type.required;
      if (null != type2) {
        let length;
        if (type2.type === Server.ComponentType.STRING_SELECT) {
          length = type2.values.length;
        } else {
          length = type2.selectedOptions.length;
        }
        num7 = length;
      }
      if (0 === num7) {
        let stringResult5 = null;
        const obj5 = { minValues: minValues3, required: required4 };
        const tmp4Result = InteractionComponentUtils;
        if (!tmp4Result.canSelectBeEmpty(obj5, modal)) {
          const intl13 = tmp4(1113).intl;
          stringResult5 = intl13.string(tmp4(1113).t.eJEUvD);
        }
        formatToPlainStringResult3 = stringResult5;
      } else if (num7 < minValues3) {
        const intl12 = tmp4(1113).intl;
        const obj6 = { count: minValues3 };
        formatToPlainStringResult3 = intl12.formatToPlainString(tmp4(1113).t.Jmwzdx, obj6);
      } else {
        formatToPlainStringResult3 = null;
        if (num7 > maxValues3) {
          const intl11 = tmp4(1113).intl;
          const obj7 = { count: maxValues3 };
          formatToPlainStringResult3 = intl11.formatToPlainString(tmp4(1113).t.LDvfRP, obj7);
        }
      }
      return formatToPlainStringResult3;
    }
  }
  return null;
};
