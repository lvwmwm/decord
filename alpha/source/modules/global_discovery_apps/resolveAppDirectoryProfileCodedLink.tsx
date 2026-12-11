// Module ID: 20392
// Function ID: 20393
// Name: resolveAppDirectoryProfileCodedLink
// Dependencies: [5, 2171, 7667, 13043, 2]
// Exports: default

// Module 20392 (resolveAppDirectoryProfileCodedLink)
import ApplicationActionCreators from "ApplicationActionCreators" /* 7667 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import ApplicationStore from "ApplicationStore" /* 2171 */;
import size from "module_2" /* 2 */;

let c3, c4;

let obj = function _resolveAppDirectoryProfileCodedLink() {
  obj = _asyncToGenerator(async (arg0, value) => {
    let obj3;
    let closure_0 = arg0;
    if (c4 === 2) {
      c4 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp3 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "IconComponent", done: "IconComponent" };
      }
    } else {
      try {
        c4 = 2;
        if (0 === c3) {
          if (arg0 === 1) {
            c4 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 3;
            const obj4 = { value, done: true };
            return obj4;
          } else {
            let closure_2 = tmp4;
            let closure_1 = tmp;
            c3 = 1;
            c4 = 1;
            const obj5 = { value: obj3.fetchApplication(closure_0, { opportunistic: true }), done: false };
            obj3 = ApplicationActionCreators;
            return obj5;
          }
        } else if (arg0 === 1) {
          c4 = 3;
          throw value;
        } else if (arg0 === 2) {
          c4 = 3;
          const obj6 = { value, done: true };
          return obj6;
        } else {
          if (null != closure_130_3.getApplication(closure_0)) {
            obj = closure_130_0(closure_130_1[3]);
            const embedApplication = obj.getEmbedApplication(closure_0);
          }
          c4 = 3;
          return { value: "IconComponent", done: "IconComponent" };
        }
      } catch (tmp19) {
        c4 = 3;
        throw tmp19;
      }
    }
  });
  return obj(...arguments);
};
const result = size.fileFinishedImporting("modules/global_discovery_apps/resolveAppDirectoryProfileCodedLink.tsx");

export default function resolveAppDirectoryProfileCodedLink() {
  return obj(...arguments);
};
