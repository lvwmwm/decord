// Module ID: 8980
// Function ID: 8981
// Dependencies: [8981, 8985, 8989, 8984, 9004, 8997, 9006, 8995, 8996, 9007]

// Module 8980
import nitroFetch from "nitroFetch" /* 8981 */;
import NitroRequest from "NitroRequest" /* 8984 */;
import NitroHeaders from "NitroHeaders" /* 8985 */;
import _mod8989 from "module_8989" /* 8989 */;
import NetworkInspector from "NetworkInspector" /* 8995 */;
import generateCurl from "generateCurl" /* 8996 */;
import hybridObject from "hybridObject" /* 8997 */;
import NitroXMLHttpRequest from "NitroXMLHttpRequest" /* 9004 */;
import _mod9006 from "module_9006" /* 9006 */;
import _asyncToGenerator from "_asyncToGenerator" /* 9007 */;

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
export const Response = _mod8989.NitroResponse;
export const Request = NitroRequest.NitroRequest;
export const XMLHttpRequest = NitroXMLHttpRequest.NitroXMLHttpRequest;
export const NitroFetch = hybridObject.NitroFetch;
export const registerTokenRefresh = _mod9006.registerTokenRefresh;
export const clearTokenRefresh = _mod9006.clearTokenRefresh;
export const callRefreshEndpoint = _mod9006.callRefreshEndpoint;
export const getStoredTokenRefreshConfig = _mod9006.getStoredTokenRefreshConfig;
export const getNestedField = _mod9006.getNestedField;
export const applyTemplate = _mod9006.applyTemplate;
export { NetworkInspector_export as NetworkInspector };
export { generateCurl_export as generateCurl };
export const profileFetch = _asyncToGenerator.profileFetch;
