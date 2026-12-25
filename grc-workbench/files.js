(() => {
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __commonJS = (cb, mod) => function() {
    try {
      return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
    } catch (e) {
      throw mod = 0, e;
    }
  };

  // web/node_modules/base64-js/index.js
  var require_base64_js = __commonJS({
    "web/node_modules/base64-js/index.js"(exports) {
      "use strict";
      exports.byteLength = byteLength;
      exports.toByteArray = toByteArray;
      exports.fromByteArray = fromByteArray;
      var lookup = [], revLookup = [], Arr = typeof Uint8Array < "u" ? Uint8Array : Array, code = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
      for (i = 0, len = code.length; i < len; ++i)
        lookup[i] = code[i], revLookup[code.charCodeAt(i)] = i;
      var i, len;
      revLookup[45] = 62;
      revLookup[95] = 63;
      function getLens(b64) {
        var len2 = b64.length;
        if (len2 % 4 > 0)
          throw new Error("Invalid string. Length must be a multiple of 4");
        var validLen = b64.indexOf("=");
        validLen === -1 && (validLen = len2);
        var placeHoldersLen = validLen === len2 ? 0 : 4 - validLen % 4;
        return [validLen, placeHoldersLen];
      }
      function byteLength(b64) {
        var lens = getLens(b64), validLen = lens[0], placeHoldersLen = lens[1];
        return (validLen + placeHoldersLen) * 3 / 4 - placeHoldersLen;
      }
      function _byteLength(b64, validLen, placeHoldersLen) {
        return (validLen + placeHoldersLen) * 3 / 4 - placeHoldersLen;
      }
      function toByteArray(b64) {
        var tmp, lens = getLens(b64), validLen = lens[0], placeHoldersLen = lens[1], arr = new Arr(_byteLength(b64, validLen, placeHoldersLen)), curByte = 0, len2 = placeHoldersLen > 0 ? validLen - 4 : validLen, i2;
        for (i2 = 0; i2 < len2; i2 += 4)
          tmp = revLookup[b64.charCodeAt(i2)] << 18 | revLookup[b64.charCodeAt(i2 + 1)] << 12 | revLookup[b64.charCodeAt(i2 + 2)] << 6 | revLookup[b64.charCodeAt(i2 + 3)], arr[curByte++] = tmp >> 16 & 255, arr[curByte++] = tmp >> 8 & 255, arr[curByte++] = tmp & 255;
        return placeHoldersLen === 2 && (tmp = revLookup[b64.charCodeAt(i2)] << 2 | revLookup[b64.charCodeAt(i2 + 1)] >> 4, arr[curByte++] = tmp & 255), placeHoldersLen === 1 && (tmp = revLookup[b64.charCodeAt(i2)] << 10 | revLookup[b64.charCodeAt(i2 + 1)] << 4 | revLookup[b64.charCodeAt(i2 + 2)] >> 2, arr[curByte++] = tmp >> 8 & 255, arr[curByte++] = tmp & 255), arr;
      }
      function tripletToBase64(num) {
        return lookup[num >> 18 & 63] + lookup[num >> 12 & 63] + lookup[num >> 6 & 63] + lookup[num & 63];
      }
      function encodeChunk(uint8, start, end) {
        for (var tmp, output = [], i2 = start; i2 < end; i2 += 3)
          tmp = (uint8[i2] << 16 & 16711680) + (uint8[i2 + 1] << 8 & 65280) + (uint8[i2 + 2] & 255), output.push(tripletToBase64(tmp));
        return output.join("");
      }
      function fromByteArray(uint8) {
        for (var tmp, len2 = uint8.length, extraBytes = len2 % 3, parts = [], maxChunkLength = 16383, i2 = 0, len22 = len2 - extraBytes; i2 < len22; i2 += maxChunkLength)
          parts.push(encodeChunk(uint8, i2, i2 + maxChunkLength > len22 ? len22 : i2 + maxChunkLength));
        return extraBytes === 1 ? (tmp = uint8[len2 - 1], parts.push(
          lookup[tmp >> 2] + lookup[tmp << 4 & 63] + "=="
        )) : extraBytes === 2 && (tmp = (uint8[len2 - 2] << 8) + uint8[len2 - 1], parts.push(
          lookup[tmp >> 10] + lookup[tmp >> 4 & 63] + lookup[tmp << 2 & 63] + "="
        )), parts.join("");
      }
    }
  });

  // web/node_modules/ieee754/index.js
  var require_ieee754 = __commonJS({
    "web/node_modules/ieee754/index.js"(exports) {
      exports.read = function(buffer, offset, isLE, mLen, nBytes) {
        var e, m, eLen = nBytes * 8 - mLen - 1, eMax = (1 << eLen) - 1, eBias = eMax >> 1, nBits = -7, i = isLE ? nBytes - 1 : 0, d = isLE ? -1 : 1, s = buffer[offset + i];
        for (i += d, e = s & (1 << -nBits) - 1, s >>= -nBits, nBits += eLen; nBits > 0; e = e * 256 + buffer[offset + i], i += d, nBits -= 8)
          ;
        for (m = e & (1 << -nBits) - 1, e >>= -nBits, nBits += mLen; nBits > 0; m = m * 256 + buffer[offset + i], i += d, nBits -= 8)
          ;
        if (e === 0)
          e = 1 - eBias;
        else {
          if (e === eMax)
            return m ? NaN : (s ? -1 : 1) * (1 / 0);
          m = m + Math.pow(2, mLen), e = e - eBias;
        }
        return (s ? -1 : 1) * m * Math.pow(2, e - mLen);
      };
      exports.write = function(buffer, value, offset, isLE, mLen, nBytes) {
        var e, m, c, eLen = nBytes * 8 - mLen - 1, eMax = (1 << eLen) - 1, eBias = eMax >> 1, rt = mLen === 23 ? Math.pow(2, -24) - Math.pow(2, -77) : 0, i = isLE ? 0 : nBytes - 1, d = isLE ? 1 : -1, s = value < 0 || value === 0 && 1 / value < 0 ? 1 : 0;
        for (value = Math.abs(value), isNaN(value) || value === 1 / 0 ? (m = isNaN(value) ? 1 : 0, e = eMax) : (e = Math.floor(Math.log(value) / Math.LN2), value * (c = Math.pow(2, -e)) < 1 && (e--, c *= 2), e + eBias >= 1 ? value += rt / c : value += rt * Math.pow(2, 1 - eBias), value * c >= 2 && (e++, c /= 2), e + eBias >= eMax ? (m = 0, e = eMax) : e + eBias >= 1 ? (m = (value * c - 1) * Math.pow(2, mLen), e = e + eBias) : (m = value * Math.pow(2, eBias - 1) * Math.pow(2, mLen), e = 0)); mLen >= 8; buffer[offset + i] = m & 255, i += d, m /= 256, mLen -= 8)
          ;
        for (e = e << mLen | m, eLen += mLen; eLen > 0; buffer[offset + i] = e & 255, i += d, e /= 256, eLen -= 8)
          ;
        buffer[offset + i - d] |= s * 128;
      };
    }
  });

  // web/node_modules/buffer/index.js
  var require_buffer = __commonJS({
    "web/node_modules/buffer/index.js"(exports) {
      "use strict";
      var base64 = require_base64_js(), ieee754 = require_ieee754(), customInspectSymbol = typeof Symbol == "function" && typeof Symbol.for == "function" ? /* @__PURE__ */ Symbol.for("nodejs.util.inspect.custom") : null;
      exports.Buffer = Buffer3;
      exports.SlowBuffer = SlowBuffer;
      exports.INSPECT_MAX_BYTES = 50;
      var K_MAX_LENGTH = 2147483647;
      exports.kMaxLength = K_MAX_LENGTH;
      Buffer3.TYPED_ARRAY_SUPPORT = typedArraySupport();
      !Buffer3.TYPED_ARRAY_SUPPORT && typeof console < "u" && typeof console.error == "function" && console.error(
        "This browser lacks typed array (Uint8Array) support which is required by `buffer` v5.x. Use `buffer` v4.x if you require old browser support."
      );
      function typedArraySupport() {
        try {
          let arr = new Uint8Array(1), proto = { foo: function() {
            return 42;
          } };
          return Object.setPrototypeOf(proto, Uint8Array.prototype), Object.setPrototypeOf(arr, proto), arr.foo() === 42;
        } catch {
          return !1;
        }
      }
      Object.defineProperty(Buffer3.prototype, "parent", {
        enumerable: !0,
        get: function() {
          if (Buffer3.isBuffer(this))
            return this.buffer;
        }
      });
      Object.defineProperty(Buffer3.prototype, "offset", {
        enumerable: !0,
        get: function() {
          if (Buffer3.isBuffer(this))
            return this.byteOffset;
        }
      });
      function createBuffer(length) {
        if (length > K_MAX_LENGTH)
          throw new RangeError('The value "' + length + '" is invalid for option "size"');
        let buf = new Uint8Array(length);
        return Object.setPrototypeOf(buf, Buffer3.prototype), buf;
      }
      function Buffer3(arg, encodingOrOffset, length) {
        if (typeof arg == "number") {
          if (typeof encodingOrOffset == "string")
            throw new TypeError(
              'The "string" argument must be of type string. Received type number'
            );
          return allocUnsafe(arg);
        }
        return from(arg, encodingOrOffset, length);
      }
      Buffer3.poolSize = 8192;
      function from(value, encodingOrOffset, length) {
        if (typeof value == "string")
          return fromString(value, encodingOrOffset);
        if (ArrayBuffer.isView(value))
          return fromArrayView(value);
        if (value == null)
          throw new TypeError(
            "The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type " + typeof value
          );
        if (isInstance(value, ArrayBuffer) || value && isInstance(value.buffer, ArrayBuffer) || typeof SharedArrayBuffer < "u" && (isInstance(value, SharedArrayBuffer) || value && isInstance(value.buffer, SharedArrayBuffer)))
          return fromArrayBuffer(value, encodingOrOffset, length);
        if (typeof value == "number")
          throw new TypeError(
            'The "value" argument must not be of type number. Received type number'
          );
        let valueOf = value.valueOf && value.valueOf();
        if (valueOf != null && valueOf !== value)
          return Buffer3.from(valueOf, encodingOrOffset, length);
        let b = fromObject(value);
        if (b) return b;
        if (typeof Symbol < "u" && Symbol.toPrimitive != null && typeof value[Symbol.toPrimitive] == "function")
          return Buffer3.from(value[Symbol.toPrimitive]("string"), encodingOrOffset, length);
        throw new TypeError(
          "The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type " + typeof value
        );
      }
      Buffer3.from = function(value, encodingOrOffset, length) {
        return from(value, encodingOrOffset, length);
      };
      Object.setPrototypeOf(Buffer3.prototype, Uint8Array.prototype);
      Object.setPrototypeOf(Buffer3, Uint8Array);
      function assertSize(size) {
        if (typeof size != "number")
          throw new TypeError('"size" argument must be of type number');
        if (size < 0)
          throw new RangeError('The value "' + size + '" is invalid for option "size"');
      }
      function alloc(size, fill, encoding) {
        return assertSize(size), size <= 0 ? createBuffer(size) : fill !== void 0 ? typeof encoding == "string" ? createBuffer(size).fill(fill, encoding) : createBuffer(size).fill(fill) : createBuffer(size);
      }
      Buffer3.alloc = function(size, fill, encoding) {
        return alloc(size, fill, encoding);
      };
      function allocUnsafe(size) {
        return assertSize(size), createBuffer(size < 0 ? 0 : checked(size) | 0);
      }
      Buffer3.allocUnsafe = function(size) {
        return allocUnsafe(size);
      };
      Buffer3.allocUnsafeSlow = function(size) {
        return allocUnsafe(size);
      };
      function fromString(string, encoding) {
        if ((typeof encoding != "string" || encoding === "") && (encoding = "utf8"), !Buffer3.isEncoding(encoding))
          throw new TypeError("Unknown encoding: " + encoding);
        let length = byteLength(string, encoding) | 0, buf = createBuffer(length), actual = buf.write(string, encoding);
        return actual !== length && (buf = buf.slice(0, actual)), buf;
      }
      function fromArrayLike(array) {
        let length = array.length < 0 ? 0 : checked(array.length) | 0, buf = createBuffer(length);
        for (let i = 0; i < length; i += 1)
          buf[i] = array[i] & 255;
        return buf;
      }
      function fromArrayView(arrayView) {
        if (isInstance(arrayView, Uint8Array)) {
          let copy = new Uint8Array(arrayView);
          return fromArrayBuffer(copy.buffer, copy.byteOffset, copy.byteLength);
        }
        return fromArrayLike(arrayView);
      }
      function fromArrayBuffer(array, byteOffset, length) {
        if (byteOffset < 0 || array.byteLength < byteOffset)
          throw new RangeError('"offset" is outside of buffer bounds');
        if (array.byteLength < byteOffset + (length || 0))
          throw new RangeError('"length" is outside of buffer bounds');
        let buf;
        return byteOffset === void 0 && length === void 0 ? buf = new Uint8Array(array) : length === void 0 ? buf = new Uint8Array(array, byteOffset) : buf = new Uint8Array(array, byteOffset, length), Object.setPrototypeOf(buf, Buffer3.prototype), buf;
      }
      function fromObject(obj) {
        if (Buffer3.isBuffer(obj)) {
          let len = checked(obj.length) | 0, buf = createBuffer(len);
          return buf.length === 0 || obj.copy(buf, 0, 0, len), buf;
        }
        if (obj.length !== void 0)
          return typeof obj.length != "number" || numberIsNaN(obj.length) ? createBuffer(0) : fromArrayLike(obj);
        if (obj.type === "Buffer" && Array.isArray(obj.data))
          return fromArrayLike(obj.data);
      }
      function checked(length) {
        if (length >= K_MAX_LENGTH)
          throw new RangeError("Attempt to allocate Buffer larger than maximum size: 0x" + K_MAX_LENGTH.toString(16) + " bytes");
        return length | 0;
      }
      function SlowBuffer(length) {
        return +length != length && (length = 0), Buffer3.alloc(+length);
      }
      Buffer3.isBuffer = function(b) {
        return b != null && b._isBuffer === !0 && b !== Buffer3.prototype;
      };
      Buffer3.compare = function(a, b) {
        if (isInstance(a, Uint8Array) && (a = Buffer3.from(a, a.offset, a.byteLength)), isInstance(b, Uint8Array) && (b = Buffer3.from(b, b.offset, b.byteLength)), !Buffer3.isBuffer(a) || !Buffer3.isBuffer(b))
          throw new TypeError(
            'The "buf1", "buf2" arguments must be one of type Buffer or Uint8Array'
          );
        if (a === b) return 0;
        let x = a.length, y = b.length;
        for (let i = 0, len = Math.min(x, y); i < len; ++i)
          if (a[i] !== b[i]) {
            x = a[i], y = b[i];
            break;
          }
        return x < y ? -1 : y < x ? 1 : 0;
      };
      Buffer3.isEncoding = function(encoding) {
        switch (String(encoding).toLowerCase()) {
          case "hex":
          case "utf8":
          case "utf-8":
          case "ascii":
          case "latin1":
          case "binary":
          case "base64":
          case "ucs2":
          case "ucs-2":
          case "utf16le":
          case "utf-16le":
            return !0;
          default:
            return !1;
        }
      };
      Buffer3.concat = function(list, length) {
        if (!Array.isArray(list))
          throw new TypeError('"list" argument must be an Array of Buffers');
        if (list.length === 0)
          return Buffer3.alloc(0);
        let i;
        if (length === void 0)
          for (length = 0, i = 0; i < list.length; ++i)
            length += list[i].length;
        let buffer = Buffer3.allocUnsafe(length), pos = 0;
        for (i = 0; i < list.length; ++i) {
          let buf = list[i];
          if (isInstance(buf, Uint8Array))
            pos + buf.length > buffer.length ? (Buffer3.isBuffer(buf) || (buf = Buffer3.from(buf)), buf.copy(buffer, pos)) : Uint8Array.prototype.set.call(
              buffer,
              buf,
              pos
            );
          else if (Buffer3.isBuffer(buf))
            buf.copy(buffer, pos);
          else
            throw new TypeError('"list" argument must be an Array of Buffers');
          pos += buf.length;
        }
        return buffer;
      };
      function byteLength(string, encoding) {
        if (Buffer3.isBuffer(string))
          return string.length;
        if (ArrayBuffer.isView(string) || isInstance(string, ArrayBuffer))
          return string.byteLength;
        if (typeof string != "string")
          throw new TypeError(
            'The "string" argument must be one of type string, Buffer, or ArrayBuffer. Received type ' + typeof string
          );
        let len = string.length, mustMatch = arguments.length > 2 && arguments[2] === !0;
        if (!mustMatch && len === 0) return 0;
        let loweredCase = !1;
        for (; ; )
          switch (encoding) {
            case "ascii":
            case "latin1":
            case "binary":
              return len;
            case "utf8":
            case "utf-8":
              return utf8ToBytes(string).length;
            case "ucs2":
            case "ucs-2":
            case "utf16le":
            case "utf-16le":
              return len * 2;
            case "hex":
              return len >>> 1;
            case "base64":
              return base64ToBytes(string).length;
            default:
              if (loweredCase)
                return mustMatch ? -1 : utf8ToBytes(string).length;
              encoding = ("" + encoding).toLowerCase(), loweredCase = !0;
          }
      }
      Buffer3.byteLength = byteLength;
      function slowToString(encoding, start, end) {
        let loweredCase = !1;
        if ((start === void 0 || start < 0) && (start = 0), start > this.length || ((end === void 0 || end > this.length) && (end = this.length), end <= 0) || (end >>>= 0, start >>>= 0, end <= start))
          return "";
        for (encoding || (encoding = "utf8"); ; )
          switch (encoding) {
            case "hex":
              return hexSlice(this, start, end);
            case "utf8":
            case "utf-8":
              return utf8Slice(this, start, end);
            case "ascii":
              return asciiSlice(this, start, end);
            case "latin1":
            case "binary":
              return latin1Slice(this, start, end);
            case "base64":
              return base64Slice(this, start, end);
            case "ucs2":
            case "ucs-2":
            case "utf16le":
            case "utf-16le":
              return utf16leSlice(this, start, end);
            default:
              if (loweredCase) throw new TypeError("Unknown encoding: " + encoding);
              encoding = (encoding + "").toLowerCase(), loweredCase = !0;
          }
      }
      Buffer3.prototype._isBuffer = !0;
      function swap(b, n, m) {
        let i = b[n];
        b[n] = b[m], b[m] = i;
      }
      Buffer3.prototype.swap16 = function() {
        let len = this.length;
        if (len % 2 !== 0)
          throw new RangeError("Buffer size must be a multiple of 16-bits");
        for (let i = 0; i < len; i += 2)
          swap(this, i, i + 1);
        return this;
      };
      Buffer3.prototype.swap32 = function() {
        let len = this.length;
        if (len % 4 !== 0)
          throw new RangeError("Buffer size must be a multiple of 32-bits");
        for (let i = 0; i < len; i += 4)
          swap(this, i, i + 3), swap(this, i + 1, i + 2);
        return this;
      };
      Buffer3.prototype.swap64 = function() {
        let len = this.length;
        if (len % 8 !== 0)
          throw new RangeError("Buffer size must be a multiple of 64-bits");
        for (let i = 0; i < len; i += 8)
          swap(this, i, i + 7), swap(this, i + 1, i + 6), swap(this, i + 2, i + 5), swap(this, i + 3, i + 4);
        return this;
      };
      Buffer3.prototype.toString = function() {
        let length = this.length;
        return length === 0 ? "" : arguments.length === 0 ? utf8Slice(this, 0, length) : slowToString.apply(this, arguments);
      };
      Buffer3.prototype.toLocaleString = Buffer3.prototype.toString;
      Buffer3.prototype.equals = function(b) {
        if (!Buffer3.isBuffer(b)) throw new TypeError("Argument must be a Buffer");
        return this === b ? !0 : Buffer3.compare(this, b) === 0;
      };
      Buffer3.prototype.inspect = function() {
        let str = "", max = exports.INSPECT_MAX_BYTES;
        return str = this.toString("hex", 0, max).replace(/(.{2})/g, "$1 ").trim(), this.length > max && (str += " ... "), "<Buffer " + str + ">";
      };
      customInspectSymbol && (Buffer3.prototype[customInspectSymbol] = Buffer3.prototype.inspect);
      Buffer3.prototype.compare = function(target, start, end, thisStart, thisEnd) {
        if (isInstance(target, Uint8Array) && (target = Buffer3.from(target, target.offset, target.byteLength)), !Buffer3.isBuffer(target))
          throw new TypeError(
            'The "target" argument must be one of type Buffer or Uint8Array. Received type ' + typeof target
          );
        if (start === void 0 && (start = 0), end === void 0 && (end = target ? target.length : 0), thisStart === void 0 && (thisStart = 0), thisEnd === void 0 && (thisEnd = this.length), start < 0 || end > target.length || thisStart < 0 || thisEnd > this.length)
          throw new RangeError("out of range index");
        if (thisStart >= thisEnd && start >= end)
          return 0;
        if (thisStart >= thisEnd)
          return -1;
        if (start >= end)
          return 1;
        if (start >>>= 0, end >>>= 0, thisStart >>>= 0, thisEnd >>>= 0, this === target) return 0;
        let x = thisEnd - thisStart, y = end - start, len = Math.min(x, y), thisCopy = this.slice(thisStart, thisEnd), targetCopy = target.slice(start, end);
        for (let i = 0; i < len; ++i)
          if (thisCopy[i] !== targetCopy[i]) {
            x = thisCopy[i], y = targetCopy[i];
            break;
          }
        return x < y ? -1 : y < x ? 1 : 0;
      };
      function bidirectionalIndexOf(buffer, val, byteOffset, encoding, dir) {
        if (buffer.length === 0) return -1;
        if (typeof byteOffset == "string" ? (encoding = byteOffset, byteOffset = 0) : byteOffset > 2147483647 ? byteOffset = 2147483647 : byteOffset < -2147483648 && (byteOffset = -2147483648), byteOffset = +byteOffset, numberIsNaN(byteOffset) && (byteOffset = dir ? 0 : buffer.length - 1), byteOffset < 0 && (byteOffset = buffer.length + byteOffset), byteOffset >= buffer.length) {
          if (dir) return -1;
          byteOffset = buffer.length - 1;
        } else if (byteOffset < 0)
          if (dir) byteOffset = 0;
          else return -1;
        if (typeof val == "string" && (val = Buffer3.from(val, encoding)), Buffer3.isBuffer(val))
          return val.length === 0 ? -1 : arrayIndexOf(buffer, val, byteOffset, encoding, dir);
        if (typeof val == "number")
          return val = val & 255, typeof Uint8Array.prototype.indexOf == "function" ? dir ? Uint8Array.prototype.indexOf.call(buffer, val, byteOffset) : Uint8Array.prototype.lastIndexOf.call(buffer, val, byteOffset) : arrayIndexOf(buffer, [val], byteOffset, encoding, dir);
        throw new TypeError("val must be string, number or Buffer");
      }
      function arrayIndexOf(arr, val, byteOffset, encoding, dir) {
        let indexSize = 1, arrLength = arr.length, valLength = val.length;
        if (encoding !== void 0 && (encoding = String(encoding).toLowerCase(), encoding === "ucs2" || encoding === "ucs-2" || encoding === "utf16le" || encoding === "utf-16le")) {
          if (arr.length < 2 || val.length < 2)
            return -1;
          indexSize = 2, arrLength /= 2, valLength /= 2, byteOffset /= 2;
        }
        function read(buf, i2) {
          return indexSize === 1 ? buf[i2] : buf.readUInt16BE(i2 * indexSize);
        }
        let i;
        if (dir) {
          let foundIndex = -1;
          for (i = byteOffset; i < arrLength; i++)
            if (read(arr, i) === read(val, foundIndex === -1 ? 0 : i - foundIndex)) {
              if (foundIndex === -1 && (foundIndex = i), i - foundIndex + 1 === valLength) return foundIndex * indexSize;
            } else
              foundIndex !== -1 && (i -= i - foundIndex), foundIndex = -1;
        } else
          for (byteOffset + valLength > arrLength && (byteOffset = arrLength - valLength), i = byteOffset; i >= 0; i--) {
            let found = !0;
            for (let j = 0; j < valLength; j++)
              if (read(arr, i + j) !== read(val, j)) {
                found = !1;
                break;
              }
            if (found) return i;
          }
        return -1;
      }
      Buffer3.prototype.includes = function(val, byteOffset, encoding) {
        return this.indexOf(val, byteOffset, encoding) !== -1;
      };
      Buffer3.prototype.indexOf = function(val, byteOffset, encoding) {
        return bidirectionalIndexOf(this, val, byteOffset, encoding, !0);
      };
      Buffer3.prototype.lastIndexOf = function(val, byteOffset, encoding) {
        return bidirectionalIndexOf(this, val, byteOffset, encoding, !1);
      };
      function hexWrite(buf, string, offset, length) {
        offset = Number(offset) || 0;
        let remaining = buf.length - offset;
        length ? (length = Number(length), length > remaining && (length = remaining)) : length = remaining;
        let strLen = string.length;
        length > strLen / 2 && (length = strLen / 2);
        let i;
        for (i = 0; i < length; ++i) {
          let parsed = parseInt(string.substr(i * 2, 2), 16);
          if (numberIsNaN(parsed)) return i;
          buf[offset + i] = parsed;
        }
        return i;
      }
      function utf8Write(buf, string, offset, length) {
        return blitBuffer(utf8ToBytes(string, buf.length - offset), buf, offset, length);
      }
      function asciiWrite(buf, string, offset, length) {
        return blitBuffer(asciiToBytes(string), buf, offset, length);
      }
      function base64Write(buf, string, offset, length) {
        return blitBuffer(base64ToBytes(string), buf, offset, length);
      }
      function ucs2Write(buf, string, offset, length) {
        return blitBuffer(utf16leToBytes(string, buf.length - offset), buf, offset, length);
      }
      Buffer3.prototype.write = function(string, offset, length, encoding) {
        if (offset === void 0)
          encoding = "utf8", length = this.length, offset = 0;
        else if (length === void 0 && typeof offset == "string")
          encoding = offset, length = this.length, offset = 0;
        else if (isFinite(offset))
          offset = offset >>> 0, isFinite(length) ? (length = length >>> 0, encoding === void 0 && (encoding = "utf8")) : (encoding = length, length = void 0);
        else
          throw new Error(
            "Buffer.write(string, encoding, offset[, length]) is no longer supported"
          );
        let remaining = this.length - offset;
        if ((length === void 0 || length > remaining) && (length = remaining), string.length > 0 && (length < 0 || offset < 0) || offset > this.length)
          throw new RangeError("Attempt to write outside buffer bounds");
        encoding || (encoding = "utf8");
        let loweredCase = !1;
        for (; ; )
          switch (encoding) {
            case "hex":
              return hexWrite(this, string, offset, length);
            case "utf8":
            case "utf-8":
              return utf8Write(this, string, offset, length);
            case "ascii":
            case "latin1":
            case "binary":
              return asciiWrite(this, string, offset, length);
            case "base64":
              return base64Write(this, string, offset, length);
            case "ucs2":
            case "ucs-2":
            case "utf16le":
            case "utf-16le":
              return ucs2Write(this, string, offset, length);
            default:
              if (loweredCase) throw new TypeError("Unknown encoding: " + encoding);
              encoding = ("" + encoding).toLowerCase(), loweredCase = !0;
          }
      };
      Buffer3.prototype.toJSON = function() {
        return {
          type: "Buffer",
          data: Array.prototype.slice.call(this._arr || this, 0)
        };
      };
      function base64Slice(buf, start, end) {
        return start === 0 && end === buf.length ? base64.fromByteArray(buf) : base64.fromByteArray(buf.slice(start, end));
      }
      function utf8Slice(buf, start, end) {
        end = Math.min(buf.length, end);
        let res = [], i = start;
        for (; i < end; ) {
          let firstByte = buf[i], codePoint = null, bytesPerSequence = firstByte > 239 ? 4 : firstByte > 223 ? 3 : firstByte > 191 ? 2 : 1;
          if (i + bytesPerSequence <= end) {
            let secondByte, thirdByte, fourthByte, tempCodePoint;
            switch (bytesPerSequence) {
              case 1:
                firstByte < 128 && (codePoint = firstByte);
                break;
              case 2:
                secondByte = buf[i + 1], (secondByte & 192) === 128 && (tempCodePoint = (firstByte & 31) << 6 | secondByte & 63, tempCodePoint > 127 && (codePoint = tempCodePoint));
                break;
              case 3:
                secondByte = buf[i + 1], thirdByte = buf[i + 2], (secondByte & 192) === 128 && (thirdByte & 192) === 128 && (tempCodePoint = (firstByte & 15) << 12 | (secondByte & 63) << 6 | thirdByte & 63, tempCodePoint > 2047 && (tempCodePoint < 55296 || tempCodePoint > 57343) && (codePoint = tempCodePoint));
                break;
              case 4:
                secondByte = buf[i + 1], thirdByte = buf[i + 2], fourthByte = buf[i + 3], (secondByte & 192) === 128 && (thirdByte & 192) === 128 && (fourthByte & 192) === 128 && (tempCodePoint = (firstByte & 15) << 18 | (secondByte & 63) << 12 | (thirdByte & 63) << 6 | fourthByte & 63, tempCodePoint > 65535 && tempCodePoint < 1114112 && (codePoint = tempCodePoint));
            }
          }
          codePoint === null ? (codePoint = 65533, bytesPerSequence = 1) : codePoint > 65535 && (codePoint -= 65536, res.push(codePoint >>> 10 & 1023 | 55296), codePoint = 56320 | codePoint & 1023), res.push(codePoint), i += bytesPerSequence;
        }
        return decodeCodePointsArray(res);
      }
      var MAX_ARGUMENTS_LENGTH = 4096;
      function decodeCodePointsArray(codePoints) {
        let len = codePoints.length;
        if (len <= MAX_ARGUMENTS_LENGTH)
          return String.fromCharCode.apply(String, codePoints);
        let res = "", i = 0;
        for (; i < len; )
          res += String.fromCharCode.apply(
            String,
            codePoints.slice(i, i += MAX_ARGUMENTS_LENGTH)
          );
        return res;
      }
      function asciiSlice(buf, start, end) {
        let ret = "";
        end = Math.min(buf.length, end);
        for (let i = start; i < end; ++i)
          ret += String.fromCharCode(buf[i] & 127);
        return ret;
      }
      function latin1Slice(buf, start, end) {
        let ret = "";
        end = Math.min(buf.length, end);
        for (let i = start; i < end; ++i)
          ret += String.fromCharCode(buf[i]);
        return ret;
      }
      function hexSlice(buf, start, end) {
        let len = buf.length;
        (!start || start < 0) && (start = 0), (!end || end < 0 || end > len) && (end = len);
        let out2 = "";
        for (let i = start; i < end; ++i)
          out2 += hexSliceLookupTable[buf[i]];
        return out2;
      }
      function utf16leSlice(buf, start, end) {
        let bytes = buf.slice(start, end), res = "";
        for (let i = 0; i < bytes.length - 1; i += 2)
          res += String.fromCharCode(bytes[i] + bytes[i + 1] * 256);
        return res;
      }
      Buffer3.prototype.slice = function(start, end) {
        let len = this.length;
        start = ~~start, end = end === void 0 ? len : ~~end, start < 0 ? (start += len, start < 0 && (start = 0)) : start > len && (start = len), end < 0 ? (end += len, end < 0 && (end = 0)) : end > len && (end = len), end < start && (end = start);
        let newBuf = this.subarray(start, end);
        return Object.setPrototypeOf(newBuf, Buffer3.prototype), newBuf;
      };
      function checkOffset(offset, ext, length) {
        if (offset % 1 !== 0 || offset < 0) throw new RangeError("offset is not uint");
        if (offset + ext > length) throw new RangeError("Trying to access beyond buffer length");
      }
      Buffer3.prototype.readUintLE = Buffer3.prototype.readUIntLE = function(offset, byteLength2, noAssert) {
        offset = offset >>> 0, byteLength2 = byteLength2 >>> 0, noAssert || checkOffset(offset, byteLength2, this.length);
        let val = this[offset], mul = 1, i = 0;
        for (; ++i < byteLength2 && (mul *= 256); )
          val += this[offset + i] * mul;
        return val;
      };
      Buffer3.prototype.readUintBE = Buffer3.prototype.readUIntBE = function(offset, byteLength2, noAssert) {
        offset = offset >>> 0, byteLength2 = byteLength2 >>> 0, noAssert || checkOffset(offset, byteLength2, this.length);
        let val = this[offset + --byteLength2], mul = 1;
        for (; byteLength2 > 0 && (mul *= 256); )
          val += this[offset + --byteLength2] * mul;
        return val;
      };
      Buffer3.prototype.readUint8 = Buffer3.prototype.readUInt8 = function(offset, noAssert) {
        return offset = offset >>> 0, noAssert || checkOffset(offset, 1, this.length), this[offset];
      };
      Buffer3.prototype.readUint16LE = Buffer3.prototype.readUInt16LE = function(offset, noAssert) {
        return offset = offset >>> 0, noAssert || checkOffset(offset, 2, this.length), this[offset] | this[offset + 1] << 8;
      };
      Buffer3.prototype.readUint16BE = Buffer3.prototype.readUInt16BE = function(offset, noAssert) {
        return offset = offset >>> 0, noAssert || checkOffset(offset, 2, this.length), this[offset] << 8 | this[offset + 1];
      };
      Buffer3.prototype.readUint32LE = Buffer3.prototype.readUInt32LE = function(offset, noAssert) {
        return offset = offset >>> 0, noAssert || checkOffset(offset, 4, this.length), (this[offset] | this[offset + 1] << 8 | this[offset + 2] << 16) + this[offset + 3] * 16777216;
      };
      Buffer3.prototype.readUint32BE = Buffer3.prototype.readUInt32BE = function(offset, noAssert) {
        return offset = offset >>> 0, noAssert || checkOffset(offset, 4, this.length), this[offset] * 16777216 + (this[offset + 1] << 16 | this[offset + 2] << 8 | this[offset + 3]);
      };
      Buffer3.prototype.readBigUInt64LE = defineBigIntMethod(function(offset) {
        offset = offset >>> 0, validateNumber(offset, "offset");
        let first = this[offset], last = this[offset + 7];
        (first === void 0 || last === void 0) && boundsError(offset, this.length - 8);
        let lo = first + this[++offset] * 2 ** 8 + this[++offset] * 2 ** 16 + this[++offset] * 2 ** 24, hi = this[++offset] + this[++offset] * 2 ** 8 + this[++offset] * 2 ** 16 + last * 2 ** 24;
        return BigInt(lo) + (BigInt(hi) << BigInt(32));
      });
      Buffer3.prototype.readBigUInt64BE = defineBigIntMethod(function(offset) {
        offset = offset >>> 0, validateNumber(offset, "offset");
        let first = this[offset], last = this[offset + 7];
        (first === void 0 || last === void 0) && boundsError(offset, this.length - 8);
        let hi = first * 2 ** 24 + this[++offset] * 2 ** 16 + this[++offset] * 2 ** 8 + this[++offset], lo = this[++offset] * 2 ** 24 + this[++offset] * 2 ** 16 + this[++offset] * 2 ** 8 + last;
        return (BigInt(hi) << BigInt(32)) + BigInt(lo);
      });
      Buffer3.prototype.readIntLE = function(offset, byteLength2, noAssert) {
        offset = offset >>> 0, byteLength2 = byteLength2 >>> 0, noAssert || checkOffset(offset, byteLength2, this.length);
        let val = this[offset], mul = 1, i = 0;
        for (; ++i < byteLength2 && (mul *= 256); )
          val += this[offset + i] * mul;
        return mul *= 128, val >= mul && (val -= Math.pow(2, 8 * byteLength2)), val;
      };
      Buffer3.prototype.readIntBE = function(offset, byteLength2, noAssert) {
        offset = offset >>> 0, byteLength2 = byteLength2 >>> 0, noAssert || checkOffset(offset, byteLength2, this.length);
        let i = byteLength2, mul = 1, val = this[offset + --i];
        for (; i > 0 && (mul *= 256); )
          val += this[offset + --i] * mul;
        return mul *= 128, val >= mul && (val -= Math.pow(2, 8 * byteLength2)), val;
      };
      Buffer3.prototype.readInt8 = function(offset, noAssert) {
        return offset = offset >>> 0, noAssert || checkOffset(offset, 1, this.length), this[offset] & 128 ? (255 - this[offset] + 1) * -1 : this[offset];
      };
      Buffer3.prototype.readInt16LE = function(offset, noAssert) {
        offset = offset >>> 0, noAssert || checkOffset(offset, 2, this.length);
        let val = this[offset] | this[offset + 1] << 8;
        return val & 32768 ? val | 4294901760 : val;
      };
      Buffer3.prototype.readInt16BE = function(offset, noAssert) {
        offset = offset >>> 0, noAssert || checkOffset(offset, 2, this.length);
        let val = this[offset + 1] | this[offset] << 8;
        return val & 32768 ? val | 4294901760 : val;
      };
      Buffer3.prototype.readInt32LE = function(offset, noAssert) {
        return offset = offset >>> 0, noAssert || checkOffset(offset, 4, this.length), this[offset] | this[offset + 1] << 8 | this[offset + 2] << 16 | this[offset + 3] << 24;
      };
      Buffer3.prototype.readInt32BE = function(offset, noAssert) {
        return offset = offset >>> 0, noAssert || checkOffset(offset, 4, this.length), this[offset] << 24 | this[offset + 1] << 16 | this[offset + 2] << 8 | this[offset + 3];
      };
      Buffer3.prototype.readBigInt64LE = defineBigIntMethod(function(offset) {
        offset = offset >>> 0, validateNumber(offset, "offset");
        let first = this[offset], last = this[offset + 7];
        (first === void 0 || last === void 0) && boundsError(offset, this.length - 8);
        let val = this[offset + 4] + this[offset + 5] * 2 ** 8 + this[offset + 6] * 2 ** 16 + (last << 24);
        return (BigInt(val) << BigInt(32)) + BigInt(first + this[++offset] * 2 ** 8 + this[++offset] * 2 ** 16 + this[++offset] * 2 ** 24);
      });
      Buffer3.prototype.readBigInt64BE = defineBigIntMethod(function(offset) {
        offset = offset >>> 0, validateNumber(offset, "offset");
        let first = this[offset], last = this[offset + 7];
        (first === void 0 || last === void 0) && boundsError(offset, this.length - 8);
        let val = (first << 24) + // Overflow
        this[++offset] * 2 ** 16 + this[++offset] * 2 ** 8 + this[++offset];
        return (BigInt(val) << BigInt(32)) + BigInt(this[++offset] * 2 ** 24 + this[++offset] * 2 ** 16 + this[++offset] * 2 ** 8 + last);
      });
      Buffer3.prototype.readFloatLE = function(offset, noAssert) {
        return offset = offset >>> 0, noAssert || checkOffset(offset, 4, this.length), ieee754.read(this, offset, !0, 23, 4);
      };
      Buffer3.prototype.readFloatBE = function(offset, noAssert) {
        return offset = offset >>> 0, noAssert || checkOffset(offset, 4, this.length), ieee754.read(this, offset, !1, 23, 4);
      };
      Buffer3.prototype.readDoubleLE = function(offset, noAssert) {
        return offset = offset >>> 0, noAssert || checkOffset(offset, 8, this.length), ieee754.read(this, offset, !0, 52, 8);
      };
      Buffer3.prototype.readDoubleBE = function(offset, noAssert) {
        return offset = offset >>> 0, noAssert || checkOffset(offset, 8, this.length), ieee754.read(this, offset, !1, 52, 8);
      };
      function checkInt(buf, value, offset, ext, max, min) {
        if (!Buffer3.isBuffer(buf)) throw new TypeError('"buffer" argument must be a Buffer instance');
        if (value > max || value < min) throw new RangeError('"value" argument is out of bounds');
        if (offset + ext > buf.length) throw new RangeError("Index out of range");
      }
      Buffer3.prototype.writeUintLE = Buffer3.prototype.writeUIntLE = function(value, offset, byteLength2, noAssert) {
        if (value = +value, offset = offset >>> 0, byteLength2 = byteLength2 >>> 0, !noAssert) {
          let maxBytes = Math.pow(2, 8 * byteLength2) - 1;
          checkInt(this, value, offset, byteLength2, maxBytes, 0);
        }
        let mul = 1, i = 0;
        for (this[offset] = value & 255; ++i < byteLength2 && (mul *= 256); )
          this[offset + i] = value / mul & 255;
        return offset + byteLength2;
      };
      Buffer3.prototype.writeUintBE = Buffer3.prototype.writeUIntBE = function(value, offset, byteLength2, noAssert) {
        if (value = +value, offset = offset >>> 0, byteLength2 = byteLength2 >>> 0, !noAssert) {
          let maxBytes = Math.pow(2, 8 * byteLength2) - 1;
          checkInt(this, value, offset, byteLength2, maxBytes, 0);
        }
        let i = byteLength2 - 1, mul = 1;
        for (this[offset + i] = value & 255; --i >= 0 && (mul *= 256); )
          this[offset + i] = value / mul & 255;
        return offset + byteLength2;
      };
      Buffer3.prototype.writeUint8 = Buffer3.prototype.writeUInt8 = function(value, offset, noAssert) {
        return value = +value, offset = offset >>> 0, noAssert || checkInt(this, value, offset, 1, 255, 0), this[offset] = value & 255, offset + 1;
      };
      Buffer3.prototype.writeUint16LE = Buffer3.prototype.writeUInt16LE = function(value, offset, noAssert) {
        return value = +value, offset = offset >>> 0, noAssert || checkInt(this, value, offset, 2, 65535, 0), this[offset] = value & 255, this[offset + 1] = value >>> 8, offset + 2;
      };
      Buffer3.prototype.writeUint16BE = Buffer3.prototype.writeUInt16BE = function(value, offset, noAssert) {
        return value = +value, offset = offset >>> 0, noAssert || checkInt(this, value, offset, 2, 65535, 0), this[offset] = value >>> 8, this[offset + 1] = value & 255, offset + 2;
      };
      Buffer3.prototype.writeUint32LE = Buffer3.prototype.writeUInt32LE = function(value, offset, noAssert) {
        return value = +value, offset = offset >>> 0, noAssert || checkInt(this, value, offset, 4, 4294967295, 0), this[offset + 3] = value >>> 24, this[offset + 2] = value >>> 16, this[offset + 1] = value >>> 8, this[offset] = value & 255, offset + 4;
      };
      Buffer3.prototype.writeUint32BE = Buffer3.prototype.writeUInt32BE = function(value, offset, noAssert) {
        return value = +value, offset = offset >>> 0, noAssert || checkInt(this, value, offset, 4, 4294967295, 0), this[offset] = value >>> 24, this[offset + 1] = value >>> 16, this[offset + 2] = value >>> 8, this[offset + 3] = value & 255, offset + 4;
      };
      function wrtBigUInt64LE(buf, value, offset, min, max) {
        checkIntBI(value, min, max, buf, offset, 7);
        let lo = Number(value & BigInt(4294967295));
        buf[offset++] = lo, lo = lo >> 8, buf[offset++] = lo, lo = lo >> 8, buf[offset++] = lo, lo = lo >> 8, buf[offset++] = lo;
        let hi = Number(value >> BigInt(32) & BigInt(4294967295));
        return buf[offset++] = hi, hi = hi >> 8, buf[offset++] = hi, hi = hi >> 8, buf[offset++] = hi, hi = hi >> 8, buf[offset++] = hi, offset;
      }
      function wrtBigUInt64BE(buf, value, offset, min, max) {
        checkIntBI(value, min, max, buf, offset, 7);
        let lo = Number(value & BigInt(4294967295));
        buf[offset + 7] = lo, lo = lo >> 8, buf[offset + 6] = lo, lo = lo >> 8, buf[offset + 5] = lo, lo = lo >> 8, buf[offset + 4] = lo;
        let hi = Number(value >> BigInt(32) & BigInt(4294967295));
        return buf[offset + 3] = hi, hi = hi >> 8, buf[offset + 2] = hi, hi = hi >> 8, buf[offset + 1] = hi, hi = hi >> 8, buf[offset] = hi, offset + 8;
      }
      Buffer3.prototype.writeBigUInt64LE = defineBigIntMethod(function(value, offset = 0) {
        return wrtBigUInt64LE(this, value, offset, BigInt(0), BigInt("0xffffffffffffffff"));
      });
      Buffer3.prototype.writeBigUInt64BE = defineBigIntMethod(function(value, offset = 0) {
        return wrtBigUInt64BE(this, value, offset, BigInt(0), BigInt("0xffffffffffffffff"));
      });
      Buffer3.prototype.writeIntLE = function(value, offset, byteLength2, noAssert) {
        if (value = +value, offset = offset >>> 0, !noAssert) {
          let limit = Math.pow(2, 8 * byteLength2 - 1);
          checkInt(this, value, offset, byteLength2, limit - 1, -limit);
        }
        let i = 0, mul = 1, sub = 0;
        for (this[offset] = value & 255; ++i < byteLength2 && (mul *= 256); )
          value < 0 && sub === 0 && this[offset + i - 1] !== 0 && (sub = 1), this[offset + i] = (value / mul >> 0) - sub & 255;
        return offset + byteLength2;
      };
      Buffer3.prototype.writeIntBE = function(value, offset, byteLength2, noAssert) {
        if (value = +value, offset = offset >>> 0, !noAssert) {
          let limit = Math.pow(2, 8 * byteLength2 - 1);
          checkInt(this, value, offset, byteLength2, limit - 1, -limit);
        }
        let i = byteLength2 - 1, mul = 1, sub = 0;
        for (this[offset + i] = value & 255; --i >= 0 && (mul *= 256); )
          value < 0 && sub === 0 && this[offset + i + 1] !== 0 && (sub = 1), this[offset + i] = (value / mul >> 0) - sub & 255;
        return offset + byteLength2;
      };
      Buffer3.prototype.writeInt8 = function(value, offset, noAssert) {
        return value = +value, offset = offset >>> 0, noAssert || checkInt(this, value, offset, 1, 127, -128), value < 0 && (value = 255 + value + 1), this[offset] = value & 255, offset + 1;
      };
      Buffer3.prototype.writeInt16LE = function(value, offset, noAssert) {
        return value = +value, offset = offset >>> 0, noAssert || checkInt(this, value, offset, 2, 32767, -32768), this[offset] = value & 255, this[offset + 1] = value >>> 8, offset + 2;
      };
      Buffer3.prototype.writeInt16BE = function(value, offset, noAssert) {
        return value = +value, offset = offset >>> 0, noAssert || checkInt(this, value, offset, 2, 32767, -32768), this[offset] = value >>> 8, this[offset + 1] = value & 255, offset + 2;
      };
      Buffer3.prototype.writeInt32LE = function(value, offset, noAssert) {
        return value = +value, offset = offset >>> 0, noAssert || checkInt(this, value, offset, 4, 2147483647, -2147483648), this[offset] = value & 255, this[offset + 1] = value >>> 8, this[offset + 2] = value >>> 16, this[offset + 3] = value >>> 24, offset + 4;
      };
      Buffer3.prototype.writeInt32BE = function(value, offset, noAssert) {
        return value = +value, offset = offset >>> 0, noAssert || checkInt(this, value, offset, 4, 2147483647, -2147483648), value < 0 && (value = 4294967295 + value + 1), this[offset] = value >>> 24, this[offset + 1] = value >>> 16, this[offset + 2] = value >>> 8, this[offset + 3] = value & 255, offset + 4;
      };
      Buffer3.prototype.writeBigInt64LE = defineBigIntMethod(function(value, offset = 0) {
        return wrtBigUInt64LE(this, value, offset, -BigInt("0x8000000000000000"), BigInt("0x7fffffffffffffff"));
      });
      Buffer3.prototype.writeBigInt64BE = defineBigIntMethod(function(value, offset = 0) {
        return wrtBigUInt64BE(this, value, offset, -BigInt("0x8000000000000000"), BigInt("0x7fffffffffffffff"));
      });
      function checkIEEE754(buf, value, offset, ext, max, min) {
        if (offset + ext > buf.length) throw new RangeError("Index out of range");
        if (offset < 0) throw new RangeError("Index out of range");
      }
      function writeFloat(buf, value, offset, littleEndian, noAssert) {
        return value = +value, offset = offset >>> 0, noAssert || checkIEEE754(buf, value, offset, 4, 34028234663852886e22, -34028234663852886e22), ieee754.write(buf, value, offset, littleEndian, 23, 4), offset + 4;
      }
      Buffer3.prototype.writeFloatLE = function(value, offset, noAssert) {
        return writeFloat(this, value, offset, !0, noAssert);
      };
      Buffer3.prototype.writeFloatBE = function(value, offset, noAssert) {
        return writeFloat(this, value, offset, !1, noAssert);
      };
      function writeDouble(buf, value, offset, littleEndian, noAssert) {
        return value = +value, offset = offset >>> 0, noAssert || checkIEEE754(buf, value, offset, 8, 17976931348623157e292, -17976931348623157e292), ieee754.write(buf, value, offset, littleEndian, 52, 8), offset + 8;
      }
      Buffer3.prototype.writeDoubleLE = function(value, offset, noAssert) {
        return writeDouble(this, value, offset, !0, noAssert);
      };
      Buffer3.prototype.writeDoubleBE = function(value, offset, noAssert) {
        return writeDouble(this, value, offset, !1, noAssert);
      };
      Buffer3.prototype.copy = function(target, targetStart, start, end) {
        if (!Buffer3.isBuffer(target)) throw new TypeError("argument should be a Buffer");
        if (start || (start = 0), !end && end !== 0 && (end = this.length), targetStart >= target.length && (targetStart = target.length), targetStart || (targetStart = 0), end > 0 && end < start && (end = start), end === start || target.length === 0 || this.length === 0) return 0;
        if (targetStart < 0)
          throw new RangeError("targetStart out of bounds");
        if (start < 0 || start >= this.length) throw new RangeError("Index out of range");
        if (end < 0) throw new RangeError("sourceEnd out of bounds");
        end > this.length && (end = this.length), target.length - targetStart < end - start && (end = target.length - targetStart + start);
        let len = end - start;
        return this === target && typeof Uint8Array.prototype.copyWithin == "function" ? this.copyWithin(targetStart, start, end) : Uint8Array.prototype.set.call(
          target,
          this.subarray(start, end),
          targetStart
        ), len;
      };
      Buffer3.prototype.fill = function(val, start, end, encoding) {
        if (typeof val == "string") {
          if (typeof start == "string" ? (encoding = start, start = 0, end = this.length) : typeof end == "string" && (encoding = end, end = this.length), encoding !== void 0 && typeof encoding != "string")
            throw new TypeError("encoding must be a string");
          if (typeof encoding == "string" && !Buffer3.isEncoding(encoding))
            throw new TypeError("Unknown encoding: " + encoding);
          if (val.length === 1) {
            let code = val.charCodeAt(0);
            (encoding === "utf8" && code < 128 || encoding === "latin1") && (val = code);
          }
        } else typeof val == "number" ? val = val & 255 : typeof val == "boolean" && (val = Number(val));
        if (start < 0 || this.length < start || this.length < end)
          throw new RangeError("Out of range index");
        if (end <= start)
          return this;
        start = start >>> 0, end = end === void 0 ? this.length : end >>> 0, val || (val = 0);
        let i;
        if (typeof val == "number")
          for (i = start; i < end; ++i)
            this[i] = val;
        else {
          let bytes = Buffer3.isBuffer(val) ? val : Buffer3.from(val, encoding), len = bytes.length;
          if (len === 0)
            throw new TypeError('The value "' + val + '" is invalid for argument "value"');
          for (i = 0; i < end - start; ++i)
            this[i + start] = bytes[i % len];
        }
        return this;
      };
      var errors = {};
      function E(sym, getMessage, Base) {
        errors[sym] = class extends Base {
          constructor() {
            super(), Object.defineProperty(this, "message", {
              value: getMessage.apply(this, arguments),
              writable: !0,
              configurable: !0
            }), this.name = `${this.name} [${sym}]`, this.stack, delete this.name;
          }
          get code() {
            return sym;
          }
          set code(value) {
            Object.defineProperty(this, "code", {
              configurable: !0,
              enumerable: !0,
              value,
              writable: !0
            });
          }
          toString() {
            return `${this.name} [${sym}]: ${this.message}`;
          }
        };
      }
      E(
        "ERR_BUFFER_OUT_OF_BOUNDS",
        function(name) {
          return name ? `${name} is outside of buffer bounds` : "Attempt to access memory outside buffer bounds";
        },
        RangeError
      );
      E(
        "ERR_INVALID_ARG_TYPE",
        function(name, actual) {
          return `The "${name}" argument must be of type number. Received type ${typeof actual}`;
        },
        TypeError
      );
      E(
        "ERR_OUT_OF_RANGE",
        function(str, range, input) {
          let msg = `The value of "${str}" is out of range.`, received = input;
          return Number.isInteger(input) && Math.abs(input) > 2 ** 32 ? received = addNumericalSeparator(String(input)) : typeof input == "bigint" && (received = String(input), (input > BigInt(2) ** BigInt(32) || input < -(BigInt(2) ** BigInt(32))) && (received = addNumericalSeparator(received)), received += "n"), msg += ` It must be ${range}. Received ${received}`, msg;
        },
        RangeError
      );
      function addNumericalSeparator(val) {
        let res = "", i = val.length, start = val[0] === "-" ? 1 : 0;
        for (; i >= start + 4; i -= 3)
          res = `_${val.slice(i - 3, i)}${res}`;
        return `${val.slice(0, i)}${res}`;
      }
      function checkBounds(buf, offset, byteLength2) {
        validateNumber(offset, "offset"), (buf[offset] === void 0 || buf[offset + byteLength2] === void 0) && boundsError(offset, buf.length - (byteLength2 + 1));
      }
      function checkIntBI(value, min, max, buf, offset, byteLength2) {
        if (value > max || value < min) {
          let n = typeof min == "bigint" ? "n" : "", range;
          throw byteLength2 > 3 ? min === 0 || min === BigInt(0) ? range = `>= 0${n} and < 2${n} ** ${(byteLength2 + 1) * 8}${n}` : range = `>= -(2${n} ** ${(byteLength2 + 1) * 8 - 1}${n}) and < 2 ** ${(byteLength2 + 1) * 8 - 1}${n}` : range = `>= ${min}${n} and <= ${max}${n}`, new errors.ERR_OUT_OF_RANGE("value", range, value);
        }
        checkBounds(buf, offset, byteLength2);
      }
      function validateNumber(value, name) {
        if (typeof value != "number")
          throw new errors.ERR_INVALID_ARG_TYPE(name, "number", value);
      }
      function boundsError(value, length, type) {
        throw Math.floor(value) !== value ? (validateNumber(value, type), new errors.ERR_OUT_OF_RANGE(type || "offset", "an integer", value)) : length < 0 ? new errors.ERR_BUFFER_OUT_OF_BOUNDS() : new errors.ERR_OUT_OF_RANGE(
          type || "offset",
          `>= ${type ? 1 : 0} and <= ${length}`,
          value
        );
      }
      var INVALID_BASE64_RE = /[^+/0-9A-Za-z-_]/g;
      function base64clean(str) {
        if (str = str.split("=")[0], str = str.trim().replace(INVALID_BASE64_RE, ""), str.length < 2) return "";
        for (; str.length % 4 !== 0; )
          str = str + "=";
        return str;
      }
      function utf8ToBytes(string, units) {
        units = units || 1 / 0;
        let codePoint, length = string.length, leadSurrogate = null, bytes = [];
        for (let i = 0; i < length; ++i) {
          if (codePoint = string.charCodeAt(i), codePoint > 55295 && codePoint < 57344) {
            if (!leadSurrogate) {
              if (codePoint > 56319) {
                (units -= 3) > -1 && bytes.push(239, 191, 189);
                continue;
              } else if (i + 1 === length) {
                (units -= 3) > -1 && bytes.push(239, 191, 189);
                continue;
              }
              leadSurrogate = codePoint;
              continue;
            }
            if (codePoint < 56320) {
              (units -= 3) > -1 && bytes.push(239, 191, 189), leadSurrogate = codePoint;
              continue;
            }
            codePoint = (leadSurrogate - 55296 << 10 | codePoint - 56320) + 65536;
          } else leadSurrogate && (units -= 3) > -1 && bytes.push(239, 191, 189);
          if (leadSurrogate = null, codePoint < 128) {
            if ((units -= 1) < 0) break;
            bytes.push(codePoint);
          } else if (codePoint < 2048) {
            if ((units -= 2) < 0) break;
            bytes.push(
              codePoint >> 6 | 192,
              codePoint & 63 | 128
            );
          } else if (codePoint < 65536) {
            if ((units -= 3) < 0) break;
            bytes.push(
              codePoint >> 12 | 224,
              codePoint >> 6 & 63 | 128,
              codePoint & 63 | 128
            );
          } else if (codePoint < 1114112) {
            if ((units -= 4) < 0) break;
            bytes.push(
              codePoint >> 18 | 240,
              codePoint >> 12 & 63 | 128,
              codePoint >> 6 & 63 | 128,
              codePoint & 63 | 128
            );
          } else
            throw new Error("Invalid code point");
        }
        return bytes;
      }
      function asciiToBytes(str) {
        let byteArray = [];
        for (let i = 0; i < str.length; ++i)
          byteArray.push(str.charCodeAt(i) & 255);
        return byteArray;
      }
      function utf16leToBytes(str, units) {
        let c, hi, lo, byteArray = [];
        for (let i = 0; i < str.length && !((units -= 2) < 0); ++i)
          c = str.charCodeAt(i), hi = c >> 8, lo = c % 256, byteArray.push(lo), byteArray.push(hi);
        return byteArray;
      }
      function base64ToBytes(str) {
        return base64.toByteArray(base64clean(str));
      }
      function blitBuffer(src, dst, offset, length) {
        let i;
        for (i = 0; i < length && !(i + offset >= dst.length || i >= src.length); ++i)
          dst[i + offset] = src[i];
        return i;
      }
      function isInstance(obj, type) {
        return obj instanceof type || obj != null && obj.constructor != null && obj.constructor.name != null && obj.constructor.name === type.name;
      }
      function numberIsNaN(obj) {
        return obj !== obj;
      }
      var hexSliceLookupTable = (function() {
        let alphabet = "0123456789abcdef", table = new Array(256);
        for (let i = 0; i < 16; ++i) {
          let i16 = i * 16;
          for (let j = 0; j < 16; ++j)
            table[i16 + j] = alphabet[i] + alphabet[j];
        }
        return table;
      })();
      function defineBigIntMethod(fn) {
        return typeof BigInt > "u" ? BufferBigIntNotDefined : fn;
      }
      function BufferBigIntNotDefined() {
        throw new Error("BigInt not supported");
      }
    }
  });

  // app:frameworks
  var require_frameworks = __commonJS({
    "app:frameworks"(exports, module) {
      module.exports = globalThis.FW;
    }
  });

  // web/node_modules/pako/lib/zlib/trees.js
  var require_trees = __commonJS({
    "web/node_modules/pako/lib/zlib/trees.js"(exports, module) {
      "use strict";
      function zero(buf) {
        let len = buf.length;
        for (; --len >= 0; )
          buf[len] = 0;
      }
      var STORED_BLOCK = 0, STATIC_TREES = 1, DYN_TREES = 2, MIN_MATCH = 3, MAX_MATCH = 258, LENGTH_CODES = 29, LITERALS = 256, L_CODES = LITERALS + 1 + LENGTH_CODES, D_CODES = 30, BL_CODES = 19, HEAP_SIZE = 2 * L_CODES + 1, MAX_BITS = 15, Buf_size = 16, MAX_BL_BITS = 7, END_BLOCK = 256, REP_3_6 = 16, REPZ_3_10 = 17, REPZ_11_138 = 18, extra_lbits = (
        /* extra bits for each length code */
        new Uint8Array([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0])
      ), extra_dbits = (
        /* extra bits for each distance code */
        new Uint8Array([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13])
      ), extra_blbits = (
        /* extra bits for each bit length code */
        new Uint8Array([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 3, 7])
      ), bl_order = new Uint8Array([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]), DIST_CODE_LEN = 512, static_ltree = new Array((L_CODES + 2) * 2);
      zero(static_ltree);
      var static_dtree = new Array(D_CODES * 2);
      zero(static_dtree);
      var _dist_code = new Array(DIST_CODE_LEN);
      zero(_dist_code);
      var _length_code = new Array(MAX_MATCH - MIN_MATCH + 1);
      zero(_length_code);
      var base_length = new Array(LENGTH_CODES);
      zero(base_length);
      var base_dist = new Array(D_CODES);
      zero(base_dist);
      function StaticTreeDesc(static_tree, extra_bits, extra_base, elems, max_length) {
        this.static_tree = static_tree, this.extra_bits = extra_bits, this.extra_base = extra_base, this.elems = elems, this.max_length = max_length, this.has_stree = static_tree && static_tree.length;
      }
      var static_l_desc, static_d_desc, static_bl_desc;
      function TreeDesc(dyn_tree, stat_desc) {
        this.dyn_tree = dyn_tree, this.max_code = 0, this.stat_desc = stat_desc;
      }
      var d_code = (dist) => dist < 256 ? _dist_code[dist] : _dist_code[256 + (dist >>> 7)], put_short = (s, w) => {
        s.pending_buf[s.pending++] = w & 255, s.pending_buf[s.pending++] = w >>> 8 & 255;
      }, send_bits = (s, value, length) => {
        s.bi_valid > Buf_size - length ? (s.bi_buf |= value << s.bi_valid & 65535, put_short(s, s.bi_buf), s.bi_buf = value >> Buf_size - s.bi_valid, s.bi_valid += length - Buf_size) : (s.bi_buf |= value << s.bi_valid & 65535, s.bi_valid += length);
      }, send_code = (s, c, tree) => {
        send_bits(
          s,
          tree[c * 2],
          tree[c * 2 + 1]
          /*.Len*/
        );
      }, bi_reverse = (code, len) => {
        let res = 0;
        do
          res |= code & 1, code >>>= 1, res <<= 1;
        while (--len > 0);
        return res >>> 1;
      }, bi_flush = (s) => {
        s.bi_valid === 16 ? (put_short(s, s.bi_buf), s.bi_buf = 0, s.bi_valid = 0) : s.bi_valid >= 8 && (s.pending_buf[s.pending++] = s.bi_buf & 255, s.bi_buf >>= 8, s.bi_valid -= 8);
      }, gen_bitlen = (s, desc) => {
        let tree = desc.dyn_tree, max_code = desc.max_code, stree = desc.stat_desc.static_tree, has_stree = desc.stat_desc.has_stree, extra = desc.stat_desc.extra_bits, base = desc.stat_desc.extra_base, max_length = desc.stat_desc.max_length, h, n, m, bits, xbits, f, overflow = 0;
        for (bits = 0; bits <= MAX_BITS; bits++)
          s.bl_count[bits] = 0;
        for (tree[s.heap[s.heap_max] * 2 + 1] = 0, h = s.heap_max + 1; h < HEAP_SIZE; h++)
          n = s.heap[h], bits = tree[tree[n * 2 + 1] * 2 + 1] + 1, bits > max_length && (bits = max_length, overflow++), tree[n * 2 + 1] = bits, !(n > max_code) && (s.bl_count[bits]++, xbits = 0, n >= base && (xbits = extra[n - base]), f = tree[n * 2], s.opt_len += f * (bits + xbits), has_stree && (s.static_len += f * (stree[n * 2 + 1] + xbits)));
        if (overflow !== 0) {
          do {
            for (bits = max_length - 1; s.bl_count[bits] === 0; )
              bits--;
            s.bl_count[bits]--, s.bl_count[bits + 1] += 2, s.bl_count[max_length]--, overflow -= 2;
          } while (overflow > 0);
          for (bits = max_length; bits !== 0; bits--)
            for (n = s.bl_count[bits]; n !== 0; )
              m = s.heap[--h], !(m > max_code) && (tree[m * 2 + 1] !== bits && (s.opt_len += (bits - tree[m * 2 + 1]) * tree[m * 2], tree[m * 2 + 1] = bits), n--);
        }
      }, gen_codes = (tree, max_code, bl_count) => {
        let next_code = new Array(MAX_BITS + 1), code = 0, bits, n;
        for (bits = 1; bits <= MAX_BITS; bits++)
          code = code + bl_count[bits - 1] << 1, next_code[bits] = code;
        for (n = 0; n <= max_code; n++) {
          let len = tree[n * 2 + 1];
          len !== 0 && (tree[n * 2] = bi_reverse(next_code[len]++, len));
        }
      }, tr_static_init = () => {
        let n, bits, length, code, dist, bl_count = new Array(MAX_BITS + 1);
        for (length = 0, code = 0; code < LENGTH_CODES - 1; code++)
          for (base_length[code] = length, n = 0; n < 1 << extra_lbits[code]; n++)
            _length_code[length++] = code;
        for (_length_code[length - 1] = code, dist = 0, code = 0; code < 16; code++)
          for (base_dist[code] = dist, n = 0; n < 1 << extra_dbits[code]; n++)
            _dist_code[dist++] = code;
        for (dist >>= 7; code < D_CODES; code++)
          for (base_dist[code] = dist << 7, n = 0; n < 1 << extra_dbits[code] - 7; n++)
            _dist_code[256 + dist++] = code;
        for (bits = 0; bits <= MAX_BITS; bits++)
          bl_count[bits] = 0;
        for (n = 0; n <= 143; )
          static_ltree[n * 2 + 1] = 8, n++, bl_count[8]++;
        for (; n <= 255; )
          static_ltree[n * 2 + 1] = 9, n++, bl_count[9]++;
        for (; n <= 279; )
          static_ltree[n * 2 + 1] = 7, n++, bl_count[7]++;
        for (; n <= 287; )
          static_ltree[n * 2 + 1] = 8, n++, bl_count[8]++;
        for (gen_codes(static_ltree, L_CODES + 1, bl_count), n = 0; n < D_CODES; n++)
          static_dtree[n * 2 + 1] = 5, static_dtree[n * 2] = bi_reverse(n, 5);
        static_l_desc = new StaticTreeDesc(static_ltree, extra_lbits, LITERALS + 1, L_CODES, MAX_BITS), static_d_desc = new StaticTreeDesc(static_dtree, extra_dbits, 0, D_CODES, MAX_BITS), static_bl_desc = new StaticTreeDesc(new Array(0), extra_blbits, 0, BL_CODES, MAX_BL_BITS);
      }, init_block = (s) => {
        let n;
        for (n = 0; n < L_CODES; n++)
          s.dyn_ltree[n * 2] = 0;
        for (n = 0; n < D_CODES; n++)
          s.dyn_dtree[n * 2] = 0;
        for (n = 0; n < BL_CODES; n++)
          s.bl_tree[n * 2] = 0;
        s.dyn_ltree[END_BLOCK * 2] = 1, s.opt_len = s.static_len = 0, s.sym_next = s.matches = 0;
      }, bi_windup = (s) => {
        s.bi_valid > 8 ? put_short(s, s.bi_buf) : s.bi_valid > 0 && (s.pending_buf[s.pending++] = s.bi_buf), s.bi_buf = 0, s.bi_valid = 0;
      }, smaller = (tree, n, m, depth) => {
        let _n2 = n * 2, _m2 = m * 2;
        return tree[_n2] < tree[_m2] || tree[_n2] === tree[_m2] && depth[n] <= depth[m];
      }, pqdownheap = (s, tree, k) => {
        let v = s.heap[k], j = k << 1;
        for (; j <= s.heap_len && (j < s.heap_len && smaller(tree, s.heap[j + 1], s.heap[j], s.depth) && j++, !smaller(tree, v, s.heap[j], s.depth)); )
          s.heap[k] = s.heap[j], k = j, j <<= 1;
        s.heap[k] = v;
      }, compress_block = (s, ltree, dtree) => {
        let dist, lc, sx = 0, code, extra;
        if (s.sym_next !== 0)
          do
            dist = s.pending_buf[s.sym_buf + sx++] & 255, dist += (s.pending_buf[s.sym_buf + sx++] & 255) << 8, lc = s.pending_buf[s.sym_buf + sx++], dist === 0 ? send_code(s, lc, ltree) : (code = _length_code[lc], send_code(s, code + LITERALS + 1, ltree), extra = extra_lbits[code], extra !== 0 && (lc -= base_length[code], send_bits(s, lc, extra)), dist--, code = d_code(dist), send_code(s, code, dtree), extra = extra_dbits[code], extra !== 0 && (dist -= base_dist[code], send_bits(s, dist, extra)));
          while (sx < s.sym_next);
        send_code(s, END_BLOCK, ltree);
      }, build_tree = (s, desc) => {
        let tree = desc.dyn_tree, stree = desc.stat_desc.static_tree, has_stree = desc.stat_desc.has_stree, elems = desc.stat_desc.elems, n, m, max_code = -1, node;
        for (s.heap_len = 0, s.heap_max = HEAP_SIZE, n = 0; n < elems; n++)
          tree[n * 2] !== 0 ? (s.heap[++s.heap_len] = max_code = n, s.depth[n] = 0) : tree[n * 2 + 1] = 0;
        for (; s.heap_len < 2; )
          node = s.heap[++s.heap_len] = max_code < 2 ? ++max_code : 0, tree[node * 2] = 1, s.depth[node] = 0, s.opt_len--, has_stree && (s.static_len -= stree[node * 2 + 1]);
        for (desc.max_code = max_code, n = s.heap_len >> 1; n >= 1; n--)
          pqdownheap(s, tree, n);
        node = elems;
        do
          n = s.heap[
            1
            /*SMALLEST*/
          ], s.heap[
            1
            /*SMALLEST*/
          ] = s.heap[s.heap_len--], pqdownheap(
            s,
            tree,
            1
            /*SMALLEST*/
          ), m = s.heap[
            1
            /*SMALLEST*/
          ], s.heap[--s.heap_max] = n, s.heap[--s.heap_max] = m, tree[node * 2] = tree[n * 2] + tree[m * 2], s.depth[node] = (s.depth[n] >= s.depth[m] ? s.depth[n] : s.depth[m]) + 1, tree[n * 2 + 1] = tree[m * 2 + 1] = node, s.heap[
            1
            /*SMALLEST*/
          ] = node++, pqdownheap(
            s,
            tree,
            1
            /*SMALLEST*/
          );
        while (s.heap_len >= 2);
        s.heap[--s.heap_max] = s.heap[
          1
          /*SMALLEST*/
        ], gen_bitlen(s, desc), gen_codes(tree, max_code, s.bl_count);
      }, scan_tree = (s, tree, max_code) => {
        let n, prevlen = -1, curlen, nextlen = tree[1], count = 0, max_count = 7, min_count = 4;
        for (nextlen === 0 && (max_count = 138, min_count = 3), tree[(max_code + 1) * 2 + 1] = 65535, n = 0; n <= max_code; n++)
          curlen = nextlen, nextlen = tree[(n + 1) * 2 + 1], !(++count < max_count && curlen === nextlen) && (count < min_count ? s.bl_tree[curlen * 2] += count : curlen !== 0 ? (curlen !== prevlen && s.bl_tree[curlen * 2]++, s.bl_tree[REP_3_6 * 2]++) : count <= 10 ? s.bl_tree[REPZ_3_10 * 2]++ : s.bl_tree[REPZ_11_138 * 2]++, count = 0, prevlen = curlen, nextlen === 0 ? (max_count = 138, min_count = 3) : curlen === nextlen ? (max_count = 6, min_count = 3) : (max_count = 7, min_count = 4));
      }, send_tree = (s, tree, max_code) => {
        let n, prevlen = -1, curlen, nextlen = tree[1], count = 0, max_count = 7, min_count = 4;
        for (nextlen === 0 && (max_count = 138, min_count = 3), n = 0; n <= max_code; n++)
          if (curlen = nextlen, nextlen = tree[(n + 1) * 2 + 1], !(++count < max_count && curlen === nextlen)) {
            if (count < min_count)
              do
                send_code(s, curlen, s.bl_tree);
              while (--count !== 0);
            else curlen !== 0 ? (curlen !== prevlen && (send_code(s, curlen, s.bl_tree), count--), send_code(s, REP_3_6, s.bl_tree), send_bits(s, count - 3, 2)) : count <= 10 ? (send_code(s, REPZ_3_10, s.bl_tree), send_bits(s, count - 3, 3)) : (send_code(s, REPZ_11_138, s.bl_tree), send_bits(s, count - 11, 7));
            count = 0, prevlen = curlen, nextlen === 0 ? (max_count = 138, min_count = 3) : curlen === nextlen ? (max_count = 6, min_count = 3) : (max_count = 7, min_count = 4);
          }
      }, build_bl_tree = (s) => {
        let max_blindex;
        for (scan_tree(s, s.dyn_ltree, s.l_desc.max_code), scan_tree(s, s.dyn_dtree, s.d_desc.max_code), build_tree(s, s.bl_desc), max_blindex = BL_CODES - 1; max_blindex >= 3 && s.bl_tree[bl_order[max_blindex] * 2 + 1] === 0; max_blindex--)
          ;
        return s.opt_len += 3 * (max_blindex + 1) + 5 + 5 + 4, max_blindex;
      }, send_all_trees = (s, lcodes, dcodes, blcodes) => {
        let rank;
        for (send_bits(s, lcodes - 257, 5), send_bits(s, dcodes - 1, 5), send_bits(s, blcodes - 4, 4), rank = 0; rank < blcodes; rank++)
          send_bits(s, s.bl_tree[bl_order[rank] * 2 + 1], 3);
        send_tree(s, s.dyn_ltree, lcodes - 1), send_tree(s, s.dyn_dtree, dcodes - 1);
      }, detect_data_type = (s) => {
        let block_mask = 4093624447, n;
        for (n = 0; n <= 31; n++, block_mask >>>= 1)
          if (block_mask & 1 && s.dyn_ltree[n * 2] !== 0)
            return 0;
        if (s.dyn_ltree[18] !== 0 || s.dyn_ltree[20] !== 0 || s.dyn_ltree[26] !== 0)
          return 1;
        for (n = 32; n < LITERALS; n++)
          if (s.dyn_ltree[n * 2] !== 0)
            return 1;
        return 0;
      }, static_init_done = !1, _tr_init = (s) => {
        static_init_done || (tr_static_init(), static_init_done = !0), s.l_desc = new TreeDesc(s.dyn_ltree, static_l_desc), s.d_desc = new TreeDesc(s.dyn_dtree, static_d_desc), s.bl_desc = new TreeDesc(s.bl_tree, static_bl_desc), s.bi_buf = 0, s.bi_valid = 0, init_block(s);
      }, _tr_stored_block = (s, buf, stored_len, last) => {
        send_bits(s, (STORED_BLOCK << 1) + (last ? 1 : 0), 3), bi_windup(s), put_short(s, stored_len), put_short(s, ~stored_len), stored_len && s.pending_buf.set(s.window.subarray(buf, buf + stored_len), s.pending), s.pending += stored_len;
      }, _tr_align = (s) => {
        send_bits(s, STATIC_TREES << 1, 3), send_code(s, END_BLOCK, static_ltree), bi_flush(s);
      }, _tr_flush_block = (s, buf, stored_len, last) => {
        let opt_lenb, static_lenb, max_blindex = 0;
        s.level > 0 ? (s.strm.data_type === 2 && (s.strm.data_type = detect_data_type(s)), build_tree(s, s.l_desc), build_tree(s, s.d_desc), max_blindex = build_bl_tree(s), opt_lenb = s.opt_len + 3 + 7 >>> 3, static_lenb = s.static_len + 3 + 7 >>> 3, static_lenb <= opt_lenb && (opt_lenb = static_lenb)) : opt_lenb = static_lenb = stored_len + 5, stored_len + 4 <= opt_lenb && buf !== -1 ? _tr_stored_block(s, buf, stored_len, last) : s.strategy === 4 || static_lenb === opt_lenb ? (send_bits(s, (STATIC_TREES << 1) + (last ? 1 : 0), 3), compress_block(s, static_ltree, static_dtree)) : (send_bits(s, (DYN_TREES << 1) + (last ? 1 : 0), 3), send_all_trees(s, s.l_desc.max_code + 1, s.d_desc.max_code + 1, max_blindex + 1), compress_block(s, s.dyn_ltree, s.dyn_dtree)), init_block(s), last && bi_windup(s);
      }, _tr_tally = (s, dist, lc) => (s.pending_buf[s.sym_buf + s.sym_next++] = dist, s.pending_buf[s.sym_buf + s.sym_next++] = dist >> 8, s.pending_buf[s.sym_buf + s.sym_next++] = lc, dist === 0 ? s.dyn_ltree[lc * 2]++ : (s.matches++, dist--, s.dyn_ltree[(_length_code[lc] + LITERALS + 1) * 2]++, s.dyn_dtree[d_code(dist) * 2]++), s.sym_next === s.sym_end);
      module.exports._tr_init = _tr_init;
      module.exports._tr_stored_block = _tr_stored_block;
      module.exports._tr_flush_block = _tr_flush_block;
      module.exports._tr_tally = _tr_tally;
      module.exports._tr_align = _tr_align;
    }
  });

  // web/node_modules/pako/lib/zlib/adler32.js
  var require_adler32 = __commonJS({
    "web/node_modules/pako/lib/zlib/adler32.js"(exports, module) {
      "use strict";
      var adler32 = (adler, buf, len, pos) => {
        let s1 = adler & 65535 | 0, s2 = adler >>> 16 & 65535 | 0, n = 0;
        for (; len !== 0; ) {
          n = len > 2e3 ? 2e3 : len, len -= n;
          do
            s1 = s1 + buf[pos++] | 0, s2 = s2 + s1 | 0;
          while (--n);
          s1 %= 65521, s2 %= 65521;
        }
        return s1 | s2 << 16 | 0;
      };
      module.exports = adler32;
    }
  });

  // web/node_modules/pako/lib/zlib/crc32.js
  var require_crc32 = __commonJS({
    "web/node_modules/pako/lib/zlib/crc32.js"(exports, module) {
      "use strict";
      var makeTable = () => {
        let c, table = [];
        for (var n = 0; n < 256; n++) {
          c = n;
          for (var k = 0; k < 8; k++)
            c = c & 1 ? 3988292384 ^ c >>> 1 : c >>> 1;
          table[n] = c;
        }
        return table;
      }, crcTable = new Uint32Array(makeTable()), crc32 = (crc, buf, len, pos) => {
        let t = crcTable, end = pos + len;
        crc ^= -1;
        for (let i = pos; i < end; i++)
          crc = crc >>> 8 ^ t[(crc ^ buf[i]) & 255];
        return crc ^ -1;
      };
      module.exports = crc32;
    }
  });

  // web/node_modules/pako/lib/zlib/messages.js
  var require_messages = __commonJS({
    "web/node_modules/pako/lib/zlib/messages.js"(exports, module) {
      "use strict";
      module.exports = {
        2: "need dictionary",
        /* Z_NEED_DICT       2  */
        1: "stream end",
        /* Z_STREAM_END      1  */
        0: "",
        /* Z_OK              0  */
        "-1": "file error",
        /* Z_ERRNO         (-1) */
        "-2": "stream error",
        /* Z_STREAM_ERROR  (-2) */
        "-3": "data error",
        /* Z_DATA_ERROR    (-3) */
        "-4": "insufficient memory",
        /* Z_MEM_ERROR     (-4) */
        "-5": "buffer error",
        /* Z_BUF_ERROR     (-5) */
        "-6": "incompatible version"
        /* Z_VERSION_ERROR (-6) */
      };
    }
  });

  // web/node_modules/pako/lib/zlib/constants.js
  var require_constants = __commonJS({
    "web/node_modules/pako/lib/zlib/constants.js"(exports, module) {
      "use strict";
      module.exports = {
        /* Allowed flush values; see deflate() and inflate() below for details */
        Z_NO_FLUSH: 0,
        Z_PARTIAL_FLUSH: 1,
        Z_SYNC_FLUSH: 2,
        Z_FULL_FLUSH: 3,
        Z_FINISH: 4,
        Z_BLOCK: 5,
        Z_TREES: 6,
        /* Return codes for the compression/decompression functions. Negative values
        * are errors, positive values are used for special but normal events.
        */
        Z_OK: 0,
        Z_STREAM_END: 1,
        Z_NEED_DICT: 2,
        Z_ERRNO: -1,
        Z_STREAM_ERROR: -2,
        Z_DATA_ERROR: -3,
        Z_MEM_ERROR: -4,
        Z_BUF_ERROR: -5,
        //Z_VERSION_ERROR: -6,
        /* compression levels */
        Z_NO_COMPRESSION: 0,
        Z_BEST_SPEED: 1,
        Z_BEST_COMPRESSION: 9,
        Z_DEFAULT_COMPRESSION: -1,
        Z_FILTERED: 1,
        Z_HUFFMAN_ONLY: 2,
        Z_RLE: 3,
        Z_FIXED: 4,
        Z_DEFAULT_STRATEGY: 0,
        /* Possible values of the data_type field (though see inflate()) */
        Z_BINARY: 0,
        Z_TEXT: 1,
        //Z_ASCII:                1, // = Z_TEXT (deprecated)
        Z_UNKNOWN: 2,
        /* The deflate compression method */
        Z_DEFLATED: 8
        //Z_NULL:                 null // Use -1 or null inline, depending on var type
      };
    }
  });

  // web/node_modules/pako/lib/zlib/deflate.js
  var require_deflate = __commonJS({
    "web/node_modules/pako/lib/zlib/deflate.js"(exports, module) {
      "use strict";
      var { _tr_init, _tr_stored_block, _tr_flush_block, _tr_tally, _tr_align } = require_trees(), adler32 = require_adler32(), crc32 = require_crc32(), msg = require_messages(), {
        Z_NO_FLUSH,
        Z_PARTIAL_FLUSH,
        Z_FULL_FLUSH,
        Z_FINISH,
        Z_BLOCK,
        Z_OK,
        Z_STREAM_END,
        Z_STREAM_ERROR,
        Z_DATA_ERROR,
        Z_BUF_ERROR,
        Z_DEFAULT_COMPRESSION,
        Z_FILTERED,
        Z_HUFFMAN_ONLY,
        Z_RLE,
        Z_FIXED,
        Z_DEFAULT_STRATEGY,
        Z_UNKNOWN,
        Z_DEFLATED
      } = require_constants(), MAX_MEM_LEVEL = 9, MAX_WBITS = 15, DEF_MEM_LEVEL = 8, LENGTH_CODES = 29, LITERALS = 256, L_CODES = LITERALS + 1 + LENGTH_CODES, D_CODES = 30, BL_CODES = 19, HEAP_SIZE = 2 * L_CODES + 1, MAX_BITS = 15, MIN_MATCH = 3, MAX_MATCH = 258, MIN_LOOKAHEAD = MAX_MATCH + MIN_MATCH + 1, PRESET_DICT = 32, INIT_STATE = 42, GZIP_STATE = 57, EXTRA_STATE = 69, NAME_STATE = 73, COMMENT_STATE = 91, HCRC_STATE = 103, BUSY_STATE = 113, FINISH_STATE = 666, BS_NEED_MORE = 1, BS_BLOCK_DONE = 2, BS_FINISH_STARTED = 3, BS_FINISH_DONE = 4, OS_CODE = 3, err = (strm, errorCode) => (strm.msg = msg[errorCode], errorCode), rank = (f) => f * 2 - (f > 4 ? 9 : 0), zero = (buf) => {
        let len = buf.length;
        for (; --len >= 0; )
          buf[len] = 0;
      }, slide_hash = (s) => {
        let n, m, p, wsize = s.w_size;
        n = s.hash_size, p = n;
        do
          m = s.head[--p], s.head[p] = m >= wsize ? m - wsize : 0;
        while (--n);
        n = wsize, p = n;
        do
          m = s.prev[--p], s.prev[p] = m >= wsize ? m - wsize : 0;
        while (--n);
      }, HASH_ZLIB = (s, prev, data) => (prev << s.hash_shift ^ data) & s.hash_mask, HASH = HASH_ZLIB, flush_pending = (strm) => {
        let s = strm.state, len = s.pending;
        len > strm.avail_out && (len = strm.avail_out), len !== 0 && (strm.output.set(s.pending_buf.subarray(s.pending_out, s.pending_out + len), strm.next_out), strm.next_out += len, s.pending_out += len, strm.total_out += len, strm.avail_out -= len, s.pending -= len, s.pending === 0 && (s.pending_out = 0));
      }, flush_block_only = (s, last) => {
        _tr_flush_block(s, s.block_start >= 0 ? s.block_start : -1, s.strstart - s.block_start, last), s.block_start = s.strstart, flush_pending(s.strm);
      }, put_byte = (s, b) => {
        s.pending_buf[s.pending++] = b;
      }, putShortMSB = (s, b) => {
        s.pending_buf[s.pending++] = b >>> 8 & 255, s.pending_buf[s.pending++] = b & 255;
      }, read_buf = (strm, buf, start, size) => {
        let len = strm.avail_in;
        return len > size && (len = size), len === 0 ? 0 : (strm.avail_in -= len, buf.set(strm.input.subarray(strm.next_in, strm.next_in + len), start), strm.state.wrap === 1 ? strm.adler = adler32(strm.adler, buf, len, start) : strm.state.wrap === 2 && (strm.adler = crc32(strm.adler, buf, len, start)), strm.next_in += len, strm.total_in += len, len);
      }, longest_match = (s, cur_match) => {
        let chain_length = s.max_chain_length, scan = s.strstart, match, len, best_len = s.prev_length, nice_match = s.nice_match, limit = s.strstart > s.w_size - MIN_LOOKAHEAD ? s.strstart - (s.w_size - MIN_LOOKAHEAD) : 0, _win = s.window, wmask = s.w_mask, prev = s.prev, strend = s.strstart + MAX_MATCH, scan_end1 = _win[scan + best_len - 1], scan_end = _win[scan + best_len];
        s.prev_length >= s.good_match && (chain_length >>= 2), nice_match > s.lookahead && (nice_match = s.lookahead);
        do
          if (match = cur_match, !(_win[match + best_len] !== scan_end || _win[match + best_len - 1] !== scan_end1 || _win[match] !== _win[scan] || _win[++match] !== _win[scan + 1])) {
            scan += 2, match++;
            do
              ;
            while (_win[++scan] === _win[++match] && _win[++scan] === _win[++match] && _win[++scan] === _win[++match] && _win[++scan] === _win[++match] && _win[++scan] === _win[++match] && _win[++scan] === _win[++match] && _win[++scan] === _win[++match] && _win[++scan] === _win[++match] && scan < strend);
            if (len = MAX_MATCH - (strend - scan), scan = strend - MAX_MATCH, len > best_len) {
              if (s.match_start = cur_match, best_len = len, len >= nice_match)
                break;
              scan_end1 = _win[scan + best_len - 1], scan_end = _win[scan + best_len];
            }
          }
        while ((cur_match = prev[cur_match & wmask]) > limit && --chain_length !== 0);
        return best_len <= s.lookahead ? best_len : s.lookahead;
      }, fill_window = (s) => {
        let _w_size = s.w_size, n, more, str;
        do {
          if (more = s.window_size - s.lookahead - s.strstart, s.strstart >= _w_size + (_w_size - MIN_LOOKAHEAD) && (s.window.set(s.window.subarray(_w_size, _w_size + _w_size - more), 0), s.match_start -= _w_size, s.strstart -= _w_size, s.block_start -= _w_size, s.insert > s.strstart && (s.insert = s.strstart), slide_hash(s), more += _w_size), s.strm.avail_in === 0)
            break;
          if (n = read_buf(s.strm, s.window, s.strstart + s.lookahead, more), s.lookahead += n, s.lookahead + s.insert >= MIN_MATCH)
            for (str = s.strstart - s.insert, s.ins_h = s.window[str], s.ins_h = HASH(s, s.ins_h, s.window[str + 1]); s.insert && (s.ins_h = HASH(s, s.ins_h, s.window[str + MIN_MATCH - 1]), s.prev[str & s.w_mask] = s.head[s.ins_h], s.head[s.ins_h] = str, str++, s.insert--, !(s.lookahead + s.insert < MIN_MATCH)); )
              ;
        } while (s.lookahead < MIN_LOOKAHEAD && s.strm.avail_in !== 0);
      }, deflate_stored = (s, flush) => {
        let min_block = s.pending_buf_size - 5 > s.w_size ? s.w_size : s.pending_buf_size - 5, len, left, have, last = 0, used = s.strm.avail_in;
        do {
          if (len = 65535, have = s.bi_valid + 42 >> 3, s.strm.avail_out < have || (have = s.strm.avail_out - have, left = s.strstart - s.block_start, len > left + s.strm.avail_in && (len = left + s.strm.avail_in), len > have && (len = have), len < min_block && (len === 0 && flush !== Z_FINISH || flush === Z_NO_FLUSH || len !== left + s.strm.avail_in)))
            break;
          last = flush === Z_FINISH && len === left + s.strm.avail_in ? 1 : 0, _tr_stored_block(s, 0, 0, last), s.pending_buf[s.pending - 4] = len, s.pending_buf[s.pending - 3] = len >> 8, s.pending_buf[s.pending - 2] = ~len, s.pending_buf[s.pending - 1] = ~len >> 8, flush_pending(s.strm), left && (left > len && (left = len), s.strm.output.set(s.window.subarray(s.block_start, s.block_start + left), s.strm.next_out), s.strm.next_out += left, s.strm.avail_out -= left, s.strm.total_out += left, s.block_start += left, len -= left), len && (read_buf(s.strm, s.strm.output, s.strm.next_out, len), s.strm.next_out += len, s.strm.avail_out -= len, s.strm.total_out += len);
        } while (last === 0);
        return used -= s.strm.avail_in, used && (used >= s.w_size ? (s.matches = 2, s.window.set(s.strm.input.subarray(s.strm.next_in - s.w_size, s.strm.next_in), 0), s.strstart = s.w_size, s.insert = s.strstart) : (s.window_size - s.strstart <= used && (s.strstart -= s.w_size, s.window.set(s.window.subarray(s.w_size, s.w_size + s.strstart), 0), s.matches < 2 && s.matches++, s.insert > s.strstart && (s.insert = s.strstart)), s.window.set(s.strm.input.subarray(s.strm.next_in - used, s.strm.next_in), s.strstart), s.strstart += used, s.insert += used > s.w_size - s.insert ? s.w_size - s.insert : used), s.block_start = s.strstart), s.high_water < s.strstart && (s.high_water = s.strstart), last ? BS_FINISH_DONE : flush !== Z_NO_FLUSH && flush !== Z_FINISH && s.strm.avail_in === 0 && s.strstart === s.block_start ? BS_BLOCK_DONE : (have = s.window_size - s.strstart, s.strm.avail_in > have && s.block_start >= s.w_size && (s.block_start -= s.w_size, s.strstart -= s.w_size, s.window.set(s.window.subarray(s.w_size, s.w_size + s.strstart), 0), s.matches < 2 && s.matches++, have += s.w_size, s.insert > s.strstart && (s.insert = s.strstart)), have > s.strm.avail_in && (have = s.strm.avail_in), have && (read_buf(s.strm, s.window, s.strstart, have), s.strstart += have, s.insert += have > s.w_size - s.insert ? s.w_size - s.insert : have), s.high_water < s.strstart && (s.high_water = s.strstart), have = s.bi_valid + 42 >> 3, have = s.pending_buf_size - have > 65535 ? 65535 : s.pending_buf_size - have, min_block = have > s.w_size ? s.w_size : have, left = s.strstart - s.block_start, (left >= min_block || (left || flush === Z_FINISH) && flush !== Z_NO_FLUSH && s.strm.avail_in === 0 && left <= have) && (len = left > have ? have : left, last = flush === Z_FINISH && s.strm.avail_in === 0 && len === left ? 1 : 0, _tr_stored_block(s, s.block_start, len, last), s.block_start += len, flush_pending(s.strm)), last ? BS_FINISH_STARTED : BS_NEED_MORE);
      }, deflate_fast = (s, flush) => {
        let hash_head, bflush;
        for (; ; ) {
          if (s.lookahead < MIN_LOOKAHEAD) {
            if (fill_window(s), s.lookahead < MIN_LOOKAHEAD && flush === Z_NO_FLUSH)
              return BS_NEED_MORE;
            if (s.lookahead === 0)
              break;
          }
          if (hash_head = 0, s.lookahead >= MIN_MATCH && (s.ins_h = HASH(s, s.ins_h, s.window[s.strstart + MIN_MATCH - 1]), hash_head = s.prev[s.strstart & s.w_mask] = s.head[s.ins_h], s.head[s.ins_h] = s.strstart), hash_head !== 0 && s.strstart - hash_head <= s.w_size - MIN_LOOKAHEAD && (s.match_length = longest_match(s, hash_head)), s.match_length >= MIN_MATCH)
            if (bflush = _tr_tally(s, s.strstart - s.match_start, s.match_length - MIN_MATCH), s.lookahead -= s.match_length, s.match_length <= s.max_lazy_match && s.lookahead >= MIN_MATCH) {
              s.match_length--;
              do
                s.strstart++, s.ins_h = HASH(s, s.ins_h, s.window[s.strstart + MIN_MATCH - 1]), hash_head = s.prev[s.strstart & s.w_mask] = s.head[s.ins_h], s.head[s.ins_h] = s.strstart;
              while (--s.match_length !== 0);
              s.strstart++;
            } else
              s.strstart += s.match_length, s.match_length = 0, s.ins_h = s.window[s.strstart], s.ins_h = HASH(s, s.ins_h, s.window[s.strstart + 1]);
          else
            bflush = _tr_tally(s, 0, s.window[s.strstart]), s.lookahead--, s.strstart++;
          if (bflush && (flush_block_only(s, !1), s.strm.avail_out === 0))
            return BS_NEED_MORE;
        }
        return s.insert = s.strstart < MIN_MATCH - 1 ? s.strstart : MIN_MATCH - 1, flush === Z_FINISH ? (flush_block_only(s, !0), s.strm.avail_out === 0 ? BS_FINISH_STARTED : BS_FINISH_DONE) : s.sym_next && (flush_block_only(s, !1), s.strm.avail_out === 0) ? BS_NEED_MORE : BS_BLOCK_DONE;
      }, deflate_slow = (s, flush) => {
        let hash_head, bflush, max_insert;
        for (; ; ) {
          if (s.lookahead < MIN_LOOKAHEAD) {
            if (fill_window(s), s.lookahead < MIN_LOOKAHEAD && flush === Z_NO_FLUSH)
              return BS_NEED_MORE;
            if (s.lookahead === 0)
              break;
          }
          if (hash_head = 0, s.lookahead >= MIN_MATCH && (s.ins_h = HASH(s, s.ins_h, s.window[s.strstart + MIN_MATCH - 1]), hash_head = s.prev[s.strstart & s.w_mask] = s.head[s.ins_h], s.head[s.ins_h] = s.strstart), s.prev_length = s.match_length, s.prev_match = s.match_start, s.match_length = MIN_MATCH - 1, hash_head !== 0 && s.prev_length < s.max_lazy_match && s.strstart - hash_head <= s.w_size - MIN_LOOKAHEAD && (s.match_length = longest_match(s, hash_head), s.match_length <= 5 && (s.strategy === Z_FILTERED || s.match_length === MIN_MATCH && s.strstart - s.match_start > 4096) && (s.match_length = MIN_MATCH - 1)), s.prev_length >= MIN_MATCH && s.match_length <= s.prev_length) {
            max_insert = s.strstart + s.lookahead - MIN_MATCH, bflush = _tr_tally(s, s.strstart - 1 - s.prev_match, s.prev_length - MIN_MATCH), s.lookahead -= s.prev_length - 1, s.prev_length -= 2;
            do
              ++s.strstart <= max_insert && (s.ins_h = HASH(s, s.ins_h, s.window[s.strstart + MIN_MATCH - 1]), hash_head = s.prev[s.strstart & s.w_mask] = s.head[s.ins_h], s.head[s.ins_h] = s.strstart);
            while (--s.prev_length !== 0);
            if (s.match_available = 0, s.match_length = MIN_MATCH - 1, s.strstart++, bflush && (flush_block_only(s, !1), s.strm.avail_out === 0))
              return BS_NEED_MORE;
          } else if (s.match_available) {
            if (bflush = _tr_tally(s, 0, s.window[s.strstart - 1]), bflush && flush_block_only(s, !1), s.strstart++, s.lookahead--, s.strm.avail_out === 0)
              return BS_NEED_MORE;
          } else
            s.match_available = 1, s.strstart++, s.lookahead--;
        }
        return s.match_available && (bflush = _tr_tally(s, 0, s.window[s.strstart - 1]), s.match_available = 0), s.insert = s.strstart < MIN_MATCH - 1 ? s.strstart : MIN_MATCH - 1, flush === Z_FINISH ? (flush_block_only(s, !0), s.strm.avail_out === 0 ? BS_FINISH_STARTED : BS_FINISH_DONE) : s.sym_next && (flush_block_only(s, !1), s.strm.avail_out === 0) ? BS_NEED_MORE : BS_BLOCK_DONE;
      }, deflate_rle = (s, flush) => {
        let bflush, prev, scan, strend, _win = s.window;
        for (; ; ) {
          if (s.lookahead <= MAX_MATCH) {
            if (fill_window(s), s.lookahead <= MAX_MATCH && flush === Z_NO_FLUSH)
              return BS_NEED_MORE;
            if (s.lookahead === 0)
              break;
          }
          if (s.match_length = 0, s.lookahead >= MIN_MATCH && s.strstart > 0 && (scan = s.strstart - 1, prev = _win[scan], prev === _win[++scan] && prev === _win[++scan] && prev === _win[++scan])) {
            strend = s.strstart + MAX_MATCH;
            do
              ;
            while (prev === _win[++scan] && prev === _win[++scan] && prev === _win[++scan] && prev === _win[++scan] && prev === _win[++scan] && prev === _win[++scan] && prev === _win[++scan] && prev === _win[++scan] && scan < strend);
            s.match_length = MAX_MATCH - (strend - scan), s.match_length > s.lookahead && (s.match_length = s.lookahead);
          }
          if (s.match_length >= MIN_MATCH ? (bflush = _tr_tally(s, 1, s.match_length - MIN_MATCH), s.lookahead -= s.match_length, s.strstart += s.match_length, s.match_length = 0) : (bflush = _tr_tally(s, 0, s.window[s.strstart]), s.lookahead--, s.strstart++), bflush && (flush_block_only(s, !1), s.strm.avail_out === 0))
            return BS_NEED_MORE;
        }
        return s.insert = 0, flush === Z_FINISH ? (flush_block_only(s, !0), s.strm.avail_out === 0 ? BS_FINISH_STARTED : BS_FINISH_DONE) : s.sym_next && (flush_block_only(s, !1), s.strm.avail_out === 0) ? BS_NEED_MORE : BS_BLOCK_DONE;
      }, deflate_huff = (s, flush) => {
        let bflush;
        for (; ; ) {
          if (s.lookahead === 0 && (fill_window(s), s.lookahead === 0)) {
            if (flush === Z_NO_FLUSH)
              return BS_NEED_MORE;
            break;
          }
          if (s.match_length = 0, bflush = _tr_tally(s, 0, s.window[s.strstart]), s.lookahead--, s.strstart++, bflush && (flush_block_only(s, !1), s.strm.avail_out === 0))
            return BS_NEED_MORE;
        }
        return s.insert = 0, flush === Z_FINISH ? (flush_block_only(s, !0), s.strm.avail_out === 0 ? BS_FINISH_STARTED : BS_FINISH_DONE) : s.sym_next && (flush_block_only(s, !1), s.strm.avail_out === 0) ? BS_NEED_MORE : BS_BLOCK_DONE;
      };
      function Config(good_length, max_lazy, nice_length, max_chain, func) {
        this.good_length = good_length, this.max_lazy = max_lazy, this.nice_length = nice_length, this.max_chain = max_chain, this.func = func;
      }
      var configuration_table = [
        /*      good lazy nice chain */
        new Config(0, 0, 0, 0, deflate_stored),
        /* 0 store only */
        new Config(4, 4, 8, 4, deflate_fast),
        /* 1 max speed, no lazy matches */
        new Config(4, 5, 16, 8, deflate_fast),
        /* 2 */
        new Config(4, 6, 32, 32, deflate_fast),
        /* 3 */
        new Config(4, 4, 16, 16, deflate_slow),
        /* 4 lazy matches */
        new Config(8, 16, 32, 32, deflate_slow),
        /* 5 */
        new Config(8, 16, 128, 128, deflate_slow),
        /* 6 */
        new Config(8, 32, 128, 256, deflate_slow),
        /* 7 */
        new Config(32, 128, 258, 1024, deflate_slow),
        /* 8 */
        new Config(32, 258, 258, 4096, deflate_slow)
        /* 9 max compression */
      ], lm_init = (s) => {
        s.window_size = 2 * s.w_size, zero(s.head), s.max_lazy_match = configuration_table[s.level].max_lazy, s.good_match = configuration_table[s.level].good_length, s.nice_match = configuration_table[s.level].nice_length, s.max_chain_length = configuration_table[s.level].max_chain, s.strstart = 0, s.block_start = 0, s.lookahead = 0, s.insert = 0, s.match_length = s.prev_length = MIN_MATCH - 1, s.match_available = 0, s.ins_h = 0;
      };
      function DeflateState() {
        this.strm = null, this.status = 0, this.pending_buf = null, this.pending_buf_size = 0, this.pending_out = 0, this.pending = 0, this.wrap = 0, this.gzhead = null, this.gzindex = 0, this.method = Z_DEFLATED, this.last_flush = -1, this.w_size = 0, this.w_bits = 0, this.w_mask = 0, this.window = null, this.window_size = 0, this.prev = null, this.head = null, this.ins_h = 0, this.hash_size = 0, this.hash_bits = 0, this.hash_mask = 0, this.hash_shift = 0, this.block_start = 0, this.match_length = 0, this.prev_match = 0, this.match_available = 0, this.strstart = 0, this.match_start = 0, this.lookahead = 0, this.prev_length = 0, this.max_chain_length = 0, this.max_lazy_match = 0, this.level = 0, this.strategy = 0, this.good_match = 0, this.nice_match = 0, this.dyn_ltree = new Uint16Array(HEAP_SIZE * 2), this.dyn_dtree = new Uint16Array((2 * D_CODES + 1) * 2), this.bl_tree = new Uint16Array((2 * BL_CODES + 1) * 2), zero(this.dyn_ltree), zero(this.dyn_dtree), zero(this.bl_tree), this.l_desc = null, this.d_desc = null, this.bl_desc = null, this.bl_count = new Uint16Array(MAX_BITS + 1), this.heap = new Uint16Array(2 * L_CODES + 1), zero(this.heap), this.heap_len = 0, this.heap_max = 0, this.depth = new Uint16Array(2 * L_CODES + 1), zero(this.depth), this.sym_buf = 0, this.lit_bufsize = 0, this.sym_next = 0, this.sym_end = 0, this.opt_len = 0, this.static_len = 0, this.matches = 0, this.insert = 0, this.bi_buf = 0, this.bi_valid = 0;
      }
      var deflateStateCheck = (strm) => {
        if (!strm)
          return 1;
        let s = strm.state;
        return !s || s.strm !== strm || s.status !== INIT_STATE && //#ifdef GZIP
        s.status !== GZIP_STATE && //#endif
        s.status !== EXTRA_STATE && s.status !== NAME_STATE && s.status !== COMMENT_STATE && s.status !== HCRC_STATE && s.status !== BUSY_STATE && s.status !== FINISH_STATE ? 1 : 0;
      }, deflateResetKeep = (strm) => {
        if (deflateStateCheck(strm))
          return err(strm, Z_STREAM_ERROR);
        strm.total_in = strm.total_out = 0, strm.data_type = Z_UNKNOWN;
        let s = strm.state;
        return s.pending = 0, s.pending_out = 0, s.wrap < 0 && (s.wrap = -s.wrap), s.status = //#ifdef GZIP
        s.wrap === 2 ? GZIP_STATE : (
          //#endif
          s.wrap ? INIT_STATE : BUSY_STATE
        ), strm.adler = s.wrap === 2 ? 0 : 1, s.last_flush = -2, _tr_init(s), Z_OK;
      }, deflateReset = (strm) => {
        let ret = deflateResetKeep(strm);
        return ret === Z_OK && lm_init(strm.state), ret;
      }, deflateSetHeader = (strm, head) => deflateStateCheck(strm) || strm.state.wrap !== 2 ? Z_STREAM_ERROR : (strm.state.gzhead = head, Z_OK), deflateInit2 = (strm, level, method, windowBits, memLevel, strategy) => {
        if (!strm)
          return Z_STREAM_ERROR;
        let wrap = 1;
        if (level === Z_DEFAULT_COMPRESSION && (level = 6), windowBits < 0 ? (wrap = 0, windowBits = -windowBits) : windowBits > 15 && (wrap = 2, windowBits -= 16), memLevel < 1 || memLevel > MAX_MEM_LEVEL || method !== Z_DEFLATED || windowBits < 8 || windowBits > 15 || level < 0 || level > 9 || strategy < 0 || strategy > Z_FIXED || windowBits === 8 && wrap !== 1)
          return err(strm, Z_STREAM_ERROR);
        windowBits === 8 && (windowBits = 9);
        let s = new DeflateState();
        return strm.state = s, s.strm = strm, s.status = INIT_STATE, s.wrap = wrap, s.gzhead = null, s.w_bits = windowBits, s.w_size = 1 << s.w_bits, s.w_mask = s.w_size - 1, s.hash_bits = memLevel + 7, s.hash_size = 1 << s.hash_bits, s.hash_mask = s.hash_size - 1, s.hash_shift = ~~((s.hash_bits + MIN_MATCH - 1) / MIN_MATCH), s.window = new Uint8Array(s.w_size * 2), s.head = new Uint16Array(s.hash_size), s.prev = new Uint16Array(s.w_size), s.lit_bufsize = 1 << memLevel + 6, s.pending_buf_size = s.lit_bufsize * 4, s.pending_buf = new Uint8Array(s.pending_buf_size), s.sym_buf = s.lit_bufsize, s.sym_end = (s.lit_bufsize - 1) * 3, s.level = level, s.strategy = strategy, s.method = method, deflateReset(strm);
      }, deflateInit = (strm, level) => deflateInit2(strm, level, Z_DEFLATED, MAX_WBITS, DEF_MEM_LEVEL, Z_DEFAULT_STRATEGY), deflate = (strm, flush) => {
        if (deflateStateCheck(strm) || flush > Z_BLOCK || flush < 0)
          return strm ? err(strm, Z_STREAM_ERROR) : Z_STREAM_ERROR;
        let s = strm.state;
        if (!strm.output || strm.avail_in !== 0 && !strm.input || s.status === FINISH_STATE && flush !== Z_FINISH)
          return err(strm, strm.avail_out === 0 ? Z_BUF_ERROR : Z_STREAM_ERROR);
        let old_flush = s.last_flush;
        if (s.last_flush = flush, s.pending !== 0) {
          if (flush_pending(strm), strm.avail_out === 0)
            return s.last_flush = -1, Z_OK;
        } else if (strm.avail_in === 0 && rank(flush) <= rank(old_flush) && flush !== Z_FINISH)
          return err(strm, Z_BUF_ERROR);
        if (s.status === FINISH_STATE && strm.avail_in !== 0)
          return err(strm, Z_BUF_ERROR);
        if (s.status === INIT_STATE && s.wrap === 0 && (s.status = BUSY_STATE), s.status === INIT_STATE) {
          let header = Z_DEFLATED + (s.w_bits - 8 << 4) << 8, level_flags = -1;
          if (s.strategy >= Z_HUFFMAN_ONLY || s.level < 2 ? level_flags = 0 : s.level < 6 ? level_flags = 1 : s.level === 6 ? level_flags = 2 : level_flags = 3, header |= level_flags << 6, s.strstart !== 0 && (header |= PRESET_DICT), header += 31 - header % 31, putShortMSB(s, header), s.strstart !== 0 && (putShortMSB(s, strm.adler >>> 16), putShortMSB(s, strm.adler & 65535)), strm.adler = 1, s.status = BUSY_STATE, flush_pending(strm), s.pending !== 0)
            return s.last_flush = -1, Z_OK;
        }
        if (s.status === GZIP_STATE) {
          if (strm.adler = 0, put_byte(s, 31), put_byte(s, 139), put_byte(s, 8), s.gzhead)
            put_byte(
              s,
              (s.gzhead.text ? 1 : 0) + (s.gzhead.hcrc ? 2 : 0) + (s.gzhead.extra ? 4 : 0) + (s.gzhead.name ? 8 : 0) + (s.gzhead.comment ? 16 : 0)
            ), put_byte(s, s.gzhead.time & 255), put_byte(s, s.gzhead.time >> 8 & 255), put_byte(s, s.gzhead.time >> 16 & 255), put_byte(s, s.gzhead.time >> 24 & 255), put_byte(s, s.level === 9 ? 2 : s.strategy >= Z_HUFFMAN_ONLY || s.level < 2 ? 4 : 0), put_byte(s, s.gzhead.os & 255), s.gzhead.extra && s.gzhead.extra.length && (put_byte(s, s.gzhead.extra.length & 255), put_byte(s, s.gzhead.extra.length >> 8 & 255)), s.gzhead.hcrc && (strm.adler = crc32(strm.adler, s.pending_buf, s.pending, 0)), s.gzindex = 0, s.status = EXTRA_STATE;
          else if (put_byte(s, 0), put_byte(s, 0), put_byte(s, 0), put_byte(s, 0), put_byte(s, 0), put_byte(s, s.level === 9 ? 2 : s.strategy >= Z_HUFFMAN_ONLY || s.level < 2 ? 4 : 0), put_byte(s, OS_CODE), s.status = BUSY_STATE, flush_pending(strm), s.pending !== 0)
            return s.last_flush = -1, Z_OK;
        }
        if (s.status === EXTRA_STATE) {
          if (s.gzhead.extra) {
            let beg = s.pending, left = (s.gzhead.extra.length & 65535) - s.gzindex;
            for (; s.pending + left > s.pending_buf_size; ) {
              let copy = s.pending_buf_size - s.pending;
              if (s.pending_buf.set(s.gzhead.extra.subarray(s.gzindex, s.gzindex + copy), s.pending), s.pending = s.pending_buf_size, s.gzhead.hcrc && s.pending > beg && (strm.adler = crc32(strm.adler, s.pending_buf, s.pending - beg, beg)), s.gzindex += copy, flush_pending(strm), s.pending !== 0)
                return s.last_flush = -1, Z_OK;
              beg = 0, left -= copy;
            }
            let gzhead_extra = new Uint8Array(s.gzhead.extra);
            s.pending_buf.set(gzhead_extra.subarray(s.gzindex, s.gzindex + left), s.pending), s.pending += left, s.gzhead.hcrc && s.pending > beg && (strm.adler = crc32(strm.adler, s.pending_buf, s.pending - beg, beg)), s.gzindex = 0;
          }
          s.status = NAME_STATE;
        }
        if (s.status === NAME_STATE) {
          if (s.gzhead.name) {
            let beg = s.pending, val;
            do {
              if (s.pending === s.pending_buf_size) {
                if (s.gzhead.hcrc && s.pending > beg && (strm.adler = crc32(strm.adler, s.pending_buf, s.pending - beg, beg)), flush_pending(strm), s.pending !== 0)
                  return s.last_flush = -1, Z_OK;
                beg = 0;
              }
              s.gzindex < s.gzhead.name.length ? val = s.gzhead.name.charCodeAt(s.gzindex++) & 255 : val = 0, put_byte(s, val);
            } while (val !== 0);
            s.gzhead.hcrc && s.pending > beg && (strm.adler = crc32(strm.adler, s.pending_buf, s.pending - beg, beg)), s.gzindex = 0;
          }
          s.status = COMMENT_STATE;
        }
        if (s.status === COMMENT_STATE) {
          if (s.gzhead.comment) {
            let beg = s.pending, val;
            do {
              if (s.pending === s.pending_buf_size) {
                if (s.gzhead.hcrc && s.pending > beg && (strm.adler = crc32(strm.adler, s.pending_buf, s.pending - beg, beg)), flush_pending(strm), s.pending !== 0)
                  return s.last_flush = -1, Z_OK;
                beg = 0;
              }
              s.gzindex < s.gzhead.comment.length ? val = s.gzhead.comment.charCodeAt(s.gzindex++) & 255 : val = 0, put_byte(s, val);
            } while (val !== 0);
            s.gzhead.hcrc && s.pending > beg && (strm.adler = crc32(strm.adler, s.pending_buf, s.pending - beg, beg));
          }
          s.status = HCRC_STATE;
        }
        if (s.status === HCRC_STATE) {
          if (s.gzhead.hcrc) {
            if (s.pending + 2 > s.pending_buf_size && (flush_pending(strm), s.pending !== 0))
              return s.last_flush = -1, Z_OK;
            put_byte(s, strm.adler & 255), put_byte(s, strm.adler >> 8 & 255), strm.adler = 0;
          }
          if (s.status = BUSY_STATE, flush_pending(strm), s.pending !== 0)
            return s.last_flush = -1, Z_OK;
        }
        if (strm.avail_in !== 0 || s.lookahead !== 0 || flush !== Z_NO_FLUSH && s.status !== FINISH_STATE) {
          let bstate = s.level === 0 ? deflate_stored(s, flush) : s.strategy === Z_HUFFMAN_ONLY ? deflate_huff(s, flush) : s.strategy === Z_RLE ? deflate_rle(s, flush) : configuration_table[s.level].func(s, flush);
          if ((bstate === BS_FINISH_STARTED || bstate === BS_FINISH_DONE) && (s.status = FINISH_STATE), bstate === BS_NEED_MORE || bstate === BS_FINISH_STARTED)
            return strm.avail_out === 0 && (s.last_flush = -1), Z_OK;
          if (bstate === BS_BLOCK_DONE && (flush === Z_PARTIAL_FLUSH ? _tr_align(s) : flush !== Z_BLOCK && (_tr_stored_block(s, 0, 0, !1), flush === Z_FULL_FLUSH && (zero(s.head), s.lookahead === 0 && (s.strstart = 0, s.block_start = 0, s.insert = 0))), flush_pending(strm), strm.avail_out === 0))
            return s.last_flush = -1, Z_OK;
        }
        return flush !== Z_FINISH ? Z_OK : s.wrap <= 0 ? Z_STREAM_END : (s.wrap === 2 ? (put_byte(s, strm.adler & 255), put_byte(s, strm.adler >> 8 & 255), put_byte(s, strm.adler >> 16 & 255), put_byte(s, strm.adler >> 24 & 255), put_byte(s, strm.total_in & 255), put_byte(s, strm.total_in >> 8 & 255), put_byte(s, strm.total_in >> 16 & 255), put_byte(s, strm.total_in >> 24 & 255)) : (putShortMSB(s, strm.adler >>> 16), putShortMSB(s, strm.adler & 65535)), flush_pending(strm), s.wrap > 0 && (s.wrap = -s.wrap), s.pending !== 0 ? Z_OK : Z_STREAM_END);
      }, deflateEnd = (strm) => {
        if (deflateStateCheck(strm))
          return Z_STREAM_ERROR;
        let status = strm.state.status;
        return strm.state = null, status === BUSY_STATE ? err(strm, Z_DATA_ERROR) : Z_OK;
      }, deflateSetDictionary = (strm, dictionary) => {
        let dictLength = dictionary.length;
        if (deflateStateCheck(strm))
          return Z_STREAM_ERROR;
        let s = strm.state, wrap = s.wrap;
        if (wrap === 2 || wrap === 1 && s.status !== INIT_STATE || s.lookahead)
          return Z_STREAM_ERROR;
        if (wrap === 1 && (strm.adler = adler32(strm.adler, dictionary, dictLength, 0)), s.wrap = 0, dictLength >= s.w_size) {
          wrap === 0 && (zero(s.head), s.strstart = 0, s.block_start = 0, s.insert = 0);
          let tmpDict = new Uint8Array(s.w_size);
          tmpDict.set(dictionary.subarray(dictLength - s.w_size, dictLength), 0), dictionary = tmpDict, dictLength = s.w_size;
        }
        let avail = strm.avail_in, next = strm.next_in, input = strm.input;
        for (strm.avail_in = dictLength, strm.next_in = 0, strm.input = dictionary, fill_window(s); s.lookahead >= MIN_MATCH; ) {
          let str = s.strstart, n = s.lookahead - (MIN_MATCH - 1);
          do
            s.ins_h = HASH(s, s.ins_h, s.window[str + MIN_MATCH - 1]), s.prev[str & s.w_mask] = s.head[s.ins_h], s.head[s.ins_h] = str, str++;
          while (--n);
          s.strstart = str, s.lookahead = MIN_MATCH - 1, fill_window(s);
        }
        return s.strstart += s.lookahead, s.block_start = s.strstart, s.insert = s.lookahead, s.lookahead = 0, s.match_length = s.prev_length = MIN_MATCH - 1, s.match_available = 0, strm.next_in = next, strm.input = input, strm.avail_in = avail, s.wrap = wrap, Z_OK;
      };
      module.exports.deflateInit = deflateInit;
      module.exports.deflateInit2 = deflateInit2;
      module.exports.deflateReset = deflateReset;
      module.exports.deflateResetKeep = deflateResetKeep;
      module.exports.deflateSetHeader = deflateSetHeader;
      module.exports.deflate = deflate;
      module.exports.deflateEnd = deflateEnd;
      module.exports.deflateSetDictionary = deflateSetDictionary;
      module.exports.deflateInfo = "pako deflate (from Nodeca project)";
    }
  });

  // web/node_modules/pako/lib/utils/common.js
  var require_common = __commonJS({
    "web/node_modules/pako/lib/utils/common.js"(exports, module) {
      "use strict";
      var _has = (obj, key) => Object.prototype.hasOwnProperty.call(obj, key);
      module.exports.assign = function(obj) {
        let sources = Array.prototype.slice.call(arguments, 1);
        for (; sources.length; ) {
          let source = sources.shift();
          if (source) {
            if (typeof source != "object")
              throw new TypeError(source + "must be non-object");
            for (let p in source)
              _has(source, p) && (obj[p] = source[p]);
          }
        }
        return obj;
      };
      module.exports.flattenChunks = (chunks) => {
        let len = 0;
        for (let i = 0, l = chunks.length; i < l; i++)
          len += chunks[i].length;
        let result = new Uint8Array(len);
        for (let i = 0, pos = 0, l = chunks.length; i < l; i++) {
          let chunk = chunks[i];
          result.set(chunk, pos), pos += chunk.length;
        }
        return result;
      };
    }
  });

  // web/node_modules/pako/lib/utils/strings.js
  var require_strings = __commonJS({
    "web/node_modules/pako/lib/utils/strings.js"(exports, module) {
      "use strict";
      var STR_APPLY_UIA_OK = !0;
      try {
        String.fromCharCode.apply(null, new Uint8Array(1));
      } catch {
        STR_APPLY_UIA_OK = !1;
      }
      var _utf8len = new Uint8Array(256);
      for (let q = 0; q < 256; q++)
        _utf8len[q] = q >= 252 ? 6 : q >= 248 ? 5 : q >= 240 ? 4 : q >= 224 ? 3 : q >= 192 ? 2 : 1;
      _utf8len[254] = _utf8len[254] = 1;
      module.exports.string2buf = (str) => {
        if (typeof TextEncoder == "function" && TextEncoder.prototype.encode)
          return new TextEncoder().encode(str);
        let buf, c, c2, m_pos, i, str_len = str.length, buf_len = 0;
        for (m_pos = 0; m_pos < str_len; m_pos++)
          c = str.charCodeAt(m_pos), (c & 64512) === 55296 && m_pos + 1 < str_len && (c2 = str.charCodeAt(m_pos + 1), (c2 & 64512) === 56320 && (c = 65536 + (c - 55296 << 10) + (c2 - 56320), m_pos++)), buf_len += c < 128 ? 1 : c < 2048 ? 2 : c < 65536 ? 3 : 4;
        for (buf = new Uint8Array(buf_len), i = 0, m_pos = 0; i < buf_len; m_pos++)
          c = str.charCodeAt(m_pos), (c & 64512) === 55296 && m_pos + 1 < str_len && (c2 = str.charCodeAt(m_pos + 1), (c2 & 64512) === 56320 && (c = 65536 + (c - 55296 << 10) + (c2 - 56320), m_pos++)), c < 128 ? buf[i++] = c : c < 2048 ? (buf[i++] = 192 | c >>> 6, buf[i++] = 128 | c & 63) : c < 65536 ? (buf[i++] = 224 | c >>> 12, buf[i++] = 128 | c >>> 6 & 63, buf[i++] = 128 | c & 63) : (buf[i++] = 240 | c >>> 18, buf[i++] = 128 | c >>> 12 & 63, buf[i++] = 128 | c >>> 6 & 63, buf[i++] = 128 | c & 63);
        return buf;
      };
      var buf2binstring = (buf, len) => {
        if (len < 65534 && buf.subarray && STR_APPLY_UIA_OK)
          return String.fromCharCode.apply(null, buf.length === len ? buf : buf.subarray(0, len));
        let result = "";
        for (let i = 0; i < len; i++)
          result += String.fromCharCode(buf[i]);
        return result;
      };
      module.exports.buf2string = (buf, max) => {
        let len = max || buf.length;
        if (typeof TextDecoder == "function" && TextDecoder.prototype.decode)
          return new TextDecoder().decode(buf.subarray(0, max));
        let i, out2, utf16buf = new Array(len * 2);
        for (out2 = 0, i = 0; i < len; ) {
          let c = buf[i++];
          if (c < 128) {
            utf16buf[out2++] = c;
            continue;
          }
          let c_len = _utf8len[c];
          if (c_len > 4) {
            utf16buf[out2++] = 65533, i += c_len - 1;
            continue;
          }
          for (c &= c_len === 2 ? 31 : c_len === 3 ? 15 : 7; c_len > 1 && i < len; )
            c = c << 6 | buf[i++] & 63, c_len--;
          if (c_len > 1) {
            utf16buf[out2++] = 65533;
            continue;
          }
          c < 65536 ? utf16buf[out2++] = c : (c -= 65536, utf16buf[out2++] = 55296 | c >> 10 & 1023, utf16buf[out2++] = 56320 | c & 1023);
        }
        return buf2binstring(utf16buf, out2);
      };
      module.exports.utf8border = (buf, max) => {
        max = max || buf.length, max > buf.length && (max = buf.length);
        let pos = max - 1;
        for (; pos >= 0 && (buf[pos] & 192) === 128; )
          pos--;
        return pos < 0 || pos === 0 ? max : pos + _utf8len[buf[pos]] > max ? pos : max;
      };
    }
  });

  // web/node_modules/pako/lib/zlib/zstream.js
  var require_zstream = __commonJS({
    "web/node_modules/pako/lib/zlib/zstream.js"(exports, module) {
      "use strict";
      function ZStream() {
        this.input = null, this.next_in = 0, this.avail_in = 0, this.total_in = 0, this.output = null, this.next_out = 0, this.avail_out = 0, this.total_out = 0, this.msg = "", this.state = null, this.data_type = 2, this.adler = 0;
      }
      module.exports = ZStream;
    }
  });

  // web/node_modules/pako/lib/deflate.js
  var require_deflate2 = __commonJS({
    "web/node_modules/pako/lib/deflate.js"(exports, module) {
      "use strict";
      var zlib_deflate = require_deflate(), utils = require_common(), strings = require_strings(), msg = require_messages(), ZStream = require_zstream(), toString = Object.prototype.toString, {
        Z_NO_FLUSH,
        Z_SYNC_FLUSH,
        Z_FULL_FLUSH,
        Z_FINISH,
        Z_OK,
        Z_STREAM_END,
        Z_DEFAULT_COMPRESSION,
        Z_DEFAULT_STRATEGY,
        Z_DEFLATED
      } = require_constants();
      function Deflate(options) {
        this.options = utils.assign({
          level: Z_DEFAULT_COMPRESSION,
          method: Z_DEFLATED,
          chunkSize: 16384,
          windowBits: 15,
          memLevel: 8,
          strategy: Z_DEFAULT_STRATEGY
        }, options || {});
        let opt = this.options;
        opt.raw && opt.windowBits > 0 ? opt.windowBits = -opt.windowBits : opt.gzip && opt.windowBits > 0 && opt.windowBits < 16 && (opt.windowBits += 16), this.err = 0, this.msg = "", this.ended = !1, this.chunks = [], this.strm = new ZStream(), this.strm.avail_out = 0;
        let status = zlib_deflate.deflateInit2(
          this.strm,
          opt.level,
          opt.method,
          opt.windowBits,
          opt.memLevel,
          opt.strategy
        );
        if (status !== Z_OK)
          throw new Error(msg[status]);
        if (opt.header && zlib_deflate.deflateSetHeader(this.strm, opt.header), opt.dictionary) {
          let dict;
          if (typeof opt.dictionary == "string" ? dict = strings.string2buf(opt.dictionary) : toString.call(opt.dictionary) === "[object ArrayBuffer]" ? dict = new Uint8Array(opt.dictionary) : dict = opt.dictionary, status = zlib_deflate.deflateSetDictionary(this.strm, dict), status !== Z_OK)
            throw new Error(msg[status]);
          this._dict_set = !0;
        }
      }
      Deflate.prototype.push = function(data, flush_mode) {
        let strm = this.strm, chunkSize = this.options.chunkSize, status, _flush_mode;
        if (this.ended)
          return !1;
        for (flush_mode === ~~flush_mode ? _flush_mode = flush_mode : _flush_mode = flush_mode === !0 ? Z_FINISH : Z_NO_FLUSH, typeof data == "string" ? strm.input = strings.string2buf(data) : toString.call(data) === "[object ArrayBuffer]" ? strm.input = new Uint8Array(data) : strm.input = data, strm.next_in = 0, strm.avail_in = strm.input.length; ; ) {
          if (strm.avail_out === 0 && (strm.output = new Uint8Array(chunkSize), strm.next_out = 0, strm.avail_out = chunkSize), (_flush_mode === Z_SYNC_FLUSH || _flush_mode === Z_FULL_FLUSH) && strm.avail_out <= 6) {
            this.onData(strm.output.subarray(0, strm.next_out)), strm.avail_out = 0;
            continue;
          }
          if (status = zlib_deflate.deflate(strm, _flush_mode), status === Z_STREAM_END)
            return strm.next_out > 0 && this.onData(strm.output.subarray(0, strm.next_out)), status = zlib_deflate.deflateEnd(this.strm), this.onEnd(status), this.ended = !0, status === Z_OK;
          if (strm.avail_out === 0) {
            this.onData(strm.output);
            continue;
          }
          if (_flush_mode > 0 && strm.next_out > 0) {
            this.onData(strm.output.subarray(0, strm.next_out)), strm.avail_out = 0;
            continue;
          }
          if (strm.avail_in === 0) break;
        }
        return !0;
      };
      Deflate.prototype.onData = function(chunk) {
        this.chunks.push(chunk);
      };
      Deflate.prototype.onEnd = function(status) {
        status === Z_OK && (this.result = utils.flattenChunks(this.chunks)), this.chunks = [], this.err = status, this.msg = this.strm.msg;
      };
      function deflate(input, options) {
        let deflator = new Deflate(options);
        if (deflator.push(input, !0), deflator.err)
          throw deflator.msg || msg[deflator.err];
        return deflator.result;
      }
      function deflateRaw(input, options) {
        return options = options || {}, options.raw = !0, deflate(input, options);
      }
      function gzip(input, options) {
        return options = options || {}, options.gzip = !0, deflate(input, options);
      }
      module.exports.Deflate = Deflate;
      module.exports.deflate = deflate;
      module.exports.deflateRaw = deflateRaw;
      module.exports.gzip = gzip;
      module.exports.constants = require_constants();
    }
  });

  // web/node_modules/pako/lib/zlib/inffast.js
  var require_inffast = __commonJS({
    "web/node_modules/pako/lib/zlib/inffast.js"(exports, module) {
      "use strict";
      module.exports = function(strm, start) {
        let _in, last, _out, beg, end, dmax, wsize, whave, wnext, s_window, hold, bits, lcode, dcode, lmask, dmask, here, op, len, dist, from, from_source, input, output, state2 = strm.state;
        _in = strm.next_in, input = strm.input, last = _in + (strm.avail_in - 5), _out = strm.next_out, output = strm.output, beg = _out - (start - strm.avail_out), end = _out + (strm.avail_out - 257), dmax = state2.dmax, wsize = state2.wsize, whave = state2.whave, wnext = state2.wnext, s_window = state2.window, hold = state2.hold, bits = state2.bits, lcode = state2.lencode, dcode = state2.distcode, lmask = (1 << state2.lenbits) - 1, dmask = (1 << state2.distbits) - 1;
        top:
          do {
            bits < 15 && (hold += input[_in++] << bits, bits += 8, hold += input[_in++] << bits, bits += 8), here = lcode[hold & lmask];
            dolen:
              for (; ; ) {
                if (op = here >>> 24, hold >>>= op, bits -= op, op = here >>> 16 & 255, op === 0)
                  output[_out++] = here & 65535;
                else if (op & 16) {
                  len = here & 65535, op &= 15, op && (bits < op && (hold += input[_in++] << bits, bits += 8), len += hold & (1 << op) - 1, hold >>>= op, bits -= op), bits < 15 && (hold += input[_in++] << bits, bits += 8, hold += input[_in++] << bits, bits += 8), here = dcode[hold & dmask];
                  dodist:
                    for (; ; ) {
                      if (op = here >>> 24, hold >>>= op, bits -= op, op = here >>> 16 & 255, op & 16) {
                        if (dist = here & 65535, op &= 15, bits < op && (hold += input[_in++] << bits, bits += 8, bits < op && (hold += input[_in++] << bits, bits += 8)), dist += hold & (1 << op) - 1, dist > dmax) {
                          strm.msg = "invalid distance too far back", state2.mode = 16209;
                          break top;
                        }
                        if (hold >>>= op, bits -= op, op = _out - beg, dist > op) {
                          if (op = dist - op, op > whave && state2.sane) {
                            strm.msg = "invalid distance too far back", state2.mode = 16209;
                            break top;
                          }
                          if (from = 0, from_source = s_window, wnext === 0) {
                            if (from += wsize - op, op < len) {
                              len -= op;
                              do
                                output[_out++] = s_window[from++];
                              while (--op);
                              from = _out - dist, from_source = output;
                            }
                          } else if (wnext < op) {
                            if (from += wsize + wnext - op, op -= wnext, op < len) {
                              len -= op;
                              do
                                output[_out++] = s_window[from++];
                              while (--op);
                              if (from = 0, wnext < len) {
                                op = wnext, len -= op;
                                do
                                  output[_out++] = s_window[from++];
                                while (--op);
                                from = _out - dist, from_source = output;
                              }
                            }
                          } else if (from += wnext - op, op < len) {
                            len -= op;
                            do
                              output[_out++] = s_window[from++];
                            while (--op);
                            from = _out - dist, from_source = output;
                          }
                          for (; len > 2; )
                            output[_out++] = from_source[from++], output[_out++] = from_source[from++], output[_out++] = from_source[from++], len -= 3;
                          len && (output[_out++] = from_source[from++], len > 1 && (output[_out++] = from_source[from++]));
                        } else {
                          from = _out - dist;
                          do
                            output[_out++] = output[from++], output[_out++] = output[from++], output[_out++] = output[from++], len -= 3;
                          while (len > 2);
                          len && (output[_out++] = output[from++], len > 1 && (output[_out++] = output[from++]));
                        }
                      } else if ((op & 64) === 0) {
                        here = dcode[(here & 65535) + (hold & (1 << op) - 1)];
                        continue dodist;
                      } else {
                        strm.msg = "invalid distance code", state2.mode = 16209;
                        break top;
                      }
                      break;
                    }
                } else if ((op & 64) === 0) {
                  here = lcode[(here & 65535) + (hold & (1 << op) - 1)];
                  continue dolen;
                } else if (op & 32) {
                  state2.mode = 16191;
                  break top;
                } else {
                  strm.msg = "invalid literal/length code", state2.mode = 16209;
                  break top;
                }
                break;
              }
          } while (_in < last && _out < end);
        len = bits >> 3, _in -= len, bits -= len << 3, hold &= (1 << bits) - 1, strm.next_in = _in, strm.next_out = _out, strm.avail_in = _in < last ? 5 + (last - _in) : 5 - (_in - last), strm.avail_out = _out < end ? 257 + (end - _out) : 257 - (_out - end), state2.hold = hold, state2.bits = bits;
      };
    }
  });

  // web/node_modules/pako/lib/zlib/inftrees.js
  var require_inftrees = __commonJS({
    "web/node_modules/pako/lib/zlib/inftrees.js"(exports, module) {
      "use strict";
      var lbase = new Uint16Array([
        /* Length codes 257..285 base */
        3,
        4,
        5,
        6,
        7,
        8,
        9,
        10,
        11,
        13,
        15,
        17,
        19,
        23,
        27,
        31,
        35,
        43,
        51,
        59,
        67,
        83,
        99,
        115,
        131,
        163,
        195,
        227,
        258,
        0,
        0
      ]), lext = new Uint8Array([
        /* Length codes 257..285 extra */
        16,
        16,
        16,
        16,
        16,
        16,
        16,
        16,
        17,
        17,
        17,
        17,
        18,
        18,
        18,
        18,
        19,
        19,
        19,
        19,
        20,
        20,
        20,
        20,
        21,
        21,
        21,
        21,
        16,
        72,
        78
      ]), dbase = new Uint16Array([
        /* Distance codes 0..29 base */
        1,
        2,
        3,
        4,
        5,
        7,
        9,
        13,
        17,
        25,
        33,
        49,
        65,
        97,
        129,
        193,
        257,
        385,
        513,
        769,
        1025,
        1537,
        2049,
        3073,
        4097,
        6145,
        8193,
        12289,
        16385,
        24577,
        0,
        0
      ]), dext = new Uint8Array([
        /* Distance codes 0..29 extra */
        16,
        16,
        16,
        16,
        17,
        17,
        18,
        18,
        19,
        19,
        20,
        20,
        21,
        21,
        22,
        22,
        23,
        23,
        24,
        24,
        25,
        25,
        26,
        26,
        27,
        27,
        28,
        28,
        29,
        29,
        64,
        64
      ]), inflate_table = (type, lens, lens_index, codes, table, table_index, work, opts) => {
        let bits = opts.bits, len = 0, sym = 0, min = 0, max = 0, root = 0, curr = 0, drop = 0, left = 0, used = 0, huff = 0, incr, fill, low, mask, next, base = null, match, count = new Uint16Array(16), offs = new Uint16Array(16), extra = null, here_bits, here_op, here_val;
        for (len = 0; len <= 15; len++)
          count[len] = 0;
        for (sym = 0; sym < codes; sym++)
          count[lens[lens_index + sym]]++;
        for (root = bits, max = 15; max >= 1 && count[max] === 0; max--)
          ;
        if (root > max && (root = max), max === 0)
          return table[table_index++] = 1 << 24 | 64 << 16 | 0, table[table_index++] = 1 << 24 | 64 << 16 | 0, opts.bits = 1, 0;
        for (min = 1; min < max && count[min] === 0; min++)
          ;
        for (root < min && (root = min), left = 1, len = 1; len <= 15; len++)
          if (left <<= 1, left -= count[len], left < 0)
            return -1;
        if (left > 0 && (type === 0 || max !== 1))
          return -1;
        for (offs[1] = 0, len = 1; len < 15; len++)
          offs[len + 1] = offs[len] + count[len];
        for (sym = 0; sym < codes; sym++)
          lens[lens_index + sym] !== 0 && (work[offs[lens[lens_index + sym]]++] = sym);
        if (type === 0 ? (base = extra = work, match = 20) : type === 1 ? (base = lbase, extra = lext, match = 257) : (base = dbase, extra = dext, match = 0), huff = 0, sym = 0, len = min, next = table_index, curr = root, drop = 0, low = -1, used = 1 << root, mask = used - 1, type === 1 && used > 852 || type === 2 && used > 592)
          return 1;
        for (; ; ) {
          here_bits = len - drop, work[sym] + 1 < match ? (here_op = 0, here_val = work[sym]) : work[sym] >= match ? (here_op = extra[work[sym] - match], here_val = base[work[sym] - match]) : (here_op = 96, here_val = 0), incr = 1 << len - drop, fill = 1 << curr, min = fill;
          do
            fill -= incr, table[next + (huff >> drop) + fill] = here_bits << 24 | here_op << 16 | here_val | 0;
          while (fill !== 0);
          for (incr = 1 << len - 1; huff & incr; )
            incr >>= 1;
          if (incr !== 0 ? (huff &= incr - 1, huff += incr) : huff = 0, sym++, --count[len] === 0) {
            if (len === max)
              break;
            len = lens[lens_index + work[sym]];
          }
          if (len > root && (huff & mask) !== low) {
            for (drop === 0 && (drop = root), next += min, curr = len - drop, left = 1 << curr; curr + drop < max && (left -= count[curr + drop], !(left <= 0)); )
              curr++, left <<= 1;
            if (used += 1 << curr, type === 1 && used > 852 || type === 2 && used > 592)
              return 1;
            low = huff & mask, table[low] = root << 24 | curr << 16 | next - table_index | 0;
          }
        }
        return huff !== 0 && (table[next + huff] = len - drop << 24 | 64 << 16 | 0), opts.bits = root, 0;
      };
      module.exports = inflate_table;
    }
  });

  // web/node_modules/pako/lib/zlib/inflate.js
  var require_inflate = __commonJS({
    "web/node_modules/pako/lib/zlib/inflate.js"(exports, module) {
      "use strict";
      var adler32 = require_adler32(), crc32 = require_crc32(), inflate_fast = require_inffast(), inflate_table = require_inftrees(), CODES = 0, LENS = 1, DISTS = 2, {
        Z_FINISH,
        Z_BLOCK,
        Z_TREES,
        Z_OK,
        Z_STREAM_END,
        Z_NEED_DICT,
        Z_STREAM_ERROR,
        Z_DATA_ERROR,
        Z_MEM_ERROR,
        Z_BUF_ERROR,
        Z_DEFLATED
      } = require_constants(), HEAD = 16180, FLAGS = 16181, TIME = 16182, OS = 16183, EXLEN = 16184, EXTRA = 16185, NAME = 16186, COMMENT = 16187, HCRC = 16188, DICTID = 16189, DICT = 16190, TYPE2 = 16191, TYPEDO = 16192, STORED = 16193, COPY_ = 16194, COPY = 16195, TABLE = 16196, LENLENS = 16197, CODELENS = 16198, LEN_ = 16199, LEN = 16200, LENEXT = 16201, DIST = 16202, DISTEXT = 16203, MATCH = 16204, LIT = 16205, CHECK = 16206, LENGTH = 16207, DONE = 16208, BAD = 16209, MEM = 16210, SYNC = 16211, ENOUGH_LENS = 852, ENOUGH_DISTS = 592, MAX_WBITS = 15, DEF_WBITS = MAX_WBITS, zswap32 = (q) => (q >>> 24 & 255) + (q >>> 8 & 65280) + ((q & 65280) << 8) + ((q & 255) << 24);
      function InflateState() {
        this.strm = null, this.mode = 0, this.last = !1, this.wrap = 0, this.havedict = !1, this.flags = 0, this.dmax = 0, this.check = 0, this.total = 0, this.head = null, this.wbits = 0, this.wsize = 0, this.whave = 0, this.wnext = 0, this.window = null, this.hold = 0, this.bits = 0, this.length = 0, this.offset = 0, this.extra = 0, this.lencode = null, this.distcode = null, this.lenbits = 0, this.distbits = 0, this.ncode = 0, this.nlen = 0, this.ndist = 0, this.have = 0, this.next = null, this.lens = new Uint16Array(320), this.work = new Uint16Array(288), this.lendyn = null, this.distdyn = null, this.sane = 0, this.back = 0, this.was = 0;
      }
      var inflateStateCheck = (strm) => {
        if (!strm)
          return 1;
        let state2 = strm.state;
        return !state2 || state2.strm !== strm || state2.mode < HEAD || state2.mode > SYNC ? 1 : 0;
      }, inflateResetKeep = (strm) => {
        if (inflateStateCheck(strm))
          return Z_STREAM_ERROR;
        let state2 = strm.state;
        return strm.total_in = strm.total_out = state2.total = 0, strm.msg = "", state2.wrap && (strm.adler = state2.wrap & 1), state2.mode = HEAD, state2.last = 0, state2.havedict = 0, state2.flags = -1, state2.dmax = 32768, state2.head = null, state2.hold = 0, state2.bits = 0, state2.lencode = state2.lendyn = new Int32Array(ENOUGH_LENS), state2.distcode = state2.distdyn = new Int32Array(ENOUGH_DISTS), state2.sane = 1, state2.back = -1, Z_OK;
      }, inflateReset = (strm) => {
        if (inflateStateCheck(strm))
          return Z_STREAM_ERROR;
        let state2 = strm.state;
        return state2.wsize = 0, state2.whave = 0, state2.wnext = 0, inflateResetKeep(strm);
      }, inflateReset2 = (strm, windowBits) => {
        let wrap;
        if (inflateStateCheck(strm))
          return Z_STREAM_ERROR;
        let state2 = strm.state;
        return windowBits < 0 ? (wrap = 0, windowBits = -windowBits) : (wrap = (windowBits >> 4) + 5, windowBits < 48 && (windowBits &= 15)), windowBits && (windowBits < 8 || windowBits > 15) ? Z_STREAM_ERROR : (state2.window !== null && state2.wbits !== windowBits && (state2.window = null), state2.wrap = wrap, state2.wbits = windowBits, inflateReset(strm));
      }, inflateInit2 = (strm, windowBits) => {
        if (!strm)
          return Z_STREAM_ERROR;
        let state2 = new InflateState();
        strm.state = state2, state2.strm = strm, state2.window = null, state2.mode = HEAD;
        let ret = inflateReset2(strm, windowBits);
        return ret !== Z_OK && (strm.state = null), ret;
      }, inflateInit = (strm) => inflateInit2(strm, DEF_WBITS), virgin = !0, lenfix, distfix, fixedtables = (state2) => {
        if (virgin) {
          lenfix = new Int32Array(512), distfix = new Int32Array(32);
          let sym = 0;
          for (; sym < 144; )
            state2.lens[sym++] = 8;
          for (; sym < 256; )
            state2.lens[sym++] = 9;
          for (; sym < 280; )
            state2.lens[sym++] = 7;
          for (; sym < 288; )
            state2.lens[sym++] = 8;
          for (inflate_table(LENS, state2.lens, 0, 288, lenfix, 0, state2.work, { bits: 9 }), sym = 0; sym < 32; )
            state2.lens[sym++] = 5;
          inflate_table(DISTS, state2.lens, 0, 32, distfix, 0, state2.work, { bits: 5 }), virgin = !1;
        }
        state2.lencode = lenfix, state2.lenbits = 9, state2.distcode = distfix, state2.distbits = 5;
      }, updatewindow = (strm, src, end, copy) => {
        let dist, state2 = strm.state;
        return state2.window === null && (state2.wsize = 1 << state2.wbits, state2.wnext = 0, state2.whave = 0, state2.window = new Uint8Array(state2.wsize)), copy >= state2.wsize ? (state2.window.set(src.subarray(end - state2.wsize, end), 0), state2.wnext = 0, state2.whave = state2.wsize) : (dist = state2.wsize - state2.wnext, dist > copy && (dist = copy), state2.window.set(src.subarray(end - copy, end - copy + dist), state2.wnext), copy -= dist, copy ? (state2.window.set(src.subarray(end - copy, end), 0), state2.wnext = copy, state2.whave = state2.wsize) : (state2.wnext += dist, state2.wnext === state2.wsize && (state2.wnext = 0), state2.whave < state2.wsize && (state2.whave += dist))), 0;
      }, inflate = (strm, flush) => {
        let state2, input, output, next, put, have, left, hold, bits, _in, _out, copy, from, from_source, here = 0, here_bits, here_op, here_val, last_bits, last_op, last_val, len, ret, hbuf = new Uint8Array(4), opts, n, order = (
          /* permutation of code lengths */
          new Uint8Array([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15])
        );
        if (inflateStateCheck(strm) || !strm.output || !strm.input && strm.avail_in !== 0)
          return Z_STREAM_ERROR;
        state2 = strm.state, state2.mode === TYPE2 && (state2.mode = TYPEDO), put = strm.next_out, output = strm.output, left = strm.avail_out, next = strm.next_in, input = strm.input, have = strm.avail_in, hold = state2.hold, bits = state2.bits, _in = have, _out = left, ret = Z_OK;
        inf_leave:
          for (; ; )
            switch (state2.mode) {
              case HEAD:
                if (state2.wrap === 0) {
                  state2.mode = TYPEDO;
                  break;
                }
                for (; bits < 16; ) {
                  if (have === 0)
                    break inf_leave;
                  have--, hold += input[next++] << bits, bits += 8;
                }
                if (state2.wrap & 2 && hold === 35615) {
                  state2.wbits === 0 && (state2.wbits = 15), state2.check = 0, hbuf[0] = hold & 255, hbuf[1] = hold >>> 8 & 255, state2.check = crc32(state2.check, hbuf, 2, 0), hold = 0, bits = 0, state2.mode = FLAGS;
                  break;
                }
                if (state2.head && (state2.head.done = !1), !(state2.wrap & 1) || /* check if zlib header allowed */
                (((hold & 255) << 8) + (hold >> 8)) % 31) {
                  strm.msg = "incorrect header check", state2.mode = BAD;
                  break;
                }
                if ((hold & 15) !== Z_DEFLATED) {
                  strm.msg = "unknown compression method", state2.mode = BAD;
                  break;
                }
                if (hold >>>= 4, bits -= 4, len = (hold & 15) + 8, state2.wbits === 0 && (state2.wbits = len), len > 15 || len > state2.wbits) {
                  strm.msg = "invalid window size", state2.mode = BAD;
                  break;
                }
                state2.dmax = 1 << state2.wbits, state2.flags = 0, strm.adler = state2.check = 1, state2.mode = hold & 512 ? DICTID : TYPE2, hold = 0, bits = 0;
                break;
              case FLAGS:
                for (; bits < 16; ) {
                  if (have === 0)
                    break inf_leave;
                  have--, hold += input[next++] << bits, bits += 8;
                }
                if (state2.flags = hold, (state2.flags & 255) !== Z_DEFLATED) {
                  strm.msg = "unknown compression method", state2.mode = BAD;
                  break;
                }
                if (state2.flags & 57344) {
                  strm.msg = "unknown header flags set", state2.mode = BAD;
                  break;
                }
                state2.head && (state2.head.text = hold >> 8 & 1), state2.flags & 512 && state2.wrap & 4 && (hbuf[0] = hold & 255, hbuf[1] = hold >>> 8 & 255, state2.check = crc32(state2.check, hbuf, 2, 0)), hold = 0, bits = 0, state2.mode = TIME;
              /* falls through */
              case TIME:
                for (; bits < 32; ) {
                  if (have === 0)
                    break inf_leave;
                  have--, hold += input[next++] << bits, bits += 8;
                }
                state2.head && (state2.head.time = hold), state2.flags & 512 && state2.wrap & 4 && (hbuf[0] = hold & 255, hbuf[1] = hold >>> 8 & 255, hbuf[2] = hold >>> 16 & 255, hbuf[3] = hold >>> 24 & 255, state2.check = crc32(state2.check, hbuf, 4, 0)), hold = 0, bits = 0, state2.mode = OS;
              /* falls through */
              case OS:
                for (; bits < 16; ) {
                  if (have === 0)
                    break inf_leave;
                  have--, hold += input[next++] << bits, bits += 8;
                }
                state2.head && (state2.head.xflags = hold & 255, state2.head.os = hold >> 8), state2.flags & 512 && state2.wrap & 4 && (hbuf[0] = hold & 255, hbuf[1] = hold >>> 8 & 255, state2.check = crc32(state2.check, hbuf, 2, 0)), hold = 0, bits = 0, state2.mode = EXLEN;
              /* falls through */
              case EXLEN:
                if (state2.flags & 1024) {
                  for (; bits < 16; ) {
                    if (have === 0)
                      break inf_leave;
                    have--, hold += input[next++] << bits, bits += 8;
                  }
                  state2.length = hold, state2.head && (state2.head.extra_len = hold), state2.flags & 512 && state2.wrap & 4 && (hbuf[0] = hold & 255, hbuf[1] = hold >>> 8 & 255, state2.check = crc32(state2.check, hbuf, 2, 0)), hold = 0, bits = 0;
                } else state2.head && (state2.head.extra = null);
                state2.mode = EXTRA;
              /* falls through */
              case EXTRA:
                if (state2.flags & 1024 && (copy = state2.length, copy > have && (copy = have), copy && (state2.head && (len = state2.head.extra_len - state2.length, state2.head.extra || (state2.head.extra = new Uint8Array(state2.head.extra_len)), state2.head.extra.set(
                  input.subarray(
                    next,
                    // extra field is limited to 65536 bytes
                    // - no need for additional size check
                    next + copy
                  ),
                  /*len + copy > state.head.extra_max - len ? state.head.extra_max : copy,*/
                  len
                )), state2.flags & 512 && state2.wrap & 4 && (state2.check = crc32(state2.check, input, copy, next)), have -= copy, next += copy, state2.length -= copy), state2.length))
                  break inf_leave;
                state2.length = 0, state2.mode = NAME;
              /* falls through */
              case NAME:
                if (state2.flags & 2048) {
                  if (have === 0)
                    break inf_leave;
                  copy = 0;
                  do
                    len = input[next + copy++], state2.head && len && state2.length < 65536 && (state2.head.name += String.fromCharCode(len));
                  while (len && copy < have);
                  if (state2.flags & 512 && state2.wrap & 4 && (state2.check = crc32(state2.check, input, copy, next)), have -= copy, next += copy, len)
                    break inf_leave;
                } else state2.head && (state2.head.name = null);
                state2.length = 0, state2.mode = COMMENT;
              /* falls through */
              case COMMENT:
                if (state2.flags & 4096) {
                  if (have === 0)
                    break inf_leave;
                  copy = 0;
                  do
                    len = input[next + copy++], state2.head && len && state2.length < 65536 && (state2.head.comment += String.fromCharCode(len));
                  while (len && copy < have);
                  if (state2.flags & 512 && state2.wrap & 4 && (state2.check = crc32(state2.check, input, copy, next)), have -= copy, next += copy, len)
                    break inf_leave;
                } else state2.head && (state2.head.comment = null);
                state2.mode = HCRC;
              /* falls through */
              case HCRC:
                if (state2.flags & 512) {
                  for (; bits < 16; ) {
                    if (have === 0)
                      break inf_leave;
                    have--, hold += input[next++] << bits, bits += 8;
                  }
                  if (state2.wrap & 4 && hold !== (state2.check & 65535)) {
                    strm.msg = "header crc mismatch", state2.mode = BAD;
                    break;
                  }
                  hold = 0, bits = 0;
                }
                state2.head && (state2.head.hcrc = state2.flags >> 9 & 1, state2.head.done = !0), strm.adler = state2.check = 0, state2.mode = TYPE2;
                break;
              case DICTID:
                for (; bits < 32; ) {
                  if (have === 0)
                    break inf_leave;
                  have--, hold += input[next++] << bits, bits += 8;
                }
                strm.adler = state2.check = zswap32(hold), hold = 0, bits = 0, state2.mode = DICT;
              /* falls through */
              case DICT:
                if (state2.havedict === 0)
                  return strm.next_out = put, strm.avail_out = left, strm.next_in = next, strm.avail_in = have, state2.hold = hold, state2.bits = bits, Z_NEED_DICT;
                strm.adler = state2.check = 1, state2.mode = TYPE2;
              /* falls through */
              case TYPE2:
                if (flush === Z_BLOCK || flush === Z_TREES)
                  break inf_leave;
              /* falls through */
              case TYPEDO:
                if (state2.last) {
                  hold >>>= bits & 7, bits -= bits & 7, state2.mode = CHECK;
                  break;
                }
                for (; bits < 3; ) {
                  if (have === 0)
                    break inf_leave;
                  have--, hold += input[next++] << bits, bits += 8;
                }
                switch (state2.last = hold & 1, hold >>>= 1, bits -= 1, hold & 3) {
                  case 0:
                    state2.mode = STORED;
                    break;
                  case 1:
                    if (fixedtables(state2), state2.mode = LEN_, flush === Z_TREES) {
                      hold >>>= 2, bits -= 2;
                      break inf_leave;
                    }
                    break;
                  case 2:
                    state2.mode = TABLE;
                    break;
                  case 3:
                    strm.msg = "invalid block type", state2.mode = BAD;
                }
                hold >>>= 2, bits -= 2;
                break;
              case STORED:
                for (hold >>>= bits & 7, bits -= bits & 7; bits < 32; ) {
                  if (have === 0)
                    break inf_leave;
                  have--, hold += input[next++] << bits, bits += 8;
                }
                if ((hold & 65535) !== (hold >>> 16 ^ 65535)) {
                  strm.msg = "invalid stored block lengths", state2.mode = BAD;
                  break;
                }
                if (state2.length = hold & 65535, hold = 0, bits = 0, state2.mode = COPY_, flush === Z_TREES)
                  break inf_leave;
              /* falls through */
              case COPY_:
                state2.mode = COPY;
              /* falls through */
              case COPY:
                if (copy = state2.length, copy) {
                  if (copy > have && (copy = have), copy > left && (copy = left), copy === 0)
                    break inf_leave;
                  output.set(input.subarray(next, next + copy), put), have -= copy, next += copy, left -= copy, put += copy, state2.length -= copy;
                  break;
                }
                state2.mode = TYPE2;
                break;
              case TABLE:
                for (; bits < 14; ) {
                  if (have === 0)
                    break inf_leave;
                  have--, hold += input[next++] << bits, bits += 8;
                }
                if (state2.nlen = (hold & 31) + 257, hold >>>= 5, bits -= 5, state2.ndist = (hold & 31) + 1, hold >>>= 5, bits -= 5, state2.ncode = (hold & 15) + 4, hold >>>= 4, bits -= 4, state2.nlen > 286 || state2.ndist > 30) {
                  strm.msg = "too many length or distance symbols", state2.mode = BAD;
                  break;
                }
                state2.have = 0, state2.mode = LENLENS;
              /* falls through */
              case LENLENS:
                for (; state2.have < state2.ncode; ) {
                  for (; bits < 3; ) {
                    if (have === 0)
                      break inf_leave;
                    have--, hold += input[next++] << bits, bits += 8;
                  }
                  state2.lens[order[state2.have++]] = hold & 7, hold >>>= 3, bits -= 3;
                }
                for (; state2.have < 19; )
                  state2.lens[order[state2.have++]] = 0;
                if (state2.lencode = state2.lendyn, state2.lenbits = 7, opts = { bits: state2.lenbits }, ret = inflate_table(CODES, state2.lens, 0, 19, state2.lencode, 0, state2.work, opts), state2.lenbits = opts.bits, ret) {
                  strm.msg = "invalid code lengths set", state2.mode = BAD;
                  break;
                }
                state2.have = 0, state2.mode = CODELENS;
              /* falls through */
              case CODELENS:
                for (; state2.have < state2.nlen + state2.ndist; ) {
                  for (; here = state2.lencode[hold & (1 << state2.lenbits) - 1], here_bits = here >>> 24, here_op = here >>> 16 & 255, here_val = here & 65535, !(here_bits <= bits); ) {
                    if (have === 0)
                      break inf_leave;
                    have--, hold += input[next++] << bits, bits += 8;
                  }
                  if (here_val < 16)
                    hold >>>= here_bits, bits -= here_bits, state2.lens[state2.have++] = here_val;
                  else {
                    if (here_val === 16) {
                      for (n = here_bits + 2; bits < n; ) {
                        if (have === 0)
                          break inf_leave;
                        have--, hold += input[next++] << bits, bits += 8;
                      }
                      if (hold >>>= here_bits, bits -= here_bits, state2.have === 0) {
                        strm.msg = "invalid bit length repeat", state2.mode = BAD;
                        break;
                      }
                      len = state2.lens[state2.have - 1], copy = 3 + (hold & 3), hold >>>= 2, bits -= 2;
                    } else if (here_val === 17) {
                      for (n = here_bits + 3; bits < n; ) {
                        if (have === 0)
                          break inf_leave;
                        have--, hold += input[next++] << bits, bits += 8;
                      }
                      hold >>>= here_bits, bits -= here_bits, len = 0, copy = 3 + (hold & 7), hold >>>= 3, bits -= 3;
                    } else {
                      for (n = here_bits + 7; bits < n; ) {
                        if (have === 0)
                          break inf_leave;
                        have--, hold += input[next++] << bits, bits += 8;
                      }
                      hold >>>= here_bits, bits -= here_bits, len = 0, copy = 11 + (hold & 127), hold >>>= 7, bits -= 7;
                    }
                    if (state2.have + copy > state2.nlen + state2.ndist) {
                      strm.msg = "invalid bit length repeat", state2.mode = BAD;
                      break;
                    }
                    for (; copy--; )
                      state2.lens[state2.have++] = len;
                  }
                }
                if (state2.mode === BAD)
                  break;
                if (state2.lens[256] === 0) {
                  strm.msg = "invalid code -- missing end-of-block", state2.mode = BAD;
                  break;
                }
                if (state2.lenbits = 9, opts = { bits: state2.lenbits }, ret = inflate_table(LENS, state2.lens, 0, state2.nlen, state2.lencode, 0, state2.work, opts), state2.lenbits = opts.bits, ret) {
                  strm.msg = "invalid literal/lengths set", state2.mode = BAD;
                  break;
                }
                if (state2.distbits = 6, state2.distcode = state2.distdyn, opts = { bits: state2.distbits }, ret = inflate_table(DISTS, state2.lens, state2.nlen, state2.ndist, state2.distcode, 0, state2.work, opts), state2.distbits = opts.bits, ret) {
                  strm.msg = "invalid distances set", state2.mode = BAD;
                  break;
                }
                if (state2.mode = LEN_, flush === Z_TREES)
                  break inf_leave;
              /* falls through */
              case LEN_:
                state2.mode = LEN;
              /* falls through */
              case LEN:
                if (have >= 6 && left >= 258) {
                  strm.next_out = put, strm.avail_out = left, strm.next_in = next, strm.avail_in = have, state2.hold = hold, state2.bits = bits, inflate_fast(strm, _out), put = strm.next_out, output = strm.output, left = strm.avail_out, next = strm.next_in, input = strm.input, have = strm.avail_in, hold = state2.hold, bits = state2.bits, state2.mode === TYPE2 && (state2.back = -1);
                  break;
                }
                for (state2.back = 0; here = state2.lencode[hold & (1 << state2.lenbits) - 1], here_bits = here >>> 24, here_op = here >>> 16 & 255, here_val = here & 65535, !(here_bits <= bits); ) {
                  if (have === 0)
                    break inf_leave;
                  have--, hold += input[next++] << bits, bits += 8;
                }
                if (here_op && (here_op & 240) === 0) {
                  for (last_bits = here_bits, last_op = here_op, last_val = here_val; here = state2.lencode[last_val + ((hold & (1 << last_bits + last_op) - 1) >> last_bits)], here_bits = here >>> 24, here_op = here >>> 16 & 255, here_val = here & 65535, !(last_bits + here_bits <= bits); ) {
                    if (have === 0)
                      break inf_leave;
                    have--, hold += input[next++] << bits, bits += 8;
                  }
                  hold >>>= last_bits, bits -= last_bits, state2.back += last_bits;
                }
                if (hold >>>= here_bits, bits -= here_bits, state2.back += here_bits, state2.length = here_val, here_op === 0) {
                  state2.mode = LIT;
                  break;
                }
                if (here_op & 32) {
                  state2.back = -1, state2.mode = TYPE2;
                  break;
                }
                if (here_op & 64) {
                  strm.msg = "invalid literal/length code", state2.mode = BAD;
                  break;
                }
                state2.extra = here_op & 15, state2.mode = LENEXT;
              /* falls through */
              case LENEXT:
                if (state2.extra) {
                  for (n = state2.extra; bits < n; ) {
                    if (have === 0)
                      break inf_leave;
                    have--, hold += input[next++] << bits, bits += 8;
                  }
                  state2.length += hold & (1 << state2.extra) - 1, hold >>>= state2.extra, bits -= state2.extra, state2.back += state2.extra;
                }
                state2.was = state2.length, state2.mode = DIST;
              /* falls through */
              case DIST:
                for (; here = state2.distcode[hold & (1 << state2.distbits) - 1], here_bits = here >>> 24, here_op = here >>> 16 & 255, here_val = here & 65535, !(here_bits <= bits); ) {
                  if (have === 0)
                    break inf_leave;
                  have--, hold += input[next++] << bits, bits += 8;
                }
                if ((here_op & 240) === 0) {
                  for (last_bits = here_bits, last_op = here_op, last_val = here_val; here = state2.distcode[last_val + ((hold & (1 << last_bits + last_op) - 1) >> last_bits)], here_bits = here >>> 24, here_op = here >>> 16 & 255, here_val = here & 65535, !(last_bits + here_bits <= bits); ) {
                    if (have === 0)
                      break inf_leave;
                    have--, hold += input[next++] << bits, bits += 8;
                  }
                  hold >>>= last_bits, bits -= last_bits, state2.back += last_bits;
                }
                if (hold >>>= here_bits, bits -= here_bits, state2.back += here_bits, here_op & 64) {
                  strm.msg = "invalid distance code", state2.mode = BAD;
                  break;
                }
                state2.offset = here_val, state2.extra = here_op & 15, state2.mode = DISTEXT;
              /* falls through */
              case DISTEXT:
                if (state2.extra) {
                  for (n = state2.extra; bits < n; ) {
                    if (have === 0)
                      break inf_leave;
                    have--, hold += input[next++] << bits, bits += 8;
                  }
                  state2.offset += hold & (1 << state2.extra) - 1, hold >>>= state2.extra, bits -= state2.extra, state2.back += state2.extra;
                }
                if (state2.offset > state2.dmax) {
                  strm.msg = "invalid distance too far back", state2.mode = BAD;
                  break;
                }
                state2.mode = MATCH;
              /* falls through */
              case MATCH:
                if (left === 0)
                  break inf_leave;
                if (copy = _out - left, state2.offset > copy) {
                  if (copy = state2.offset - copy, copy > state2.whave && state2.sane) {
                    strm.msg = "invalid distance too far back", state2.mode = BAD;
                    break;
                  }
                  copy > state2.wnext ? (copy -= state2.wnext, from = state2.wsize - copy) : from = state2.wnext - copy, copy > state2.length && (copy = state2.length), from_source = state2.window;
                } else
                  from_source = output, from = put - state2.offset, copy = state2.length;
                copy > left && (copy = left), left -= copy, state2.length -= copy;
                do
                  output[put++] = from_source[from++];
                while (--copy);
                state2.length === 0 && (state2.mode = LEN);
                break;
              case LIT:
                if (left === 0)
                  break inf_leave;
                output[put++] = state2.length, left--, state2.mode = LEN;
                break;
              case CHECK:
                if (state2.wrap) {
                  for (; bits < 32; ) {
                    if (have === 0)
                      break inf_leave;
                    have--, hold |= input[next++] << bits, bits += 8;
                  }
                  if (_out -= left, strm.total_out += _out, state2.total += _out, state2.wrap & 4 && _out && (strm.adler = state2.check = /*UPDATE_CHECK(state.check, put - _out, _out);*/
                  state2.flags ? crc32(state2.check, output, _out, put - _out) : adler32(state2.check, output, _out, put - _out)), _out = left, state2.wrap & 4 && (state2.flags ? hold : zswap32(hold)) !== state2.check) {
                    strm.msg = "incorrect data check", state2.mode = BAD;
                    break;
                  }
                  hold = 0, bits = 0;
                }
                state2.mode = LENGTH;
              /* falls through */
              case LENGTH:
                if (state2.wrap && state2.flags) {
                  for (; bits < 32; ) {
                    if (have === 0)
                      break inf_leave;
                    have--, hold += input[next++] << bits, bits += 8;
                  }
                  if (state2.wrap & 4 && hold !== (state2.total & 4294967295)) {
                    strm.msg = "incorrect length check", state2.mode = BAD;
                    break;
                  }
                  hold = 0, bits = 0;
                }
                state2.mode = DONE;
              /* falls through */
              case DONE:
                ret = Z_STREAM_END;
                break inf_leave;
              case BAD:
                ret = Z_DATA_ERROR;
                break inf_leave;
              case MEM:
                return Z_MEM_ERROR;
              case SYNC:
              /* falls through */
              default:
                return Z_STREAM_ERROR;
            }
        return strm.next_out = put, strm.avail_out = left, strm.next_in = next, strm.avail_in = have, state2.hold = hold, state2.bits = bits, (state2.wsize || _out !== strm.avail_out && state2.mode < BAD && (state2.mode < CHECK || flush !== Z_FINISH)) && updatewindow(strm, strm.output, strm.next_out, _out - strm.avail_out) ? (state2.mode = MEM, Z_MEM_ERROR) : (_in -= strm.avail_in, _out -= strm.avail_out, strm.total_in += _in, strm.total_out += _out, state2.total += _out, state2.wrap & 4 && _out && (strm.adler = state2.check = /*UPDATE_CHECK(state.check, strm.next_out - _out, _out);*/
        state2.flags ? crc32(state2.check, output, _out, strm.next_out - _out) : adler32(state2.check, output, _out, strm.next_out - _out)), strm.data_type = state2.bits + (state2.last ? 64 : 0) + (state2.mode === TYPE2 ? 128 : 0) + (state2.mode === LEN_ || state2.mode === COPY_ ? 256 : 0), (_in === 0 && _out === 0 || flush === Z_FINISH) && ret === Z_OK && (ret = Z_BUF_ERROR), ret);
      }, inflateEnd = (strm) => {
        if (inflateStateCheck(strm))
          return Z_STREAM_ERROR;
        let state2 = strm.state;
        return state2.window && (state2.window = null), strm.state = null, Z_OK;
      }, inflateGetHeader = (strm, head) => {
        if (inflateStateCheck(strm))
          return Z_STREAM_ERROR;
        let state2 = strm.state;
        return (state2.wrap & 2) === 0 ? Z_STREAM_ERROR : (state2.head = head, head.done = !1, Z_OK);
      }, inflateSetDictionary = (strm, dictionary) => {
        let dictLength = dictionary.length, state2, dictid, ret;
        return inflateStateCheck(strm) || (state2 = strm.state, state2.wrap !== 0 && state2.mode !== DICT) ? Z_STREAM_ERROR : state2.mode === DICT && (dictid = 1, dictid = adler32(dictid, dictionary, dictLength, 0), dictid !== state2.check) ? Z_DATA_ERROR : (ret = updatewindow(strm, dictionary, dictLength, dictLength), ret ? (state2.mode = MEM, Z_MEM_ERROR) : (state2.havedict = 1, Z_OK));
      };
      module.exports.inflateReset = inflateReset;
      module.exports.inflateReset2 = inflateReset2;
      module.exports.inflateResetKeep = inflateResetKeep;
      module.exports.inflateInit = inflateInit;
      module.exports.inflateInit2 = inflateInit2;
      module.exports.inflate = inflate;
      module.exports.inflateEnd = inflateEnd;
      module.exports.inflateGetHeader = inflateGetHeader;
      module.exports.inflateSetDictionary = inflateSetDictionary;
      module.exports.inflateInfo = "pako inflate (from Nodeca project)";
    }
  });

  // web/node_modules/pako/lib/zlib/gzheader.js
  var require_gzheader = __commonJS({
    "web/node_modules/pako/lib/zlib/gzheader.js"(exports, module) {
      "use strict";
      function GZheader() {
        this.text = 0, this.time = 0, this.xflags = 0, this.os = 0, this.extra = null, this.extra_len = 0, this.name = "", this.comment = "", this.hcrc = 0, this.done = !1;
      }
      module.exports = GZheader;
    }
  });

  // web/node_modules/pako/lib/inflate.js
  var require_inflate2 = __commonJS({
    "web/node_modules/pako/lib/inflate.js"(exports, module) {
      "use strict";
      var zlib_inflate = require_inflate(), utils = require_common(), strings = require_strings(), msg = require_messages(), ZStream = require_zstream(), GZheader = require_gzheader(), toString = Object.prototype.toString, {
        Z_NO_FLUSH,
        Z_FINISH,
        Z_OK,
        Z_STREAM_END,
        Z_NEED_DICT,
        Z_STREAM_ERROR,
        Z_DATA_ERROR,
        Z_MEM_ERROR
      } = require_constants();
      function Inflate(options) {
        this.options = utils.assign({
          chunkSize: 1024 * 64,
          windowBits: 15,
          to: ""
        }, options || {});
        let opt = this.options;
        opt.raw && opt.windowBits >= 0 && opt.windowBits < 16 && (opt.windowBits = -opt.windowBits, opt.windowBits === 0 && (opt.windowBits = -15)), opt.windowBits >= 0 && opt.windowBits < 16 && !(options && options.windowBits) && (opt.windowBits += 32), opt.windowBits > 15 && opt.windowBits < 48 && (opt.windowBits & 15) === 0 && (opt.windowBits |= 15), this.err = 0, this.msg = "", this.ended = !1, this.chunks = [], this.strm = new ZStream(), this.strm.avail_out = 0;
        let status = zlib_inflate.inflateInit2(
          this.strm,
          opt.windowBits
        );
        if (status !== Z_OK)
          throw new Error(msg[status]);
        if (this.header = new GZheader(), zlib_inflate.inflateGetHeader(this.strm, this.header), opt.dictionary && (typeof opt.dictionary == "string" ? opt.dictionary = strings.string2buf(opt.dictionary) : toString.call(opt.dictionary) === "[object ArrayBuffer]" && (opt.dictionary = new Uint8Array(opt.dictionary)), opt.raw && (status = zlib_inflate.inflateSetDictionary(this.strm, opt.dictionary), status !== Z_OK)))
          throw new Error(msg[status]);
      }
      Inflate.prototype.push = function(data, flush_mode) {
        let strm = this.strm, chunkSize = this.options.chunkSize, dictionary = this.options.dictionary, status, _flush_mode, last_avail_out;
        if (this.ended) return !1;
        for (flush_mode === ~~flush_mode ? _flush_mode = flush_mode : _flush_mode = flush_mode === !0 ? Z_FINISH : Z_NO_FLUSH, toString.call(data) === "[object ArrayBuffer]" ? strm.input = new Uint8Array(data) : strm.input = data, strm.next_in = 0, strm.avail_in = strm.input.length; ; ) {
          for (strm.avail_out === 0 && (strm.output = new Uint8Array(chunkSize), strm.next_out = 0, strm.avail_out = chunkSize), status = zlib_inflate.inflate(strm, _flush_mode), status === Z_NEED_DICT && dictionary && (status = zlib_inflate.inflateSetDictionary(strm, dictionary), status === Z_OK ? status = zlib_inflate.inflate(strm, _flush_mode) : status === Z_DATA_ERROR && (status = Z_NEED_DICT)); strm.avail_in > 0 && status === Z_STREAM_END && strm.state.wrap > 0 && data[strm.next_in] !== 0; )
            zlib_inflate.inflateReset(strm), status = zlib_inflate.inflate(strm, _flush_mode);
          switch (status) {
            case Z_STREAM_ERROR:
            case Z_DATA_ERROR:
            case Z_NEED_DICT:
            case Z_MEM_ERROR:
              return this.onEnd(status), this.ended = !0, !1;
          }
          if (last_avail_out = strm.avail_out, strm.next_out && (strm.avail_out === 0 || status === Z_STREAM_END))
            if (this.options.to === "string") {
              let next_out_utf8 = strings.utf8border(strm.output, strm.next_out), tail = strm.next_out - next_out_utf8, utf8str = strings.buf2string(strm.output, next_out_utf8);
              strm.next_out = tail, strm.avail_out = chunkSize - tail, tail && strm.output.set(strm.output.subarray(next_out_utf8, next_out_utf8 + tail), 0), this.onData(utf8str);
            } else
              this.onData(strm.output.length === strm.next_out ? strm.output : strm.output.subarray(0, strm.next_out));
          if (!(status === Z_OK && last_avail_out === 0)) {
            if (status === Z_STREAM_END)
              return status = zlib_inflate.inflateEnd(this.strm), this.onEnd(status), this.ended = !0, !0;
            if (strm.avail_in === 0) break;
          }
        }
        return !0;
      };
      Inflate.prototype.onData = function(chunk) {
        this.chunks.push(chunk);
      };
      Inflate.prototype.onEnd = function(status) {
        status === Z_OK && (this.options.to === "string" ? this.result = this.chunks.join("") : this.result = utils.flattenChunks(this.chunks)), this.chunks = [], this.err = status, this.msg = this.strm.msg;
      };
      function inflate(input, options) {
        let inflator = new Inflate(options);
        if (inflator.push(input), inflator.err) throw inflator.msg || msg[inflator.err];
        return inflator.result;
      }
      function inflateRaw(input, options) {
        return options = options || {}, options.raw = !0, inflate(input, options);
      }
      module.exports.Inflate = Inflate;
      module.exports.inflate = inflate;
      module.exports.inflateRaw = inflateRaw;
      module.exports.ungzip = inflate;
      module.exports.constants = require_constants();
    }
  });

  // web/node_modules/pako/index.js
  var require_pako = __commonJS({
    "web/node_modules/pako/index.js"(exports, module) {
      "use strict";
      var { Deflate, deflate, deflateRaw, gzip } = require_deflate2(), { Inflate, inflate, inflateRaw, ungzip } = require_inflate2(), constants = require_constants();
      module.exports.Deflate = Deflate;
      module.exports.deflate = deflate;
      module.exports.deflateRaw = deflateRaw;
      module.exports.gzip = gzip;
      module.exports.Inflate = Inflate;
      module.exports.inflate = inflate;
      module.exports.inflateRaw = inflateRaw;
      module.exports.ungzip = ungzip;
      module.exports.constants = constants;
    }
  });

  // none:none
  var require_none = __commonJS({
    "none:none"(exports, module) {
      var p = require_pako();
      module.exports = { deflateRawSync: (x) => Buffer.from(p.deflateRaw(x)), deflateSync: (x) => Buffer.from(p.deflate(x)), join: () => "", readFileSync: () => Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAQAAAAEACAYAAABccqhmAAAABmJLR0QA/wD/AP+gvaeTAAAgAElEQVR4nO3dd5wU9fkH8M/M3Jbr264fcPReBekIB4qURMUSQTSaEDtKLLHHGJOgaH5q1GDsYlRCiCBKL5F+VOWoJ+WA4/rWq1tnfn9QgnjAlpnv7O4979crL/XYeZ5Hc/PslG/hEONSU1PNPK/tC57rDHAFgFTAAdmAZAY4M4BEAPozfyUkWM0A3Kf/KtkAziYBlQB3HJx0nBNxWBS9e+rq6uxqFxoJTu0CQmUymXpIElcocfwYSNIQALlq10RatXJw3DZOEtdxnPRfu91+QO2CQhH1DSAtLc3EJehugCSNBTDm9Lc7IdFJAqoArOM4bq0U8C5yuVwOtWu6lGhtAEK62TyGE7k7ANwIIEntgggJgwfAaonj5rnstV8B8Kpd0IWiqgGYTKYeoiTcB0i3ArCoXQ8hMrIC0hc8J70TTbcJUdEADIbMvuDERwFMAyCoXQ8hChIBLBN56Y91NtsOtYtRtQEYjZnDJYhPApikdi2EqGCzJEq/d7ls69QqQJWTLj09syN48U0OmKBGfkKizDeSKDzsclUfY52Y9eW2Nt1ofgwcFnBAd8a5CYlWXThOuluflKRxZ2UWwen0s0rM7AogPd1cCJ57mwO6scpJSAw6yoGb6XDULmeRTPEGkJ+fn9jQ4H4THH6tdC5C4gUHvJucrJ916tSpZoXzKCfVYukqBLAAQB8l8xASjyTgII/ALQ6HY59SOXilAhsM5tuFAHbSyU9IeDiguwRhq9Fonq5gDtklGAyWueAwQ4HYhLRKHPAPh8P6IABZHxDK2gByc3OTmpq9C8681yeEyOubpETtLyoqKprkCihbA0hPTzdyvGYJgBFyxSSE/BgHbPP7tZPr6yusMsWLnMViyfEHsILu9wlh4gDPidfa7faySANF3ABMJlO+KPGbALSLNBYhJFjScYHHCJvNVh5JlIjeAhiNxnRR4pfSyU8Ia1xBQORWpqWlmSKJEnYDyM/PT5QgfEOX/YSopqcgaJdlZWUlhxsg3AYgNDS6P6cHfoSoSwIGe7yB+QASwjk+rMlABoPlXXCYFs6xhBDZddElJmV63E1LQz0w5AZgNFpuBYe/hHocIUQ5HDBQr0885nY3F4d4XPBSLZYuZ4b3poZcISFEaQ0CLw2y2WyHgj0g+GcABQX6MxN76OQnJDqlBEQsyM/PD3oPjKBvAQxIeAccreBDSHTjsnw+f4bb3fRNUJ8O5kPpJtM1nMSvjLg2QggTHLiJwSwqEsQtQCcdJ/JvylQXIYQBiZPeQEGB/nKfu+wtgMHEP3dmcw5CSOww690+j9vdtOFSH7rkLcCZ1Xv3cac31ySExJZmSRR6XWq14UvfApxeuptOfkJiUyLHB16/1AcuegVgMpmGihK/RZGyCCHMcOBHOBw1m1v6s4teAUgS97yiVRFCmDiz+1aLWrwCMBgy+oOTdtF2XYTEB0nEQJfLuuvCn7d8BcDjOTr5CYkfPI8nWvr5T07y01t083uVXDKcEMKcKPBSL5vNdvD8H/7kJBcl4X46+QmJO3xAwr0/+eEF/6wBpF+wq4kQwozETT19jv/PjxqAwWCeBMDCvDBCCAsZRqNl/Pk/+PEVAM/fzroiQghTPzrHzz0EPLOxRyUAnSplEUIUJwFuTvLnOJ1OJ350BSBop9DJT0h8Oz20X3P92X/+XwOQpLFqFUUIYYiTCs/+7dkGwAEYo15FhBCGzn3Zczg9+KenKPH7VC2JMMFrtUjv2AE6swn6jNMvfNy1VnhsdriOHoPo9apdImEgIKBbvdVakoDTE3/o2z+OcQKP3NGjkFs4ClmDB0FIbHnNyEBzM6q37UDF2vWo+HYjJFFkXithIyEgFQIo4QDAYMr4DyRpitpFEfllDByAnjPvRXqnDiEd13DiJA699zHK/3vJBWVIjOKAfzsc1ltONwCjpQJAjtpFEfnwGg36PP4w2k26NqI4J75ehuK/vgnR55OtNhIVTjkd1jZcamquRUjw1qpdDZGPNj0Ng196EaY+PWWJZ9uzF9uffB7eujpZ4pHoEPB7LLwgeHurXQiRD5+QgEEv/l62kx8AzH1748qXXgCv0QTxaRIrBEHfk+c4dFW7ECKf3o88CMsV/WSPa+7bG70fuk/2uEQ9Ei914UVw7dQuhMjD3K8PCq6brFj8gik/h6lPL8XiE8YkqYAHpAK16yDy6HnfDMVz9Jp5D8DRYlHxgWvPc/T0Py5kDroCxl49FM9j7NEdGVf0VzwPUR7HIZsHOLPahZDI5YwewS7XqOHMchEFSTDzgGRSuw4SIY5D9rAhzNLljBpOtwHxwcwDSFG7ChIZvcUMfWYGu3wZFuiMRmb5iGJSEiRAS71cXmlpacjOzkZaaiqsNiuqqqrhdrsVy6e3sL+IS8www2O3Kxaf12mRaLFAm54OX2MjPDYbfA2NiuVrpbQJHKBVu4pYl5ycjPHjr8GkSRMxbmwh0tLSfvKZsrIyLF++EsuWL8fGjZsgyjjRRmdi3wB0FjNQcli2eBzPwzKgH3JGDkP2yGFIzMr8yWd8DQ2oKdqByg2bUbVlGwLNzbLlb6V0nMFokdSuIlZpNBrcNm0qnnrqCWRm/vQX9mJKSkrw0ktzsPirJbLUkXnlQAx97SVZYgVr66wnULPjJxvNhCVj4AD0fPAepHfuGPQxXpcLRz7/N44t+A8CXpqnEC5qAGHq0qUL/vnpx+jcuXPYMZYuXYZ773sADQ0NEdWS1rE9xsx7L6IYoVo3fQbqS49HFCMhOQlX/P5JZI8YFnaMhhMnsf3J51F/siyiWlor2gAkDGPHFmL1quURnfwAMGnSRKxauQwFBZENxnTX2iI6Pqyc1shyJuflYtS7b0Z08gNASru2GPnem8gcPDCiOK0VNYAQDRkyGJ/989MW7/PD0b17dyz5ahEyMsLfjsFbV4e6o6Wy1BMM1+Gj8NXXh3281pCGoa+9jNQIG99ZmpQUDJ7zJ1gG9JUlXmtCDSAEbdu2wbxPPoZOJ+9z0zZt2uDTeZ9EFLdyQ4vbvyuiKoJcfEICrvzTH5CcJ+8AVD4hAYP+9Hsk5+XKGjfeUQMIwd/ffiuib+pLGTz4Sjz00Mywjy9ft57JEl6SKKJ83fqwj+9yxzSY+/eRtaaztOnp6PfEI4rEjlfUAII0fvw1GD48svvVy3n4oZnIzAhvQE/9sVKUr/lW9poudGrVWtQfPxHWsTqjAR2n3iR7TeezXNEPWUOvVDRHPKEGEKSnn3pS8RzJycmY+dCDYR9/8L0PFX0lFvB6cei9j8M+vvPtU5GQlCRrTS3p9pu7FM8RL6gBBKFjxw7o04fNwkk3TrkBXJjj7JsqqlD86muy13TWvtfeQlNVdXgHcxzyxoySu6QWGbp2RkqbfCa5Yh01gCBMnjSJWa6cnJyIms3JpatwbMGXstYEAEfnL8TxJcvCPt7YtQvT+QqRvl5sLagBBGHoUHYz7QBg2LChER2/929zUfLBPNnqOfbvRdj/9rsRxTD1Y7v0pJlxvliVoHYBsSA3l+2rpZycCF+RSRIOfTgPjZVV6PvozItuBHI5/qYm7HnlDZxatTayegAkKvT25GL0jPPFKmoAQcjKzmKaLyc7W5Y4ZctXoXprETpNvQUdbrkRgja4VX1Fvx8nl67Eofc/kW3Gn97Cdt2ZxAxa5yYY1ACCIPAC03wJMi6/7XXW4cDc93Fs4VfIuWo4ckYOg6l3Twi6H+8EH/B4YCveh6qNW1C5YTPctVbZagAACGz/G3I8/WoHg/4rBaG6uhpmM7sptxUVFbLHdNfWonThYpQuXAycGT579lvZbbXBF+GEpMvxRDh3IFTNVpkbWJyiBhCEyqoq9OjRnVm+6nBftYXA19Cg+El/PrdNucVDWuKhBhAUegsQhN27djPNt2s323wsOA8cYprPsZ9tvlhFDSAIy5YvZ5bLbrdj27btzPKxYv1+D7wuF7N8lZu2MMsVy6gBBGHPnmKcZLTgxLLlK+D3+5nkYkkKiKjatI1JrqaKKrgOH2WSK9ZRAwiCJEl45ZVXFc/j8/nw+utvKJ5HLYc//Rwig+ZW8vE8QKKFroJBDSBIX8z/Fw4dUva+8uOPP8HRo8cUzaGmhrJTOPl1+MOJg1F3tBRlK9YomiOeUAMIUiAQwMyZs+D2eBSJf/ToMfxl9suKxI4mB9/9GI3l8r/mxJnZit/P/iukgPLrIsQLagAh2LlrF2bNkn/BiYaGBky//ZdwOp2yx4423ro6FD3+rCJr/H8/+69wHKSn/6EQ9IlJf1C7iFiyf/9+uFwujBk9Gjwfef+02eyYOu02fP/9HlnqiwVelwv2fQeQPWIIBL0+4nhSQMS+N97Gia/Zva2JF7QseJgKx4zBhx++h/T09LBjHDhwENNum44TJ07KWlusSM7LweCXX0Rq+/B3qPc3NmHnC39B9eYiWWtrLagBRMBsNuHxxx7Dr399FxISgh9U6XQ68cYbb2LuO/+AR6FnCrGC12jQduI16PabX0FnDL6ZSoEATnyzAoc++AQexqMM4wk1ABl06tgRt976C0yceC26d295yLDf78fWrUVYtnw55s9f0Cru90OhTUtDmwnjkD1iOMx9e4MTWr69qj9WisqNW1G2fBUayk4xrzPeUAOQWW5uLtq2bYOc7GykpaWhprYWNdU1OHL0KFwMR8LFMk1KClLa5ENnNkFvMsDX0Ihmqw1NldVw19aqXV5coQZASCtGrwEJacWoARDSilEDIKQVowZASCvWalYE0hvbwdhhNLSpOdCm50BISIS3oRa+hmo0VO+H8/gmSP7W/U6+teC1WmRc0Q9pHTtAbzZBZzLC7/HAXWOFu7YWNTt2oamiSu0ymYjrBsBrEpF35Qxk9LkZyZmXXtIr4G2E/chalG9+C/UV3zGrkbBj7NEdnW67GVmDB112qfS6I8dQtmINjn25GKLHy6xG1uL2NWB2v2loV/gktKkhrrEvSag9sASla16Ax8lmERCirKTcbPR84G7kXjUSCHHbNXdNLQ689xHKlq1SrD41xV0D4BO06DTpr8jqd2tEcXxNdhxaOAPO0o2y1UbYM/XphSv/8kJIw4xbUr56HXbPfjXurgbiqgEI2hT0vn0BUvMHyRJPDPjww1cPoXbvQlniEbbyx49D/6cfAx/CPI1Lse89gC2/fQKB5mZZ4kWDuHkLwHE8uk6ZK9vJDwC8oEGX6/6G9ALaaDLWmPr0Qr8nH5Xt5AcAU+8eGPj8U+BkmAYeLeLm36Td6Cdg7nqt7HF5QYNuN30Abao823UR5ekzMjB49h+D3gotFNkjh6HrndNlj6uWuGgAemNb5A17ULH42mQL2hU+pVh8Iq8e99wFrSFNsfid75iK5Dy2G8YqJS4aQEHhs+ATtIrmyOrzCyRd5lUiUV9ax/bIHz9O0Ry8RoNuM36paA5WYr4BaFOyYOl5neJ5OF5A7pUzFM9DItPh5huY3KPnjRsDnYndfpFKifkGYOo2ARzH5l/DzDAXCR3H88gePoRZrpwRbHIpKeZ/m81drmGWS5ucgdTc/szykdAYenRj+q2cPSL23w7FfANIsnRlmi8xozPTfCR4ae3aMs2XwjifEmK+AWhTMxnno9eB0UqXYWaaLzHDwjSfEmK6AQjaFPAJka8rHwpNUgbTfCR4OoOBaT5ep0VCUhLTnHKL6QYg+pogiWx30g24aWHPaKXEbkOXIvr9CLjdTHPKLaYbgCSJ8DWyXSXW21DNNB8Jnpvx/gAeux2SGNv7EMZ0AwAAt5Pt2vBuF00RjlbNVWwX8WiuqmGaTwkxvyCI4+g6pLWRbwLQpYi+ZrhObGWSS24mkwmjRo7AkCFD0KVrZ7Rt0xbJyafvXxsbm3Cy7CR+KDmMrVu3YsPGTXA4HGqXHDLr7j0IeDwQdDom+aqLtjPJo6SYnw6cnNUDA+5dzySX7dAyHPhXbA0BHX3VVbj77hkYN24sNJrgJsd4vV6sWbMW7773Ptav36B4jXIa/PKLyB4xlEmuddNnoL70OJNcSon5W4DG6gNoqGCzs271nvlM8sihX7++WLVyGRYtWogJE64N+uQHAK1Wi4kTJ2Dxov9gxfKl6NOnt6K1yunkspVM8jgOlcT8yY94aAAAcGz184rnqD+1E7aSFYrniZQgCHjm6aewZvVKDBoU+a3R4MFXYt3a1XjqyScgCIIsNSqpcv0m2Iv3K57n4NwPFM/BQlw0ANfxzbAfXq1YfEkM4OjK5wApuu+WkpOTsWDBF3jssUdkPVkFQcDvfvcY/jX/cyTFwHvv/XPfhRRQ7ul81aYtqN25W7H4LMVFAwCAkkUPoNleqkjs0tV/QP2pnYrElktycjIWL1qIwjFjFMsxdmwhFi9aiOTkZMVyyMFevB8H33lfkdhNFVX4bvarisRWQ9w0AH+zAwfm3wG/zAN1qr77DOVF78gaU26CIGDevI8wcOBAxXMNGjQIn3z8YdTfDhz+fAFOLpX3eYCvvh5Fjz8Dr7NO1rhqEvSJSX9Quwi5+JqssB36BsYOo6FJinBcuCShbMubKF3xLIDovvR/5umncNu0qczydejQHpIkYdPmzcxyhqNq01ZwEmDp3yfk5cAv1HiqApsf/h0aTpyUrb5oEPOvAVuSkGhEp8mvIqP7z8L6P97bUI1jy59G7YElitQnp379+mLN6pXMv5EDgQAKx16N4uK9TPOGI2/saPT67QPQG42hHyxJKF+3HnvmvA5fQ4MS5akqLhvAWan5A9F+7LNIbzcsqEbgb3aifNs7OLVlLkRfE5MaI7Vq5TJZnvaHo6hoGyZMnKxK7lAJiYnoNO1mdLxlCjQpKZc/QJJg3b0HB975AI4DB1mUqIq4bgBn6dLyYO42AYb2o6BLz4cuNQuCLgWeuir4GmvQULUP9pKVcJ3YDDHgU7vcoI0ZPRpffvlvVWu47vop2LAhdjZP4TUaWPr1QfbIYUjr1AE6kwmJGWb4m5rgttrRXF2Dmh27ULVxK5prYn+o7+W0igYQrz7/7FNMmCD/UuihWLp0GabfHlujI8n/UAOIUSaTCYcO7gtphJ8SvF4vunbrCafTqWodJDxx8xqwtblq1EjVT36cGTY8auQItcsgYaIGEKMGDx6sdgnnDB3KZvINkR81gBjVtVsXtUs4p3MXWig1VlEDiFF5eXlql3BOm/zoqYWEhhpAjEoN5l02I6mpqWqXQMJEDYCQVowaQIyqj6JhqfX19WqXQMJEDSBGnTrFdjHUSyk7Va52CSRM1ABi1A8lh9Uu4ZwfSn5QuwQSJmoAMaqoqEjtEs7ZGkW1kNBQA4hR6zdshNfrVbsMeDxebNy4Se0ySJioAcQoh8OBNWvWql0GVq9eTfMAYljMbwwSjPxMPa4dYsTIfgbkZeqQadAiOVFAtd2LWocXB483YsVWB7bsc8Hri52tnt59731MnDhB9RpiCa/RwDKgL3JGDUdah/bQmUzQW0ynpwPbnWiuqkbtjl2o3LgFzdU0HTimDeyeimfuLMCQXmlBfb6u0Y/3Fldi7pflaHQHFK9PDiuWL8XgwVeqknvLlq2YNPnnquQOVUJSEjpNuwUdbr4BmpTgFjW1fVeM/e+8D8e+A4rXp5a4bADGNA1efbAjJg4Pb13AWqcPz/3jGL7aYJW9Nrn16NEd679dh4QEthdzgUAAYwrHYe/efUzzhiP/mkL0euh+6IxhbB8uSahYvxHfv/QafHE43iGuFgUFgA55eiz4Sy8M7hnct35LkvUCJo+wwJCqwfrvnFG9HUBtrRUJQgKGDx/GNO/Lc17BokWLmeYMGceh26/uQO9ZDyAhMTHsGKkF7ZA7ZhRqd+yG1xlf28PH1RVAt3bJ+OqVXkhLlu/bcP7qGvz29eh5594SQRDwr/mfY+zYQib5Vq1ajanTpkOM8q2xBzzzO7SZeI1s8XwNDdh476y42BLsrLh5C2BM0+Cj57rJevIDwK1XZ+K+KdE92y0QCOCOX96FHTt2KJ5r+/YduOtXM6L+5O98+1RZT34A0KSkYMgrf4bOmC5rXDXFTQN469HOKMjRKxL7mbvaYWD36J7x1tTUhOtvuAlr165TLMeqVatxw5Sb0NQU3Ssmm/v2Rve771IkdlJOFvo/9bgisdUQFw1gdH8jCgeGseZ7kASewwu/aR/p3hKKa2pqwi9unYY5c15FICDfWwy/34/ZL72MqdOmR/3JD45Dz/t/A45X7lc7a/gQZAwcoFh8luKiATx9ZzvFcwzomorxQyLcbYiBQCCA2S+9jMKxV6OoaFvE8bZs2YoxheMwZ86rUX/ZDwC5V42AsVcPxfP0uHeG4jlYiPkG0LNDMnp3YrNZ5a3jMpnkkUNx8V5MmDgZ110/BUuXLgtp2LDH48U33yzFz6+7AZMm/xz79im/3bZc2k5is0y6oXsXpHVszySXkmJ+JOAEht/KVw0wIEnPo8kd/d+EZ23YsBEbNmyE0WjEyBHDMXToUHTp2hlt8vORcmZVoYaGBpSdOoWSQz9ga1ERNm7cFJPDe4XERFgG9meWL2fUcNQdVWZHalZivgGMvoLdE1m9lsfgnmn4767YOzkcDgeWfP0Nlnz9jdqlKMbSrzcErZZZvswrB6Hko38yy6eEmL8FaJOlzJP/aMlHgpeYk800X1J27NwSXkxMNwCe52BKY7s5RpaR3TcMCU2ime1DWp3ZBE6I6VMothtAko5HgsD23VyqzAONiHwSkpOY5uMEAYIutq8IY7oBNDQH0Oxh+0Cu1qn+IhykZR6Hg2m+gMcDf7SPi7iMmG4AAFDjYHtCVtupAUQrt9XGNF9zTfTPFr2cmG8Ah8ua2eY7yTYfCV798TKm+RpOnGSaTwkx3wBWFdmZ5apxePH94fibEx4vnAcPwWNn9/tQtXELs1xKifkGsHKbHaLIZkbziiJ7VK8N0NpJoojKTWxWKJZEEdWbY3815JhvADUOL5OVewKihA+XVCqeh0Tm6PyFkGScCHUxp1augZvxQ0clxHwDAIDZ807A41P2q/mL1TUoORnbT3xbg4YTJ1G2Yo2iOQJeLw69/4miOViJiwZQVu3BWwuU2yqr1unDK5/G/gOf1uLgux/C41BuuPbheZ+jqapasfgsxUUDAIC/fnESX2+S/zWQzy/i7tmHmL9uJOFzW23Y/tTvEfD6ZI9duWEzfvjkc9njqiWuFgVdt9OBYX3SkZuhkyWe1yfi4deOYM2O2L/Xa22aa2rRVFmF7BFDZVscxF68D9uffgGiT/7Gopa4agA+v4Qv/1uDbLMOvTpGtkaAo86HO188hNXb2b1WIvKqO1oK6+7vkD18KBISIxuye2rVWmx/5o8QPR7Z6osGcdUAACAgAiuL7Cir8aBvp5SQx+5LEvDVhlrMmF2CA6WNitVJ2GiurkXFuvXQW8xIa98Ooa7r1lxdg+L/exMlH8xj8naBtbhaFvxCei2POyfl4KaxGejZ/tJXBPVNAazb6cDfvyxH8eEGZjUSdozduqLjbbcga8ggJCRdeuKQ6/BRlK1YjdIvl0CMgk1YlRLXDeB8bbN1GNXXgByLDjkZOiRqOdQ6/aiyeXDweCO2FLsUf5VIooOg1cDcvx/SO7aHPsMCndEAv8cDd40VzTW1qN25C02V8fGU/3JaTQMghPxU3LwGJISEjhoAIa0YNQBCWjFqAIS0YrTAnczyMnTIz9Qh26xFaqIAq8uHGocPR8ub4Wrwq11eTNCkpiKlXRvojAboTUb4GhrhttrQVFWN5uoatcuLK9QAZNApPxG3jM3E+CEmdGnb8vvlgChh+/46rCiyY8HaWjjr42c4qRy06WloM+Ea5IwcBlPvXhddbbf++AlUbdiMsuWrUX+S7QpA8YheA0Yg26zFI9PaYOrVWSGtTtzQHMA/vqzAWwtPwe2NnV2GlMBrNCi44Wfo9us7oDmzU1EwJFHEqVVrcWDu+8zXAown1ADCNGaAAXOf7Ir0CJYJP1rejDtfOIgj5a1zncHkvFwMnvMiUgvC39zV39SEXS/MRtWmrbLW1lrE3VwAFu6+PhdvPNIZiTohojimNA1uuMqCXSX1OFUTX5NMLsfcvw+GvTEHSVlZEcXhNRrkFY6Gr7ERjv0HZauvtaAGEKKbCjMx58GO4EOcVHIxiToBk0dYsHqbA1ZX63gukNKuLYa/8Qq0qamyxON4DllDBsFdUwvXD0dkidla0GvAEAzsnopXH+oke9yURAEfPdcNhlS225ypQZuehiGv/BmaFPm3dO/96EwYe/aQPW48owYQJIHn8NeHOkGnUWYrsoIcPZ68vY0isaNJ93t+jeS8HEViC1otBjzzGDghsluz1oQaQJCmXp150Vd8crnt2mx0bsN2fzuWUtu2QbvJ1yqaI6VdW7SdcI2iOeIJNYAgcBzw8K35iudJEDjcf2Oe4nnU0vn2qUy+nbvcOT3khT9aK2oAQejbKQX5mWx2gb12iJH5jscs8AkJyB45lEmupJwsGLp2ZpIr1lEDCMK1Q9jtO29I1WBwzzRm+Vgx9+sDjUxP/YORPWIYs1yxjBpAEPp1DX6Emhz6d2F3orBi6NGNaT4j43yxiuYCBCHLxPb1XKZJq3gOTWoq9GYTAMBts8NXr+ymp2dzsaK3sLtqi2XUAIKQaZBnn4FgZZvlbwCJWZnIGTUc2SOHwdS7JwTtj3OIHi9se/ehauMWVG7YguYaeWfd6Vg3ADM1gGBQAwhCgNHuw2f5fPJNENIZ09Hll9PRfsrPL/kEntdpkTFwADIGDkCvh+7DiW9W4NAHn8Bjk2dfBMnHdiq0FKCp18GgZwBBqLKxXRa6yi5PvraTxuPqhZ+hw803hPT6jRMEFFw3CVcvmIc2Mr1Td9vYzthrrlV+x+h4QA0gCFV2thN1Im0AnMCjx30z0P/pxyHow399Kej1GPDs79B71gMXnZ8fLNZTdmmKcHCoAQShaF8d03xb97oiOr7XQ/ej8/RbZaunw803oHXcKMIAAAmMSURBVOcD90YUw7anWLZ6gsr3Pdt8sYoaQBCWb2X3bVJe68H+Y+FvSdZ20nh0uOl6WWsCgI6/mIKC6yaFfbzz0GHZHyxeStWmLcxyxTJqAEEorXBj7xE2+wR+tcEKKcxnjsl5uej7+Cy5Szqn16wHkZSbHd7BkoTytevlLqlFzkM/oKGsnEmuWEcNIEgvfXpC8RwNzQHM/TL8X9zu9/wKvEa5MQuCVoPuv7kr7OOPfDYf/sYmWWtqycF3P1Q8R7ygBhCkdTsd2Fwc2b355by18BSszvAWBUnr2B55hVfJXtOF8saNQWr7grCO9ThcOPLFAtlrOl/tzt2o2bZT0RzxhBpACGa9diTsE/Rytu+vw9z/VIR9fN7YMUxmwHE8H1GjOfzpfFh375G1prO8zjrsmfOaIrHjFTWAEJyqceNXfz4o+y7Cp+MegjeCAUA5jGbaAUD2qOFhHyv6/djx7AtoLK+UtSbR78f2Z/8ge9x4Rw0gRDsO1OPOFw7C1SjPSLODx5sw5cl9sEWwHqA2PQ2pHdrLUk8w0jt1iGhmn9dVhy2zHkf9sVJZ6vHV12PbY8/A9h29+gsVNYAwfPudA5N/W4wfTkb2QGvpFht+9mgxyqojG2ikz7BEdLwaOZsqqrDhnodRuX5TRHHqS49jw29mombHrojitFa0KnCY7PV+fLayBpVWL/p1SUVyYvBDbUtONuGR14/g9fll8Pkjv51I79wRbcaPizhOKKo2bkFjefjPLABA9PlQvvZb2Iv3Ia1j+5BmDHqddSj56FN89+dX4HE4I6qjNUsAINKVQHh8fhGfrqjCf76twbhBJkwYasKYK4xIT/npHKuTVR6s3GbHyiIbtu6rgyjjBCMugf2cLi5BvqW9anfuxvpf3w9L/77IHjkM2SOGISnnp/sFeOvqUFO0E1UbNqFq63YE3G7ZamilAly60dLMAWzWu2olUpMEZJt1SE0SYHV5UW3zyv7g8HyGbl1w1Qd/Vyx+S769615F1+DntVokZpihTTfA19gId60V/iblxxC0Mk0JHOAFNQBZ1TcFUM/wl1WNmW+eWmWHR4teLxrLK+mpvrI8PIAGtasgkfHYHXDX1DLL5661wu2k++440MgDEs2bjHWSxHRzzIr1mxD2hAUSTaw8wFEDiAMVEb5OC0XlBna5iII42HgJqFK7DhK52p27YS/er3gex/4Dig3lJYxJqOIB7rjadRB57HvrH4pfmrPIQRjhpFIekKgBxAnH/gM4vuhrxeKXLlzM5CqDsCGBP85zEkrULoTIp/j1t1G76zvZ49q+Lz797U/iBifiMC+KXppBEUekQAA7n30Rtj17ZYtp+64Y2558HqJPmanQRC2+Yg4ADEbLKQDxuy1tK8QJAno/fD/a33hdRHGOL1mGvf/3Jp388eek02FtJwCAPil5OIDualdEZCRJqN66/fREm04dQt6aq/74Cex99W84/M/5kET5Nioh0YEDVrndTf8WACBRn5gJcBPVLorIr6miEieWLEP9sVJIHIekrIyLrhvob2xC5aYtKHl/Hva+/jbqSun5cLziIL3tdjfv5ADAZDL1ECWeHu+2AoJWg9SO7aE3m6G3nJ7T77Za4bbZUH+0FAEvXeq3BgEB3eqt1pJzi8gZjJZyALnqlkUIYaDC6bDm4fx1ACSAzaLthBC1rT37N+caAMdxa1QrhxDCjiT9tAFIAe8iAGx3wSSEMCUBbiDw1dl/PtcAXC6XA5L0jWqVEUIUxwNfOZ3/W8zhwrUAP2VfEiGEoR+d4xduJaMxGC0VANivM00IURaHGqfdmg/g3LveC68AfAA3n31lhBDlSV+cf/KjpeXABV78+5mlwgkh8UMUOLxz4Q9/0gBsNttBSNIiZmURQhTHAf+22WyHLvz5RTYE4f90+o0BISQOSKKIOS39QYsNwOms/V4CViheFiGEha9dLuvulv7goluCCZz4R0VLIoQwwXP8yxf9s4v9gd1uLwJAA4MIiW2L7faaLRf7w0tvCir5HwRAG7IREpuaJVF45FIfuOQWr26326XXJyWAwxjZSyOEKIqD9LzTWXvJZaIvHAnYEq3RaCmWgK7ylUYIURSHw067oTdw5JIT/C59C3CaV+TEmfJVRghRmhSQ7rvcyY/L3QKc5WluPpaYmJQH4ApZqiOEKEYC5rqctreC+WwwVwAAAEd6ykMAvo+oMkKIwqS9qcn6R4P9dDDPAM5JS8vozAvSTgBpYdVGCFFSg8BLg1oa8nsxQV8BAEBdXe1hiePuDqs0QoiiOEj3hXLyI9hnAOfzNDftT0xMygEwMNRjCSFK4d52OqwvhXpUyA0AANzupuX6pORetJsQIVHha6fDelc40/hDugU4TyAlSTcdwMYwjyeEyEACV5SUqL0VgD+c40N6CHgho9GYLkFYD6BvJHEIIeHg9kmid5TL5XKEGyHcKwAAgMPhcAm8NAmQaBM5QtgqTRCk8ZGc/Ii0AeD0CkLlCQI3DMCeSGMRQoKyn+fEUVartSLSQBHdApzPYDAYwCUsATBSrpiEkB+TwBWJfvfk+vp6mxzxIr4COMvpdDqdDsPVkKT/yBWTEPIjS1KTdYVynfwI9zXgxdkDbnfzl7rEpEyOxgkQIiPubafDelddXZ1X1qhyBjtfuinzRk4SPwCQrlQOQlqBeg64x+GwfqFEcMUaAACkWixdhAD+BaCfknkIiVP7eU68xW63H1AqgWzPAFpSb7X+kJKsH8YB/1AyDyHxRgLmOtNTBip58kPpK4DzGQyW0eDwNoAerHISEnM4HBbBz6yz16xkk44tjcGQcT846U8AUhjnJiSaNYPDHKfdMDuYlXzkwroBAADS07Pac3zgDQA/UyM/IVFmMST/LKfTeYJ1YlUawFkGQ0Z/jpOekoCb1K6FEOYkrOF58bkze3CoIipOOqMxq7eEwOMApsk/NoGQqCICWCaJeMHlsu5Uu5ioaABnmc3m7gEJ90LipgLIULseQmTDoQaQ5gsc5oa6ao+SoqoBnEdIN5vHcCJ3B4AbASSpXRAhYfAAWC1x3DyXvXYxAJ/aBV0oWhvAOQaDwQBorgcnjQVQCCBX7ZoIuYQKAGshSWs5TlzscDhcahd0KVHfAC5kNpu7iSLGSBIKwXGDAbRRuybSqpVxQBEg/dcvcOvqrdYStQsKRcw1gAulp6cbOU7TR+LRGZJUwIErOHOVYD7zvyQAWgDJatdKYkojAO+ZzXFt4GCFhAoJ0glwfCkn4jDgK3Y6nU61C43E/wO5vQEfIIlu5gAAAABJRU5ErkJggg==", "base64") };
    }
  });

  // ../../../../../tmp/grcw-myLVOX/src/zip.js
  var require_zip = __commonJS({
    "../../../../../tmp/grcw-myLVOX/src/zip.js"(exports, module) {
      var zlib = require_none(), TABLE = Array.from({ length: 256 }, (_, n) => {
        for (let k = 0; k < 8; k++) n = n & 1 ? 3988292384 ^ n >>> 1 : n >>> 1;
        return n >>> 0;
      }), crc = (b) => {
        let c = 4294967295;
        for (let x of b) c = TABLE[(c ^ x) & 255] ^ c >>> 8;
        return (c ^ 4294967295) >>> 0;
      };
      module.exports = function(files) {
        let out2 = [], dir = [], at = 0;
        for (let [name, text] of Object.entries(files)) {
          let n = Buffer.from(name), raw = Buffer.isBuffer(text) ? text : Buffer.from(text, "utf8"), z = zlib.deflateRawSync(raw), h = Buffer.alloc(30), d = Buffer.alloc(46), c = crc(raw);
          h.writeUInt32LE(67324752, 0), h.writeUInt16LE(20, 4), h.writeUInt16LE(2048, 6), h.writeUInt16LE(8, 8), h.writeUInt16LE(23073, 12), h.writeUInt32LE(c, 14), h.writeUInt32LE(z.length, 18), h.writeUInt32LE(raw.length, 22), h.writeUInt16LE(n.length, 26), d.writeUInt32LE(33639248, 0), d.writeUInt16LE(20, 4), h.copy(d, 6, 4, 28), d.writeUInt32LE(at, 42), out2.push(h, n, z), dir.push(d, n), at += 30 + n.length + z.length;
        }
        let size = dir.reduce((a, b) => a + b.length, 0), e = Buffer.alloc(22), count = Object.keys(files).length;
        return e.writeUInt32LE(101010256, 0), e.writeUInt16LE(count, 8), e.writeUInt16LE(count, 10), e.writeUInt32LE(size, 12), e.writeUInt32LE(at, 16), Buffer.concat([...out2, ...dir, e]);
      };
    }
  });

  // app:edition
  var require_edition = __commonJS({
    "app:edition"(exports, module) {
      module.exports = globalThis;
    }
  });

  // app:risks
  var require_risks = __commonJS({
    "app:risks"(exports, module) {
      module.exports = globalThis;
    }
  });

  // app:ai
  var require_ai = __commonJS({
    "app:ai"(exports, module) {
      module.exports = globalThis;
    }
  });

  // app:audit
  var require_audit = __commonJS({
    "app:audit"(exports, module) {
      module.exports = globalThis;
    }
  });

  // app:tools
  var require_tools = __commonJS({
    "app:tools"(exports, module) {
      module.exports = globalThis;
    }
  });

  // app:templates
  var require_templates = __commonJS({
    "app:templates"(exports, module) {
      module.exports = globalThis;
    }
  });

  // ../../../../../tmp/grcw-myLVOX/src/xlreport.js
  var require_xlreport = __commonJS({
    "../../../../../tmp/grcw-myLVOX/src/xlreport.js"(exports, module) {
      var zlib = require_none(), zip = require_zip(), X = (s) => String(s).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\ufffe\uffff]/g, "").replace(/[&<>"]/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[m]), HEAD = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
`, REL = "http://schemas.openxmlformats.org/officeDocument/2006/relationships", MAIN = "http://schemas.openxmlformats.org/spreadsheetml/2006/main", INK = "1D1D1F", DIM = "55585E", LINE = "DFE1E4", RING = ["ready", "part", "proof", "gap", "new", "na"], PX = 9525, col = (i) => String.fromCharCode(65 + i), crc = (b) => {
        let c = -1;
        for (let x of b) {
          c ^= x;
          for (let k = 0; k < 8; k++) c = c & 1 ? c >>> 1 ^ 3988292384 : c >>> 1;
        }
        return ~c >>> 0;
      }, part = (type, d) => {
        let b = Buffer.concat([Buffer.from(type), d]), o = Buffer.alloc(b.length + 8);
        return o.writeUInt32BE(d.length, 0), b.copy(o, 4), o.writeUInt32BE(crc(b), b.length + 4), o;
      };
      function png(w, h, shapes) {
        let raw = Buffer.alloc((w * 4 + 1) * h);
        for (let { x, y, w: a, h: b, r, c } of shapes) {
          let rgb = [0, 2, 4].map((i) => parseInt(c.slice(i, i + 2), 16));
          for (let j = Math.max(0, Math.floor(y - 1)); j < Math.min(h, y + b + 1); j++) for (let i = Math.max(0, Math.floor(x - 1)); i < Math.min(w, x + a + 1); i++) {
            let qx = Math.abs(i + 0.5 - x - a / 2) - a / 2 + r, qy = Math.abs(j + 0.5 - y - b / 2) - b / 2 + r, d = Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) + Math.min(Math.max(qx, qy), 0) - r, v = Math.max(0, Math.min(1, 0.5 - d));
            if (v > 0) {
              let at = j * (w * 4 + 1) + 1 + i * 4;
              raw[at] = rgb[0], raw[at + 1] = rgb[1], raw[at + 2] = rgb[2], raw[at + 3] = Math.max(raw[at + 3], Math.round(v * 255));
            }
          }
        }
        let head = Buffer.alloc(13);
        return head.writeUInt32BE(w, 0), head.writeUInt32BE(h, 4), head[8] = 8, head[9] = 6, Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), part("IHDR", head), part("IDAT", zlib.deflateSync(raw)), part("IEND", Buffer.alloc(0))]);
      }
      var rings = (lists, color) => png(1e3, 1e3, lists.flatMap((l, j) => {
        let R = j ? 304 : 424, r = Math.min(29, Math.PI * R / l.length * 0.8);
        return l.map((k, i) => {
          let t = 2 * Math.PI * i / l.length - Math.PI / 2;
          return { x: 500 + R * Math.cos(t) - r, y: 500 + R * Math.sin(t) - r, w: 2 * r, h: 2 * r, r, c: color[k] };
        });
      })), bar = (n, W, color) => {
        let ks = RING.filter((k) => n[k]), all = ks.reduce((a, k) => a + n[k], 0), gap = 8, H = 14, x = 0;
        return png(W, H, ks.map((k) => {
          let w = (W - gap * (ks.length - 1)) * n[k] / all, o = { x, y: 0, w, h: H, r: Math.min(H, w) / 2, c: color[k] };
          return x += w + gap, o;
        }));
      };
      function styles() {
        let fonts = [], borders = [""], fmts = [], add = (l, x) => {
          let i = l.indexOf(x);
          return i < 0 ? l.push(x) - 1 : i;
        }, face = (o) => `${o.b ? "<b/>" : ""}<sz val="${o.sz || 10}"/><color rgb="FF${o.c || INK}"/>`, font = (o) => `<font>${face(o)}<name val="Arial"/><family val="2"/></font>`, run = (o) => `<rPr>${face(o)}<rFont val="Arial"/><family val="2"/></rPr>`;
        add(fonts, font({})), add(fmts, '<xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/>');
        let st = (o = {}) => add(fmts, `<xf numFmtId="0" fontId="${add(fonts, font(o))}" fillId="0" borderId="${add(borders, o.line || "")}" xfId="0" applyFont="1" applyBorder="1" applyAlignment="1"><alignment horizontal="${o.h || "left"}" vertical="${o.v || "center"}"${o.in ? ' indent="1"' : ""}${o.wrap === !1 ? "" : ' wrapText="1"'}/></xf>`), edge = { ink: INK, soft: LINE };
        return { st, run, xml: () => `${HEAD}<styleSheet xmlns="${MAIN}"><fonts count="${fonts.length}">${fonts.join("")}</fonts><fills count="2"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill></fills><borders count="${borders.length}">${borders.map((b) => `<border><left/><right/><top/>${b ? `<bottom style="${b === "ink" ? "medium" : "thin"}"><color rgb="FF${edge[b]}"/></bottom>` : "<bottom/>"}<diagonal/></border>`).join("")}</borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="${fmts.length}">${fmts.join("")}</cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>` };
      }
      module.exports = function(d) {
        let { st, run, xml } = styles(), sheets = [], two = d.laws.length > 1, c = (v, o) => ({ v, s: st(o) }), rich = (runs, o) => ({ runs, s: st(o) }), dot = (k, o) => rich([["● ", { c: d.color[k], sz: 13 }], [d.label[k], { b: 1 }]], o), tally = (l) => Object.fromEntries(RING.map((k) => [k, l.filter((x) => x.status === k).length])), of = (l) => {
          let n = tally(l);
          return [n.ready, l.length - n.na];
        }, areas = (w) => [...new Set(w.list.map((x) => x.area))].map((name) => [name, w.list.filter((x) => x.area === name)]), lines = (t, w, k = 1.08) => String(t).split(`
`).reduce((a, x) => a + Math.max(1, Math.ceil(x.length / (w * k))), 0), high = (n) => Math.min(400, n * 13.2 + 12), page = (name, widths, o = {}) => {
          let s = { name, widths, rows: [], ht: [], merge: [], pics: [], ...o };
          return sheets.push(s), s.add = (h, ...cells) => (s.rows.push(cells), s.ht.push(h), s.rows.length), s;
        }, P = page("Report", [33, 11.6, 4, 3.6, 5, 25, 11], { fit: 1 }), L = { h: "left", wrap: !1 };
        P.add(27, c("", L)), P.rows[0] = [c(d.logo ? "" : `           ${d.brand}`, { b: 1, sz: 11, wrap: !1 })], P.pics.push({ b: d.logo ? d.logo.b : d.mark, x: 0, y: 0, w: d.logo ? d.logo.w : 30, h: d.logo ? d.logo.h : 30, off: 2 }), d.logo && (P.ht[0] = Math.max(27, d.logo.h * 0.75 + 6)), P.add(38, c(d.title, { b: 1, sz: 26, wrap: !1 })), P.add(18, rich([[d.who, { b: 1, sz: 11 }], [`, ${d.date}`, { sz: 11, c: DIM }]], { wrap: !1 })), P.add(17, c(d.note, { c: DIM, sz: 9, wrap: !1 })), P.add(12);
        let key = d.laws.flatMap((w, j) => {
          let [r, t] = of(w.list), n = tally(w.list);
          return [...j ? [[]] : [], [3, rich([[w.name, { b: 1 }], ...two ? [[j ? "  inner ring" : "  outer ring", { c: DIM, sz: 9 }]] : []], L)], [3, rich([[`${r} ready. `, { b: 1, sz: 17 }], [`${t - r} to go.`, { b: 1, sz: 17, c: DIM }]], L), 25], ...RING.filter((k) => n[k]).map((k) => [3, c("●", { c: d.color[k], h: "center", sz: 13, wrap: !1 }), 0, c(n[k], { b: 1 }), c(d.label[k], { c: DIM, wrap: !1 })])];
        }), top = P.rows.length, H = 17, need = Math.max(16, key.length + 2), lead = two ? 0 : 4, [r0, t0] = of(d.laws[0].list);
        for (let i = 0; i < need; i++) {
          let k = key[i - lead];
          P.add(k && k[2] ? k[2] : H, ...k && k.length ? [null, null, null, k[1], k[3] || null, k[4] || null] : []);
        }
        let pts = P.ht.slice(top), size = 322, tallPt = size * 0.75, mid = 0, run0 = 0;
        for (; run0 + pts[mid] / 2 < tallPt / 2; ) run0 += pts[mid++];
        let put = (i, x) => {
          P.rows[top + i][0] = x, P.rows[top + i][1] = c("", { h: "center" });
        };
        put(mid - 1, c(r0, { b: 1, sz: 34, h: "center", wrap: !1 })), put(mid + 1, c(`of ${t0} ready for ${d.laws[0].name}`, { sz: 8, c: DIM, h: "center", wrap: !1 })), P.merge.push(`A${top + mid}:B${top + mid + 1}`, `A${top + mid + 2}:B${top + mid + 2}`), P.pics.push({ b: rings(d.laws.map((w) => RING.flatMap((k) => Array(tally(w.list)[k]).fill(k))), d.color), x: 0, y: top, w: size, h: size });
        {
          let l = P.rows.length;
          P.rows[l - 1] = [0, 1, 2, 3, 4, 5, 6].map((i) => ({ ...P.rows[l - 1][i] || { v: "" }, s: P.rows[l - 1][i] ? P.rows[l - 1][i].s : st({ line: "soft" }) }));
        }
        P.add(10);
        let by = (w) => c(`${w.name} by area`, { b: 1, wrap: !1 }), left = areas(d.laws[0]), right = two ? areas(d.laws[1]) : [];
        P.add(20, by(d.laws[0]), null, null, two ? by(d.laws[1]) : null);
        let say = (l) => {
          let [r, t] = of(l);
          return c(t ? `${r} of ${t}` : d.label.na, { c: DIM, h: "right", wrap: !1 });
        };
        for (let i = 0; i < Math.max(left.length, right.length); i++) {
          let a = left[i], b = right[i], y = P.add(17, a ? c(a[0], { sz: 9, wrap: !1 }) : null, a && two ? say(a[1]) : null, null, b ? c(b[0], { sz: 9, wrap: !1 }) : null, null, null, two ? b ? say(b[1]) : null : say(a[1]));
          P.add(8), a && P.pics.push({ b: bar(tally(a[1]), two ? 640 : 1360, d.color), x: 0, y, to: two ? 2 : 7, th: 7 }), b && P.pics.push({ b: bar(tally(b[1]), 640, d.color), x: 3, y, to: 7, th: 7 });
        }
        for (let w of d.laws) {
          let s = page(w.name, [54, 20, 40]), [r, t] = of(w.list);
          s.add(34, c(`${w.name}, question by question`, { b: 1, sz: 20, wrap: !1 })), s.add(17, c(`${r} of ${t} ready.`, { c: DIM, wrap: !1 }));
          for (let [name, l] of areas(w)) {
            let [x, y] = of(l);
            s.add(12), s.add(22, c(name, { b: 1, sz: 11, line: "ink" }), c("", { line: "ink" }), c(y ? `${x} of ${y} ready` : d.label.na, { b: 1, h: "right", line: "ink" }));
            for (let q of l) s.add(high(Math.max(lines(q.title, 54, 1) + 1 + q.why.reduce((a, z) => a + lines(z, 54), 0), lines(q.proof, 40))), rich([[q.title, { b: 1 }], [`
${q.id}`, { sz: 8, c: DIM }], ...q.why.map((z) => [`
Why: ${z}`, { sz: 9 }])], { line: "soft" }), dot(q.status, { line: "soft", in: 1 }), c(q.proof || "None recorded", { sz: 9, in: 1, c: q.proof ? INK : DIM, line: "soft" }));
          }
        }
        {
          let s = page("What’s left to do", [66, 24, 22]), dim = { c: DIM, line: "soft" };
          s.add(34, c("What’s left to do", { b: 1, sz: 20, wrap: !1 })), s.add(17, c("Open actions, who owns each one, and when it’s due.", { c: DIM, wrap: !1 }));
          for (let w of d.laws)
            if (w.left) {
              s.add(12), s.add(22, ...[two ? w.name : "What to do", "Owner", "Due"].map((x) => c(x, { b: 1, sz: 11, line: "ink" }))), w.left.length || s.add(24, c("Nothing is left to do.", { line: "soft" }));
              for (let q of w.left) s.add(high(1 + q.what.reduce((a, z) => a + lines(z, 66), 0)), rich([[q.n, { b: 1 }], ...q.what.map((z) => [`
${z}`, { sz: 9 }])], { line: "soft" }), c(q.owner || "Not set", q.owner ? { line: "soft" } : dim), c(q.due || "Not set", q.due ? { line: "soft" } : dim));
            }
        }
        {
          let s = page(d.law === "Law" ? "About the company" : "Details", [44, 68]);
          s.add(34, c(s.name, { b: 1, sz: 20, wrap: !1 }));
          for (let w of d.laws)
            if (w.about) {
              s.add(12), s.add(22, c(two ? w.name : "Details", { b: 1, sz: 11, line: "ink" }), c("", { line: "ink" }));
              for (let [q, a] of w.about) s.add(high(Math.max(lines(q, 44), lines(a || "", 68))), c(q, { c: DIM, line: "soft" }), c(a || "Not recorded", { c: a ? INK : DIM, line: "soft" }));
            }
          s.add(12);
          for (let w of d.laws) if (w.note) {
            let n = s.add(high(lines(w.note, 112)), rich([...two ? [[`${w.name}. `, { b: 1, sz: 9 }]] : [], [w.note, { sz: 9, c: DIM }]], {}), c("", {}));
            s.merge.push(`A${n}:B${n}`);
          }
        }
        {
          let cols = [[d.law, 14], ["Area", 27], ["Reference", 22], ["Question", 48], ["Status", 18], ["Next steps", 44], ["Owner", 18], ["Due", 13], ["Answer", 40], ["Proof", 36], ["Notes", 34]], s = page("Full list", cols.map((x) => x[1]), { filter: !0, area: "H" }), o = { line: "soft" };
          s.add(26, ...cols.map((x, i) => c(x[0], { b: 1, line: "ink", in: i ? 1 : 0 })));
          for (let w of d.laws) for (let q of w.list) {
            let v = [w.name, q.area, q.id, q.title, null, q.next, q.owner, q.due, q.answers, q.proof, q.notes];
            s.add(high(Math.max(...v.map((z, i) => z ? lines(z, cols[i][1] - 2, 1) : 1))), ...v.map((z, i) => i === 4 ? dot(q.status, { ...o, in: 1 }) : c(z || "", { ...o, b: i === 3, in: i ? 1 : 0 })));
          }
        }
        let cell = (x, a) => {
          if (!x) return "";
          let at = `r="${a}" s="${x.s}"`;
          if (typeof x.v == "number") return `<c ${at}><v>${x.v}</v></c>`;
          let t = (z) => `<t xml:space="preserve">${X(z)}</t>`;
          return x.runs ? `<c ${at} t="inlineStr"><is>${x.runs.map(([z, o]) => `<r>${run(o)}${t(z)}</r>`).join("")}</is></c>` : x.v === "" || x.v == null ? `<c ${at}/>` : `<c ${at} t="inlineStr"><is>${t(x.v)}</is></c>`;
        }, media = [], files = {}, amp = (t) => X(String(t).replace(/&/g, "&&"));
        sheets.forEach((s, i) => {
          let n = i + 1, y = 0;
          if (files[`xl/worksheets/sheet${n}.xml`] = `${HEAD}<worksheet xmlns="${MAIN}" xmlns:r="${REL}"><sheetPr><pageSetUpPr fitToPage="1"/></sheetPr><sheetViews><sheetView showGridLines="0"${i ? "" : ' tabSelected="1"'} workbookViewId="0">${s.filter ? '<pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/>' : ""}</sheetView></sheetViews><sheetFormatPr defaultRowHeight="15"/><cols>${s.widths.map((w, k) => `<col min="${k + 1}" max="${k + 1}" width="${w}" customWidth="1"/>`).join("")}</cols><sheetData>${s.rows.map((r) => `<row r="${++y}" ht="${s.ht[y - 1].toFixed(2)}" customHeight="1">${r.map((x, k) => cell(x, col(k) + y)).join("")}</row>`).join("")}</sheetData>${s.filter ? `<autoFilter ref="A1:${col(s.widths.length - 1)}${s.rows.length}"/>` : ""}${s.merge.length ? `<mergeCells count="${s.merge.length}">${s.merge.map((m) => `<mergeCell ref="${m}"/>`).join("")}</mergeCells>` : ""}<pageMargins left="0.62" right="0.62" top="0.74" bottom="0.74" header="0.32" footer="0.36"/><pageSetup orientation="${s.filter ? "landscape" : "portrait"}" fitToWidth="1" fitToHeight="${s.fit || 0}"/><headerFooter><oddHeader>${i ? `&amp;L&amp;"Arial,Bold"&amp;8${X(d.brand)}` : ""}${d.sample ? `&amp;C&amp;"Arial,Bold"&amp;8&amp;KB3232B${X(d.sample)}` : ""}</oddHeader><oddFooter>&amp;L&amp;"Arial,Regular"&amp;8${amp(d.foot)}&amp;R&amp;"Arial,Regular"&amp;8Page &amp;P of &amp;N</oddFooter></headerFooter>${s.pics.length ? '<drawing r:id="rId1"/>' : ""}</worksheet>`, !s.pics.length) return;
          let own = s.pics.map((p) => {
            let jpg = p.b[0] === 255, name = `image${media.length + 1}.${jpg ? "jpeg" : "png"}`;
            return media.push(name), files[`xl/media/${name}`] = p.b, name;
          }), box = (p, k) => `<xdr:pic><xdr:nvPicPr><xdr:cNvPr id="${k + 2}" name="Picture ${k + 1}"/><xdr:cNvPicPr/></xdr:nvPicPr><xdr:blipFill><a:blip r:embed="rId${k + 1}"/><a:stretch><a:fillRect/></a:stretch></xdr:blipFill><xdr:spPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="${(p.w || 1) * PX}" cy="${(p.h || 1) * PX}"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom></xdr:spPr></xdr:pic><xdr:clientData/>`, pos = (t, a, b, o = 0) => `<xdr:${t}><xdr:col>${a}</xdr:col><xdr:colOff>0</xdr:colOff><xdr:row>${b}</xdr:row><xdr:rowOff>${o * PX}</xdr:rowOff></xdr:${t}>`;
          files["xl/drawings/drawing1.xml"] = `${HEAD}<xdr:wsDr xmlns:xdr="http://schemas.openxmlformats.org/drawingml/2006/spreadsheetDrawing" xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:r="${REL}">${s.pics.map((p, k) => p.to ? `<xdr:twoCellAnchor>${pos("from", p.x, p.y)}${pos("to", p.to, p.y, p.th)}${box(p, k)}</xdr:twoCellAnchor>` : `<xdr:oneCellAnchor>${pos("from", p.x, p.y, p.off)}<xdr:ext cx="${p.w * PX}" cy="${p.h * PX}"/>${box(p, k)}</xdr:oneCellAnchor>`).join("")}</xdr:wsDr>`;
          let rl = (l) => `${HEAD}<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">${l.map(([t, to], k) => `<Relationship Id="rId${k + 1}" Type="${REL}/${t}" Target="${to}"/>`).join("")}</Relationships>`;
          files["xl/drawings/_rels/drawing1.xml.rels"] = rl(own.map((x) => ["image", `../media/${x}`])), files[`xl/worksheets/_rels/sheet${n}.xml.rels`] = rl([["drawing", "../drawings/drawing1.xml"]]);
        });
        let F2 = sheets.length - 1, last = sheets[F2].rows.length, named = `<definedName name="_xlnm._FilterDatabase" localSheetId="${F2}" hidden="1">'Full list'!$A$1:$K$${last}</definedName><definedName name="_xlnm.Print_Area" localSheetId="${F2}">'Full list'!$A$1:$H$${last}</definedName><definedName name="_xlnm.Print_Titles" localSheetId="${F2}">'Full list'!$1:$1</definedName>`;
        return zip({
          "[Content_Types].xml": `${HEAD}<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Default Extension="png" ContentType="image/png"/><Default Extension="jpeg" ContentType="image/jpeg"/>${[["/xl/workbook.xml", "spreadsheetml.sheet.main"], ["/xl/styles.xml", "spreadsheetml.styles"], ...sheets.map((_, i) => [`/xl/worksheets/sheet${i + 1}.xml`, "spreadsheetml.worksheet"]), ["/xl/drawings/drawing1.xml", "drawing"]].map(([p, t]) => `<Override PartName="${p}" ContentType="application/vnd.openxmlformats-officedocument.${t}+xml"/>`).join("")}</Types>`,
          "_rels/.rels": `${HEAD}<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="${REL}/officeDocument" Target="xl/workbook.xml"/></Relationships>`,
          "xl/workbook.xml": `${HEAD}<workbook xmlns="${MAIN}" xmlns:r="${REL}"><sheets>${sheets.map((s, i) => `<sheet name="${X(s.name.replace(/[:\\/?*[\]]/g, " ").slice(0, 31))}" sheetId="${i + 1}" r:id="rId${i + 1}"/>`).join("")}</sheets><definedNames>${named}</definedNames></workbook>`,
          "xl/_rels/workbook.xml.rels": `${HEAD}<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">${[...sheets.map((_, i) => ["worksheet", `worksheets/sheet${i + 1}.xml`]), ["styles", "styles.xml"]].map(([t, to], i) => `<Relationship Id="rId${i + 1}" Type="${REL}/${t}" Target="${to}"/>`).join("")}</Relationships>`,
          "xl/styles.xml": xml(),
          ...files
        });
      };
    }
  });

  // app:attest
  var require_attest = __commonJS({
    "app:attest"(exports, module) {
      module.exports = globalThis;
    }
  });

  // app:incident
  var require_incident = __commonJS({
    "app:incident"(exports, module) {
      module.exports = globalThis;
    }
  });

  // app:data
  var require_data = __commonJS({
    "app:data"(exports, module) {
      module.exports = globalThis;
    }
  });

  // app:blankforms
  var require_blankforms = __commonJS({
    "app:blankforms"(exports, module) {
      module.exports = globalThis;
    }
  });

  // app:pc
  var require_pc = __commonJS({
    "app:pc"(exports, module) {
      module.exports = globalThis;
    }
  });

  // app:access
  var require_access = __commonJS({
    "app:access"(exports, module) {
      module.exports = globalThis;
    }
  });

  // ../../../../../tmp/grcw-myLVOX/src/exporter.js
  var require_exporter = __commonJS({
    "../../../../../tmp/grcw-myLVOX/src/exporter.js"(exports, module) {
      var zip = require_zip(), F2 = require_frameworks(), { EDITION } = require_edition(), { RISK } = require_risks(), { AI } = require_ai(), { AUD } = require_audit(), { TOOLS: TO } = require_tools(), { TEMPLATES, BLANK, SLOT, slotKey } = require_templates(), X = (s) => String(s).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\ufffe\uffff]/g, "").replace(/[&<>"]/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[m]), HEAD = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
`, PNAME = Object.fromEntries(Object.entries(F2.PROGRAMS).map(([k, p2]) => [k, p2.name])), KEYS = ["ready", "proof", "part", "gap", "new", "na"], COLOR = { ready: "0B6B70", proof: "4A90E2", part: "F2B632", gap: "C62A36", new: "D2D7DA", na: "A9ABB3" }, SOFT = { ready: "CFE2E3", proof: "D6E6FA", part: "FCEBC4", gap: "F6D3D6", new: "ECEFF0", na: "E6E7EA" }, LABEL = { ...F2.LABEL, proof: "Needs proof", na: "Doesn’t apply" }, uniq = (a) => [...new Set(a.filter(Boolean))].join("; "), SAY = { y: "Yes", p: "Partly", n: "No", x: "Doesn’t apply", "": "No answer" }, because = (s, q) => q.a === "x" && F2.why(s, q.t, q.i) ? `${SAY.x}, because: ${F2.why(s, q.t, q.i)}` : SAY[q.a], answered = (s, r) => r.qs.length === 1 ? because(s, r.qs[0]) : r.qs.map((q) => `${because(s, q)}: ${q.t.q[q.i].text}`).join(`
`);
      function data(s, laws) {
        let ms = laws && laws.length ? laws : [s.mode], many = ms.length > 1, of = new Map(ms.flatMap((m) => F2.MODES[m].programs.map((p2) => [p2, m]))), programs = [...of.keys()], reqs = programs.flatMap((p2) => F2.rows(s, p2).map((r) => {
          let c2 = r.topics.map((t) => s.c[t.id]);
          return { program: PNAME[p2], key: p2, id: r.id, title: r.title, status: r.status, group: many ? `${r.group} (${PNAME[p2]})` : r.group, answers: answered(s, r), evidence: uniq(r.qs.length === 1 ? [F2.evidence(s, r.qs[0].t, r.qs[0].i)] : r.topics.map((t) => F2.evidence(s, t))), owner: uniq(c2.map((x) => x.o.trim())), due: uniq(c2.map((x) => x.d)), next: r.status === "ready" || r.status === "na" ? "" : uniq(r.topics.flatMap((t) => F2.todo(s, t, of.get(p2), r.qs.filter((q) => q.t === t).map((q) => q.i)))), notes: uniq(c2.map((x) => x.n.trim())) };
        })), topics = ms.flatMap((m) => F2.topics(m).map((t) => ({ t, m, group: many ? `${t.group} (${F2.PACKS[t.pack]})` : t.group, status: F2.topicStatus(s, t, m) }))), groups = [...new Set(reqs.map((x) => x.group))];
        return { ms, programs, reqs, topics, groups };
      }
      var COLS = ["Program", "Reference", "Requirement", "Status", "Answers", "Evidence", "Owner", "Due", "Next steps", "Notes", "Area"], line = (r) => [r.program, r.id, r.title, LABEL[r.status], r.answers, r.evidence, r.owner, r.due, r.next, r.notes, r.group], cell = (v) => (v = String(v), /^[=+\-@\t\r]/.test(v) && (v = "'" + v), '"' + v.replace(/"/g, '""') + '"'), csv = (s, laws) => "\uFEFF" + [COLS, ...data(s, laws).reqs.map(line)].map((r) => r.map(cell).join(",")).join(`\r
`) + `\r
`, ST = { title: 1, head: 2, body: 3, ready: 4, proof: 5, part: 6, gap: 7, new: 8, dim: 9, bold: 10, num: 11, na: 12, high: 13, crit: 14 }, DOT = { 4: COLOR.ready, 5: COLOR.proof, 6: COLOR.part, 7: COLOR.gap, 8: COLOR.new, 12: COLOR.na, 13: "E0843A", 14: COLOR.gap }, col = (i) => String.fromCharCode(65 + i), c = (v, st = 3, f) => ({ v, st, f });
      function sheet(rows, widths, o = {}) {
        let body = rows.map((r, i) => `<row r="${i + 1}"${o.heights?.[i] ? ` ht="${o.heights[i]}" customHeight="1"` : ""}>${r.map((x, j) => {
          if (!x) return "";
          let a = `r="${col(j)}${i + 1}" s="${x.st}"`;
          return typeof x.v == "string" && x.v && DOT[x.st] ? `<c r="${col(j)}${i + 1}" s="10" t="inlineStr"><is><r><rPr><sz val="13"/><color rgb="FF${DOT[x.st]}"/><rFont val="Arial"/></rPr><t xml:space="preserve">● </t></r><r><rPr><b/><sz val="10"/><color rgb="FF1D1D1F"/><rFont val="Arial"/></rPr><t xml:space="preserve">${X(x.v)}</t></r></is></c>` : typeof x.v == "number" ? `<c ${a}>${x.f ? `<f>${X(x.f)}</f>` : ""}<v>${x.v}</v></c>` : `<c ${a} t="inlineStr"><is><t xml:space="preserve">${X(x.v)}</t></is></c>`;
        }).join("")}</row>`).join("");
        return `${HEAD}<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheetPr><pageSetUpPr fitToPage="1"/></sheetPr><sheetViews><sheetView workbookViewId="0"${o.grid ? "" : ' showGridLines="0"'}>${o.freeze ? '<pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/>' : ""}</sheetView></sheetViews><cols>${widths.map((w, i) => `<col min="${i + 1}" max="${i + 1}" width="${w}" customWidth="1"/>`).join("")}</cols><sheetData>${body}</sheetData>${o.freeze ? `<autoFilter ref="A1:${col(widths.length - 1)}${rows.length}"/>` : ""}<pageMargins left="0.5" right="0.5" top="0.6" bottom="0.6" header="0.3" footer="0.3"/><pageSetup orientation="landscape" fitToWidth="${Math.max(1, Math.round(widths.reduce((a, b) => a + b, 0) / 190))}" fitToHeight="0"/><headerFooter>${SAMPLE ? `<oddHeader>&amp;C&amp;"Arial,Bold"&amp;8&amp;KB3232B${SAMPLED}</oddHeader>` : ""}<oddFooter>&amp;R&amp;"Arial,Regular"&amp;8Page &amp;P of &amp;N</oddFooter></headerFooter></worksheet>`;
      }
      var REL = "http://schemas.openxmlformats.org/officeDocument/2006/relationships", rels = (list2) => `${HEAD}<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">${list2.map(([t, to], i) => `<Relationship Id="rId${i + 1}" Type="${REL}/${t}" Target="${to}"/>`).join("")}</Relationships>`, types = (list2) => `${HEAD}<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/>${list2.map(([p2, t]) => `<Override PartName="${p2}" ContentType="application/vnd.openxmlformats-officedocument.${t}+xml"/>`).join("")}</Types>`, font = (o) => `<font>${o.b ? "<b/>" : ""}<sz val="${o.sz || 10}"/><color rgb="FF${o.c || "1D1D1F"}"/><name val="Arial"/><family val="2"/></font>`, fills = [SOFT.proof, SOFT.part, SOFT.gap, SOFT.new, SOFT.na, SOFT.ready, "F9D3B4", COLOR.gap], xf = (f, fl, b, al = "", v = "center") => `<xf numFmtId="0" fontId="${f}" fillId="${fl}" borderId="${b}" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment vertical="${v}"${!al.includes("horizontal") && b ? ' horizontal="left" indent="1"' : ""}${al}/></xf>`, wrap = ' wrapText="1"', line1 = (w, k) => `<border><left/><right/><top/><bottom style="${w}"><color rgb="FF${k}"/></bottom><diagonal/></border>`, XFS = [xf(1, 0, 0), xf(4, 0, 2, wrap, "center"), xf(0, 0, 1, wrap), xf(4, 7, 1), xf(4, 2, 1), xf(4, 3, 1), xf(4, 4, 1), xf(4, 5, 1), xf(3, 0, 0), xf(4, 0, 1, wrap), xf(0, 0, 1, ' horizontal="center"'), xf(4, 6, 1), xf(4, 8, 1), xf(2, 9, 1)], STYLES = `${HEAD}<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><fonts count="5">${font({})}${font({ b: 1, sz: 20 })}${font({ b: 1, c: "FFFFFF" })}${font({ c: "55585E" })}${font({ b: 1 })}</fonts><fills count="${fills.length + 2}"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill>${fills.map((x) => `<fill><patternFill patternType="solid"><fgColor rgb="FF${x}"/><bgColor indexed="64"/></patternFill></fill>`).join("")}</fills><borders count="3"><border><left/><right/><top/><bottom/><diagonal/></border>${line1("thin", "DFE1E4")}${line1("medium", "1D1D1F")}</borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="${XFS.length + 1}"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/>${XFS.join("")}</cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>`;
      function xlsx(s, date, laws) {
        let d = data(s, laws), HE = EDITION.id === "health", name = s.s.name.trim() || (HE ? "Your company" : "Unnamed company"), short = (x) => x.replace("Manitoba ", ""), day2 = (x) => {
          let [y, m, z2] = x.split("-").map(Number);
          return new Date(y, m - 1, z2).toLocaleDateString("en-CA", { day: "numeric", month: "long", year: "numeric" });
        }, lo = s.lo ? Buffer.from(s.lo.split(",")[1], "base64") : null, isPng = lo && lo.length > 24 && lo[0] === 137, w = isPng ? lo.readUInt32BE(16) : 0, h = isPng ? lo.readUInt32BE(20) : 0, z = w && h ? Math.min(220 / w, 60 / h, 1) : 0;
        return require_xlreport()({
          title: HE ? "Privacy report" : `${d.ms.map((m) => F2.MODES[m].name).join(" and ")} report`,
          who: name,
          date: day2(date),
          brand: HE ? BRAND : "GRC Workbench",
          mark: logo(),
          logo: z ? { b: lo, w: Math.round(w * z), h: Math.round(h * z) } : null,
          sample: SAMPLE ? SAMPLED : "",
          note: HE ? "The company filled this in about itself. Nobody outside the company checked it, and it isn’t a certification." : "Preparation record only, not a certification.",
          foot: `${name} ${HE ? "privacy " : ""}report. Self-check, not a certification.`,
          color: COLOR,
          label: LABEL,
          law: HE ? "Law" : "Framework",
          laws: d.ms.flatMap((m) => F2.MODES[m].programs.map((p2, i) => ({
            name: short(PNAME[p2]),
            note: i ? "" : F2.MODES[m].note,
            list: d.reqs.filter((r) => r.key === p2).map((r) => ({ ...r, area: r.group.replace(` (${PNAME[p2]})`, ""), proof: r.evidence, why: F2.rows(s, p2).find((x) => x.id === r.id && x.title === r.title).qs.filter((q) => q.a === "x" && F2.why(s, q.t, q.i)).map((q) => F2.why(s, q.t, q.i)) })),
            left: i ? null : F2.queue(s, m).map((t) => ({ n: t.title, what: F2.todo(s, t, m), owner: s.c[t.id].o, due: s.c[t.id].d ? day2(s.c[t.id].d) : "" })),
            about: i ? null : F2.fields(m).slice(1).map((f) => [f[1], F2.scope(s, m)[f[0].slice(2)] || ""])
          })))
        });
      }
      function book(sheets2) {
        let q = (x) => /\W/.test(x) ? `'${x}'` : x;
        return zip({
          "[Content_Types].xml": types([["/xl/workbook.xml", "spreadsheetml.sheet.main"], ["/xl/styles.xml", "spreadsheetml.styles"], ...sheets2.map((_, i) => [`/xl/worksheets/sheet${i + 1}.xml`, "spreadsheetml.worksheet"])]),
          "_rels/.rels": rels([["officeDocument", "xl/workbook.xml"]]),
          "xl/workbook.xml": `${HEAD}<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="${REL}"><sheets>${sheets2.map((x, i) => `<sheet name="${x[0]}" sheetId="${i + 1}" r:id="rId${i + 1}"/>`).join("")}</sheets><definedNames>${sheets2.map((x, i) => x[3]?.freeze ? `<definedName name="_xlnm._FilterDatabase" localSheetId="${i}" hidden="1">${q(x[0])}!$A$1:$${col(x[2].length - 1)}$${x[1].length}</definedName><definedName name="_xlnm.Print_Titles" localSheetId="${i}">${q(x[0])}!$A:$A,${q(x[0])}!$1:$1</definedName>` : "").join("")}</definedNames><calcPr calcId="191029" fullCalcOnLoad="1"/></workbook>`,
          "xl/_rels/workbook.xml.rels": rels([...sheets2.map((_, i) => ["worksheet", `worksheets/sheet${i + 1}.xml`]), ["styles", "styles.xml"]]),
          "xl/styles.xml": STYLES,
          ...Object.fromEntries(sheets2.map((x, i) => [`xl/worksheets/sheet${i + 1}.xml`, sheet(x[1], x[2], x[3])]))
        });
      }
      var heads = (x) => x.map((y) => c(y, ST.head)), BS = { critical: ST.crit, high: ST.high, medium: ST.part, low: ST.ready, none: ST.new };
      function risks(s, date) {
        let L = s.rl, D = s.rd, M = s.rm, rs = s.rk, last = Math.max(rs.length + 1, 2), now = "Register!$T$2:$T$" + last, band = (n) => RISK.band(n, L, D), reg = [
          heads(["No.", "What could happen", "Why it could happen", "What it would do to us", "In place today", "Likelihood", "Impact", "Score", "Level", "Decision", "What we will do", "Owner", "Due", "Done", "Likelihood after", "Impact after", "Score after", "Accepted by", "Last reviewed", "Score now", "Still to do", "Related topics"]),
          ...rs.map((r, i) => {
            let n = i + 2, sc = RISK.score(r), af = RISK.after(r), b = band(sc), z = (v) => c(v || "", ST.num);
            return [c(i + 1, ST.num), c(r.n, ST.bold), c(r.w), c(r.x), c(r.h), z(r.l), z(r.i), c(sc, ST.num, `F${n}*G${n}`), c(RISK.BAND[b], BS[b]), c(r.d ? RISK.DECIDE[r.d][0] : ""), c(r.p), c(r.o), c(r.u), c(r.done ? "Yes" : "No"), z(r.l2), z(r.i2), c(af, ST.num, `O${n}*P${n}`), c(r.ok), c(r.v), c(RISK.now(r), ST.num, `IF(AND(N${n}="Yes",Q${n}>0),Q${n},H${n})`), c(RISK.needs(r, L).join(`
`) || "Nothing"), c(F2.ALL.filter((t) => r.t.includes(t.id)).map((t) => `${F2.PACKS[t.pack]}: ${t.title}`).join(`
`))];
          })
        ], bands = ["high", "medium", "low", "none"], count = (b) => rs.filter((r) => band(RISK.now(r)) === b).length, cond = { high: `COUNTIFS(${now},">=${L}")`, medium: `COUNTIFS(${now},">=${D}",${now},"<${L}")`, low: `COUNTIFS(${now},">0",${now},"<${D}")`, none: `COUNTIFS(${now},0)` }, grid = (title, l, i, a, b) => [[c(title, ST.bold)], heads(["Likelihood", ...M.i.map((x, k) => `${k + 1}. ${x[0]}`)]), ...M.l.map((x, k) => [x[0], k + 1]).reverse().map(([name, y]) => [c(`${y}. ${name}`, ST.bold), ...M.i.map((_, k) => c(rs.filter((r) => r[l] === y && r[i] === k + 1).length, BS[band((k + 1) * y)], `COUNTIFS(Register!$${a}$2:$${a}$${last},${y},Register!$${b}$2:$${b}$${last},${k + 1})`))])], sum = [[c(s.s.name || "Unnamed company", ST.title)], [c(`Risk register, ${date}. ${M.l.length} by ${M.i.length} matrix. Scores of ${L} or more need action.${s.ra.by ? ` Matrix approved by ${s.ra.by}${s.ra.on ? ", " + s.ra.on : ""}.` : ""}`, ST.dim)], [], heads(["Where things stand now", "Risks"]), ...bands.map((b) => [c(RISK.BAND[b], BS[b]), c(count(b), ST.num, cond[b])]), [c("Total", ST.bold), c(rs.length, ST.num, "SUM(B5:B8)")], [], ...grid("Before, impact across", "l", "i", "F", "G"), [], ...grid("After the work is done", "l2", "i2", "O", "P")], guide = [heads(["Score", "Likelihood", "What it means", "Impact", "What it means"]), ...Array.from({ length: Math.max(M.l.length, M.i.length) }, (_, k) => [c(k + 1, ST.num), c(M.l[k]?.[0] || "", ST.bold), c(M.l[k]?.[1] || ""), c(M.i[k]?.[0] || "", ST.bold), c(M.i[k]?.[1] || "")]), [], [c(""), c("Score = likelihood times impact.")]];
        return book([["Summary", sum, [26, 14, 14, 14, 14, 14], { heights: { 0: 30 } }], ["Register", reg, [6, 36, 32, 32, 32, 11, 10, 9, 13, 13, 40, 20, 13, 8, 11, 10, 9, 20, 13, 9, 36, 44], { freeze: !0 }], ["Scoring guide", guide, [8, 18, 34, 14, 56]]]);
      }
      function vendors(s, date) {
        let rows = [
          heads(["Vendor", "What they do", "Level", "Managed by", "Contact", "Information they hold", "Questionnaire", "Concerns", "Contract terms missing", "Decision", "Conditions", "Decided by", "Decided on", "Next review", "Still to do", "Status"]),
          ...s.vd.map((v) => {
            let r = TO.vRank(v), q = TO.vQuestions(v);
            return [c(v.n, ST.bold), c(v.s), c(TO.RANK[r], BS[r]), c(v.u), c(v.ct), c(v.i), c(q.length ? `${q.filter(([k]) => v.a[k]).length} of ${q.length} answered` : r === "low" ? "Not needed" : ""), c(TO.concerns(v).map((x) => x[2] + (v.t[x[0]] ? ` Notes: ${v.t[x[0]]}` : "")).join(`
`)), c(r === "low" || r === "none" ? "" : TO.CONTRACT.filter(([k]) => !v.c.includes(k)).map((x) => x[1]).join(`
`)), c(v.d ? TO.VERDICT[v.d][0] : ""), c(v.cond), c(v.by), c(v.on), c(v.nx), c(TO.vNeeds(v, date).join(`
`) || "Nothing"), c(v.ended ? "No longer used" : "Active")];
          })
        ], ans = [heads(["Vendor", "Question", "Our view", "Their answer and our notes"]), ...s.vd.flatMap((v) => TO.vQuestions(v).map((x) => [c(v.n, ST.bold), c(x[2]), c(v.a[x[0]] ? TO.ANS[v.a[x[0]]] : "Not answered", { y: ST.ready, p: ST.part, n: ST.gap }[v.a[x[0]]] || ST.new), c(v.t[x[0]] || "")]))];
        return book([["Vendors", rows, [26, 30, 12, 20, 26, 32, 16, 46, 40, 20, 34, 20, 13, 13, 36, 15], { freeze: !0 }], ["Answers", ans, [26, 56, 18, 60], { freeze: !0 }]]);
      }
      var QHELP = "Type your answers in column B, save the file and email it back. Please don’t send passwords, customer records or other secret information.", asking = (s, n) => {
        let v = s.vd[n];
        if (!v) throw new Error("BAD_DATA");
        let q = TO.vQuestions(v).length ? TO.vQuestions(v) : TO.VQ.filter((x) => x[1]), us = s.s.name || "[Our company]";
        return { v, q, us, intro: "Thank you for working with us. This is our security vendor assessment. We do it with every company that holds our information or connects to our systems, so that together we keep our customers’ information safe. It’s a routine check, and it doesn’t mean anything is wrong. Short, honest answers are best. If something isn’t in place yet, that’s okay. Just tell us your plan." };
      };
      function askXlsx(s, n, date) {
        let { v, q, us, intro } = asking(s, n);
        return book([["Questionnaire", [[c("Vendor security questionnaire", ST.title)], [c(`From ${us}, for ${v.n || "[Vendor]"}. Sent ${date}. Send answers to ${v.u || s.s.lead || "[Name and email]"}.`, ST.dim)], [c(intro)], [c(QHELP, ST.bold)], [], heads(["Question", "Your answer"]), ...q.map((x, i) => [c(`${i + 1}. ${x[2]}`, ST.bold), c("")]), [], [c("Completed by (name and job)", ST.bold), c("")], [c("Date", ST.bold), c("")]], [70, 70], { heights: { 0: 30, ...Object.fromEntries(q.map((_, i) => [i + 6, 48])) } }]]);
      }
      var askPdf = (s, n, date) => {
        let { v, q, us, intro } = asking(s, n);
        return require_none().askPdf({ us, vendor: v.n || "[Vendor]", service: v.s || "[Service]", to: v.u || s.s.lead || "[Name and email]", date, intro, questions: q });
      };
      function aiList(s, date) {
        let look = { stop: ST.crit, high: ST.high, elevated: ST.part, standard: ST.ready, none: ST.new }, live = s.ai.filter(AI.live), over = F2.aiRisks(s).filter((r) => RISK.now(r) >= s.rl).length, rows = [
          heads(["System", "What it does", "Level", "Status", "Owner", "Where it came from", "Vendor", "Information it uses", ...AI.ASK.map((x) => x[1]), "Controls in place", "Controls missing", "Approved by", "Last review", "Next review", "Still to do", "Notes"]),
          ...s.ai.map((a) => {
            let l = AI.level(a), k = AI.controls(a), yn = { y: "Yes", n: "No" };
            return [c(a.n, ST.bold), c(a.w), c(AI.LEVEL[l], look[l]), c(AI.STATE[a.st][0]), c(a.o), c(a.from ? AI.FROM[a.from][0] : ""), c(a.vn), c(a.data), ...AI.ASK.map(([q]) => c(yn[a.r[q]] || "Not answered")), c(k.filter((x) => a.c.includes(x[0])).map((x) => x[1]).join(`
`)), c(k.filter((x) => !a.c.includes(x[0])).map((x) => x[1]).join(`
`)), c(a.by), c(a.on), c(a.nx), c(AI.needs(a, date).join(`
`) || "Nothing"), c(a.note)];
          })
        ];
        return book([["Summary", [[c(s.s.name || "Unnamed company", ST.title)], [c(`AI governance report, ${date}. Preparation record only, not a certification.`, ST.dim)], [], heads(["For leaders", "Count"]), [c("AI systems in use or under review", ST.bold), c(live.length, ST.num)], [c("High level systems without a current assessment", ST.bold), c(AI.unassessed(s.ai, date).length, ST.num)], [c("AI risks above our limit", ST.bold), c(over, ST.num)], [], heads(["Level", "Count"]), ...Object.entries(AI.LEVEL).map(([k, l]) => [c(l, look[k]), c(live.filter((a) => AI.level(a) === k).length, ST.num)])], [52, 12], { heights: { 0: 30 } }], ["AI systems", rows, [28, 36, 13, 14, 20, 26, 22, 30, 18, 18, 18, 18, 18, 44, 44, 20, 13, 13, 36, 36], { freeze: !0 }]]);
      }
      function tasks(s, date) {
        let st = { todo: ST.new, doing: ST.part, blocked: ST.gap, done: ST.ready };
        return book([["Tasks", [heads(["Number", "Type", "Part of", "Task", "Status", "Priority", "Owner", "Due", "Late", "From", "Details", "Checklist", "Comments", "Created", "Finished"]), ...s.tk.map((k) => [c(`GW-${k.no}`), c(TO.TY[k.ty]), c((s.tk.find((x) => x.id === k.pa) || {}).n || ""), c(k.n, ST.bold), c(TO.COLS.find((x) => x[0] === k.st)[1], st[k.st]), c(TO.PRI[k.p]), c(k.o), c(k.u), c(k.st !== "done" && k.u && k.u < date ? "Late" : ""), c(k.f), c(k.x), c(k.ck.map((x) => `${x.ok ? "Done" : "To do"}: ${x.t}`).join(`
`)), c(k.m.map((m) => `${m.on}${m.who ? ", " + m.who : ""}: ${m.t}`).join(`
`)), c(k.c), c(k.end)])], [10, 9, 34, 46, 14, 11, 20, 13, 8, 18, 50, 40, 50, 13, 13], { freeze: !0 }]]);
      }
      function dashboard(s, date) {
        let live = [...F2.used(s), ...["both", "both2"].filter((k) => F2.on(s, k))].filter((k) => F2.topics(k).some((t) => F2.topicStatus(s, t, k) !== "new")), n = (list2, st) => list2.filter((x) => x === st).length, fw = [heads(["Framework", "Sections", ...KEYS.map((k) => LABEL[k]), "Percent done"]), ...live.map((k, i) => {
          let st = F2.topics(k).map((t) => F2.topicStatus(s, t, k));
          return [c(F2.MODES[k].name, ST.bold), c(st.length, ST.num), ...KEYS.map((x) => c(n(st, x), ST.num)), c(Math.round((n(st, "ready") + n(st, "na")) / st.length * 100), ST.num, `ROUND((C${i + 2}+H${i + 2})/B${i + 2}*100,0)`)];
        })], lv = (r) => RISK.band(RISK.now(r), s.rl, s.rd), P = s.pp, act = s.vd.filter((v) => !v.ended), rows = [["Risks", "High", s.rk.filter((r) => lv(r) === "high").length], ["Risks", "Medium", s.rk.filter((r) => lv(r) === "medium").length], ["Risks", "Low", s.rk.filter((r) => lv(r) === "low").length], ["Risks", "Not scored", s.rk.filter((r) => lv(r) === "none").length], ...["critical", "high", "medium", "low", "none"].map((k) => ["Vendors", TO.RANK[k], act.filter((v) => TO.vRank(v) === k).length]), ["AI systems", "In use or under review", s.ai.filter(AI.live).length], ["AI systems", "High level without a current assessment", AI.unassessed(s.ai, date).length], ...TO.COLS.map(([k, l]) => ["Tasks", l, s.tk.filter((x) => x.st === k && TO.leaf(s.tk, x)).length]), ["Tasks", "Late", s.tk.filter((k) => k.st !== "done" && k.u && k.u < date && TO.leaf(s.tk, k)).length], ...Object.entries(TO.PSTATE).map(([k, l]) => ["Policies", l, s.pl.filter((p2) => TO.pState(p2, date) === k).length])];
        return book([["Overview", [[c(s.s.name || "Unnamed company", ST.title)], [c(`Program report, ${date}. Preparation record only, not a certification.`, ST.dim)], [], heads(["Area", "Measure", "Count"]), ...rows.map((r) => [c(r[0], ST.bold), c(r[1]), c(r[2], ST.num)])], [24, 22, 12], { heights: { 0: 30 } }], ["Frameworks", fw, [36, 10, 10, 16, 13, 8, 13, 16, 14], { freeze: !0 }], ["Coming dates", [heads(["Date", "What", "Late"]), ...F2.dates(s).map((d) => [c(d[0]), c(d[1], ST.bold), c(d[0] < date ? "Late" : "")])], [14, 70, 8], { freeze: !0 }]]);
      }
      function policies(s, date) {
        let P = s.pp, st = { live: ST.ready, late: ST.gap, draft: ST.new }, rows = [
          heads(["Document", "Group", "Status", "Version", "Owner", "Who must read it", "Where it is kept", "Approved by", "Approved on", "Next review", "Confirmed", "Must confirm", "Still to do", "Earlier versions"]),
          ...s.pl.map((p2) => {
            let x = TO.pState(p2, date);
            return [c(p2.n, ST.bold), c(p2.g), c(TO.PSTATE[x], st[x]), c(p2.v), c(p2.o), c(p2.who), c(p2.w), c(p2.by), c(p2.on), c(p2.nx), c(TO.pRead(p2, P), ST.num), c(TO.pMust(p2, P).length, ST.num), c(TO.pNeeds(p2, P, date).join(`
`) || "Nothing"), c(p2.hist.map((h) => `${h.v}: approved ${h.on || "date not recorded"} by ${h.by || "not recorded"}, confirmed by ${h.read}`).join(`
`))];
          })
        ], ack = [heads(["Person", "Document", "Version", "Confirmed on"]), ...P.flatMap((x) => s.pl.filter((p2) => TO.pMust(p2, P).includes(x)).map((p2) => [c(x, ST.bold), c(p2.n), c(p2.v), c(p2.ack[x] || "Not yet", p2.ack[x] ? 3 : ST.proof)]))];
        return book([["Policies", rows, [34, 16, 15, 10, 20, 30, 34, 22, 13, 13, 12, 13, 36, 44], { freeze: !0 }], ["Who has read what", ack, [28, 36, 10, 16], { freeze: !0 }]]);
      }
      var p = (text, st, extra = "") => `<w:p><w:pPr>${st ? `<w:pStyle w:val="${st}"/>` : ""}${extra}</w:pPr><w:r><w:t xml:space="preserve">${X(text)}</w:t></w:r></w:p>`, li = (text, id) => p(text, "ListParagraph", `<w:numPr><w:ilvl w:val="0"/><w:numId w:val="${id}"/></w:numPr>`), table = (rows, widths, head) => `<w:tbl><w:tblPr><w:tblW w:w="${widths.reduce((a, b) => a + b, 0)}" w:type="dxa"/><w:tblBorders>${["top", "left", "bottom", "right", "insideH", "insideV"].map((b) => `<w:${b} w:val="single" w:sz="4" w:space="0" w:color="D5DAD7"/>`).join("")}</w:tblBorders><w:tblLayout w:type="fixed"/><w:tblCellMar><w:top w:w="80" w:type="dxa"/><w:left w:w="110" w:type="dxa"/><w:bottom w:w="80" w:type="dxa"/><w:right w:w="110" w:type="dxa"/></w:tblCellMar></w:tblPr><w:tblGrid>${widths.map((w) => `<w:gridCol w:w="${w}"/>`).join("")}</w:tblGrid>${rows.map((r, i) => `<w:tr><w:trPr><w:cantSplit/>${head && !i ? "<w:tblHeader/>" : ""}</w:trPr>${r.map((x, j) => {
        let h = head ? !i : !j;
        return `<w:tc><w:tcPr><w:tcW w:w="${widths[j]}" w:type="dxa"/>${h ? `<w:shd w:val="clear" w:color="auto" w:fill="${head ? "0B6B70" : "F6F8F7"}"/>` : ""}</w:tcPr><w:p><w:pPr><w:spacing w:after="0"/></w:pPr><w:r><w:rPr>${h ? `<w:b/>${head ? '<w:color w:val="FFFFFF"/>' : ""}` : ""}<w:sz w:val="20"/></w:rPr><w:t xml:space="preserve">${X(x).replace(/\n/g, '</w:t><w:br/><w:t xml:space="preserve">')}</w:t></w:r></w:p></w:tc>`;
      }).join("")}</w:tr>`).join("")}</w:tbl>`;
      function questionnaire(s, n, date) {
        let v = s.vd[n];
        if (!v) throw new Error("BAD_DATA");
        let q = TO.vQuestions(v).length ? TO.vQuestions(v) : TO.VQ.filter((x) => x[1]), us = s.s.name || "[Our company]";
        return pack(p(us, "Subtitle") + p("Vendor security questionnaire", "Title") + table([["For", v.n || "[Vendor]"], ["Service", v.s || "[Service]"], ["Sent on", date], ["Please reply by", "[Date]"], ["Send answers to", v.u || s.s.lead || "[Name and email]"]], [2600, 6760]) + p("Why we are asking", "Heading1") + p(`${us} checks the companies that hold our information or reach our systems. Short, honest answers are best. If something isn’t in place yet, tell us your plan and the date.`) + p("Questions", "Heading1") + table([["Question", "Your answer"], ...q.map((x, i) => [`${i + 1}. ${x[2]}`, ""])], [4680, 4680], !0) + p("Completed by", "Heading1") + table([["Name and job", "Date"], ["", ""]], [6360, 3e3], !0) + p("Please don’t send passwords, customer records or other secret information with your answers."));
      }
      function attestation(s, r, date) {
        let { ATT } = require_attest(), z = ATT.tally(r), fw = r.fw.map((m) => F2.MODES[m].name), us = s.s.name || "[Company name]", bad = r.it.filter((i) => i.a && i.a !== "y");
        return pack(p(us, "Subtitle") + p(r.n || "Attestation", "Title") + table([["Frameworks", fw.join(", ")], ["Started", `${r.on}${r.by ? " by " + r.by : ""}`], ["Working", `${z.y} of ${z.all}`], ["Not fully working", String(z.n)], ["Doesn’t apply", String(z.x)], ...z.left ? [["No answer yet", String(z.left)]] : []], [2600, 6760]) + p("Statement", "Heading1") + p(r.sig ? r.sig.t : ATT.statement(r, us, fw)) + table([["Name", "Title", "Date"], r.sig ? [r.sig.who, r.sig.ti, r.sig.d] : ["", "", ""]], [4200, 3160, 2e3], !0) + (r.sig ? "" : p("Not signed yet.")) + (bad.length ? p("Known gaps and exclusions", "Heading1") + table([["Requirement", "Answer", "Explanation"], ...bad.map((i) => [[i.ref, i.n].filter(Boolean).join(" "), ATT.ANS[i.a][0], i.x])], [3400, 1700, 4260], !0) : "") + p("Answers", "Heading1") + table([["Requirement", "Owner", "Answer", "Answered by", "Date"], ...r.it.map((i) => [[i.ref, i.n].filter(Boolean).join(" "), i.o, i.a ? ATT.ANS[i.a][0] : "No answer", i.who, i.d])], [3360, 1700, 1500, 1600, 1200], !0) + p("This is the company’s own record, printed from GRC Workbench on " + date + ". It is not a certification, and it does not replace a statement that has to be made on a government website."));
      }
      var h1 = (x) => p(x, "Heading1"), miss = "[Not written yet]", when = (x) => String(x || "").replace("T", " ");
      function incident(s, r, date) {
        let { INC } = require_incident(), { DATA } = require_data(), l = INC.rules(r, DATA.started(s)).filter((x) => x.on), as = r.as.map((id) => (s.as.find((a) => a.id === id) || {}).n).filter(Boolean);
        return pack(p(s.s.name || "[Company name]", "Subtitle") + p(r.n || "Incident", "Title") + (r.dr ? p("This was a practice. Nothing here really happened.") : "") + table([...r.no ? [["Number", `IN-${r.no}`]] : [], ["Status", INC.ST[r.st]], ["Kind", INC.TY[r.ty] || miss], ["Found", `${when(r.f) || miss}${r.by ? ` by ${r.by}` : ""}`], ["Lead", r.ld || miss], ["Seriousness", INC.SEV[r.sv] || miss], ["Information involved", r.hit.map((h) => INC.HIT[h]).join(", ") || miss], ["People affected", String(r.c)], ...as.length ? [["Assets", as.join(", ")]] : [], ...r.end ? [["Closed", when(r.end)]] : []], [2600, 6760]) + h1(r.dr ? "The story" : "What happened") + (r.x.trim() ? r.x.split(`
`).filter(Boolean).map((x) => p(x)).join("") : p(miss)) + (r.ask.length ? h1("What we decided") + table([["Question", "Answer"], ...r.ask.map((q) => [q.q, q.a || miss])], [4e3, 5360], !0) : "") + h1("Who was told") + (l.length ? table([["Who", "Deadline", "Told", "Report number"], ...l.map((x) => [x.r.n, x.due ? when(INC.stamp(x.due)) : "As soon as you can", x.sent ? when(x.o.d) : "Not yet", x.o.ref || ""])], [3560, 2100, 2e3, 1700], !0) : p("Nobody had to be told.")) + h1("Log") + table([["When", "What", "Who"], ...r.lg.map((x) => [when(x.t), x.x, x.who])], [2e3, 5360, 2e3], !0) + h1("Cause") + p(r.cs.trim() || miss) + h1("What will change") + (r.fx.trim() ? r.fx.split(`
`).filter((x) => x.trim()).map((x) => li(x, 1)).join("") : p(miss)) + p(`The company’s own record, printed from GRC Workbench on ${date}. It doesn’t replace a report to a government or a customer.`));
      }
      function form(s, k) {
        let large = (t, sz, c2, after, b = !0, dot = "") => `<w:p><w:pPr><w:spacing w:before="${b ? 200 : 0}" w:after="${after}"/>${dot ? '<w:ind w:left="360" w:hanging="360"/>' : ""}</w:pPr>${run(dot + t, `${b ? "<w:b/>" : ""}<w:color w:val="${c2}"/><w:sz w:val="${sz}"/>`)}</w:p>`, { FORMS, body } = require_blankforms();
        if (!Object.hasOwn(FORMS, k)) throw new Error("BAD_DATA");
        let us = s.s.name.trim() || "[Clinic name]", who = s.s.lead.trim() ? `our privacy officer, ${s.s.lead.trim()},` : "our privacy officer", one = ([t, a]) => t === "T" ? large(a, 60, "0B6B70", 160) : t === "H" ? large(a, 38, "0B6B70", 80) : t === "P" ? large(a, 30, "141414", 100, !1) : t === "B" ? large(a, 30, "141414", 60, !1, "•  ") : t === "t" ? p(a, "Title") : t === "h" ? h1(a) : t === "l" ? li(a, 1) : t === "n" ? p(a, "Guide") : t === "f" ? table(a.map(([l, h2]) => [h2 ? `${l}
${h2}` : l, k === "breach" ? "" : `
`]), [3400, 5960]) + p("") : t === "g" ? table([a[0], ...a[2].map((r) => a[0].map((_, i) => r[i] || (k === "signin" && !i ? `
` : "")))], a[1], !0) : p(a), lo = s.lo ? Buffer.from(s.lo.split(",")[1], "base64") : null, w = lo && lo.length > 24 ? lo.readUInt32BE(16) : 0, h = w ? lo.readUInt32BE(20) : 0, z = w && h ? Math.min(22e5 / w, 76e4 / h) : 0;
        return pack((z ? `<w:p>${pic("rId3", Math.round(w * z), 910, Math.round(h * z), "Clinic logo")}</w:p>` : "") + p(us, "Subtitle") + body(k, us, who).map(one).join(""), z ? [{ b: lo }] : []);
      }
      function blocks(o, fp, foot) {
        let big = (t, sz, c2, after, b = !0) => `<w:p><w:pPr><w:spacing w:before="0" w:after="${after}"/></w:pPr>${run(t, `${b ? "<w:b/>" : ""}<w:color w:val="${c2}"/><w:sz w:val="${sz}"/>`)}</w:p>`, page = '<w:p><w:r><w:br w:type="page"/></w:r></w:p>', fresh = "<w:pageBreakBefore/>", brk = !1, was = "", cover = (a) => `<w:p><w:pPr><w:spacing w:before="1500" w:after="120"/></w:pPr>${pic("@LOGO@", 76e4, 900)}</w:p>${big(BRAND, 26, "0B6B70", 1300)}${big(a[0], 64, "0B6B70", 200)}${big(a[1], 36, "141414", 900)}${big("Review dates", 20, "566366", 20, !1)}${big(a[2], 26, "141414", 300)}${big("Reviewed by", 20, "566366", 20, !1)}${big(a[3], 26, "141414", 20)}${a[4] ? big(a[4], 22, "566366", 20, !1) : ""}${page}`, one = ([k, a, b]) => {
          let low = ["kv", "tb"].includes(was) ? '<w:spacing w:before="180"/>' : "";
          if (was = k, k === "pb")
            return brk = !0, "";
          let x = brk ? fresh : "";
          return k === "h1" && (brk = !1), k === "cover" ? cover(a) : k === "title" ? p(a, "Title") : k === "sub" ? p(a, "Subtitle") : k === "h1" ? p(a, "Heading1", x) : k === "h2" ? p(a, "Heading2") : k === "li" ? li(a, 1) : k === "kv" ? table(a, [2500, 6860]) : k === "tb" ? table(b, a, !0) : k === "sign" ? h1("Signed") + table([["Name", a[0]], ["Title", a[1] || "-"], ["Date", a[2]]], [2500, 6860]) : p(a, "", low);
        };
        return pack(o.map(one).join("") + (fp ? p("") + p(`${o.some((b) => b[0] === "sign") ? "Report" : "Letter"} fingerprint: ${fp}. The PDF is the official copy. This Word copy can be edited.`, "Subtitle") : ""), [], foot ? { foot, logo: !0, all: o[0][0] !== "cover" } : null);
      }
      var sheets = (l) => book(l.map(([n, h, r, w]) => [n, [heads(h), ...r.map((x) => x.map((y) => c(y)))], w, { freeze: !0 }]));
      function cryptoSheet(s, v, date) {
        let { PC } = require_pc(), m = s.pc;
        return pack(p(`GRC Workbench ${v}`, "Subtitle") + p("How GRC Workbench protects information", "Title") + p("For security teams, customers and assessors. Written by GRC Workbench, not checked by an outside laboratory.") + h1("In short") + table([["Where information is kept", "On your own computer, server or cloud folder. The company that makes GRC Workbench never receives it."], ["Encryption", "AES-256-GCM, always on, for the record and every attached file."], ["Government validated?", "No. AES-256-GCM is a method that governments approve, but the software that runs it has no FIPS 140 certificate. Two of the other methods below, scrypt and X25519, are respected but are not on the FIPS list."], ["What this means", "Don’t keep controlled defence information in GRC Workbench. Describe it in general terms. For the notes about your security, add a validated layer underneath, as shown below."]], [2600, 6760]) + h1("The details") + table([["Part", "Method"], ["Record and attached files", "AES-256-GCM, with a new random number for each save"], ["Password to key", "scrypt, with a random salt for each person"], ["Separate logins", "X25519 and HKDF-SHA-256 protect a copy of the key for each person"], ["Pages for managers, auditors and approvers", "AES-256-GCM, with a passcode run through PBKDF2-SHA-256 600,000 times. The passcode isn’t kept"], ["Their answers", "P-256, HKDF-SHA-256 and AES-256-GCM"], ["Email you send", "TLS 1.2 or newer. GRC Workbench refuses an open connection"], ["Microsoft 365 check", "TLS, sign-in at Microsoft with PKCE. The pass is held in memory, used once and never saved"], ["Backups", "The same encryption as the record"], ["Saved Word, Excel and PDF files", "Not encrypted. They are ordinary files once you save them"]], [3400, 5960], !0) + h1("Adding a validated layer") + p("Encrypt the disk that holds the record with a tool from your operating system, and use a version whose certificate is active on the day you check.") + ["Windows: turn on the FIPS policy first, and BitLocker after it. Then find the certificates for your exact Windows version.", "Mac: turn on FileVault. Apple’s newest system often waits for its certificate. When this was written, macOS 15 on Apple silicon had one, and macOS 26 was still being tested.", "Look up each certificate in the NIST list at csrc.nist.gov, and write the number in your security plan. Certificates under the older FIPS 140-2 moved to the historical list on 21 September 2026.", "An assessor decides whether this is enough. Ask before you rely on it."].map((x) => li(x, 1)).join("") + h1("Computers you checked") + (m.length ? table([["Computer", "System", "Disk encryption", "FIPS policy", "Checked"], ...m.map((x) => [x.n, x.v, PC.YN[x.c.enc], { y: "On", n: "Off" }[x.fips] || "Not used on a Mac", x.on])], [2400, 2860, 1500, 1500, 1100], !0) : p("None yet. Use the computer check in GRC Workbench, under Assets.")) + h1("When GRC Workbench uses the internet") + p("Only when someone presses a button: sending an email through your own mail service, or reading your own Microsoft 365. It has no analytics, no crash reports and no automatic updates.") + p(`Printed from GRC Workbench on ${date}.`));
      }
      function access(s, r, date) {
        let { ACC } = require_access(), z = ACC.tally(r);
        return pack(p(s.s.name || "[Company name]", "Subtitle") + p(`Access review: ${r.n || "system"}`, "Title") + table([["Started", `${r.on}${r.by ? " by " + r.by : ""}`], ["Accounts", String(z.all)], ["Keep", String(z.k)], ["Change", String(z.c)], ["Remove", String(z.r)], ...z.left ? [["No answer yet", String(z.left)]] : [], ["Finished", r.sig ? `${r.sig.who}, ${r.sig.d}` : "Not yet"]], [2600, 6760]) + (z.c + z.r ? h1("Changes") + table([["Account", "Decision", "Explanation", "Carried out"], ...r.it.filter(ACC.act).map((i) => [i.p || i.ac, ACC.ANS[i.v][0], i.x, i.ok || "Not yet"])], [3e3, 1500, 3360, 1500], !0) : "") + h1("Every account") + table([["Person", "Account", "Access", "Manager", "Decision", "Date"], ...r.it.map((i) => [i.p, i.ac, i.ro, i.mg, i.v ? ACC.ANS[i.v][0] : "No answer", i.d])], [1800, 2160, 1800, 1400, 1e3, 1200], !0) + p(`Printed from GRC Workbench on ${date}.`));
      }
      function docx(topicId, s, date, guided = !0) {
        let topic = F2.ALL.find((x) => x.id === topicId), T0 = TEMPLATES[topic.tpl], sc = F2.scope(s, s.mode), refs = F2.MODES[s.mode].programs.map((p2) => [F2.PROGRAMS[p2], [...new Set(topic.q.flatMap((x) => x.refs[p2] || []))]]).filter((x) => x[1].length).map(([g, x]) => g.name + ": " + x.map(g.show).join(", ")).join("; "), what = F2.isDef(s.mode) ? "contract information" : "company or customer information", plain = (x) => F2.isDef(s.mode) ? x : x.replace("to people who work on that contract", "to people who need it").replace("Contract information", "Sensitive information").replace("contract information", "sensitive information"), fill2 = (x) => plain(x).replace(SLOT, (m, k) => (s.f[slotKey(topic.tpl, k)] || "").trim() || (k.toLowerCase() in BLANK ? m : k)).replace(/^./, (a) => a.toUpperCase()), t = { ...T0, purpose: fill2(T0.purpose), rules: T0.rules.map(fill2), steps: T0.steps.map(fill2), more: (T0.more || []).map(([h, g, l]) => [h, g, l.map(fill2)]) }, note = (x) => guided ? p(x, "Guide") : "", who = s.c[topicId].o || s.s.lead || "[Name and job]", boss = s.f["all:senior leader"] || "[Name and job of a senior leader]", W = 9360, cw = Math.floor(W / t.log.length), places = sc.sites.trim() ? sc.sites.trim().split(`
`).map((x) => x.trim()).filter(Boolean).join("; ") : "", body = p(s.s.name || "[Company name]", "Subtitle") + p(t.title, "Title") + table([["Owner", who], ["Approved by", boss], ["Version and date", "Draft 1, " + date], ["Next review", "[Date, no more than one year away]"], ["Supports", refs]], [2600, 6760]) + (guided ? p("How to complete this document", "Heading1") + ["Read it once from start to finish. Text like this line, in teal italics, is guidance.", "Replace anything in [square brackets]. If you don’t know, ask the person who does that job today.", "Change any rule you don’t follow yet, or decide when you will start. A policy must describe what you really do.", "Ask the approver to read it and sign at the end, or keep their approval email.", "Save a clean copy from GRC Workbench without these notes, and share that one with staff."].map((x) => p(x, "Guide", '<w:numPr><w:ilvl w:val="0"/><w:numId w:val="3"/></w:numPr>')).join("") : "") + p("Purpose", "Heading1") + note("One or two sentences on why this document exists. The text below usually needs no change.") + p(t.purpose) + p("Applies to", "Heading1") + note("Who must follow this, and where. It uses the locations from your Details page.") + p(places ? `All staff and contractors who work with ${what} at: ${places}.` : `All staff and contractors who work with ${what}. [List the locations covered.]`) + t.more.map(([h, g, lines]) => p(h, "Heading1") + note(g) + lines.map((x) => li(x, 1)).join("")).join("") + p("Rules", "Heading1") + note("What must always be true. Remove a rule only if it doesn’t apply, and be ready to explain why.") + t.rules.map((x) => li(x, 1)).join("") + p(t.title.includes("policy") && topic.tpl === "policy" ? "Keeping this policy current" : "Procedure", "Heading1") + note("The steps, in order. Someone new should be able to follow them without help.") + t.steps.map((x) => li(x, 2)).join("") + p("Record to keep", "Heading1") + note("This record is your proof. The first row is an example, so delete it. You can also move this table to a spreadsheet.") + table([t.log, ...guided ? [t.eg.map((x, i) => i ? x : "Example: " + x)] : [], ...Array.from({ length: 4 }, () => t.log.map(() => ""))], t.log.map(() => cw), !0) + p("Exceptions", "Heading1") + note("Sometimes a rule can’t be followed. Writing it down is far better than ignoring it.") + p("Any exception is written down with the reason, the extra risk, who approved it and the date it ends.") + p("Approval", "Heading1") + note("An approval email is fine if you don’t sign on paper. Keep it with this document.") + table([["Name and job", "Signature", "Date"], [boss, "", ""]], [4200, 3160, 2e3], !0) + (guided ? p("Before you finish", "Heading1") + p("A common mistake: " + t.slip, "Guide") + p("Having this document doesn’t meet the requirement by itself. People need to know about it, follow it and keep the record. Then add it in GRC Workbench under Evidence.", "Guide") : "");
        return pack(body);
      }
      var SAMPLE = !1, SAMPLED = "Demo. A made-up company, not a real one.", sample2 = (on) => {
        SAMPLE = !!on;
      }, BRAND = "GRC Workbench", logo = () => require_none().readFileSync(require_none().join(__dirname, "img", "icon.png")), pic = (rid, size, n, high = size, about = "GRC Workbench logo") => `<w:r><w:drawing><wp:inline xmlns:wp="http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing"><wp:extent cx="${size}" cy="${high}"/><wp:docPr id="${n}" name="Logo ${n}" descr="${about}"/><a:graphic xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main"><a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/picture"><pic:pic xmlns:pic="http://schemas.openxmlformats.org/drawingml/2006/picture"><pic:nvPicPr><pic:cNvPr id="${n}" name="logo.png"/><pic:cNvPicPr/></pic:nvPicPr><pic:blipFill><a:blip xmlns:r="${REL}" r:embed="${rid}"/><a:stretch><a:fillRect/></a:stretch></pic:blipFill><pic:spPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="${size}" cy="${high}"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom></pic:spPr></pic:pic></a:graphicData></a:graphic></wp:inline></w:drawing></w:r>`, run = (t, o = "") => `<w:r><w:rPr>${o}</w:rPr><w:t xml:space="preserve">${X(t)}</w:t></w:r>`, fieldOf = (k, o) => `<w:r><w:rPr>${o}</w:rPr><w:fldChar w:fldCharType="begin"/></w:r><w:r><w:rPr>${o}</w:rPr><w:instrText xml:space="preserve"> ${k} </w:instrText></w:r><w:r><w:rPr>${o}</w:rPr><w:fldChar w:fldCharType="separate"/></w:r><w:r><w:rPr>${o}</w:rPr><w:t>1</w:t></w:r><w:r><w:rPr>${o}</w:rPr><w:fldChar w:fldCharType="end"/></w:r>`;
      function pack(body, pics = [], look = null) {
        let wn = 'xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"', small = '<w:color w:val="566366"/><w:sz w:val="18"/>', mark = SAMPLE ? `<w:p><w:pPr><w:jc w:val="center"/></w:pPr>${run(SAMPLED, '<w:b/><w:color w:val="B0262D"/><w:sz w:val="18"/>')}</w:p>` : "", on = !!(look || SAMPLE), parts = on ? { "word/header1.xml": `${HEAD}<w:hdr ${wn}>${mark}${look && look.logo ? `<w:p>${pic("rId1", 26e4, 901)}${run("  " + BRAND, '<w:b/><w:color w:val="0B6B70"/><w:sz w:val="18"/>')}</w:p>` : mark ? "" : "<w:p/>"}</w:hdr>`, "word/header2.xml": `${HEAD}<w:hdr ${wn}>${mark || "<w:p/>"}</w:hdr>`, "word/footer1.xml": `${HEAD}<w:ftr ${wn}>${look && look.foot ? `<w:p><w:pPr><w:spacing w:after="20"/></w:pPr>${run(look.foot[0] + " | Page ", small)}${fieldOf("PAGE", small)}${run(" of ", small)}${fieldOf("NUMPAGES", small)}</w:p><w:p><w:pPr><w:spacing w:after="0"/></w:pPr>${run(look.foot[1], small)}</w:p>` : "<w:p/>"}</w:ftr>` } : {}, more = on ? [["header", "header1.xml"], ["header", "header2.xml"], ["footer", "footer1.xml"]] : [], base = 3 + pics.length, style = (id, name, sz, o = "") => `<w:style w:type="paragraph" w:styleId="${id}"><w:name w:val="${name}"/><w:basedOn w:val="Normal"/><w:next w:val="Normal"/><w:qFormat/><w:pPr>${o}</w:pPr><w:rPr>${id === "Subtitle" ? '<w:color w:val="566366"/>' : '<w:b/><w:color w:val="0B6B70"/>'}<w:sz w:val="${sz}"/></w:rPr></w:style>`, lvl = (id, fmt, text) => `<w:abstractNum w:abstractNumId="${id}"><w:multiLevelType w:val="singleLevel"/><w:lvl w:ilvl="0"><w:start w:val="1"/><w:numFmt w:val="${fmt}"/><w:lvlText w:val="${text}"/><w:lvlJc w:val="left"/><w:pPr><w:ind w:left="460" w:hanging="340"/></w:pPr></w:lvl></w:abstractNum>`, ns = 'xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"';
        return zip({
          "[Content_Types].xml": types([["/word/document.xml", "wordprocessingml.document.main"], ["/word/styles.xml", "wordprocessingml.styles"], ["/word/numbering.xml", "wordprocessingml.numbering"], ...on ? [["/word/header1.xml", "wordprocessingml.header"], ["/word/header2.xml", "wordprocessingml.header"], ["/word/footer1.xml", "wordprocessingml.footer"]] : []]).replace("<Default ", '<Default Extension="png" ContentType="image/png"/><Default '),
          ...Object.fromEntries(pics.map((x, i) => [`word/media/map${i + 1}.png`, x.b])),
          ...parts,
          ...look && look.logo ? { "word/media/logo.png": logo(), "word/_rels/header1.xml.rels": rels([["image", "media/logo.png"]]) } : {},
          "_rels/.rels": rels([["officeDocument", "word/document.xml"]]),
          "word/_rels/document.xml.rels": rels([["styles", "styles.xml"], ["numbering", "numbering.xml"], ...pics.map((_, i) => ["image", `media/map${i + 1}.png`]), ...more, ...look && look.logo ? [["image", "media/logo.png"]] : []]),
          "word/document.xml": `${HEAD}<w:document ${ns}><w:body>${body.replaceAll("@LOGO@", `rId${base + 3}`)}<w:sectPr xmlns:r="${REL}">${on ? `<w:headerReference w:type="default" r:id="rId${base}"/><w:headerReference w:type="first" r:id="rId${base + 1}"/><w:footerReference w:type="default" r:id="rId${base + 2}"/><w:footerReference w:type="first" r:id="rId${base + 2}"/>` : ""}<w:pgSz w:w="12240" w:h="15840"/><w:pgMar w:top="1300" w:right="1440" w:bottom="1300" w:left="1440" w:header="700" w:footer="${on ? 480 : 700}" w:gutter="0"/>${on && !(look && look.all) ? "<w:titlePg/>" : ""}</w:sectPr></w:body></w:document>`,
          "word/styles.xml": `${HEAD}<w:styles ${ns}><w:docDefaults><w:rPrDefault><w:rPr><w:rFonts w:ascii="Calibri" w:hAnsi="Calibri" w:cs="Calibri"/><w:color w:val="141414"/><w:sz w:val="22"/></w:rPr></w:rPrDefault><w:pPrDefault><w:pPr><w:spacing w:after="120" w:line="276" w:lineRule="auto"/></w:pPr></w:pPrDefault></w:docDefaults><w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/></w:style>${style("Title", "Title", 44, '<w:spacing w:after="240"/>')}${style("Subtitle", "Subtitle", 24, '<w:spacing w:after="40"/>')}${style("Heading1", "heading 1", 28, '<w:keepNext/><w:spacing w:before="300" w:after="100"/><w:outlineLvl w:val="0"/>')}${style("Heading2", "heading 2", 24, '<w:keepNext/><w:spacing w:before="220" w:after="90"/><w:outlineLvl w:val="1"/>')}<w:style w:type="paragraph" w:styleId="Guide"><w:name w:val="Guide"/><w:basedOn w:val="Normal"/><w:pPr><w:spacing w:after="90"/></w:pPr><w:rPr><w:i/><w:color w:val="0B7A75"/><w:sz w:val="20"/></w:rPr></w:style><w:style w:type="paragraph" w:styleId="ListParagraph"><w:name w:val="List Paragraph"/><w:basedOn w:val="Normal"/><w:pPr><w:spacing w:after="70"/></w:pPr></w:style></w:styles>`,
          "word/numbering.xml": `${HEAD}<w:numbering ${ns}>${lvl(0, "bullet", "•")}${lvl(1, "decimal", "%1.")}${lvl(2, "decimal", "%1.")}<w:num w:numId="1"><w:abstractNumId w:val="0"/></w:num><w:num w:numId="2"><w:abstractNumId w:val="1"/></w:num><w:num w:numId="3"><w:abstractNumId w:val="2"/></w:num></w:numbering>`
        });
      }
      var safe = (x, n = 60) => String(x).replace(/[^\p{L}\d ._()-]/gu, " ").replace(/\s+/g, " ").trim().slice(0, n).replace(/[. ]+$/, "");
      function auditPlan(s, a) {
        let used = /* @__PURE__ */ new Set(), files = [], places = 0;
        return { rows: a.rq.map((r, i) => {
          let dir = `${String(i + 1).padStart(3, "0")} ${safe([r.ref, r.n].filter(Boolean).join(" ")) || "Request"}`, ev = r.ev.map((k) => s.ev.find((x) => x.id === k)).filter(Boolean), got = [], at = ev.filter((x) => !x.fl.length && x.w).map((x) => `${x.n}: ${x.w}`);
          places += at.length;
          for (let f of [...r.fl, ...ev.flatMap((x) => x.fl)]) {
            let m = /^(.*?)(\.[A-Za-z0-9]{1,8})?$/.exec(safe(f.n, 120)) || [0, "file", ""], n = 1, p2;
            do
              p2 = `${dir}/${m[1] || "file"}${n > 1 ? ` (${n})` : ""}${m[2] || ""}`, n++;
            while (used.has(p2.toLowerCase()));
            used.add(p2.toLowerCase()), files.push({ id: f.id, path: p2, size: f.s }), got.push(p2);
          }
          return { r, got, at, old: ev.filter((x) => TO.stale(x, TO.day(/* @__PURE__ */ new Date()))).map((x) => x.n) };
        }), files, places };
      }
      function auditPack(s, a, date, plan, read) {
        let st = { open: ST.new, ready: ST.proof, sent: ST.bold, back: ST.gap, ok: ST.ready }, head = [[c(a.n || "Audit", ST.title)], [c(`${s.s.name || "Unnamed company"}. ${a.by ? `Prepared for ${a.by}. ` : ""}Made on ${date}.${a.from || a.to ? ` Period: ${a.from || "not set"} to ${a.to || "not set"}.` : ""}`, ST.dim)], []], rows = [heads(["No.", "Reference", "Request", "Status", "Owner", "Due", "Files in this package", "Kept somewhere else", "Notes"]), ...plan.rows.map(({ r, got, at, old }, i) => [c(i + 1, ST.num), c(r.ref), c(r.n, ST.bold), c(AUD.RST[r.st], st[r.st]), c(r.o), c(r.u || a.u), c(got.join(`
`) || "None"), c(at.join(`
`)), c([r.x, old.length ? `Out of date: ${old.join(", ")}` : ""].filter(Boolean).join(`
`))])], n = Object.entries(AUD.RST).map(([k, l]) => [c(l, st[k]), c(a.rq.filter((r) => r.st === k).length, ST.num)]);
        return zip({ "00 Index.xlsx": book([["Summary", [...head, heads(["Status", "Requests"]), ...n, [c("Total", ST.bold), c(a.rq.length, ST.num)]], [44, 12], { heights: { 0: 30 } }], ["Requests", rows, [6, 13, 48, 15, 20, 13, 60, 44, 40], { freeze: !0 }]]), ...Object.fromEntries(plan.files.map((f) => [f.path, read(f.id)])) });
      }
      function quest(s, n, date) {
        return book([["Answers", [heads(["No.", "Question", "Our answer", "Checked"]), ...n.it.map((x, i) => [c(i + 1, ST.num), c(x.q, ST.bold), c(x.a || "No answer yet"), c(x.ok ? "Yes" : "Not checked", x.ok ? ST.ready : ST.proof)])], [6, 60, 80, 14], { freeze: !0 }], ["About", [[c(`Answers for ${n.n || "customer"}`, ST.title)], [c(`From ${s.s.name || "Unnamed company"}. Made on ${date}.`, ST.dim)]], [70], { heights: { 0: 30 } }]]);
      }
      var LK = { low: ST.ready, high: ST.high, critical: ST.crit, medium: ST.part, part: ST.part, none: ST.new, na: ST.na, sentl: ST.bold }, list = (t, date) => {
        let cell2 = (x) => String(x).slice(0, 5e3), n = t.cols.length, wide = t.cols.map((h, i) => Math.min(60, Math.max(12, h.length + 4, ...t.rows.slice(0, 400).map((r) => Math.min(60, String(r[i]).length + 2)))));
        return book([[String(t.name).replace(/[\\/?*[\]:]/g, " ").slice(0, 31), [heads(t.cols), ...t.rows.map((r, i) => r.slice(0, n).map((x, k) => c(cell2(x), k === 0 && LK[t.look[i]] ? LK[t.look[i]] : void 0)))], wide, { freeze: !0 }], ["About", [[c(t.us || "Unnamed company", ST.title)], [c(`${t.name}, ${date}. ${t.rows.length} rows.${t.note ? ` Filters. ${t.note}.` : " No filters."}`, ST.dim)]], [90], { heights: { 0: 30 } }]]);
      }, listCsv = (t) => "\uFEFF" + [t.cols, ...t.rows].map((r) => r.map((x) => {
        let v = String(x);
        return `"${(/^[=+\-@\t\r]/.test(v) ? "'" + v : v).replace(/"/g, '""')}"`;
      }).join(",")).join(`\r
`), training = (s, date, PASS) => book([["Training results", [heads(["Person", "Practice framework", "Date", "Right", "Questions", "Score", "Result"]), ...s.tr.rs.map((r) => {
        let p2 = Math.round(r.ok / r.of * 100);
        return [c(r.who, ST.bold), c(r.n), c(r.on), c(r.ok, ST.num), c(r.of, ST.num), c(p2 + "%"), c(p2 >= PASS ? "Passed" : "Try again", p2 >= PASS ? ST.ready : ST.part)];
      })], [28, 34, 13, 10, 12, 10, 14], { freeze: !0 }]]);
      module.exports = { bundle: (files) => zip(files), blocks, form, sample: sample2, SAMPLED, BRAND, logo, sheets, cryptoSheet, incident, access, attestation, training, list, listCsv, auditPlan, auditPack, quest, data, csv, xlsx, risks, vendors, policies, questionnaire, askXlsx, askPdf, tasks, dashboard, docx, KEYS, aiList };
    }
  });

  // ../../../../../tmp/grcw-myLVOX/web/sample.js
  var require_sample = __commonJS({
    "../../../../../tmp/grcw-myLVOX/web/sample.js"(exports, module) {
      var F2 = require_frameworks(), { TOOLS: T } = require_tools(), { INC } = require_incident(), { RISK } = require_risks(), { TEMPLATES } = require_templates(), NAME = "Northfen Components", P = { ceo: "Marta Lindqvist", ops: "Devon Achterberg", it: "Isaac Tolentino", hr: "Noor Halvorsen", shop: "Bram Kowalczuk", fin: "Yuki Desrosiers", q: "Lena Obafemi" };
      module.exports = function(day2) {
        let s = F2.blank(), ago = (n2) => {
          let [y, m, d] = day2.split("-").map(Number);
          return T.day(new Date(y, m - 1, d - n2));
        }, id = (n2) => `smp${n2}`;
        s.smp = !0, s.mode = "iso", s.view = "home", Object.assign(s.s, { name: NAME, people: "42", lead: `${P.ops}, operations manager` }), s.pp = Object.values(P);
        let where = `Microsoft 365
Order and drawing system
File server
31 laptops
Nightly backup to the cloud`, who = `Drawing office: 6
Shop supervisors: 4
Sales and orders: 5
IT: 1`, providers = `Harrowgate IT: helps with servers and the firewall
Pellworth Cloud: backup
Tansley Payroll: staff pay`, sites = `Office and workshop, Winnipeg
Home offices of 5 staff`, out2 = "The showroom. It has its own network, and its staff can’t open these files.";
        for (let p of ["iso", "nist", "def"]) Object.assign(s.d[p], { date: ago(-190), info: p === "def" ? `Part drawings from the customer
Purchase orders and delivery dates
Inspection reports` : `Customer drawings
Orders and prices
Staff records`, where, who, providers, sites, out: out2 });
        let A = {
          i_context: "yyy",
          i_lead: "yyy",
          i_risk: "yyyy",
          i_plan: "yy",
          i_support: "yyyyy",
          i_operate: "y",
          i_check: "ynp",
          i_improve: "yy",
          i_policy: "yyyy",
          i_intel: "pyy",
          i_assets: "yyyp",
          i_access: "yypy",
          i_supplier: "ynyp",
          i_incident: "yyyy",
          i_continuity: "yp",
          i_legal: "yyyyy",
          i_people: "yyyy",
          i_remote: "yy",
          i_building: "yyyy",
          i_equipment: "yyy",
          i_signin: "yyp",
          i_harden: "yyyy",
          i_data: "yyyp",
          i_monitor: "yn",
          i_network: "yyy",
          i_develop: "xxyy",
          n_oc: "yy",
          n_rm: "yy",
          n_rr: "yy",
          n_po: "yy",
          n_ov: "y",
          n_sc: "yny",
          n_am: "yyy",
          n_ra: "ypy",
          n_im: "y",
          n_aa: "ypyy",
          n_at: "yy",
          n_ds: "yy",
          n_ps: "yyp",
          n_ir: "yy",
          n_cm: "np",
          n_ae: "ny",
          n_ma: "yy",
          n_an: "y",
          n_co: "y",
          n_mi: "y",
          n_rp: "yp",
          n_rc: "y",
          accounts: "yyy",
          access: "yy",
          external: "yp",
          public: "yy",
          users: "yy",
          devices: "yy",
          mfa: "yn",
          media: "yy",
          entrylist: "yy",
          entry: "yyyy",
          boundary: "yny",
          flaws: "yy",
          malware: "yyy"
        };
        for (let [k2, l] of Object.entries(A)) {
          if (!s.c[k2] || s.c[k2].a.length !== l.length) throw new Error(`sample: ${k2} has ${s.c[k2] && s.c[k2].a.length} questions, not ${l.length}`);
          [...l].forEach((a, i) => {
            s.c[k2].a[i] = a === "-" ? "" : a;
          });
        }
        for (let [ks, o, d] of [["i_signin mfa n_aa", P.it, -21], ["i_monitor n_cm n_ae boundary", P.it, -45], ["i_supplier n_sc", P.ops, -60], ["i_check", P.q, -75], ["i_access external i_assets i_data n_ps", P.it, -90], ["i_continuity n_rp", P.ops, -40], ["i_intel n_ra", P.it, -100]]) for (let k2 of ks.split(" "))
          s.c[k2].o = o, s.c[k2].d = ago(d);
        s.c.i_develop.w[0] = s.c.i_develop.w[1] = "We don’t write software. We buy it, and check the supplier.";
        let n = 0, ev = (name, w, days, r, t) => s.ev.push({ id: id(`e${n++}`), r, n: name, w, d: ago(days), fl: [], q: "", t: t.split(" ") });
        ev("Information security policy, version 2.1", "SharePoint, Policies", 80, 12, "i_policy i_lead i_context n_po n_oc n_rr n_ov"), ev("Risk register and treatment plan", "Risks, in this workbench", 30, 6, "i_risk i_plan i_operate n_rm n_ra"), ev("Access review, autumn", "SharePoint, Security evidence", 70, 6, "i_access i_signin n_aa accounts access users mfa"), ev("Asset and device list", "SharePoint, IT", 45, 6, "i_assets n_am devices i_equipment media"), ev("Security training records", "HR folder", 120, 12, "i_support i_people n_at"), ev("Incident response plan and tabletop notes", "SharePoint, Policies", 100, 12, "i_incident n_ma n_an n_co n_mi"), ev("Restore test, server and one laptop", "IT ticket 1184", 55, 6, "i_continuity i_data n_ds n_ir n_rp n_rc"), ev("Update and anti-malware report", "Management console", 20, 3, "i_harden n_ps flaws malware"), ev("Entry list and visitor log", "Front desk", 25, 3, "i_building entrylist entry"), ev("Firewall settings and network diagram", "SharePoint, IT", 90, 12, "i_network boundary external"), ev("Working from home rules, signed", "HR folder", 200, 12, "i_remote"), ev("Supplier list with rankings", "Vendors, in this workbench", 60, 12, "i_supplier n_sc"), ev("Website and social media check", "Marketing folder", 230, 6, "public"), ev("Legal and contract requirements list", "SharePoint, Legal", 140, 12, "i_legal");
        let rk = (k2, l, i, d, o, u, x = {}) => {
          let r = RISK.start(k2);
          Object.assign(r, { l, i, d, o, u: ago(u), t: r.t.filter((t) => s.c[t]), ...x }), s.rk.push(r);
        };
        rk("late", 4, 4, "reduce", P.it, -45, { h: "Logs are kept, but nobody reads them." }), rk("phish", 3, 5, "reduce", P.it, -21, { h: "Second step is on for email, but not for administrator accounts." }), rk("itco", 3, 4, "reduce", P.ops, -60, { h: "Supplier contracts don’t say how fast to tell us about an incident." }), rk("ransom", 3, 5, "reduce", P.it, 40, { done: !0, l2: 2, i2: 4, h: "Offline backup, tested every six months." }), rk("leaver", 3, 3, "reduce", P.hr, 90, { done: !0, l2: 1, i2: 3 }), rk("laptop", 4, 3, "reduce", P.it, 120, { done: !0, l2: 4, i2: 1 }), rk("patch", 3, 4, "reduce", P.it, 60, { done: !0, l2: 2, i2: 3 }), rk("keyperson", 3, 3, "reduce", P.ops, -80), rk("share", 2, 4, "reduce", P.it, -70), rk("walkin", 2, 3, "reduce", P.shop, 100, { done: !0, l2: 1, i2: 3 }), rk("cloud", 2, 3, "accept", P.ops, -200, { ok: P.ceo }), rk("dispose", 2, 4, "reduce", P.it, 150, { done: !0, l2: 1, i2: 4 }), s.ra = { by: P.ceo, on: ago(85), nx: ago(-280) };
        let pol = (name, tpl, o, v2, on, readers, x = {}) => {
          let p = { ...T.pEmpty(), n: name, k: tpl };
          Object.assign(p, { id: id(`p${s.pl.length}`), o, by: P.ceo, on: ago(on), nx: T.plus(ago(on), 12), v: v2, w: "SharePoint, Policies", ...x });
          for (let w of s.pp.slice(0, readers)) p.ack[w] = ago(on - 9);
          TEMPLATES[tpl] && (p.tx = T.pFrom(TEMPLATES[tpl], (t) => t.replace(/\[Senior leader\]/gi, P.ceo).replace(/\[([^\]]+)\]/g, "$1"))), s.pl.push(p);
        };
        pol("Information security policy", "policy", P.ops, "2.1", 80, 7), pol("Incident response plan", "incident", P.it, "1.3", 100, 6), pol("Supplier security procedure", "supplier", P.ops, "1.0", 340, 5);
        let v = (name, what, i, r, d1, on, x) => {
          let y = { ...T.vEmpty(), n: name, s: what, u: P.ops, i, r, d: d1, on, by: d1 ? P.ops : "", ...x };
          for (let q of T.vQuestions(y)) y.a[q[0]] = "y";
          y.c = T.CONTRACT.map((q) => q[0]).filter((q) => q !== "notice" || name !== "Harrowgate IT"), name === "Harrowgate IT" && (Object.assign(y.a, { tell: "n" }), y.t.tell = "“As soon as we can.” They have agreed to 24 hours, but it isn’t signed yet."), d1 && on && T.vDate(y), s.vd.push(y);
        };
        v("Harrowgate IT", "Looks after servers and the firewall", "Can reach every system", { sens: "y", sys: "y", stop: "y", some: "y" }, "cond", ago(60), { cond: "Add a 24-hour incident notice clause to the contract." }), v("Pellworth Cloud", "Backup", "Encrypted copies of all files", { sens: "y", sys: "n", stop: "n", some: "y" }, "ok", ago(130)), v("Tansley Payroll", "Staff pay", "Staff names, pay and bank details", { sens: "y", sys: "n", stop: "n", some: "y" }, "ok", ago(210)), v("Brindlecombe Cleaning", "Cleans the office at night", "None", { sens: "n", sys: "n", stop: "n", some: "n" }, "ok", ago(160));
        let inc = (no2, name, ty, days, st, sv, hit, x, cs, fx) => {
          let at = /* @__PURE__ */ new Date(day2 + "T09:40:00");
          at.setDate(at.getDate() - days);
          let r = INC.empty(INC.stamp(at));
          Object.assign(r, { id: id(`i${no2}`), no: no2, n: name, ty, st, sv, hit, x, cs, fx, ld: P.it, by: P.q, end: st === "done" ? INC.stamp(new Date(+at + 3 * 864e5)) : "" }), s.ic.push(r);
        };
        inc(1, "Fake invoice email opened in accounts", "mail", 64, "done", "medium", ["biz"], "One person typed a password into a fake page. It was changed within the hour.", "No second step on that account.", `Second step turned on for all staff
Bank changes are now confirmed by phone`), inc(2, "Laptop left at a supplier", "lost", 5, "held", "low", ["biz"], "Encrypted laptop, locked. The supplier has it at the front desk.", "", "");
        let k = (name, x, st, p, o, days, key) => s.tk.push({ ...T.kEmpty(), id: id(`k${s.tk.length}`), no: s.tk.length + 1, n: name, x, st, p, o, u: ago(-days), c: ago(25), f: "Sample", ...key ? { k: key } : {} });
        return k("Turn on the second step for administrator accounts", "Six accounts. Start with the firewall and the backup.", "doing", "high", P.it, 21, "mfa:1"), k("Have someone read the firewall and sign-in alerts every week", "Harrowgate IT can do this for a monthly fee. Compare with doing it ourselves.", "todo", "high", P.it, 45, "i_monitor:1"), k("Add an incident notice clause to the Harrowgate contract", "They have agreed. Waiting for the signed copy.", "doing", "high", P.ops, 14, "i_supplier:1"), k("Plan the first internal audit", "It has to be done by someone who didn’t do the work.", "todo", "high", P.q, 75, "i_check:1"), k("Collect the laptop from the supplier", "", "todo", "med", P.it, 2), k("Test a restore of the order system", "Files were tested. The database wasn’t.", "todo", "med", P.ops, 40), k("Send the policy to the two people who haven’t read it", "", "done", "med", P.hr, -12), k("Remove shared logins on the shop floor", "", "done", "high", P.it, -48), F2.clean(JSON.parse(JSON.stringify(s)));
      };
    }
  });

  // ../../../../../tmp/grcw-myLVOX/web/host.js
  var { Buffer: Buffer2 } = require_buffer();
  globalThis.Buffer = Buffer2;
  var F = require_frameworks(), out = require_exporter(), sample = require_sample(), day = () => {
    let d = /* @__PURE__ */ new Date();
    return [d.getFullYear(), d.getMonth() + 1, d.getDate()].map((n) => String(n).padStart(2, "0")).join("-");
  }, ok = async (value) => ({ ok: !0, value }), no = async () => ({ ok: !1, error: "DEMO" });
  var TYPE = { xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document", csv: "text/csv" }, save = (name, ext, make) => {
    try {
      let u = URL.createObjectURL(new Blob([make()], { type: TYPE[ext] })), a = document.createElement("a");
      return a.href = u, a.download = `${name.replace(/[^\p{L}\d ._-]/gu, "")} ${day()}.${ext}`, document.body.append(a), a.click(), a.remove(), setTimeout(() => URL.revokeObjectURL(u), 3e4), ok(!0);
    } catch (e) {
      return console.error(e), Promise.resolve({ ok: !1, error: "FAILED" });
    }
  }, state = (t) => F.clean(JSON.parse(t));
  out.sample(!0);
  var print = () => {
    let h = document.documentElement, was = h.dataset.theme;
    return h.dataset.theme = "light", window.print(), h.dataset.theme = was, ok(!1);
  }, api = {
    where: () => ok({ state: "ready", file: "", v: "1.0" }),
    save: () => ok(),
    saveNow() {
    },
    theme() {
    },
    people: () => ok([]),
    log: () => ok([]),
    dropFiles: () => ok(),
    sample: () => ok({ text: JSON.stringify(sample(day())), role: "admin", name: "", busy: null, mfa: !1 }),
    lock: async () => (location.reload(), new Promise(() => {
    })),
    copy: async (t) => {
      try {
        return await navigator.clipboard.writeText(t), ok();
      } catch {
        return { ok: !1, error: "FAILED" };
      }
    },
    report(kind, text, n) {
      let s = state(text), d = day();
      return /pdf$/.test(kind) ? print() : kind === "riskxlsx" ? save("Sample risk register", "xlsx", () => out.risks(s, d)) : kind === "vendorxlsx" ? save("Sample vendor list", "xlsx", () => out.vendors(s, d)) : kind === "policyxlsx" ? save("Sample policy list", "xlsx", () => out.policies(s, d)) : kind === "taskxlsx" ? save("Sample tasks", "xlsx", () => out.tasks(s, d)) : kind === "ask" && n ? n.fmt === "xlsx" ? save("Sample vendor questionnaire", "xlsx", () => out.askXlsx(s, n.i, d)) : n.fmt === "docx" ? save("Sample vendor questionnaire", "docx", () => out.questionnaire(s, n.i, d)) : no() : no();
    },
    table: (t) => t.how === "csv" ? save(`Sample ${t.name}`, "csv", () => out.listCsv(t)) : save(`Sample ${t.name}`, "xlsx", () => out.list(t, day())),
    template: (id, text, guided) => save(`Sample ${F.ALL.find((t) => t.id === id).title}`, "docx", () => out.docx(id, state(text), day(), guided)),
    incDoc: (id, text) => {
      let s = state(text), r = s.ic.find((x) => x.id === id);
      return save("Sample incident report", "docx", () => out.incident(s, r, day()));
    }
  };
  window.host = new Proxy(api, { get: (o, k) => o[k] || no });
})();
