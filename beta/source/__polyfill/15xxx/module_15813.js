// Module ID: 15813
// Function ID: 15814
// Dependencies: [15814, 15818, 15821]

// Module 15813
import _mod15814 from "module_15814" /* 15814 */;
import _mod15818 from "module_15818" /* 15818 */;
import _mod15821 from "module_15821" /* 15821 */;

const obj = {};
const _URL = _mod15814.URL;
_URL.install(obj);
const _URLSearchParams = _mod15814.URLSearchParams;
_URLSearchParams.install(obj);
({ URL: exports.URL, URLSearchParams: exports.URLSearchParams } = obj);

export const parseURL = _mod15818.parseURL;
export const basicURLParse = _mod15818.basicURLParse;
export const serializeURL = _mod15818.serializeURL;
export const serializeHost = _mod15818.serializeHost;
export const serializeInteger = _mod15818.serializeInteger;
export const serializeURLOrigin = _mod15818.serializeURLOrigin;
export const setTheUsername = _mod15818.setTheUsername;
export const setThePassword = _mod15818.setThePassword;
export const cannotHaveAUsernamePasswordPort = _mod15818.cannotHaveAUsernamePasswordPort;
export const percentDecode = _mod15821.percentDecode;
