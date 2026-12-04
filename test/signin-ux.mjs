import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const source=readFileSync('resources/cloud/itonami/app/interaction.js','utf8');
function elements(){const nodes=new Map();return id=>{if(!nodes.has(id))nodes.set(id,{textContent:'',hidden:false,disabled:false,dataset:{},attrs:{},classList:{toggle(k,v){this[k]=v;},remove(k){delete this[k];}},setAttribute(k,v){this.attrs[k]=v;}});return nodes.get(id);};}
const gate=source.slice(source.indexOf('    const renderSigninGate ='),source.indexOf('    const renderIdentity ='));
for(const [supported,resuming,authenticated,hidden] of [[true,false,false,true],[true,true,false,false],[false,false,false,false],[true,false,true,true]]){
 const $=elements();vm.runInNewContext(gate+';renderSigninGate(data);',{$,passkeySupported:()=>supported,hostedPasskeyConfigured:()=>true,nativeSurface:()=>false,data:{'passkey-required?':resuming,'authenticated?':authenticated,'may-act?':authenticated}});
 assert.equal($('#passkey-gate-notice').hidden,hidden);assert.equal($('#passkey-signin').disabled,!supported);
}
const start=source.indexOf("    if (initialParams.get('auth')) {");const callback=source.slice(start,source.indexOf('    // ---- Comment mode',start));
for(const [provider,auth,unlocked] of [['itonami-cloud','error',false],['itonami-cloud','error',true],['itonami-cloud','itonami-cloud',false],['other','error',false]]){
 const $=elements();let replaced='';vm.runInNewContext(callback,{$,initialParams:new URLSearchParams({provider,auth}),appUnlocked:unlocked,URL,location:{href:'https://localhost/?auth=error&provider=itonami-cloud#/signin'},history:{replaceState(a,b,c){replaced=c;}}});
 assert.equal(replaced,'/#/signin');const n=$('#identity-status');
 if(provider==='other')assert.equal(n.textContent,'');else{assert.equal(n.attrs.role,auth==='error'?'alert':'status');assert.equal(n.classList['settings-notice--error'],auth==='error');if(unlocked)assert.equal(n.textContent,'');else assert.ok(n.textContent.length);}
}
const render=source.slice(source.indexOf('    const renderIdentity ='));const route=render.slice(render.indexOf('      if (!identityReady) {'),render.indexOf('      const onboarding ='));
for(const ready of [true,false]){const $=elements();let view='';$('#identity-status').dataset.authResult='error';$('#identity-status').textContent='old error';vm.runInNewContext(route,{$,identityReady:ready,publicViews:new Set(['signin']),requestedView:'signin',currentView:'signin',showView:v=>view=v,bootstrapApp:()=>{},loadChronicle:()=>Promise.resolve()});assert.equal(view,ready?'bots':'signin');if(ready)assert.equal($('#identity-status').textContent,'');}

// Cross-device link binds strictly to the active requesting handoff token (never broadcasts).
{
  const centralStartIdx = source.indexOf('    let activeCentralHandoff = null;');
  const centralEndIdx = source.indexOf('    const renderAuthMethods =', centralStartIdx);
  const linkStartIdx = source.indexOf('    const buildLinkPayload =');
  const linkEndIdx = source.indexOf("    $('#sign-out-current').addEventListener", linkStartIdx);
  assert.ok(centralStartIdx > 0 && centralEndIdx > centralStartIdx, 'activeCentralHandoff / startCentralAuth slice present');
  assert.ok(linkStartIdx > 0 && linkEndIdx > linkStartIdx, 'buildLinkPayload / #itonami-link-apply slice present');

  const handlers = new Map();
  const nodes = new Map();
  const $ = (id) => {
    if (!nodes.has(id)) {
      nodes.set(id, {
        textContent: '', value: '', disabled: false, hidden: false,
        addEventListener(ev, fn) { handlers.set(`${id}:${ev}`, fn); }
      });
    }
    return nodes.get(id);
  };
  const posted = [];
  let releaseHandoffPoll;
  const handoffPollDone = new Promise((resolve) => { releaseHandoffPoll = resolve; });
  const fakeFetch = async (url) => {
    if (url === '/api/auth/itonami/start') {
      return {
        ok: true,
        json: async () => ({
          url: 'https://auth.itonami.cloud/authorize?state=s1',
          'opened-externally?': true,
          handoff: 'handoff-active-A'
        })
      };
    }
    if (url === '/api/auth/itonami/handoff') {
      await handoffPollDone;
      return { ok: true, json: async () => ({ 'ready?': true }) };
    }
    throw new Error(`unexpected fetch: ${url}`);
  };
  const postJSON = async (path, body, auth) => {
    posted.push({ path, body: JSON.parse(JSON.stringify(body)), auth });
    return { ok: true, did: 'did:key:z6MkTestOwner' };
  };
  const ctx = {
    $, fetch: fakeFetch, postJSON,
    nativeSurface: () => true,
    identityState: { 'authenticated?': false },
    identityHeaders: () => ({ 'Content-Type': 'application/json' }),
    loadIdentity: async () => {},
    location: { assign() {} },
    Date, Promise, setTimeout
  };
  vm.runInNewContext(
    source.slice(centralStartIdx, centralEndIdx) + '\n' +
    source.slice(linkStartIdx, linkEndIdx) + '\n' +
    'globalThis.__startCentralAuth = startCentralAuth;',
    ctx
  );

  const linkClick = handlers.get('#itonami-link-apply:click');
  assert.equal(typeof linkClick, 'function', '#itonami-link-apply click handler registered');

  // 1. Browser-direct / no active handoff -> omits handoff key
  $('#itonami-link-code').value = 'code-no-handoff-123456';
  await linkClick({ currentTarget: $('#itonami-link-apply') });
  assert.deepEqual(posted.at(-1), {
    path: '/api/auth/itonami/link',
    body: { code: 'code-no-handoff-123456' },
    auth: false
  });
  assert.equal('handoff' in posted.at(-1).body, false);

  // 2. While startCentralAuth holds an active native handoff -> sends exact requesting handoff token
  const authPromise = ctx.__startCentralAuth({ disabled: false, textContent: 'Sign in' });
  await new Promise((r) => setTimeout(r, 10));
  $('#itonami-link-code').value = 'code-with-handoff-1234';
  await linkClick({ currentTarget: $('#itonami-link-apply') });
  assert.deepEqual(posted.at(-1), {
    path: '/api/auth/itonami/link',
    body: { code: 'code-with-handoff-1234', handoff: 'handoff-active-A' },
    auth: false
  });

  // 3. After startCentralAuth finishes, activeCentralHandoff is cleared -> next link omits handoff
  releaseHandoffPoll();
  await authPromise;
  $('#itonami-link-code').value = 'code-after-finish-1234';
  await linkClick({ currentTarget: $('#itonami-link-apply') });
  assert.deepEqual(posted.at(-1), {
    path: '/api/auth/itonami/link',
    body: { code: 'code-after-finish-1234' },
    auth: false
  });
  assert.equal('handoff' in posted.at(-1).body, false);
}
console.log('Signin UX: normal/recovery/unsupported states, failure semantics, consumed callback, scoped link handoff and verified-session return passed.');
