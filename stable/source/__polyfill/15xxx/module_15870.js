// Module ID: 15870
// Function ID: 15871
// Dependencies: [15871, 15875, 15878]

// Module 15870
import _mod15871 from "module_15871" /* 15871 */;
import _mod15875 from "module_15875" /* 15875 */;
import _mod15878 from "module_15878" /* 15878 */;

const obj = {};
const _URL = _mod15871.URL;
_URL.install(obj);
const _URLSearchParams = _mod15871.URLSearchParams;
_URLSearchParams.install(obj);
({ URL: exports.URL, URLSearchParams: exports.URLSearchParams } = obj);

export const parseURL = _mod15875.parseURL;
export const basicURLParse = _mod15875.basicURLParse;
export const serializeURL = _mod15875.serializeURL;
export const serializeHost = _mod15875.serializeHost;
export const serializeInteger = _mod15875.serializeInteger;
export const serializeURLOrigin = _mod15875.serializeURLOrigin;
export const setTheUsername = _mod15875.setTheUsername;
export const setThePassword = _mod15875.setThePassword;
export const cannotHaveAUsernamePasswordPort = _mod15875.cannotHaveAUsernamePasswordPort;
export const percentDecode = _mod15878.percentDecode;
