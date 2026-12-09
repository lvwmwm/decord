// Module ID: 8978
// Function ID: 8979
// Dependencies: [8979, 8983, 8987, 8982, 9002, 8995, 9004, 8993, 8994, 9005]

// Module 8978
import nitroFetch from "nitroFetch" /* 8979 */;
import NitroRequest from "NitroRequest" /* 8982 */;
import NitroHeaders from "NitroHeaders" /* 8983 */;
import _mod8987 from "module_8987" /* 8987 */;
import NetworkInspector from "NetworkInspector" /* 8993 */;
import generateCurl from "generateCurl" /* 8994 */;
import hybridObject from "hybridObject" /* 8995 */;
import NitroXMLHttpRequest from "NitroXMLHttpRequest" /* 9002 */;
import _mod9004 from "module_9004" /* 9004 */;
import _asyncToGenerator from "_asyncToGenerator" /* 9005 */;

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
export const Response = _mod8987.NitroResponse;
export const Request = NitroRequest.NitroRequest;
export const XMLHttpRequest = NitroXMLHttpRequest.NitroXMLHttpRequest;
export const NitroFetch = hybridObject.NitroFetch;
export const registerTokenRefresh = _mod9004.registerTokenRefresh;
export const clearTokenRefresh = _mod9004.clearTokenRefresh;
export const callRefreshEndpoint = _mod9004.callRefreshEndpoint;
export const getStoredTokenRefreshConfig = _mod9004.getStoredTokenRefreshConfig;
export const getNestedField = _mod9004.getNestedField;
export const applyTemplate = _mod9004.applyTemplate;
export { NetworkInspector_export as NetworkInspector };
export { generateCurl_export as generateCurl };
export const profileFetch = _asyncToGenerator.profileFetch;
