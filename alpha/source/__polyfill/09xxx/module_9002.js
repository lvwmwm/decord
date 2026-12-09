// Module ID: 9002
// Function ID: 9003
// Dependencies: [9003, 9007, 9011, 9006, 9026, 9019, 9028, 9017, 9018, 9029]

// Module 9002
import nitroFetch from "nitroFetch" /* 9003 */;
import NitroRequest from "NitroRequest" /* 9006 */;
import NitroHeaders from "NitroHeaders" /* 9007 */;
import _mod9011 from "module_9011" /* 9011 */;
import NetworkInspector from "NetworkInspector" /* 9017 */;
import generateCurl from "generateCurl" /* 9018 */;
import hybridObject from "hybridObject" /* 9019 */;
import NitroXMLHttpRequest from "NitroXMLHttpRequest" /* 9026 */;
import _mod9028 from "module_9028" /* 9028 */;
import _asyncToGenerator from "_asyncToGenerator" /* 9029 */;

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
export const Response = _mod9011.NitroResponse;
export const Request = NitroRequest.NitroRequest;
export const XMLHttpRequest = NitroXMLHttpRequest.NitroXMLHttpRequest;
export const NitroFetch = hybridObject.NitroFetch;
export const registerTokenRefresh = _mod9028.registerTokenRefresh;
export const clearTokenRefresh = _mod9028.clearTokenRefresh;
export const callRefreshEndpoint = _mod9028.callRefreshEndpoint;
export const getStoredTokenRefreshConfig = _mod9028.getStoredTokenRefreshConfig;
export const getNestedField = _mod9028.getNestedField;
export const applyTemplate = _mod9028.applyTemplate;
export { NetworkInspector_export as NetworkInspector };
export { generateCurl_export as generateCurl };
export const profileFetch = _asyncToGenerator.profileFetch;
