// Module ID: 9054
// Function ID: 9055
// Dependencies: [9055, 9059, 9063, 9058, 9078, 9071, 9080, 9069, 9070, 9081]

// Module 9054
import nitroFetch from "nitroFetch" /* 9055 */;
import NitroRequest from "NitroRequest" /* 9058 */;
import NitroHeaders from "NitroHeaders" /* 9059 */;
import _mod9063 from "module_9063" /* 9063 */;
import NetworkInspector from "NetworkInspector" /* 9069 */;
import generateCurl from "generateCurl" /* 9070 */;
import hybridObject from "hybridObject" /* 9071 */;
import NitroXMLHttpRequest from "NitroXMLHttpRequest" /* 9078 */;
import _mod9080 from "module_9080" /* 9080 */;
import _asyncToGenerator from "_asyncToGenerator" /* 9081 */;

const NetworkInspector_export = NetworkInspector.NetworkInspector;
const generateCurl_export = generateCurl.generateCurl;

export const fetch = nitroFetch.nitroFetch;
export const nitroFetchOnWorklet = nitroFetch.nitroFetchOnWorklet;
export const prefetch = nitroFetch.prefetch;
export const prefetchOnAppStart = nitroFetch.prefetchOnAppStart;
export const removeFromAutoPrefetch = nitroFetch.removeFromAutoPrefetch;
export const removeAllFromAutoprefetch = nitroFetch.removeAllFromAutoprefetch;
export const __readAutoPrefetchQueue = nitroFetch.__readAutoPrefetchQueue;
export const Headers = NitroHeaders.NitroHeaders;
export const Response = _mod9063.NitroResponse;
export const Request = NitroRequest.NitroRequest;
export const XMLHttpRequest = NitroXMLHttpRequest.NitroXMLHttpRequest;
export const NitroFetch = hybridObject.NitroFetch;
export const registerTokenRefresh = _mod9080.registerTokenRefresh;
export const clearTokenRefresh = _mod9080.clearTokenRefresh;
export const callRefreshEndpoint = _mod9080.callRefreshEndpoint;
export const getStoredTokenRefreshConfig = _mod9080.getStoredTokenRefreshConfig;
export const getNestedField = _mod9080.getNestedField;
export const applyTemplate = _mod9080.applyTemplate;
export { NetworkInspector_export as NetworkInspector };
export { generateCurl_export as generateCurl };
export const profileFetch = _asyncToGenerator.profileFetch;
