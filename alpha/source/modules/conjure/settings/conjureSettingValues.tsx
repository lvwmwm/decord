// Module ID: 11166
// Function ID: 11167
// Name: conjureSettingValues
// Dependencies: [32, 2]
// Exports: conjureSecretsSubmission, conjureSettingBaseline, conjureSettingDraftIsNoEdit, conjureSettingDraftMatchesStored, conjureSettingFilledValue, conjureSettingValuesEqual, conjureSettingValuesSubmission, mergeSubmittedConnections, mergeSubmittedSecretStates, mergeSubmittedSettingValues

// Module 11166 (conjureSettingValues)
import _slicedToArray_mod from "_slicedToArray" /* 32 */;
import size from "module_2" /* 2 */;

let set;

function conjureSettingSubmitValue(found, num) {
  if ("number" === found.type) {
    if (typeof num === "number") {
      return num;
    } else {
      const _String2 = String;
      const str6 = String(num);
      const str7 = str6.trim();
      if ("" === str7) {
        return null;
      } else {
        const _Number = Number;
        const NumberResult = Number(str7.replace(",", "."));
        const _Number2 = Number;
        let tmp4;
        if (Number.isFinite(NumberResult)) {
          tmp4 = NumberResult;
        }
        return tmp4;
      }
    }
  } else if (true === found.multiple) {
    const _Array = Array;
    found = num;
    if (!Array.isArray(num)) {
      const _String = String;
      const str = String(num);
      const parts = str.split(/[\s,]+/);
      found = parts.filter((item) => "" !== item);
    }
    if (0 === found.length) {
      let items = null;
      if ("game" === found.type) {
        const _Array2 = Array;
        items = null;
        if (Array.isArray(num)) {
          items = [];
        }
      }
      found = items;
    }
    return found;
  } else {
    let tmp;
    if (typeof num !== "string") {
      tmp = num;
    } else {
      tmp = null;
    }
    return tmp;
  }
}
let _slicedToArray = _slicedToArray_mod;
const result = size.fileFinishedImporting("modules/conjure/settings/conjureSettingValues.tsx");

export { conjureSettingSubmitValue };
export function conjureSettingValuesEqual(arg0, arg1) {
  const json = JSON.stringify(arg0);
  return json === JSON.stringify(arg1);
}
export function conjureSettingBaseline(type, arg1) {
  let tmp = arg1;
  if (arg1 == null) {
    tmp = "checkbox" !== type.type && null;
  }
  return tmp;
}
export function conjureSettingFilledValue(schema, found) {
  let tmp2;
  if (null != schema.values[found.key]) {
    if ("" !== schema.values[found.key]) {
      tmp2 = tmp;
    }
  }
  return tmp2;
}
export function conjureSettingDraftMatchesStored(schema, arg1, str) {
  let closure_0 = arg1;
  let found;
  if (schema != null) {
    schema = schema.schema;
    found = schema.find((key) => key.key === closure_0);
  }
  if (null == found) {
    return false;
  } else {
    let tmp2;
    if (schema != null) {
      tmp2 = schema.values[arg1];
    }
    if (tmp2 == null) {
      tmp2 = "checkbox" !== found.type && "";
    }
    const _JSON = JSON;
    const _JSON2 = JSON;
    const json = JSON.stringify(str);
    let tmp7 = json === JSON.stringify(tmp2);
    if (!tmp7) {
      let tmp8 = typeof str === "string";
      if (typeof str === "string") {
        tmp8 = typeof tmp2 === "number";
      }
      if (tmp8) {
        const _String = String;
        tmp8 = str === String(tmp2);
      }
      tmp7 = tmp8;
    }
    return tmp7;
  }
}
export function conjureSettingDraftIsNoEdit(schema, arg1, arg2) {
  let closure_0 = arg1;
  let found;
  if (schema != null) {
    schema = schema.schema;
    found = schema.find((key) => key.key === closure_0);
  }
  if (null == found) {
    return false;
  } else {
    const tmp4 = conjureSettingSubmitValue(found, arg2);
    let tmp5 = undefined !== tmp4;
    if (tmp5) {
      let tmp6;
      if (schema != null) {
        tmp6 = schema.values[arg1];
      }
      if (tmp6 == null) {
        tmp6 = "checkbox" !== found.type && null;
      }
      const _JSON = JSON;
      const _JSON2 = JSON;
      const json = JSON.stringify(tmp4);
      tmp5 = json === JSON.stringify(tmp6);
    }
    return tmp5;
  }
}
export function conjureSettingValuesSubmission(stateFromStores, arg1) {
  let obj3;
  _slicedToArray = stateFromStores;
  const values = {};
  function _loop(arg0) {
    let closure_0 = arg0;
    let found;
    if (closure_0 != null) {
      const schema = tmp.schema;
      found = schema.find((key) => key.key === closure_0);
    }
    if (null == found) {
      return 0;
    } else {
      const tmp5 = conjureSettingSubmitValue(found, closure_2);
      if (undefined !== tmp5) {
        let tmp6;
        if (closure_0 != null) {
          tmp6 = tmp.values[arg0];
        }
        if (tmp6 == null) {
          tmp6 = "checkbox" !== found.type && null;
        }
        const _JSON = JSON;
        const _JSON2 = JSON;
        const json = JSON.stringify(tmp5);
        if (json !== JSON.stringify(tmp6)) {
          obj[arg0] = tmp5;
        }
      }
      return 0;
    }
  }
  const entries = Object.entries(arg1);
  const tmp2 = entries[Symbol.iterator]();
  while (tmp2 !== undefined) {
    let tmp5 = _slicedToArray(tmp3, 2);
    let closure_2 = tmp5[1];
    let _loopResult = _loop(tmp5[0]);
    continue;
  }
  if (Object.keys(values).length > 0) {
    obj3 = { values };
    const obj2 = { values };
  } else {
    obj3 = {};
  }
  return obj3;
}
export function conjureSecretsSubmission(memo, secrets) {
  let closure_0 = memo;
  if (0 === Object.keys(secrets).length) {
    return {};
  } else {
    let obj4;
    const obj2 = {};
    const _Object2 = Object;
    function _loop2(arg0) {
      closure_0 = arg0;
      if (null == closure_2) {
        return 1;
      } else {
        const found = closure_0.find((key) => key.key === closure_0);
        let hosts;
        if (found != null) {
          hosts = found.hosts;
        }
        const tmp4 = null != hosts && hosts.length > 0;
        if (tmp4) {
          obj2[arg0] = hosts;
        }
      }
    }
    const entries = Object.entries(secrets);
    const tmp12 = entries[Symbol.iterator]();
    while (tmp12 !== undefined) {
      let tmp4 = _slicedToArray;
      let tmp5 = _slicedToArray(tmp2, 2);
      let closure_2 = tmp5[1];
      let _loop2Result = _loop2(tmp5[0]);
      continue;
    }
    const _Object = Object;
    const obj = { secrets };
    if (Object.keys(obj2).length > 0) {
      obj4 = { hosts: obj2 };
      const obj3 = { hosts: obj2 };
    } else {
      obj4 = {};
    }
    const merged = Object.assign(obj4);
    return obj;
  }
}
export function mergeSubmittedSettingValues(values, values2) {
  let tmp7;
  let tmp8;
  let obj = values2;
  const obj3 = {};
  const merged = Object.assign(values);
  const _Object = Object;
  if (values2 == null) {
    obj = {};
  }
  const entries1 = entries(obj);
  const tmp3 = entries1[Symbol.iterator]();
  while (tmp3 !== undefined) {
    let tmp6 = _slicedToArray(tmp4, 2);
    [tmp7, tmp8] = tmp6;
    if (null == tmp8) {
      delete obj2[tmp7];
    } else {
      obj3[tmp7] = tmp9;
    }
    continue;
  }
  return obj3;
}
export function mergeSubmittedSecretStates(schema, secrets, secrets2) {
  if (null == secrets2) {
    const items = [];
    HermesBuiltin.arraySpread(items, secrets, 0);
    return items;
  } else {
    const _Set = Set;
    const found = secrets.filter((set) => set.set);
    const self = this;
    const self2 = this;
    set = new Set(found.map((name) => name.name));
    const _Object = Object;
    const entries = Object.entries(secrets2);
    const tmp25 = set;
    const tmp28 = entries[Symbol.iterator]();
    while (tmp28 !== undefined) {
      let tmp6 = _slicedToArray(tmp3, 2);
      let first = tmp6[0];
      if (null == tmp6[1]) {
        let deleteResult = set.delete(first);
      } else {
        let addResult = set.add(first);
      }
      continue;
    }
    const found1 = schema.filter((type) => "secret" === type.type);
    const mapped = found1.map((key) => key.key);
    const items1 = [];
    const items2 = [];
    const arraySpreadResult4 = HermesBuiltin.arraySpread(items1, mapped.map((name) => {
      const obj = { name, set: set.has(name) };
      return obj;
    }), 0);
    HermesBuiltin.arraySpread(items2, tmp25, 0);
    const found2 = items2.filter((item) => !mapped.includes(item));
    HermesBuiltin.arraySpread(items1, found2.map((name) => ({ name, set: true })), arraySpreadResult4);
    return items1;
  }
}
export function mergeSubmittedConnections(connections, arr2) {
  if (null != connections) {
    const _Set = Set;
    const found = arr2.filter((set) => set.set);
    const self = this;
    const self2 = this;
    set = new Set(found.map((name) => name.name));
    return connections.map((type) => {
      let hasItem;
      const str = type.type;
      const str2 = str.toUpperCase();
      const replaced = str2.replace(/-/g, "_");
      const obj = { configured: hasItem };
      const merged = Object.assign(type);
      hasItem = set.has("" + replaced + "_CLIENT_ID");
      const obj2 = set;
      if (hasItem) {
        const _HermesInternal = HermesInternal;
        hasItem = obj2.has("" + replaced + "_CLIENT_SECRET");
      }
      return obj;
    });
  }
}
