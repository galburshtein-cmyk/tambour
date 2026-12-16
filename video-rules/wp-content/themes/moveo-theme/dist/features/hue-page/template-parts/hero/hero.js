/******/ (() => { // webpackBootstrap
var __webpack_exports__ = {};
/*!*******************************************************!*\
  !*** ./features/hue-page/template-parts/hero/hero.js ***!
  \*******************************************************/
function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag"; function i(r, n, o, i) { var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype); return _regeneratorDefine2(u, "_invoke", function (r, n, o) { var i, c, u, f = 0, p = o || [], y = !1, G = { p: 0, n: 0, v: e, a: d, f: d.bind(e, 4), d: function d(t, r) { return i = t, c = 0, u = e, G.n = r, a; } }; function d(r, n) { for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) { var o, i = p[t], d = G.p, l = i[2]; r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0)); } if (o || r > 1) return a; throw y = !0, n; } return function (o, p, l) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) { i || (c ? c < 3 ? (c > 1 && (G.n = -1), d(c, u)) : G.n = u : G.v = u); try { if (f = 2, i) { if (c || (o = "next"), t = i[o]) { if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object"); if (!t.done) return t; u = t.value, c < 2 && (c = 0); } else 1 === c && (t = i["return"]) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1); i = e; } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break; } catch (t) { i = e, c = 1, u = t; } finally { f = 1; } } return { value: t, done: y }; }; }(r, o, i), !0), u; } var a = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} t = Object.getPrototypeOf; var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function () { return this; }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c); function f(e) { return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function () { return this; }), _regeneratorDefine2(u, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: f }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
function parseRGBValues(colorString) {
  var extracted = extractRGBColor(colorString || '');
  var match = extracted.match(/rgb\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*\)/i);
  if (!match) {
    return null;
  }
  return {
    r: parseInt(match[1], 10),
    g: parseInt(match[2], 10),
    b: parseInt(match[3], 10)
  };
}
function toRgbString(parsedRgb) {
  if (!parsedRgb) {
    return '';
  }
  return "rgb(".concat(parsedRgb.r, ", ").concat(parsedRgb.g, ", ").concat(parsedRgb.b, ")");
}
function getBrightnessTextColor(colorString) {
  var normalizedColor = extractRGBColor(colorString || '');
  var getTextColorFunc = typeof window !== 'undefined' && window.getTextColorForBackground ? window.getTextColorForBackground : typeof getTextColorForBackground !== 'undefined' ? getTextColorForBackground : null;
  if (typeof getTextColorFunc === 'function') {
    var textClass = getTextColorFunc(normalizedColor);
    if (textClass === 'light-text') {
      return '#ffffff';
    }
    if (textClass === 'dark-text') {
      return '#000000';
    }
  }
  var rgb = parseRGBValues(colorString);
  if (!rgb) {
    return '#000000';
  }
  var brightness = (rgb.r * 299 + rgb.g * 587 + rgb.b * 114) / 1000;
  return brightness > 140 ? '#000000' : '#ffffff';
}
function loadImage(imageUrl) {
  return new Promise(function (resolve, reject) {
    if (!imageUrl) {
      reject(new Error('Missing image URL'));
      return;
    }
    var image = new Image();
    image.crossOrigin = 'anonymous';
    image.onload = function () {
      return resolve(image);
    };
    image.onerror = function () {
      return reject(new Error('Failed loading image: ' + imageUrl));
    };
    image.src = imageUrl;
  });
}
function generateColorPNG(_x) {
  return _generateColorPNG.apply(this, arguments);
}
function _generateColorPNG() {
  _generateColorPNG = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee(rgbColor) {
    var filename,
      colorName,
      colorId,
      logoUrlBlack,
      logoUrlWhite,
      SIZE,
      SCALE,
      canvas,
      ctx,
      textColor,
      logoUrl,
      logoImage,
      logoMaxWidth,
      logoPadding,
      logoRatio,
      logoWidth,
      logoHeight,
      logoX,
      safeColorName,
      safeColorId,
      lines,
      lineHeight,
      horizontalPadding,
      bottomPadding,
      textTopY,
      dataURL,
      a,
      _args = arguments,
      _t;
    return _regenerator().w(function (_context) {
      while (1) switch (_context.p = _context.n) {
        case 0:
          filename = _args.length > 1 && _args[1] !== undefined ? _args[1] : 'color.png';
          colorName = _args.length > 2 && _args[2] !== undefined ? _args[2] : '';
          colorId = _args.length > 3 && _args[3] !== undefined ? _args[3] : '';
          logoUrlBlack = _args.length > 4 && _args[4] !== undefined ? _args[4] : '';
          logoUrlWhite = _args.length > 5 && _args[5] !== undefined ? _args[5] : '';
          SIZE = 1200;
          SCALE = SIZE / 400; // scale factor relative to original 400px design
          canvas = document.createElement('canvas');
          canvas.width = SIZE;
          canvas.height = SIZE;
          ctx = canvas.getContext('2d'); // Fill the canvas with the RGB color
          ctx.fillStyle = rgbColor; // rgb() or hex
          ctx.fillRect(0, 0, canvas.width, canvas.height);

          // Draw logo on top-right (black/white chosen by brightness)
          textColor = getBrightnessTextColor(rgbColor);
          logoUrl = textColor === '#000000' ? logoUrlBlack : logoUrlWhite;
          if (!logoUrl) {
            _context.n = 4;
            break;
          }
          _context.p = 1;
          _context.n = 2;
          return loadImage(logoUrl);
        case 2:
          logoImage = _context.v;
          logoMaxWidth = Math.round(56 * SCALE);
          logoPadding = Math.round(16 * SCALE);
          logoRatio = logoImage.width > 0 ? logoImage.height / logoImage.width : 1;
          logoWidth = logoMaxWidth;
          logoHeight = Math.max(1, Math.round(logoMaxWidth * logoRatio));
          logoX = canvas.width - logoPadding - logoWidth;
          ctx.drawImage(logoImage, logoX, logoPadding, logoWidth, logoHeight);
          _context.n = 4;
          break;
        case 3:
          _context.p = 3;
          _t = _context.v;
        case 4:
          // Draw hue name + color ID on the bottom-left
          safeColorName = (colorName || '').trim();
          safeColorId = (colorId || '').trim();
          lines = [safeColorName, safeColorId].filter(Boolean);
          if (lines.length > 0) {
            lineHeight = Math.round(24 * SCALE);
            horizontalPadding = Math.round(16 * SCALE);
            bottomPadding = Math.round(16 * SCALE);
            textTopY = canvas.height - bottomPadding - lineHeight * lines.length;
            ctx.fillStyle = textColor;
            ctx.textAlign = 'left';
            ctx.textBaseline = 'top';
            ctx.direction = 'rtl';
            ctx.font = "700 ".concat(Math.round(18 * SCALE), "px \"Simpler\", sans-serif");
            lines.forEach(function (line, index) {
              ctx.fillText(line, horizontalPadding, textTopY + index * lineHeight);
            });
          }
          dataURL = canvas.toDataURL('image/png');
          a = document.createElement('a');
          a.href = dataURL;
          a.download = filename;
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
        case 5:
          return _context.a(2);
      }
    }, _callee, null, [[1, 3]]);
  }));
  return _generateColorPNG.apply(this, arguments);
}
function extractRGBColor(colorString) {
  if (colorString.includes('rgb(')) {
    return colorString;
  }

  // Handle hex format
  if (colorString.includes('#')) {
    var hex = colorString.replace('#', '');
    var r = parseInt(hex.substring(0, 2), 16);
    var g = parseInt(hex.substring(2, 4), 16);
    var b = parseInt(hex.substring(4, 6), 16);
    return "rgb(".concat(r, ", ").concat(g, ", ").concat(b, ")");
  }
  if (colorString.includes(',')) {
    var values = colorString.split(',').map(function (v) {
      return v.trim();
    });
    if (values.length >= 3) {
      return "rgb(".concat(values[0], ", ").concat(values[1], ", ").concat(values[2], ")");
    }
  }
  return colorString;
}
document.addEventListener('DOMContentLoaded', function () {
  var hero = document.querySelector('.hue-hero');
  var title = document.querySelector('.hue-hero-title');
  var buttons = document.querySelectorAll('.hue-hero-button');
  var buttonsContainer = document.querySelector('.hue-hero-buttons');
  var downloadButton = document.querySelector('.hue-hero-button-download');
  if (hero && title) {
    var bgColor = window.getComputedStyle(hero).backgroundColor;
    var getTextColorFunc = window.getTextColorForBackground || getTextColorForBackground;
    if (typeof getTextColorFunc === 'undefined') {
      return;
    }
    var textClass = getTextColorFunc(bgColor);
    title.classList.add(textClass);
    if (buttonsContainer) {
      buttonsContainer.classList.add(textClass);
    }
    buttons.forEach(function (button) {
      button.classList.add(textClass);
    });
    if (downloadButton) {
      downloadButton.addEventListener('click', function (e) {
        e.preventDefault();
        var colorName = downloadButton.getAttribute('data-color-name') || '';
        var colorId = downloadButton.getAttribute('data-color-id') || '';
        var rgbValue = downloadButton.getAttribute('data-rgb') || '';
        var hexValue = downloadButton.getAttribute('data-hex') || '';
        var logoUrlBlack = downloadButton.getAttribute('data-logo-url-black') || '';
        var logoUrlWhite = downloadButton.getAttribute('data-logo-url-white') || '';
        var rgbColor;
        var parsedRgbValue = parseRGBValues(rgbValue);
        if (parsedRgbValue) {
          rgbColor = toRgbString(parsedRgbValue);
        } else if (hexValue) {
          rgbColor = extractRGBColor(hexValue);
        } else {
          var heroBgColor = window.getComputedStyle(hero).backgroundColor;
          rgbColor = extractRGBColor(heroBgColor);
        }
        var filename = 'color.png';
        if (colorName && colorId) {
          filename = "".concat(colorName, "_").concat(colorId, ".png");
        } else if (colorName) {
          filename = "".concat(colorName, ".png");
        }
        generateColorPNG(rgbColor, filename, colorName, colorId, logoUrlBlack, logoUrlWhite);
      });
    }
  }
});
/******/ })()
;