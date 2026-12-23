// Module ID: 19509
// Function ID: 19510
// Name: conjureExternalAppName
// Dependencies: [5553, 1114, 4499, 2]
// Exports: conjureVibeyardLinkErrorMessage, parseConjureVibeyardLinkInput

// Module 19509 (conjureExternalAppName)
import intl5 from "intl" /* 1114 */;
import _modDef4499 from "module_4499" /* 4499 */;
import ConjureProjectTypes from "ConjureProjectTypes" /* 5553 */;
import size from "module_2" /* 2 */;

const re3 = /^[a-z0-9](?:[a-z0-9-]{0,62}[a-z0-9])?$/;
const re4 = /^vibe-conjuring-[1-9][0-9]{0,19}$/;
const re5 = /^([a-z][a-z0-9+.-]*):\/\//i;
const re6 = /^([a-z0-9-]+)\.vibeyard\.tools$/;
const re7 = /^(?:\/[A-Za-z0-9_~-][A-Za-z0-9._~-]*)*\/?$/;
const result = size.fileFinishedImporting("modules/conjure/publish/conjureExternalAppName.tsx");

export const CONJURE_EXTERNAL_APP_NAME_MAX_LENGTH = 343;
export const CONJURE_EXTERNAL_APP_NAME_PLACEHOLDER = "my-app";
export function parseConjureVibeyardLinkInput(str) {
  let arr3;
  let obj2;
  let substr1;
  const trimmed = str.trim();
  const match = re5.exec(trimmed);
  if (null != match) {
    str = match[1];
    if ("https" !== str.toLowerCase()) {
      return { ok: false, reason: "invalid_url" };
    }
  }
  let substr = trimmed;
  if (null != match) {
    substr = trimmed.slice(match[0].length);
  }
  const searchResult = substr.search(/[/?#]/);
  let str3 = substr;
  if (-1 !== searchResult) {
    str3 = substr.slice(0, searchResult);
  }
  let formatted = str3.toLowerCase();
  let str4 = "/";
  if (-1 !== searchResult) {
    str4 = substr.slice(searchResult);
  }
  if (null != match) {
    const match1 = re6.exec(formatted);
    if (null == match1) {
      return { ok: false, reason: "invalid_url" };
    } else {
      arr3 = match1[1];
    }
  } else {
    arr3 = formatted;
  }
  if (re3.test(arr3)) {
    let obj;
    if (re4.test(arr3)) {
      obj = { ok: false, reason: "conjuring_app" };
    } else {
      if (str4.length <= 256) {
        if (re7.test(str4)) {
          obj = { ok: true, app: arr3, path: str4, normalizedInput: trimmed, suggestedProjectName: substr1 };
          let str7 = arr3;
          if (arr3.startsWith("vibe-")) {
            const diff = arr3.length - 5;
            str7 = arr3;
            if (diff >= ConjureProjectTypes.MIN_PROJECT_NAME_LENGTH) {
              str7 = arr3.slice(5);
            }
          }
          const parts = str7.split("-");
          const found = parts.filter((item) => "" !== item);
          const mapped = found.map((arr) => {
            const str = arr[0];
            const formatted = str.toUpperCase();
            return formatted + arr.slice(1);
          });
          const str10 = mapped.join(" ");
          const trimmed1 = str10.trim();
          if (trimmed1.length >= ConjureProjectTypes.MIN_PROJECT_NAME_LENGTH) {
            substr1 = trimmed1.slice(0, tmp10(5553).MAX_PROJECT_NAME_LENGTH);
          } else {
            substr1 = arr3.slice(0, tmp10(5553).MAX_PROJECT_NAME_LENGTH);
          }
        }
      }
      obj = { ok: false, reason: "invalid_path" };
    }
    obj2 = obj;
  } else {
    obj2 = { ok: false, reason: "invalid_app_name" };
  }
  return obj2;
}
export function conjureVibeyardLinkErrorMessage(reason) {
  if ("invalid_url" === reason) {
    const intl4 = intl5.intl;
    return intl4.string(_modDef4499["8ANI4O"]);
  } else if ("invalid_app_name" === reason) {
    const intl3 = intl5.intl;
    return intl3.string(_modDef4499.bEbFoO);
  } else if ("conjuring_app" === reason) {
    const intl2 = intl5.intl;
    return intl2.string(_modDef4499["+QrtrK"]);
  } else if ("invalid_path" === reason) {
    const intl = intl5.intl;
    return intl.string(_modDef4499["74yo/H"]);
  }
}
