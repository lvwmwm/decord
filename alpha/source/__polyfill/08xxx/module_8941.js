// Module ID: 8941
// Function ID: 8942
// Dependencies: [8942, 8946, 8950, 8945, 8965, 8958, 8967, 8956, 8957, 8968]

// Module 8941
import nitroFetch from "nitroFetch" /* 8942 */;
import NitroRequest from "NitroRequest" /* 8945 */;
import NitroHeaders from "NitroHeaders" /* 8946 */;
import _mod8950 from "module_8950" /* 8950 */;
import NetworkInspector from "NetworkInspector" /* 8956 */;
import generateCurl from "generateCurl" /* 8957 */;
import hybridObject from "hybridObject" /* 8958 */;
import NitroXMLHttpRequest from "NitroXMLHttpRequest" /* 8965 */;
import _mod8967 from "module_8967" /* 8967 */;
import _asyncToGenerator from "_asyncToGenerator" /* 8968 */;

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
export const Response = _mod8950.NitroResponse;
export const Request = NitroRequest.NitroRequest;
export const XMLHttpRequest = NitroXMLHttpRequest.NitroXMLHttpRequest;
export const NitroFetch = hybridObject.NitroFetch;
export const registerTokenRefresh = _mod8967.registerTokenRefresh;
export const clearTokenRefresh = _mod8967.clearTokenRefresh;
export const callRefreshEndpoint = _mod8967.callRefreshEndpoint;
export const getStoredTokenRefreshConfig = _mod8967.getStoredTokenRefreshConfig;
export const getNestedField = _mod8967.getNestedField;
export const applyTemplate = _mod8967.applyTemplate;
export { NetworkInspector_export as NetworkInspector };
export { generateCurl_export as generateCurl };
export const profileFetch = _asyncToGenerator.profileFetch;
