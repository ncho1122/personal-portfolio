const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const ts = require('typescript');
const Module = require('node:module');
const file = path.join(__dirname, '..', 'lib', 'validation.ts');
const compiled = ts.transpileModule(fs.readFileSync(file, 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 } }).outputText;
const mod = new Module(file, module);
mod.filename = file;
mod.paths = Module._nodeModulePaths(path.dirname(file));
mod._compile(compiled, file);
const { validateContact, validateComment, decodeAvatarDataUrl, LIMITS } = mod.exports;

test('valid contact values normalized and accepted', () => assert.equal(validateContact({name:'Test User',email:'A@Example.com',message:'A sufficiently long message'}).ok, true));
test('contact rejects overlong input instead of silently truncating', () => assert.equal(validateContact({name:'x'.repeat(61),email:'a@b.co',message:'1234567890'}).ok, false));
test('comment treats markup as text and enforces limits', () => { const r=validateComment({name:'Visitor',comment:'<script>alert(1)</script>'}); assert.equal(r.ok,true); assert.match(r.comment, /^<script>/); assert.equal(validateComment({name:'Visitor',comment:'x'.repeat(1001)}).ok,false); });
test('honeypots quietly return honeypot result', () => { assert.equal(validateContact({website:'bot'}).honeypot,true); assert.equal(validateComment({website:'bot'}).honeypot,true); });
test('avatar rejects data payload with spoofed MIME/signature', () => { const r=decodeAvatarDataUrl('data:image/png;base64,SGVsbG8='); assert.equal(r.ok,false); });
test('avatar enforces actual byte ceiling', () => { const huge='data:image/png;base64,'+'A'.repeat(Math.ceil((LIMITS.avatarBytes+1)*4/3)); assert.equal(decodeAvatarDataUrl(huge).ok,false); });
test('valid PNG signature accepted', () => { const bytes=Buffer.from([137,80,78,71,13,10,26,10,0]); const value='data:image/png;base64,'+bytes.toString('base64'); assert.equal(decodeAvatarDataUrl(value).ok,true); });

test('browser origin guard blocks unrelated origin and allows canonical portfolio origin', () => {
  const { isAllowedBrowserOrigin } = mod.exports;
  assert.equal(isAllowedBrowserOrigin(new Request('https://www.nicholas.biz.id/api/contact', {headers:{origin:'https://evil.example'}})), false);
  assert.equal(isAllowedBrowserOrigin(new Request('https://www.nicholas.biz.id/api/contact', {headers:{origin:'https://www.nicholas.biz.id'}})), true);
});
