// Module ID: 16211
// Function ID: 16212
// Dependencies: [16212, 16216, 16219]

// Module 16211
import _mod16212 from "module_16212" /* 16212 */;
import _mod16216 from "module_16216" /* 16216 */;
import _mod16219 from "module_16219" /* 16219 */;

const obj = {};
const _URL = _mod16212.URL;
_URL.install(obj);
const _URLSearchParams = _mod16212.URLSearchParams;
_URLSearchParams.install(obj);
({ URL: exports.URL, URLSearchParams: exports.URLSearchParams } = obj);

export const parseURL = _mod16216.parseURL;
export const basicURLParse = _mod16216.basicURLParse;
export const serializeURL = _mod16216.serializeURL;
export const serializeHost = _mod16216.serializeHost;
export const serializeInteger = _mod16216.serializeInteger;
export const serializeURLOrigin = _mod16216.serializeURLOrigin;
export const setTheUsername = _mod16216.setTheUsername;
export const setThePassword = _mod16216.setThePassword;
export const cannotHaveAUsernamePasswordPort = _mod16216.cannotHaveAUsernamePasswordPort;
export const percentDecode = _mod16219.percentDecode;
