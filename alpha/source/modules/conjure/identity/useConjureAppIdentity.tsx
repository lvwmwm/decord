// Module ID: 11082
// Function ID: 11083
// Name: useConjureAppIdentity
// Dependencies: [1392, 5552, 504, 7836, 2]
// Exports: default

// Module 11082 (useConjureAppIdentity)
import UserStore from "UserStore" /* 1392 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5552 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

const set = new Set(["image/png", "image/jpeg", "image/gif", "image/webp"]);
const result = size.fileFinishedImporting("modules/conjure/identity/useConjureAppIdentity.tsx");

export default function useConjureAppIdentity(arg0) {
  let closure_0;
  let coverImageURL;
  let data;
  let isLoading;
  let stateFromStores;
  let str;
  let tmp6;
  _require = arg0;
  const items = [ConjureProjectStore];
  const items1 = [arg0];
  const obj = require("get initialized");
  stateFromStores = obj.useStateFromStores(items, () => {
    const project = ConjureProjectStore.getProject(closure_0);
    let prop;
    if (project != null) {
      prop = project.preview_application_id;
    }
    return prop;
  }, items1);
  const obj2 = require("ApplicationActionCreators");
  const application = obj2.useApplication(stateFromStores);
  ({ data, isLoading } = application);
  const items2 = [UserStore];
  const items3 = [stateFromStores];
  let iconURL;
  const obj3 = require("get initialized");
  const stateFromStores1 = obj3.useStateFromStores(items2, () => {
    let user;
    if (null != stateFromStores) {
      user = UserStore.getUser(tmp);
    }
    let bot;
    if (user != null) {
      bot = user.bot;
    }
    let avatarURL = null;
    if (true === bot) {
      avatarURL = null;
      if (null != user.avatar) {
        avatarURL = user.getAvatarURL(undefined, 160);
      }
    }
    return avatarURL;
  }, items3);
  if (data != null) {
    iconURL = data.getIconURL(160);
  }
  if (iconURL == null) {
    iconURL = stateFromStores1;
  }
  const obj4 = { iconURL, description: str, coverURL: coverImageURL, loaded: tmp6 };
  str = undefined;
  if (data != null) {
    str = data.description;
  }
  if (str == null) {
    str = "";
  }
  coverImageURL = undefined;
  if (data != null) {
    coverImageURL = data.getCoverImageURL(720);
  }
  if (coverImageURL == null) {
    coverImageURL = null;
  }
  tmp6 = null == stateFromStores;
  if (!tmp6) {
    tmp6 = true !== isLoading && null != data;
  }
  return obj4;
};
export const MAX_CONJURE_APP_ICON_BYTES = 2097152;
export const CONJURE_APP_ICON_EXTENSIONS = ["png", "jpg", "jpeg", "gif", "webp"];
export const CONJURE_APP_IMAGE_TYPES = set;
