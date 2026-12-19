// Module ID: 14257
// Function ID: 14258
// Name: openPhoenixSettings
// Dependencies: [5, 1071, 14258, 8341, 2]
// Exports: openPhoenixSettings

// Module 14257 (openPhoenixSettings)
import Constants from "Constants" /* 1071 */;
import PhoenixEntrypoint from "PhoenixEntrypoint" /* 14258 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import size from "module_2" /* 2 */;

let c2, c3;

let obj = function _openPhoenixSettings() {
  obj = _asyncToGenerator(async (arg0, value) => {
    let obj3;
    if (c3 === 2) {
      c3 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp3 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "JSON", done: "+95" };
      }
    } else {
      try {
        let closure_0;
        c3 = 2;
        if (0 === c2) {
          if (arg0 === 1) {
            c3 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 3;
            const obj4 = { value, done: true };
            return obj4;
          } else {
            let closure_1 = tmp4;
            closure_0 = undefined;
            c2 = 1;
            c3 = 1;
            const obj5 = { value: obj3.getIsPhoenixEntrypointVisible("openPhoenixSettings", true), done: false };
            obj3 = PhoenixEntrypoint;
            return obj5;
          }
        } else if (arg0 === 1) {
          c3 = 3;
          throw value;
        } else if (arg0 === 2) {
          c3 = 3;
          const obj6 = { value, done: true };
          return obj6;
        } else {
          closure_0 = value;
          let tmp9;
          const openUserSettings = closure_129_0(closure_129_1[3]).openUserSettings;
          const tmp10 = closure_129_0(closure_129_1[3]);
          if (closure_0) {
            obj = { screen: closure_129_3.PHOENIX };
            tmp9 = obj;
          }
          openUserSettings(tmp9);
          c3 = 3;
          return { value: "JSON", done: "+95" };
        }
      } catch (tmp17) {
        c3 = 3;
        throw tmp17;
      }
    }
  });
  return obj(...arguments);
};
const UserSettingsSections = Constants.UserSettingsSections;
const result = size.fileFinishedImporting("modules/user_settings/phoenix_launch/native/openPhoenixSettings.tsx");

export function openPhoenixSettings() {
  return obj(...arguments);
}
