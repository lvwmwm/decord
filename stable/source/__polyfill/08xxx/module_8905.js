// Module ID: 8905
// Function ID: 8906
// Dependencies: [8895, 5229, 8891, 8906]

// Module 8905
import normalizeColor from "normalizeColor" /* 8891 */;
import _mod8895 from "module_8895" /* 8895 */;
import _mod8906 from "module_8906" /* 8906 */;
import "module_5229";
import module_5229_mod from "module_5229" /* 5229 */;

let items1;
let module_5229;
let obj2;
let oneOfType;
const items = ["phoneNumber", "link", "address", "calendarEvent", "none", "all"];
const obj = { autoCapitalize: module_5229.oneOf(["none", "sentences", "words", "characters"]), autoCompleteType: module_5229.oneOf(["cc-csc", "cc-exp", "cc-exp-month", "cc-exp-year", "cc-number", "email", "name", "password", "postal-code", "street-address", "tel", "username", "off"]), autoCorrect: module_5229.bool, spellCheck: module_5229.bool, autoFocus: module_5229.bool, allowFontScaling: module_5229.bool, maxFontSizeMultiplier: module_5229.number, editable: module_5229.bool, keyboardType: module_5229.oneOf(["default", "email-address", "numeric", "phone-pad", "number-pad", "ascii-capable", "numbers-and-punctuation", "url", "name-phone-pad", "decimal-pad", "twitter", "web-search", "ascii-capable-number-pad", "visible-password"]), keyboardAppearance: module_5229.oneOf(["default", "light", "dark"]), returnKeyType: module_5229.oneOf(["done", "go", "next", "search", "send", "none", "previous", "default", "emergency-call", "google", "join", "route", "yahoo"]), returnKeyLabel: module_5229.string, maxLength: module_5229.number, numberOfLines: module_5229.number, disableFullscreenUI: module_5229.bool, enablesReturnKeyAutomatically: module_5229.bool, multiline: module_5229.bool, textBreakStrategy: module_5229.oneOf(["simple", "highQuality", "balanced"]), onBlur: module_5229.func, onFocus: module_5229.func, onChange: module_5229.func, onChangeText: module_5229.func, onContentSizeChange: module_5229.func, onTextInput: module_5229.func, onEndEditing: module_5229.func, onSelectionChange: module_5229.func, onSubmitEditing: module_5229.func, onKeyPress: module_5229.func, onLayout: module_5229.func, onScroll: module_5229.func, placeholder: module_5229.string, placeholderTextColor: normalizeColor, scrollEnabled: module_5229.bool, secureTextEntry: module_5229.bool, selectionColor: normalizeColor, selection: module_5229.shape(obj2), value: module_5229.string, defaultValue: module_5229.string, clearButtonMode: module_5229.oneOf(["never", "while-editing", "unless-editing", "always"]), clearTextOnFocus: module_5229.bool, selectTextOnFocus: module_5229.bool, blurOnSubmit: module_5229.bool, style: _mod8906.style, underlineColorAndroid: normalizeColor, inlineImageLeft: module_5229.string, inlineImagePadding: module_5229.number, rejectResponderTermination: module_5229.bool, dataDetectorTypes: oneOfType(items1), caretHidden: module_5229.bool, contextMenuHidden: module_5229.bool, inputAccessoryViewID: module_5229.string, textContentType: module_5229.oneOf(["none", "URL", "addressCity", "addressCityAndState", "addressState", "countryName", "creditCardNumber", "emailAddress", "familyName", "fullStreetAddress", "givenName", "jobTitle", "location", "middleName", "name", "namePrefix", "nameSuffix", "nickname", "organizationName", "postalCode", "streetAddressLine1", "streetAddressLine2", "sublocality", "telephoneNumber", "username", "password", "newPassword", "oneTimeCode"]), showSoftInputOnFocus: module_5229.bool };
const module_8895 = Object.assign(_mod8895);
module_5229 = module_5229_mod;
obj2 = { start: module_5229.number.isRequired, end: module_5229.number };
module_5229 = module_5229_mod;
oneOfType = module_5229.oneOfType;
module_5229 = module_5229_mod;
items1 = [module_5229.oneOf(items), ];
module_5229 = module_5229_mod;
const arrayOf = module_5229.arrayOf;
module_5229 = module_5229_mod;
items1[1] = arrayOf(module_5229.oneOf(items));
module_5229 = module_5229_mod;

export default obj;
