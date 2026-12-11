// Module ID: 9049
// Function ID: 9050
// Dependencies: [9050, 9054, 9058, 9053, 9073, 9066, 9075, 9064, 9065, 9076]

// Module 9049
import nitroFetch from "nitroFetch" /* 9050 */;
import NitroRequest from "NitroRequest" /* 9053 */;
import NitroHeaders from "NitroHeaders" /* 9054 */;
import _mod9058 from "module_9058" /* 9058 */;
import NetworkInspector from "NetworkInspector" /* 9064 */;
import generateCurl from "generateCurl" /* 9065 */;
import hybridObject from "hybridObject" /* 9066 */;
import NitroXMLHttpRequest from "NitroXMLHttpRequest" /* 9073 */;
import _mod9075 from "module_9075" /* 9075 */;
import _asyncToGenerator from "_asyncToGenerator" /* 9076 */;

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
export const Response = _mod9058.NitroResponse;
export const Request = NitroRequest.NitroRequest;
export const XMLHttpRequest = NitroXMLHttpRequest.NitroXMLHttpRequest;
export const NitroFetch = hybridObject.NitroFetch;
export const registerTokenRefresh = _mod9075.registerTokenRefresh;
export const clearTokenRefresh = _mod9075.clearTokenRefresh;
export const callRefreshEndpoint = _mod9075.callRefreshEndpoint;
export const getStoredTokenRefreshConfig = _mod9075.getStoredTokenRefreshConfig;
export const getNestedField = _mod9075.getNestedField;
export const applyTemplate = _mod9075.applyTemplate;
export { NetworkInspector_export as NetworkInspector };
export { generateCurl_export as generateCurl };
export const profileFetch = _asyncToGenerator.profileFetch;
