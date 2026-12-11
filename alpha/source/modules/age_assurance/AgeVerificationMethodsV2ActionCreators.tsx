// Module ID: 8071
// Function ID: 8072
// Name: AgeVerificationMethodsV2ActionCreators
// Dependencies: [5, 502, 1071, 1287, 8039, 572, 2]
// Exports: getAgeVerificationMethodsV2

// Module 8071 (AgeVerificationMethodsV2ActionCreators)
import Constants from "Constants" /* 1071 */;
import HTTPUtils from "HTTPUtils" /* 1287 */;
import SafetyHubUtils from "SafetyHubUtils" /* 8039 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import size from "module_2" /* 2 */;

let c3, suspendedUserToken;

function mapMethodsV2Response(methods) {
  let footer_message;
  let prop;
  obj = {
    methods: methods.map((method) => {
      let external_window;
      let paths;
      let provided_by;
      let tmp3;
      obj = { method: method.method, vendor: method.vendor, title: method.title, description: method.description, providedBy: provided_by, icon: tmp3, externalWindow: external_window };
      provided_by = method.provided_by;
      if (provided_by == null) {
        provided_by = null;
      }
      let icon = method.icon;
      if (icon == null) {
        icon = null;
      }
      tmp3 = null;
      if (null != icon) {
        const obj2 = {
          paths: paths.map((d) => {
              let str;
              obj = { d: d.d, fillRule: str };
              str = undefined;
              if ("evenodd" === d.fill_rule) {
                str = "evenodd";
              }
              return obj;
            })
        };
        paths = icon.paths;
        tmp3 = obj2;
      }
      external_window = method.external_window;
      if (external_window == null) {
        external_window = null;
      }
      return obj;
    }),
    footerMessage: footer_message,
    outageBannerMessage: prop
  };
  methods = methods.methods;
  footer_message = methods.footer_message;
  if (footer_message == null) {
    footer_message = null;
  }
  prop = methods.outage_banner_message;
  if (prop == null) {
    prop = null;
  }
  return obj;
}
let obj = function _requestAgeVerificationMethodsV() {
  obj = _asyncToGenerator(async () => {
    let c1;
    let c2;
    let closure_0 = mapMethodsV2Response;
    const HTTP = HTTPUtils.HTTP;
    const obj4 = { url: Endpoints.AGE_VERIFICATION_METHODS_V2, rejectWithError: true };
    await HTTP.get(obj4);
    return closure_0(arg1.body);
  });
  return obj(...arguments);
};
obj = function _requestAgeVerificationMethodsV2SuspendedUser() {
  obj = _asyncToGenerator(async () => {
    let c1;
    let c2;
    let obj4;
    let closure_0 = mapMethodsV2Response;
    suspendedUserToken = suspendedUserToken.getSuspendedUserToken();
    const HTTP = HTTPUtils.HTTP;
    const request = { url: Endpoints.AGE_VERIFICATION_SUSPENDED_METHODS_V2, body: obj4, rejectWithError: true };
    obj4 = { token: suspendedUserToken };
    await HTTP.post(request);
    return closure_0(arg1.body);
  });
  return obj(...arguments);
};
obj = function _getAgeVerificationMethodsV() {
  obj = _asyncToGenerator(async (arg0, value) => {
    function requestAgeVerificationMethodsV2SuspendedUser() {
      return closure_1_8(...arguments);
    }
    function requestAgeVerificationMethodsV2() {
      return closure_1_7(...arguments);
    }
    if (c3 === 2) {
      c3 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp3 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj3 = { value, done: true };
        return obj3;
      } else {
        return { value: "IconComponent", done: "IconComponent" };
      }
    } else {
      try {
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
            value = undefined;
            const obj10 = SafetyHubUtils;
            if (obj10.isCurrentUserSuspended()) {
              c2 = 2;
              c3 = 1;
              const obj5 = { value: requestAgeVerificationMethodsV2SuspendedUser(), done: false };
              return obj5;
            } else {
              c2 = 1;
              c3 = 1;
              const obj6 = { value: requestAgeVerificationMethodsV2(), done: false };
              return obj6;
            }
          }
        } else {
          if (1 === c2) {
            if (arg0 === 1) {
              c3 = 3;
              throw value;
            } else if (arg0 === 2) {
              c3 = 3;
              const obj7 = { value, done: true };
              return obj7;
            }
          } else if (arg0 === 1) {
            c3 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 3;
            obj = { value, done: true };
            return obj;
          }
          const obj8 = { type: "AGE_VERIFICATION_METHODS_V2_LOAD_SUCCESS", methods: value.methods, footerMessage: value.footerMessage, outageBannerMessage: value.outageBannerMessage };
          const obj2 = closure_129_1(closure_129_2[5]);
          obj2.dispatch(obj8);
          c3 = 3;
          const obj9 = { value, done: true };
          return obj9;
        }
      } catch (tmp13) {
        c3 = 3;
        throw tmp13;
      }
    }
  });
  return obj(...arguments);
};
const Endpoints = Constants.Endpoints;
const result = size.fileFinishedImporting("modules/age_assurance/AgeVerificationMethodsV2ActionCreators.tsx");

export function getAgeVerificationMethodsV2() {
  return obj(...arguments);
}
