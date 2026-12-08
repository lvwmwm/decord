// Module ID: 8986
// Function ID: 8987
// Dependencies: [8987, 8991, 8995, 8990, 9010, 9003, 9012, 9001, 9002, 9013]

// Module 8986
import nitroFetch from "nitroFetch" /* 8987 */;
import NitroRequest from "NitroRequest" /* 8990 */;
import NitroHeaders from "NitroHeaders" /* 8991 */;
import _mod8995 from "module_8995" /* 8995 */;
import NetworkInspector from "NetworkInspector" /* 9001 */;
import generateCurl from "generateCurl" /* 9002 */;
import hybridObject from "hybridObject" /* 9003 */;
import NitroXMLHttpRequest from "NitroXMLHttpRequest" /* 9010 */;
import _mod9012 from "module_9012" /* 9012 */;
import _asyncToGenerator from "_asyncToGenerator" /* 9013 */;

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
export const Response = _mod8995.NitroResponse;
export const Request = NitroRequest.NitroRequest;
export const XMLHttpRequest = NitroXMLHttpRequest.NitroXMLHttpRequest;
export const NitroFetch = hybridObject.NitroFetch;
export const registerTokenRefresh = _mod9012.registerTokenRefresh;
export const clearTokenRefresh = _mod9012.clearTokenRefresh;
export const callRefreshEndpoint = _mod9012.callRefreshEndpoint;
export const getStoredTokenRefreshConfig = _mod9012.getStoredTokenRefreshConfig;
export const getNestedField = _mod9012.getNestedField;
export const applyTemplate = _mod9012.applyTemplate;
export { NetworkInspector_export as NetworkInspector };
export { generateCurl_export as generateCurl };
export const profileFetch = _asyncToGenerator.profileFetch;
