// Module ID: 17358
// Function ID: 17359
// Name: ConsentActionCreators
// Dependencies: [6074, 1392, 1071, 572, 1114, 1289, 2]
// Exports: fetchConsents, setConsents

// Module 17358 (ConsentActionCreators)
import DispatcherDefault from "Dispatcher" /* 572 */;
import Constants from "Constants" /* 1071 */;
import intl3 from "intl" /* 1114 */;
import ConsentStore from "ConsentStore" /* 6074 */;
import UserStore from "UserStore" /* 1392 */;
import size from "module_2" /* 2 */;

function handleRequestFailure(status) {
  let message;
  if (status.status >= 500) {
    if (status.status <= 599) {
      const intl2 = intl3.intl;
      message = intl2.string(intl3.t.cvJdtg);
    }
    const _Error = Error;
    const self = this;
    const self2 = this;
    const error = new Error(message);
    throw error;
  }
  if (null != status) {
    if (null != status.body) {
      if (null != status.body.message) {
        message = status.body.message;
      }
    }
  }
  const intl = intl3.intl;
  message = intl.string(intl3.t.cvJdtg);
}
const Endpoints = Constants.Endpoints;
const result = size.fileFinishedImporting("actions/ConsentActionCreators.tsx");

export function fetchConsents() {
  let obj2;
  const currentUser = UserStore.getCurrentUser();
  let id;
  if (currentUser != null) {
    id = currentUser.id;
  }
  const sessionVersion = ConsentStore.sessionVersion;
  const HTTP = id(1289).HTTP;
  const get = HTTP.get;
  const obj = { url: Endpoints.SETTINGS_CONSENT, oldFormErrors: true, rejectWithError: obj2.rejectWithMigratedError() };
  obj2 = id(1289);
  const value = get(obj);
  return value.then((body) => {
    let obj2;
    let tmp = null != body && null != body.body && null != id;
    if (tmp) {
      const currentUser = UserStore.getCurrentUser();
      const tmp3 = id;
      id = undefined;
      if (currentUser != null) {
        id = currentUser.id;
      }
      tmp = tmp3 === id;
    }
    if (tmp) {
      tmp = sessionVersion === ConsentStore.sessionVersion;
    }
    if (tmp) {
      const obj = { type: "UPDATE_CONSENTS", userId: id, consents: obj2 };
      obj2 = {};
      const dispatch = DispatcherDefault.dispatch;
      DispatcherDefault;
      const merged = Object.assign(body.body);
      dispatch(obj);
    }
    return body.body;
  }, (body) => {
    const error = new Error(body.body.message);
    return reject(error);
  });
}
export function setConsents(items, items2) {
  let obj2;
  let currentUser = UserStore.getCurrentUser();
  let id;
  if (currentUser != null) {
    id = currentUser.id;
  }
  const sessionVersion = ConsentStore.sessionVersion;
  const HTTP = id(1289).HTTP;
  const request = { url: Endpoints.SETTINGS_CONSENT, body: { grant: items, revoke: items2 }, oldFormErrors: true, rejectWithError: obj2.rejectWithMigratedError() };
  const post = HTTP.post;
  obj2 = id(1289);
  const postResult = post(request);
  return postResult.then((body) => {
    let obj2;
    let tmp = null != body && null != body.body && null != id;
    if (tmp) {
      const currentUser = UserStore.getCurrentUser();
      const tmp3 = id;
      id = undefined;
      if (currentUser != null) {
        id = currentUser.id;
      }
      tmp = tmp3 === id;
    }
    if (tmp) {
      tmp = sessionVersion === ConsentStore.sessionVersion;
    }
    if (tmp) {
      const obj = { type: "UPDATE_CONSENTS", userId: id, consents: obj2 };
      obj2 = {};
      const dispatch = DispatcherDefault.dispatch;
      DispatcherDefault;
      const merged = Object.assign(body.body);
      dispatch(obj);
    }
    return body.body;
  }, handleRequestFailure);
}
