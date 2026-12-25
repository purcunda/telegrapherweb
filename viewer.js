// Live 3D speaker, drawn in the browser with WebGL. Shapes come from the cabinet data in app.js.
const VERT = 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
const FRAG = `precision highp float;
uniform vec2 res;uniform vec3 ro,cx,cy,cz,col,hb,sand;uniform vec4 D[4],S[2],P,L;uniform float nd,rad,foot,carbon,gloss,pix,cone,lift;uniform sampler2D logo,rear;
float gr,gR,gt,gs;vec2 gq;
float sb(vec3 p,vec3 b,float r){vec3 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.)-r;}
float prof(float r,float t){
 if(t<.5){if(r>.84)return .04;if(r>.65)return .02+.085*sqrt(max(0.,1.-pow((r-.745)/.095,2.)));if(r>.26)return -.26+.26*smoothstep(.12,.72,r);return -.33+.62*sqrt(max(0.,.125-r*r));}
 if(r>.55)return .055;if(r>.31)return .055-.11*smoothstep(.55,.31,r);return -.035+sqrt(max(0.,.0961-r*r))*.75;}
vec2 mn(vec2 a,vec2 b){return a.x<b.x?a:b;}
void drv(vec2 q,float z,float R,float t,float s,inout float c,inout float d){float r=length(q);c=max(c,-max(r-R*.96,-z-.42*R));
 float k=max(max(z-prof(r/R,t)*R,-.6*R-z),r-R)*.62;if(k<d){d=k;gr=r/R;gR=R;gt=t;gq=q;gs=s;}}
vec2 map(vec3 p){
 float c=sb(p,hb,rad),d=1e3;gs=-1.;
 if(p.z>hb.z-.9)for(int i=0;i<4;i++){if(float(i)>=nd)break;vec4 v=D[i];drv(p.xy-v.xy,p.z-hb.z,abs(v.z),v.z<0.?1.:0.,0.,c,d);}
 for(int i=0;i<2;i++){vec4 v=S[i];if(v.z<=0.)continue;float s=i==0?1.:-1.,x=p.x*s-hb.x;if(x<-.9)continue;vec2 q=vec2(p.z-v.x,p.y-v.y);q.y=sign(q.y)*max(abs(q.y)-v.w,0.);drv(q,x,v.z,0.,1.+step(.01,v.w),c,d);}
 vec2 m=mn(vec2(c,1.),vec2(d,3.));
 if(P.z>0.)m=mn(m,vec2(sb(p-vec3(P.xy,-hb.z),vec3(P.zw,.05),.02),5.));
 float y=p.y+hb.y;
 if(foot>.5&&foot<1.5)m=mn(m,vec2(length(vec3(abs(p.x)-hb.x*.66,y+.12,abs(p.z)-hb.z*.66))-.27,2.));
 else if(foot<2.5&&foot>1.5)m=mn(m,vec2(sb(vec3(p.x,y+.16,p.z),vec3(hb.x*.86,.18,hb.z*.86),.02),2.));
 else if(foot>2.5){m=mn(m,vec2(sb(vec3(p.x,y+.14,p.z),vec3(hb.x*1.02,.1,hb.z*1.02),.05),2.));vec2 q=vec2(length(vec2(abs(p.x)-hb.x*.85,abs(p.z)-hb.z*.85))-.26,abs(y+.6)-.34);m=mn(m,vec2(length(max(q,0.))+min(max(q.x,q.y),0.)-.06,2.));}
 return m;}
vec3 nrm(vec3 p){vec2 e=vec2(1.,-1.)*.002;return normalize(e.xyy*map(p+e.xyy).x+e.yyx*map(p+e.yyx).x+e.yxy*map(p+e.yxy).x+e.xxx*map(p+e.xxx).x);}
float box(vec3 d,vec3 c,vec3 u,vec3 v,vec2 s){vec3 n=cross(u,v);float t=dot(c,n)/dot(d,n);if(t<0.)return 0.;vec3 h=d*t-c;vec2 a=abs(vec2(dot(h,u),dot(h,v)));return smoothstep(s.x+.6,s.x-.6,a.x)*smoothstep(s.y+.6,s.y-.6,a.y);}
vec3 env(vec3 d){return mix(sand*.32,vec3(.3),smoothstep(-.3,.5,d.y))+vec3(1.5)*box(d,vec3(-1.,7.,2.),vec3(1.,0.,0.),vec3(0.,0.,1.),vec2(3.2,2.2))+vec3(1.1)*box(d,vec3(-7.,2.,1.5),vec3(0.,0.,1.),vec3(0.,1.,0.),vec2(1.3,3.4))+vec3(.7)*box(d,vec3(7.,2.4,2.),vec3(0.,0.,1.),vec3(0.,1.,0.),vec2(.8,3.4));}
float ao(vec3 p,vec3 n){float s=0.,w=1.;for(int i=1;i<5;i++){float h=.08*float(i);s+=(h-map(p+n*h).x)*w;w*=.7;}return clamp(1.-1.7*s,0.,1.);}
vec3 shade(vec3 p,vec3 rd){
 vec3 n=nrm(p);float o=ao(p,n);float id=map(p).y;vec3 b=vec3(.012);float g=.28,f0=.04;
 if(id<1.5){b=col;g=.22;vec3 an=abs(n);
  if(carbon>.5){vec2 u=(an.z>.6?p.xy:an.x>.6?p.zy:p.xz)*22.;vec2 c=floor(u),f=fract(u)-.5;float w=step(2.,mod(c.x+c.y,4.)),h=w>.5?f.x:f.y;b=vec3(.011)+.016*w*(1.-abs(h));g=mix(.35,.5,gloss);f0=mix(.04,.055,gloss);if(gloss<.5&&max(an.z,an.x)>.94){vec2 k=(w>.5?vec2(h,0.):vec2(0.,h))*.14;if(an.z>.94)n.xy+=k;else n.zy+=k;n=normalize(n);}
   if(an.x>.9){vec2 l=vec2(.5-p.y/2.,.5-p.z*sign(p.x)/.183);if(l.x>0.&&l.x<1.&&l.y>0.&&l.y<1.)b=mix(b,vec3(.16),texture2D(logo,l).a);}}
  if(L.z>0.&&n.z>.9){vec2 l=(p.xy-L.xy)/L.zw;if(l.x>0.&&l.x<1.&&l.y>0.&&l.y<1.)b=mix(b,(carbon>.5||dot(col,vec3(.33))<.12)?vec3(.75):vec3(.015),texture2D(logo,l).a);}}
 else if(id>2.5&&id<3.5){b=vec3(.014);g=.4;
  if(gs<1.5){float R=gt>.5?.8:.92,N=gt>.5?6.:gR>1.?8.:6.,A=6.28318/N,sa=(fract(atan(gq.y,gq.x)/A+.25)-.5)*A,sd=length(vec2(gr-R,sa*R))*gR;if(gr>.6){b=mix(b,vec3(.07),smoothstep(.042,.03,sd));b=mix(b,vec3(.004),smoothstep(.017,.012,sd));}}
  if(gt<.5&&gr<.65){b=vec3(.013);g=mix(.16,.75,cone*step(gs,.5)*step(.7,gR));}if(gt>.5&&gr<.31){b=vec3(.03);g=.8;}}
 else if(id>4.5){g=.3;if(n.z<-.8){vec2 l=vec2(.5-(p.x-P.x)/(2.*P.z),.5+(p.y-P.y)/(2.*P.w));b+=texture2D(rear,l).rgb*.7;}}
 float key=max(dot(n,normalize(vec3(-.35,.85,.55))),0.),sd=max(dot(n,normalize(vec3(-.95,.25,.45))),0.),fr=max(dot(n,normalize(vec3(.35,.25,.9))),0.),rm=max(dot(n,normalize(vec3(.9,.35,-.3))),0.);
 vec3 c=b*o*(.52*key+.2*sd+.3*fr+.2*rm+.2);float F=f0+(.5-f0)*pow(1.-max(dot(n,-rd),0.),5.);
 c=(c+env(reflect(rd,n))*F*g*(.3+.7*o)*1.7)*1.45;c=c*(2.51*c+.03)/(c*(2.43*c+.59)+.14);return pow(clamp(c,0.,1.),vec3(.4545));}
void main(){
 vec2 uv=(gl_FragCoord.xy*2.-res)/res.y;uv.y-=lift;vec3 rd=normalize(cx*uv.x+cy*uv.y+cz*2.7);
 float fl=-hb.y-(foot<.5?0.:foot<1.5?.39:foot<2.5?.34:1.);vec3 c=pow(sand,vec3(.4545));
 if(rd.y<0.){vec3 p=ro+rd*(fl-ro.y)/rd.y;vec2 e=max(abs(p.xz)-hb.xz*.72,0.);float d=length(e)/(.35+.32*hb.y);vec2 w=1.-abs(gl_FragCoord.xy*2./res-1.);c*=1.-(.5*exp(-d*d*1.6)+.12*exp(-d*.8))*smoothstep(0.,.3,min(w.x,w.y));}
 vec3 s=vec3(hb.x+.12,hb.y+1.1,hb.z+.12),m=1./rd,n=m*ro,k=abs(m)*s,t1=-n-k,t2=-n+k;float a=max(max(t1.x,t1.y),t1.z),b=min(min(t2.x,t2.y),t2.z);
 if(a<b){float t=a,mr=1e3,mt=a;bool hit=false;for(int i=0;i<100;i++){float h=map(ro+rd*t).x;if(h<.0006*t){hit=true;break;}if(h/t<mr){mr=h/t;mt=t;}t+=h*.93;if(t>b)break;}
  if(hit)c=shade(ro+rd*t,rd);else if(mr<pix)c=mix(shade(ro+rd*mt,rd),c,mr/pix);}
 gl_FragColor=vec4(c,1.);}`;

// Draws the rear panel: logo, model line, crossover curve, connectors and vents.
function rearPanel(m, logo) {
  const [, , w, h] = m.v.plate, W = 768, H = Math.round(W * (h * m.h) / (w * m.w)), c = Object.assign(document.createElement('canvas'), { width: W, height: H }), g = c.getContext('2d');
  g.fillStyle = '#101113'; g.fillRect(0, 0, W, H); g.fillStyle = '#000';
  for (const y of [22, 38, H - 40, H - 24]) for (let x = 60; x < W - 50; x += 18) { g.beginPath(); g.arc(x + (y % 4 ? 0 : 8), y, 5, 0, 7); g.fill(); }
  const k = Math.min(1, H / 620), lw = W * 0.6, top = H * 0.36;
  g.filter = 'invert(1)'; g.drawImage(logo, (W - lw) / 2, top - lw / 11, lw, lw / 11); g.filter = 'none';
  g.fillStyle = g.strokeStyle = '#e8e8e6'; g.textAlign = 'center'; g.font = `600 ${22 * k + 4}px "Inter Tight", Arial, sans-serif`;
  g.fillText(m.v.line + ' - ' + m.name.toUpperCase(), W / 2, top + 36 * k + 4);
  g.lineWidth = 4; const n = m.v.cross, y = top + 90 * k, dy = 70 * k, x0 = W * 0.26, step = W * 0.48 / (n + 1);
  g.beginPath(); g.moveTo(x0, y); g.lineTo(x0 + W * 0.48, y); g.stroke();
  for (let i = 1; i <= n; i++) { const x = x0 + step * i; g.beginPath(); g.moveTo(x - dy * 0.4, y); g.lineTo(x + dy * 0.6, y + dy); g.moveTo(x + dy * 0.4, y); g.lineTo(x - dy * 0.6, y + dy); g.stroke(); }
  g.fillText('HANDMADE IN ISTANBUL', W / 2, y + dy + 46 * k);
  const ring = (x, y, r) => { g.lineWidth = 5; g.strokeStyle = '#6d7074'; g.fillStyle = '#030303'; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); g.stroke(); };
  ring(W * 0.17, H * 0.17, 27); ring(W * 0.29, H * 0.17, 14); g.strokeRect(W * 0.1, H * 0.8, 58, 58 * k + 8); g.fillRect(W * 0.1, H * 0.8, 58, 58 * k + 8);
  g.fillStyle = '#5b5e62'; for (const [x, y] of [[14, 14], [W - 14, 14], [14, H - 14], [W - 14, H - 14], [W / 2, 14], [W / 2, H - 14]]) { g.beginPath(); g.arc(x, y, 6, 0, 7); g.fill(); }
  return c;
}

// Returns { show(model, colorHex, finish) } or null when WebGL is not available.
function createViewer(cv, sandHex, onReady) {
  const gl = cv.getContext('webgl', { antialias: false, powerPreference: 'high-performance' });
  if (!gl) return null;
  const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); return o; };
  const pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, VERT)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FRAG)); gl.linkProgram(pr);
  if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) { console.warn('3D view is off:', gl.getAttachedShaders(pr).map((o) => gl.getShaderInfoLog(o)).join(' ')); return null; }
  gl.useProgram(pr); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const at = gl.getAttribLocation(pr, 'a'); gl.enableVertexAttribArray(at); gl.vertexAttribPointer(at, 2, gl.FLOAT, false, 0, 0);
  const U = new Proxy({}, { get: (o, n) => (n in o ? o[n] : (o[n] = gl.getUniformLocation(pr, n))) });
  const tex = [gl.createTexture(), gl.createTexture()];
  const load = (i, src) => {
    gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, tex[i]); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    if (src) { const p = Object.assign(document.createElement('canvas'), { width: 1024, height: i ? 1024 : 128 }); p.getContext('2d').drawImage(src, 0, 0, p.width, p.height); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, p); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); }
    else gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(4));
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  };
  load(0); load(1); gl.uniform1i(U.logo, 0); gl.uniform1i(U.rear, 1);
  const logo = new Image(); let logoOk = false;
  logo.onload = () => { logoOk = true; load(0, logo); if (s.m) load(1, s.m.v.plate ? rearPanel(s.m, logo) : null); wake(); }; logo.src = 'assets/img/logo-dark.svg';

  const lin = (h) => [1, 3, 5].map((i) => (parseInt(h.slice(i, i + 2), 16) / 255) ** 2.2);
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const s = { m: null, col: null, to: null, yaw: 0, turn: 0, base: -0.5, t: 0, q: 1, slow: 0, n: 0, last: 0, raf: 0, seen: false, drag: null, v: 0, ready: false };
  gl.uniform3fv(U.sand, lin(sandHex));

  function setModel(m) {
    const hb = [m.w / 20, m.h / 20, m.v.depth / 20], X = (x) => x / 10 - hb[0], Y = (y) => hb[1] - y / 10;
    gl.uniform3fv(U.hb, hb); gl.uniform1f(U.rad, m.v.round / 10); gl.uniform1f(U.nd, m.d.length); gl.uniform1f(U.cone, m.v.shiny ? 1 : 0);
    const D = new Float32Array(16); m.d.forEach(([x, y, r, tw], i) => D.set([X(x), Y(y), r / 10 * (tw ? -1 : 1), 0], i * 4)); gl.uniform4fv(U.D, D);
    const S = new Float32Array(8); (m.v.side || []).forEach(([right, y, r, half]) => S.set([0, Y(y), r / 10, (half || 0) / 10], right ? 0 : 4)); gl.uniform4fv(U.S, S);
    const p = m.v.plate; gl.uniform4fv(U.P, p ? [hb[0] - (p[0] + p[2] / 2) * hb[0] * 2, hb[1] - (p[1] + p[3] / 2) * hb[1] * 2, p[2] * hb[0], p[3] * hb[1]] : [0, 0, 0, 0]);
    const l = m.v.logo; gl.uniform4fv(U.L, l ? [X(l[0]), Y(l[1]), l[2] / 10, l[2] / 110] : [0, 0, 0, 0]);
    s.foot = { ball: 1, base: 2, wheels: 3 }[m.v.feet]; gl.uniform1f(U.foot, s.foot); s.hb = hb; s.base = m.v.side && !m.v.side[0][0] ? -0.6 : m.v.side ? 0.6 : -0.5;
    if (logoOk) load(1, p ? rearPanel(m, logo) : null);
  }
  function draw(dt) {
    const w = cv.clientWidth, h = cv.clientHeight; if (!w || !h || !s.m) return;
    const still = calm.matches, k = still ? 1 : 1 - Math.exp(-dt * 6); s.t += dt;
    s.col = s.col ? s.col.map((v, i) => v + (s.to[i] - v) * k) : s.to;
    s.turn += (0 - s.turn) * (still ? 1 : 1 - Math.exp(-dt * 2.6));
    if (!s.drag) { s.yaw += s.v * dt; s.v *= Math.exp(-dt * 2.5); }
    const y = s.base + s.yaw + s.turn + (still || s.drag ? 0 : Math.sin(s.t * 0.45) * 0.28), pi = 0.16;
    const ratio = Math.min(devicePixelRatio || 1, 2) * Math.min(1, Math.sqrt(9e5 / (w * h * Math.min(devicePixelRatio || 1, 2) ** 2))) * s.q;
    const W = Math.round(w * ratio), H = Math.round(h * ratio); if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; gl.viewport(0, 0, W, H); }
    const foot = s.foot === 3 ? 1 : 0.4, R = Math.hypot(s.hb[0], s.hb[2]), d = 2.7 * Math.max((s.hb[1] + foot / 2) / 0.76, R / (0.97 * w / h)) + R * 0.9;
    const S = Math.sin(y), C = Math.cos(y), sp = Math.sin(pi), cp = Math.cos(pi), cz = [-S * cp, -sp, -C * cp], cx = [C, 0, -S], cy = [-S * sp, cp, -C * sp];
    gl.uniform2f(U.res, W, H); gl.uniform3f(U.ro, S * cp * d, sp * d, C * cp * d); gl.uniform3fv(U.cx, cx); gl.uniform3fv(U.cy, cy); gl.uniform3fv(U.cz, cz); gl.uniform3fv(U.col, s.col);
    gl.uniform1f(U.pix, 1.3 / (H * 1.35)); gl.uniform1f(U.lift, foot * 0.5 * 2.7 / d);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    if (!s.ready) { s.ready = true; onReady(); }
  }
  function loop(ts) {
    s.raf = 0; const gap = ts - (s.last || ts - 33);
    if (gap >= 30 || calm.matches) { s.last = ts; draw(Math.min(gap / 1000, 0.1)); if (++s.n > 10) { if (gap > 58) { if (++s.slow > 6 && s.q > 0.35) { s.q *= 0.75; s.slow = 0; } } else s.slow = Math.max(0, s.slow - 1); } }
    if (s.seen && !calm.matches && !document.hidden) s.raf = requestAnimationFrame(loop);
  }
  function wake() { if (!s.raf && s.seen) { s.last = 0; s.raf = requestAnimationFrame(loop); } }
  new IntersectionObserver((e) => { s.seen = e[e.length - 1].isIntersecting; wake(); }).observe(cv);
  new ResizeObserver(wake).observe(cv); document.addEventListener('visibilitychange', wake); calm.addEventListener('change', wake);
  cv.addEventListener('webglcontextlost', () => { s.seen = false; cv.hidden = true; });
  cv.addEventListener('pointerdown', (e) => { s.drag = { x: e.clientX, t: e.timeStamp }; s.v = 0; cv.setPointerCapture(e.pointerId); });
  cv.addEventListener('pointermove', (e) => { if (!s.drag) return; const a = (s.drag.x - e.clientX) * 0.009; s.yaw += a; s.v = a / Math.max((e.timeStamp - s.drag.t) / 1000, 0.008); s.v = Math.max(-6, Math.min(6, s.v)); s.drag = { x: e.clientX, t: e.timeStamp }; wake(); });
  for (const n of ['pointerup', 'pointercancel']) cv.addEventListener(n, (e) => { if (s.drag && e.timeStamp - s.drag.t > 80) s.v = 0; s.drag = null; wake(); });
  cv.addEventListener('keydown', (e) => { const a = { ArrowLeft: 0.3, ArrowRight: -0.3 }[e.key]; if (a) { s.yaw += a; e.preventDefault(); wake(); } });
  return {
    show(m, hex, finish) {
      if (m !== s.m) { s.m = m; setModel(m); s.yaw = 0; s.v = 0; s.turn = calm.matches ? 0 : -Math.PI * 1.6; s.col = null; }
      s.to = lin(hex); gl.uniform1f(U.carbon, finish ? 1 : 0); gl.uniform1f(U.gloss, finish === 'Gloss' ? 1 : 0); wake();
    }
  };
}
