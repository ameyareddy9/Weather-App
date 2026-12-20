/*
 * ATTENTION: An "eval-source-map" devtool has been used.
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file with attached SourceMaps in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
/******/ var __webpack_modules__ = ({

/***/ "./src/display.js"
/*!************************!*\
  !*** ./src/display.js ***!
  \************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   render: () => (/* binding */ render)\n/* harmony export */ });\nlet unit = localStorage.getItem(\"unit\") === \"F\" ? \"F\" : \"C\";\nlet lastData = null;\n\nfunction formatTemp(celsius) {\n  if (unit === \"F\") return `${(celsius * 9 / 5 + 32).toFixed(1)}°F`;\n  return `${celsius}°C`;\n}\n\nfunction showTemp() {\n  if (!lastData) return;\n  document.getElementById(\"temp\").textContent = formatTemp(lastData.temp);\n  document.getElementById(\"unit-toggle\").textContent =\n    unit === \"C\" ? \"Switch to °F\" : \"Switch to °C\";\n}\n\ndocument.getElementById(\"unit-toggle\").addEventListener(\"click\", () => {\n  unit = unit === \"C\" ? \"F\" : \"C\";\n  localStorage.setItem(\"unit\", unit);   // remembered until toggled again\n  showTemp();\n});\n\nfunction render(data) {\n  const result = document.getElementById(\"result\");\n  const status = document.getElementById(\"status\");\n\n  if (!data) {\n    lastData = null;\n    result.hidden = true;\n    status.textContent = \"Couldn't find that location. Try adding the country.\";\n    status.hidden = false;\n    return;\n  }\n\n  lastData = data;\n  status.hidden = true;\n\n  document.getElementById(\"address\").textContent = data.address;\n  document.getElementById(\"date\").textContent = data.date;\n  document.getElementById(\"description\").textContent = data.description;\n  showTemp();\n\n  result.hidden = false;\n}\n\n;//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiLi9zcmMvZGlzcGxheS5qcyIsIm1hcHBpbmdzIjoiOzs7O0FBQUE7QUFDQTs7QUFFQTtBQUNBLDhCQUE4QixrQ0FBa0M7QUFDaEUsWUFBWSxRQUFRO0FBQ3BCOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0Esd0NBQXdDO0FBQ3hDO0FBQ0EsQ0FBQzs7QUFFRDtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBOztBQUVBIiwic291cmNlcyI6WyJ3ZWJwYWNrOi8vd2VhdGhlci1hcHAvLi9zcmMvZGlzcGxheS5qcz9kNjMyIl0sInNvdXJjZXNDb250ZW50IjpbImxldCB1bml0ID0gbG9jYWxTdG9yYWdlLmdldEl0ZW0oXCJ1bml0XCIpID09PSBcIkZcIiA/IFwiRlwiIDogXCJDXCI7XG5sZXQgbGFzdERhdGEgPSBudWxsO1xuXG5mdW5jdGlvbiBmb3JtYXRUZW1wKGNlbHNpdXMpIHtcbiAgaWYgKHVuaXQgPT09IFwiRlwiKSByZXR1cm4gYCR7KGNlbHNpdXMgKiA5IC8gNSArIDMyKS50b0ZpeGVkKDEpfcKwRmA7XG4gIHJldHVybiBgJHtjZWxzaXVzfcKwQ2A7XG59XG5cbmZ1bmN0aW9uIHNob3dUZW1wKCkge1xuICBpZiAoIWxhc3REYXRhKSByZXR1cm47XG4gIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKFwidGVtcFwiKS50ZXh0Q29udGVudCA9IGZvcm1hdFRlbXAobGFzdERhdGEudGVtcCk7XG4gIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKFwidW5pdC10b2dnbGVcIikudGV4dENvbnRlbnQgPVxuICAgIHVuaXQgPT09IFwiQ1wiID8gXCJTd2l0Y2ggdG8gwrBGXCIgOiBcIlN3aXRjaCB0byDCsENcIjtcbn1cblxuZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoXCJ1bml0LXRvZ2dsZVwiKS5hZGRFdmVudExpc3RlbmVyKFwiY2xpY2tcIiwgKCkgPT4ge1xuICB1bml0ID0gdW5pdCA9PT0gXCJDXCIgPyBcIkZcIiA6IFwiQ1wiO1xuICBsb2NhbFN0b3JhZ2Uuc2V0SXRlbShcInVuaXRcIiwgdW5pdCk7ICAgLy8gcmVtZW1iZXJlZCB1bnRpbCB0b2dnbGVkIGFnYWluXG4gIHNob3dUZW1wKCk7XG59KTtcblxuZnVuY3Rpb24gcmVuZGVyKGRhdGEpIHtcbiAgY29uc3QgcmVzdWx0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoXCJyZXN1bHRcIik7XG4gIGNvbnN0IHN0YXR1cyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKFwic3RhdHVzXCIpO1xuXG4gIGlmICghZGF0YSkge1xuICAgIGxhc3REYXRhID0gbnVsbDtcbiAgICByZXN1bHQuaGlkZGVuID0gdHJ1ZTtcbiAgICBzdGF0dXMudGV4dENvbnRlbnQgPSBcIkNvdWxkbid0IGZpbmQgdGhhdCBsb2NhdGlvbi4gVHJ5IGFkZGluZyB0aGUgY291bnRyeS5cIjtcbiAgICBzdGF0dXMuaGlkZGVuID0gZmFsc2U7XG4gICAgcmV0dXJuO1xuICB9XG5cbiAgbGFzdERhdGEgPSBkYXRhO1xuICBzdGF0dXMuaGlkZGVuID0gdHJ1ZTtcblxuICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZChcImFkZHJlc3NcIikudGV4dENvbnRlbnQgPSBkYXRhLmFkZHJlc3M7XG4gIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKFwiZGF0ZVwiKS50ZXh0Q29udGVudCA9IGRhdGEuZGF0ZTtcbiAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoXCJkZXNjcmlwdGlvblwiKS50ZXh0Q29udGVudCA9IGRhdGEuZGVzY3JpcHRpb247XG4gIHNob3dUZW1wKCk7XG5cbiAgcmVzdWx0LmhpZGRlbiA9IGZhbHNlO1xufVxuXG5leHBvcnQgeyByZW5kZXIgfTsiXSwibmFtZXMiOltdLCJzb3VyY2VSb290IjoiIn0=\n//# sourceURL=webpack-internal:///./src/display.js\n\n}");

/***/ },

/***/ "./src/index.js"
/*!**********************!*\
  !*** ./src/index.js ***!
  \**********************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _logic_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./logic.js */ \"./src/logic.js\");\n/* harmony import */ var _display_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./display.js */ \"./src/display.js\");\n\n\n\n\nconst form = document.getElementById(\"search-form\");\nconst input = document.getElementById(\"location\");\n\nform.addEventListener(\"submit\", async (event) => {\n  event.preventDefault();               // stops the page reloading\n  const data = await (0,_logic_js__WEBPACK_IMPORTED_MODULE_0__.getData)(input.value);\n  (0,_display_js__WEBPACK_IMPORTED_MODULE_1__.render)(data);\n});//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiLi9zcmMvaW5kZXguanMiLCJtYXBwaW5ncyI6Ijs7O0FBQXFCO0FBQ2dCO0FBQ0M7O0FBRXRDO0FBQ0E7O0FBRUE7QUFDQSx3Q0FBd0M7QUFDeEMscUJBQXFCLGtEQUFPO0FBQzVCLEVBQUUsbURBQU07QUFDUixDQUFDIiwic291cmNlcyI6WyJ3ZWJwYWNrOi8vd2VhdGhlci1hcHAvLi9zcmMvaW5kZXguanM/MDBhYyJdLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgXCIuL3N0eWxlLmNzc1wiO1xuaW1wb3J0IHsgZ2V0RGF0YSB9IGZyb20gXCIuL2xvZ2ljLmpzXCI7XG5pbXBvcnQgeyByZW5kZXIgfSBmcm9tIFwiLi9kaXNwbGF5LmpzXCI7XG5cbmNvbnN0IGZvcm0gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZChcInNlYXJjaC1mb3JtXCIpO1xuY29uc3QgaW5wdXQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZChcImxvY2F0aW9uXCIpO1xuXG5mb3JtLmFkZEV2ZW50TGlzdGVuZXIoXCJzdWJtaXRcIiwgYXN5bmMgKGV2ZW50KSA9PiB7XG4gIGV2ZW50LnByZXZlbnREZWZhdWx0KCk7ICAgICAgICAgICAgICAgLy8gc3RvcHMgdGhlIHBhZ2UgcmVsb2FkaW5nXG4gIGNvbnN0IGRhdGEgPSBhd2FpdCBnZXREYXRhKGlucHV0LnZhbHVlKTtcbiAgcmVuZGVyKGRhdGEpO1xufSk7Il0sIm5hbWVzIjpbXSwic291cmNlUm9vdCI6IiJ9\n//# sourceURL=webpack-internal:///./src/index.js\n\n}");

/***/ },

/***/ "./src/logic.js"
/*!**********************!*\
  !*** ./src/logic.js ***!
  \**********************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   getData: () => (/* binding */ getData)\n/* harmony export */ });\n\nasync function getData(location) {\n    const apiKey = \"ENPHG35489GL8RCUZ8W3WGXLG\";\n    \n    const url = `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${encodeURIComponent(location)}?unitGroup=metric&key=${apiKey}`;\n\n    try {\n        const response = await fetch(url);\n        const obj =  await response.json();\n        return {\n            address : obj.resolvedAddress,\n            date : obj.days[0].datetime,\n            temp : obj.days[0].temp,\n            description : obj.days[0].description,\n        }\n    } catch(err) {\n        alert(err);\n    }\n}\n\n;//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiLi9zcmMvbG9naWMuanMiLCJtYXBwaW5ncyI6Ijs7Ozs7QUFDQTtBQUNBO0FBQ0E7QUFDQSx1R0FBdUcsNkJBQTZCLHdCQUF3QixPQUFPOztBQUVuSztBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxNQUFNO0FBQ047QUFDQTtBQUNBOztBQUVBIiwic291cmNlcyI6WyJ3ZWJwYWNrOi8vd2VhdGhlci1hcHAvLi9zcmMvbG9naWMuanM/NTJkOCJdLCJzb3VyY2VzQ29udGVudCI6WyJcbmFzeW5jIGZ1bmN0aW9uIGdldERhdGEobG9jYXRpb24pIHtcbiAgICBjb25zdCBhcGlLZXkgPSBcIkVOUEhHMzU0ODlHTDhSQ1VaOFczV0dYTEdcIjtcbiAgICBcbiAgICBjb25zdCB1cmwgPSBgaHR0cHM6Ly93ZWF0aGVyLnZpc3VhbGNyb3NzaW5nLmNvbS9WaXN1YWxDcm9zc2luZ1dlYlNlcnZpY2VzL3Jlc3Qvc2VydmljZXMvdGltZWxpbmUvJHtlbmNvZGVVUklDb21wb25lbnQobG9jYXRpb24pfT91bml0R3JvdXA9bWV0cmljJmtleT0ke2FwaUtleX1gO1xuXG4gICAgdHJ5IHtcbiAgICAgICAgY29uc3QgcmVzcG9uc2UgPSBhd2FpdCBmZXRjaCh1cmwpO1xuICAgICAgICBjb25zdCBvYmogPSAgYXdhaXQgcmVzcG9uc2UuanNvbigpO1xuICAgICAgICByZXR1cm4ge1xuICAgICAgICAgICAgYWRkcmVzcyA6IG9iai5yZXNvbHZlZEFkZHJlc3MsXG4gICAgICAgICAgICBkYXRlIDogb2JqLmRheXNbMF0uZGF0ZXRpbWUsXG4gICAgICAgICAgICB0ZW1wIDogb2JqLmRheXNbMF0udGVtcCxcbiAgICAgICAgICAgIGRlc2NyaXB0aW9uIDogb2JqLmRheXNbMF0uZGVzY3JpcHRpb24sXG4gICAgICAgIH1cbiAgICB9IGNhdGNoKGVycikge1xuICAgICAgICBhbGVydChlcnIpO1xuICAgIH1cbn1cblxuZXhwb3J0IHtnZXREYXRhfTsiXSwibmFtZXMiOltdLCJzb3VyY2VSb290IjoiIn0=\n//# sourceURL=webpack-internal:///./src/logic.js\n\n}");

/***/ }

/******/ });
/************************************************************************/
/******/ // The module cache
/******/ const __webpack_module_cache__ = {};
/******/ 
/******/ // The require function
/******/ function __webpack_require__(moduleId) {
/******/ 	// Check if module is in cache
/******/ 	const cachedModule = __webpack_module_cache__[moduleId];
/******/ 	if (cachedModule !== undefined) {
/******/ 		return cachedModule.exports;
/******/ 	}
/******/ 	// Create a new module (and put it into the cache)
/******/ 	const module = __webpack_module_cache__[moduleId] = {
/******/ 		// no module.id needed
/******/ 		// no module.loaded needed
/******/ 		exports: {}
/******/ 	};
/******/ 
/******/ 	// Execute the module function
/******/ 	if (!(moduleId in __webpack_modules__)) {
/******/ 		delete __webpack_module_cache__[moduleId];
/******/ 		const e = new Error("Cannot find module '" + moduleId + "'");
/******/ 		e.code = 'MODULE_NOT_FOUND';
/******/ 		throw e;
/******/ 	}
/******/ 	__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 
/******/ 	// Return the exports of the module
/******/ 	return module.exports;
/******/ }
/******/ 
/************************************************************************/
/******/ /* webpack/runtime/define property getters */
/******/ // define getter/value functions for harmony exports
/******/ __webpack_require__.d = (exports, definition) => {
/******/ 	for(var key in definition) {
/******/ 		if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 			Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 		}
/******/ 	}
/******/ };
/******/ 
/******/ /* webpack/runtime/hasOwnProperty shorthand */
/******/ __webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop));
/******/ 
/******/ /* webpack/runtime/make namespace object */
/******/ // define __esModule on exports
/******/ __webpack_require__.r = (exports) => {
/******/ 	Object.defineProperties(exports, { [Symbol.toStringTag]: { value: 'Module' }, __esModule: { value: true } });
/******/ };
/******/ 
/************************************************************************/
/******/ 
/******/ // startup
/******/ // Load entry module and return exports
/******/ // This entry module can't be inlined because the eval-source-map devtool is used.
/******/ let __webpack_exports__ = __webpack_require__("./src/index.js");
/******/ 
