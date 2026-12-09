// Module ID: 16209
// Function ID: 16210
// Dependencies: [16210, 16214, 16217]

// Module 16209
import _mod16210 from "module_16210" /* 16210 */;
import _mod16214 from "module_16214" /* 16214 */;
import _mod16217 from "module_16217" /* 16217 */;

const obj = {};
const _URL = _mod16210.URL;
_URL.install(obj);
const _URLSearchParams = _mod16210.URLSearchParams;
_URLSearchParams.install(obj);
({ URL: exports.URL, URLSearchParams: exports.URLSearchParams } = obj);

export const parseURL = _mod16214.parseURL;
export const basicURLParse = _mod16214.basicURLParse;
export const serializeURL = _mod16214.serializeURL;
export const serializeHost = _mod16214.serializeHost;
export const serializeInteger = _mod16214.serializeInteger;
export const serializeURLOrigin = _mod16214.serializeURLOrigin;
export const setTheUsername = _mod16214.setTheUsername;
export const setThePassword = _mod16214.setThePassword;
export const cannotHaveAUsernamePasswordPort = _mod16214.cannotHaveAUsernamePasswordPort;
export const percentDecode = _mod16217.percentDecode;
