// Module ID: 9251
// Function ID: 9252
// Dependencies: [9252, 9256, 9260, 9255, 9275, 9268, 9277, 9266, 9267, 9278]

// Module 9251
import nitroFetch from "nitroFetch" /* 9252 */;
import NitroRequest from "NitroRequest" /* 9255 */;
import NitroHeaders from "NitroHeaders" /* 9256 */;
import _mod9260 from "module_9260" /* 9260 */;
import NetworkInspector from "NetworkInspector" /* 9266 */;
import generateCurl from "generateCurl" /* 9267 */;
import hybridObject from "hybridObject" /* 9268 */;
import NitroXMLHttpRequest from "NitroXMLHttpRequest" /* 9275 */;
import _mod9277 from "module_9277" /* 9277 */;
import _asyncToGenerator from "_asyncToGenerator" /* 9278 */;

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
export const Response = _mod9260.NitroResponse;
export const Request = NitroRequest.NitroRequest;
export const XMLHttpRequest = NitroXMLHttpRequest.NitroXMLHttpRequest;
export const NitroFetch = hybridObject.NitroFetch;
export const registerTokenRefresh = _mod9277.registerTokenRefresh;
export const clearTokenRefresh = _mod9277.clearTokenRefresh;
export const callRefreshEndpoint = _mod9277.callRefreshEndpoint;
export const getStoredTokenRefreshConfig = _mod9277.getStoredTokenRefreshConfig;
export const getNestedField = _mod9277.getNestedField;
export const applyTemplate = _mod9277.applyTemplate;
export { NetworkInspector_export as NetworkInspector };
export { generateCurl_export as generateCurl };
export const profileFetch = _asyncToGenerator.profileFetch;
