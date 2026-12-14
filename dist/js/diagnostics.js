/* 助训编辑器本地诊断：括号/引号配对、编译检查、TODO 未填、变量未 return。
   不调用大模型，纯规则计算；运行期错误由 runner.js 通过 postMessage 回传。 */
window.CodeDiag = (function () {
    'use strict';

    var PAIRS = { ')': '(', ']': '[', '}': '{' };
    var KEYWORDS = { 'true': 1, 'false': 1, 'null': 1, 'undefined': 1, 'typeof': 1, 'new': 1, 'in': 1, 'instanceof': 1, 'of': 1, 'void': 1, 'delete': 1, 'this': 1 };
    var GLOBALS = { 'Math': 1, 'JSON': 1, 'Number': 1, 'String': 1, 'Boolean': 1, 'Array': 1, 'Object': 1, 'Date': 1, 'parseInt': 1, 'parseFloat': 1, 'isNaN': 1, 'console': 1, 'Vue': 1, '$event': 1, 'window': 1, 'document': 1 };

    function lineAt(text, index) {
        var line = 1;
        for (var i = 0; i < index && i < text.length; i++) if (text.charCodeAt(i) === 10) line++;
        return line;
    }

    function scriptBlocks(code) {
        var out = [];
        var re = /<script\b([^>]*)>([\s\S]*?)<\/script>/gi;
        var m;
        while ((m = re.exec(code)) !== null) {
            var attrs = m[1] || '';
            if (/\bsrc\s*=/i.test(attrs)) continue;
            if (/type\s*=\s*["']?(text\/plain|text\/template|x-template|module)/i.test(attrs)) continue;
            out.push({ src: m[2], line: lineAt(code, m.index + m[0].indexOf('>') + 1) });
        }
        return out;
    }

    function scanBrackets(src, startLine) {
        var stack = [];
        var i = 0;
        var line = startLine;
        var strLine = startLine;
        var state = 'code';
        while (i < src.length) {
            var ch = src[i];
            var nx = src[i + 1];
            if (state === 'code') {
                if (ch === '\n') { line++; i++; continue; }
                if (ch === '/' && nx === '/') { state = 'lc'; i += 2; continue; }
                if (ch === '/' && nx === '*') { state = 'bc'; i += 2; continue; }
                if (ch === '"' || ch === "'" || ch === '`') { state = ch; strLine = line; i++; continue; }
                if (ch === '(' || ch === '[' || ch === '{') { stack.push({ ch: ch, line: line }); i++; continue; }
                if (ch === ')' || ch === ']' || ch === '}') {
                    var top = stack.pop();
                    if (!top || top.ch !== PAIRS[ch]) {
                        return { line: line, message: '这里的 ' + ch + ' 和前面对不上，括号多了或位置不对' };
                    }
                    i++; continue;
                }
                i++; continue;
            }
            if (state === 'lc') { if (ch === '\n') { state = 'code'; line++; } i++; continue; }
            if (state === 'bc') {
                if (ch === '\n') line++;
                if (ch === '*' && nx === '/') { state = 'code'; i += 2; continue; }
                i++; continue;
            }
            if (ch === '\\') { if (nx === '\n') line++; i += 2; continue; }
            if (ch === '\n') { line++; i++; continue; }
            if (ch === state) { state = 'code'; i++; continue; }
            i++;
        }
        if (stack.length) {
            var open = stack[stack.length - 1];
            return { line: open.line, message: '这里的 ' + open.ch + ' 还没闭合' };
        }
        if (state === 'bc') return { line: line, message: '注释 /* 没有闭合' };
        if (state !== 'code' && state !== 'lc') return { line: strLine, message: '字符串引号没有闭合' };
        return null;
    }

    function friendlyCompileError(e) {
        var msg = String((e && e.message) || '');
        if (/Unexpected end of input|Unterminated/i.test(msg)) return '代码还没写完，有括号或引号没闭合';
        if (/Missing \) after argument list/i.test(msg)) return '函数调用的括号没闭合';
        if (/Invalid or unexpected token/i.test(msg)) return '有非法字符，可能是中文标点或全角符号';
        return '这一行附近有语法错误，检查括号、逗号和引号';
    }

    function matchBrace(code, open) {
        var depth = 0;
        var state = 'code';
        for (var i = open; i < code.length; i++) {
            var ch = code[i];
            var nx = code[i + 1];
            if (state === 'code') {
                if (ch === '/' && nx === '/') { state = 'lc'; i++; continue; }
                if (ch === '/' && nx === '*') { state = 'bc'; i++; continue; }
                if (ch === '"' || ch === "'" || ch === '`') { state = ch; continue; }
                if (ch === '{') depth++;
                else if (ch === '}') { depth--; if (depth === 0) return i; }
                continue;
            }
            if (state === 'lc') { if (ch === '\n') state = 'code'; continue; }
            if (state === 'bc') { if (ch === '*' && nx === '/') { state = 'code'; i++; } continue; }
            if (ch === '\\') { i++; continue; }
            if (ch === state) state = 'code';
        }
        return -1;
    }

    function topKeys(body) {
        var parts = [];
        var start = 0;
        var depth = 0;
        var state = 'code';
        for (var i = 0; i < body.length; i++) {
            var ch = body[i];
            var nx = body[i + 1];
            if (state === 'code') {
                if (ch === '/' && nx === '/') { state = 'lc'; i++; continue; }
                if (ch === '/' && nx === '*') { state = 'bc'; i++; continue; }
                if (ch === '"' || ch === "'" || ch === '`') { state = ch; continue; }
                if (ch === '(' || ch === '[' || ch === '{') depth++;
                else if (ch === ')' || ch === ']' || ch === '}') depth--;
                else if (ch === ',' && depth === 0) { parts.push(body.slice(start, i)); start = i + 1; }
                continue;
            }
            if (state === 'lc') { if (ch === '\n') state = 'code'; continue; }
            if (state === 'bc') { if (ch === '*' && nx === '/') { state = 'code'; i++; } continue; }
            if (ch === '\\') { i++; continue; }
            if (ch === state) state = 'code';
        }
        parts.push(body.slice(start));
        var out = [];
        parts.forEach(function (p) {
            var k = /^([A-Za-z_$][\w$]*)/.exec(p.replace(/^\s+/, ''));
            if (k) out.push(k[1]);
        });
        return out;
    }

    function returnKeys(code) {
        var keys = {};
        var found = 0;
        var idx = code.indexOf('return');
        while (idx !== -1) {
            var m = /^return\s*\{/.exec(code.slice(idx));
            if (m) {
                var open = idx + m[0].length - 1;
                var close = matchBrace(code, open);
                if (close > open) {
                    topKeys(code.slice(open + 1, close)).forEach(function (k) { keys[k] = 1; });
                    found++;
                }
            }
            idx = code.indexOf('return', idx + 6);
        }
        return found ? keys : null;
    }

    function declaredNames(code) {
        var set = {};
        var re = /\b(?:const|let|var|function)\s+([A-Za-z_$][\w$]*)/g;
        var m;
        while ((m = re.exec(code)) !== null) set[m[1]] = 1;
        return set;
    }

    function loopLocals(code) {
        var set = {};
        var re = /v-for\s*=\s*["']\s*\(?([^)"']+)\)?\s+(?:in|of)\s+/g;
        var m;
        while ((m = re.exec(code)) !== null) {
            String(m[1]).split(',').forEach(function (n) {
                var t = n.replace(/^\s+|\s+$/g, '');
                if (/^[A-Za-z_$][\w$]*$/.test(t)) set[t] = 1;
            });
        }
        return set;
    }

    function rootsOf(code, re) {
        var out = [];
        var m;
        while ((m = re.exec(code)) !== null) {
            var expr = m[1];
            if (/TODO_[A-Z]/.test(expr)) continue;
            var rr = /(^|[^\w$.])([A-Za-z_$][\w$]*)/g;
            var mm;
            while ((mm = rr.exec(expr)) !== null) {
                out.push({ name: mm[2], line: lineAt(code, m.index) });
            }
        }
        return out;
    }

    function emptyTodos(code) {
        var out = [];
        var seen = {};
        var m;
        function add(key, index) {
            if (seen[key]) return;
            seen[key] = 1;
            out.push({ kind: 'todo', line: lineAt(code, index), message: 'TODO_' + key + ' 这一处还没填' });
        }
        var re1 = /\/\/\s*TODO_([A-Z])[^\n]*\n([\s\S]*?)\/\/\s*TODO_\1_END/g;
        while ((m = re1.exec(code)) !== null) if (!m[2].replace(/\s+/g, '')) add(m[1], m.index);
        var re2 = /<!--\s*TODO_([A-Z])(?:\s*_START)?[\s\S]*?-->([\s\S]*?)<!--\s*TODO_\1_END\s*-->/g;
        while ((m = re2.exec(code)) !== null) if (!m[2].replace(/\s+/g, '')) add(m[1], m.index);
        var re3 = /\{\{\s*TODO_([A-Z])\s*\}\}/g;
        while ((m = re3.exec(code)) !== null) add(m[1], m.index);
        return out;
    }

    function analyze(code) {
        var text = String(code || '');
        if (!text.replace(/\s+/g, '')) return [];
        var items = [];

        scriptBlocks(text).forEach(function (blk) {
            var err = scanBrackets(blk.src, blk.line);
            if (err) {
                items.push({ kind: 'syntax', line: err.line, message: err.message });
                return;
            }
            try {
                new Function(blk.src);
            } catch (e) {
                items.push({ kind: 'syntax', line: blk.line, message: friendlyCompileError(e) });
            }
        });

        var returned = returnKeys(text);
        if (returned) {
            var declared = declaredNames(text);
            var locals = loopLocals(text);
            var seen = {};
            var roots = rootsOf(text, /\{\{([\s\S]*?)\}\}/g)
                .concat(rootsOf(text, /\s(?:v-model|v-if|v-show|v-else-if|v-bind:[A-Za-z-]+|:[A-Za-z-]+)\s*=\s*"([^"]*)"/g));
            roots.forEach(function (r) {
                if (seen[r.name] || !declared[r.name] || returned[r.name] || locals[r.name]) return;
                if (KEYWORDS[r.name] || GLOBALS[r.name]) return;
                seen[r.name] = 1;
                items.push({ kind: 'binding', line: r.line, message: '「' + r.name + '」写了但没 return，模板里拿不到' });
            });
        }

        items = items.concat(emptyTodos(text));

        var uniq = {};
        var out = [];
        items.sort(function (a, b) { return (a.line || 0) - (b.line || 0); });
        items.forEach(function (it) {
            var k = it.kind + '|' + it.message;
            if (uniq[k]) return;
            uniq[k] = 1;
            out.push(it);
        });
        return out.slice(0, 5);
    }

    return { analyze: analyze };
})();
