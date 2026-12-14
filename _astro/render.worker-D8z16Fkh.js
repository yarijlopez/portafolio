(function(){let e=[[7,.26,1.04,-.43,-.005,.06,.57],[6,.19,.86,-.37,.14,.48,.7],[5,.13,.64,-.25,.27,.12,.9],[5,.09,.465,-.16,.38,.83,.94],[4,.04,.305,.015,.47,.36,1.1],[3,.012,.177,.2,.51,1.07,1.35],[2,.002,.081,.34,.56,.29,1.55]],t=Math.PI*2;function n(n,r){let[i,a,o,s,c,l,u]=e[n],d=(r+1)*2.39996+n*1.64,f=o**.78,p=l+t*r/i+.065*Math.sin(d*1.4),m=1+.058*Math.sin(d*1.91);function h(e){let t=Math.abs(e)**2.65;return{s:e,shoulder:t,reach:o*m*(1-.34*t+.055*e),hinge:.61+.12*e+.028*Math.sin(d),wave:.066*Math.sin(e*4.2+d),fold:.095*Math.sin(3.15*e+d*.3)+.038*Math.sin(8.3*e+d)+.14*e-.1*(1-e*e),lipWave:.075*Math.sin(4.5*e+d)}}function g(e){let t=Math.sin(e*Math.PI*.53),n=.12*Math.max(0,(e-.8)/.2)**1.65,r=e*(.36+.07*Math.sin(d))+e*e*.18;return{h:e,angle:p+r,spreadAt:u*(.32+.68*t**.8)*(1-n),curlAngle:.035*Math.sin(4*e+d),rise:e**1.45,arc:Math.sin(e*Math.PI),height:s+(c-s)*Math.sin(e*Math.PI*.55),roll:.105*e**7,tilt:.038*Math.cos(3.3*d)*e}}function _(e,t,n){let{s:r,shoulder:i,reach:o,hinge:s,wave:c,fold:l,lipWave:u}=e,{h:d,spreadAt:p,curlAngle:m,arc:h,rise:g,height:_,roll:v,tilt:y}=t,b=t.angle+r*p+.17*r*r*d+m*r,x=Math.max(0,(d-s)/(1-s)),S=Math.sin(Math.PI*x)**2,C=a+(o-a)*g+f*(c*d*d*d+.061*r*h+(.073+.04*r)*S);n[0]=C*Math.cos(b),n[1]=C*Math.sin(b),n[2]=_+f*(.15*h+.29*i*d+l*d*d-v*(1-.7*r*r)+(.13+.05*r)*S+u*d*d+y)}return{side:h,growth:g,sample:_}}function r(t){let r=e.map(([e],n)=>{let r=Math.max(.52,1-n*.1);return{count:e,width:Math.round((t?35:57)*r),height:Math.round((t?30:46)*r)}}),i=r.reduce((e,{count:t,width:n,height:r})=>e+t*(n+1)*(r+1),0),a=r.reduce((e,{count:t,width:n,height:r})=>e+t*n*r*6,0),o=new Float32Array(i*10),s=new Uint32Array(a),c=0,l=0,u=/* @__PURE__ */ new Float64Array(3),d=/* @__PURE__ */ new Float64Array(3),f=/* @__PURE__ */ new Float64Array(3);for(let[e,{count:t,width:i,height:a}]of r.entries())for(let r=0;r<t;r++){let t=n(e,r),p=Array.from({length:i+1},(e,n)=>{let r=n/i,a=r*2-1,o=n===i?-.001:.001;return{u:r,ds:o,side:t.side(a),next:t.side(a+o)}});for(let n=0;n<=a;n++){let m=n/a,h=n===a?-.001:.001,g=t.growth(m),_=t.growth(m+h);for(let v=0;v<=i;v++){let{u:y,ds:b,side:x,next:S}=p[v];t.sample(x,g,u),t.sample(S,g,d),t.sample(x,_,f);let C=(d[0]-u[0])/b,w=(d[1]-u[1])/b,T=(d[2]-u[2])/b,E=(f[0]-u[0])/h,D=(f[1]-u[1])/h,O=(f[2]-u[2])/h,k=w*O-T*D,A=T*E-C*O,j=C*D-w*E,M=Math.hypot(k,A,j)||1,N=c*10;if(o[N]=u[0],o[N+1]=u[1],o[N+2]=u[2],o[N+3]=k/M,o[N+4]=A/M,o[N+5]=j/M,o[N+6]=y,o[N+7]=m,o[N+8]=r+e*8,o[N+9]=e/6,v<i&&n<a){let e=c+i+1;s[l++]=c,s[l++]=e,s[l++]=c+1,s[l++]=c+1,s[l++]=e,s[l++]=e+1}c++}}}return{vertices:o,indices:s}}function i(t,r=Math.random,i=0,a=t){let o=new Float32Array((a-i)*8),s=e.flatMap(([e],t)=>Array.from({length:e},(e,r)=>({weight:Math.max(.52,1-t*.1)**2,surface:n(t,r)}))),c=s.reduce((e,{weight:t})=>e+t,0),l=0,u=s.map(({weight:e},n)=>(l+=e,n===s.length-1?t:Math.round(t*l/c))),d=/* @__PURE__ */ new Float64Array(3),f=/* @__PURE__ */ new Float64Array(3),p=/* @__PURE__ */ new Float64Array(3),m=0,h=i;for(let[e,{surface:t}]of s.entries()){let n=Math.min(a,u[e]);for(;h<n;h++){let e=r(),n=r()**.55,i=r()*2-1,a=0;e<.14?(n=1-.014*r(),a=1):e<.2?(i=(i<0?-1:1)*(1-.012*r()),a=1):e<.66?(i=(Math.floor(r()*26)+.5)/26*2-1,a=.5):e<.76&&(n=(Math.floor(r()*9)+1)/10,a=.5);let s=i>0?-.001:.001,c=n>.5?-.001:.001,l=t.side(i),u=t.growth(n);t.sample(l,u,d),t.sample(t.side(i+s),u,f),t.sample(l,t.growth(n+c),p);let h=(f[0]-d[0])/s,g=(f[1]-d[1])/s,_=(f[2]-d[2])/s,v=(p[0]-d[0])/c,y=(p[1]-d[1])/c,b=(p[2]-d[2])/c,x=g*b-_*y,S=_*v-h*b,C=h*y-g*v,w=-(Math.hypot(x,S,C)||1);o[m]=d[0],o[m+1]=d[1],o[m+2]=d[2],o[m+3]=x/w,o[m+4]=S/w,o[m+5]=C/w,o[m+6]=n,o[m+7]=a,m+=8}}return o}let a={width:3,height:2},o=[[-1.6,1.6],[-1.1,1.1],[-2.2,1]];function s(e,t,n){let r=n/4*t,i=new Float32Array(r*3),a=new Uint8Array(r*3),s=new Int8Array(r*3),c=0;for(let t=0;t<r;t++){let n=t*4,l=(r+t)*4,u=(2*r+t)*4,d=(3*r+t)*4,f=e[l]*256+e[n],p=e[l+1]*256+e[n+1],m=e[l+2]*256+e[n+2];if(f===65535&&p===65535&&m===65535)continue;let h=[f,p,m];for(let t=0;t<3;t++){let[n,r]=o[t];i[c*3+t]=n+h[t]/65534*(r-n),a[c*3+t]=e[u+t],s[c*3+t]=Math.max(-127,Math.min(127,e[d+t]-128))}c++}return{count:c,positions:i,tones:a,normals:s}}function c(e,t,n){let r=t/2,i=i=>{let a=new Float32Array(r*n),o=new Float32Array(r*n);for(let s=0;s<n;s++)for(let n=0;n<r;n++){let c=(s*t+i+n)*4;a[s*r+n]=(e[c]*256+e[c+1])/65535*2-1,o[s*r+n]=e[c+2]/255}return{depth:a,cover:o}};return{width:r,height:n,front:i(0),back:i(r)}}function l(e,t,n,r,i){let a=new Float32Array(r*i);for(let o=0;o<i;o++){let s=Math.min(Math.max((o+.5)/i*n-.5,0),n-1),c=Math.floor(s),l=Math.min(c+1,n-1),u=s-c;for(let n=0;n<r;n++){let i=Math.min(Math.max((n+.5)/r*t-.5,0),t-1),s=Math.floor(i),d=Math.min(s+1,t-1),f=i-s,p=e[c*t+s]*(1-f)+e[c*t+d]*f,m=e[l*t+s]*(1-f)+e[l*t+d]*f;a[o*r+n]=p*(1-u)+m*u}}return a}let u=(e,t,n)=>{let r=Math.min(Math.max((n-e)/(t-e),0),1);return r*r*(3-2*r)};function d(e,t,n=!1){return u(0,n?.03:.1,e)*u(0,.07,t)*u(0,.14,1-t)}function f(e,t=Math.random){let{columns:n,rows:r,color:i,backColor:o,front:s,back:c,surround:l}=e,u=!!l,f=u?3:20,p=n*r,m=a.width/n,h=a.height/r,g=new Float32Array(p),_=new Uint8Array(p),v=0;for(let e=0;e<r;e++){let t=(e+.5)/r;for(let r=0;r<n;r++){let i=e*n+r;if(s.cover[i]<.5)continue;let a=d((r+.5)/n,t,u);a<.04||(g[i]=a,v++,!u&&c.cover[i]>=.5&&(_[i]=1,v++))}}let y=(e,t)=>Math.floor(+Math.abs(e-t)/(m*2)),b=(e,t)=>{if(g[e]===0||g[t]===0)return 0;let n=y(s.depth[e],s.depth[t]);return n>f?0:n},x=(e,t)=>{if(!_[e]||!_[t])return 0;let n=y(c.depth[e],c.depth[t]);return n>f?0:n},S=(e,t)=>e>0&&s.cover[t*n+e-1]<.5||e+1<n&&s.cover[t*n+e+1]<.5||t>0&&s.cover[(t-1)*n+e]<.5||t+1<r&&s.cover[(t+1)*n+e]<.5,C=(e,t)=>{let r=t*n+e;if(!_[r]||!S(e,t))return 0;let i=y(s.depth[r],c.depth[r]);return i>40?0:i};for(let e=0;e<r;e++)for(let t=0;t<n;t++){let i=e*n+t;g[i]!==0&&(t+1<n&&(v+=b(i,i+1)+x(i,i+1)),e+1<r&&(v+=b(i,i+n)+x(i,i+n)),v+=C(t,e))}v+=l?.count??0;let w=new Float32Array(v*3),T=new Uint8Array(v*4),E=new Int8Array(v*4),D=new Uint16Array(v*2),O=new Int32Array(p),k=new Int32Array(p),A=n>=1024?2:1,j=Math.max(2,Math.round(n/300)),M=0,N=(e,t,n)=>{let r=Math.hypot(e,t,n)||1;E[M*4]=Math.round(e/r*127),E[M*4+1]=Math.round(t/r*127),E[M*4+2]=Math.round(n/r*127)},P=()=>{D[M*2]=Math.floor(t()*65536),D[M*2+1]=Math.floor(t()*65536)},F=(e,t,a)=>{let o=0,c=0,l=0,u=0;for(let a=Math.max(0,t-j);a<=Math.min(r-1,t+j);a++)for(let t=Math.max(0,e-j);t<=Math.min(n-1,e+j);t++){let e=a*n+t;s.cover[e]<.9||(o+=i[e*4],c+=i[e*4+1],l+=i[e*4+2],u++)}let d=(t*n+e)*4;a[0]=u?o/u:i[d],a[1]=u?c/u:i[d+1],a[2]=u?l/u:i[d+2]},I=[0,0,0],L=(e,t,c,l)=>{let u=t*n+e,d=c[u],f=(e,t)=>{if(e<0||t<0||e>=n||t>=r)return d;let i=t*n+e;return s.cover[i]<.5?d:c[i]};w[M*3]=((e+.5)/n-.5)*a.width,w[M*3+1]=(.5-(t+.5)/r)*a.height,w[M*3+2]=d-.42;let p=(f(e+A,t)-f(e-A,t))/(2*A*m),_=(f(e,t-A)-f(e,t+A))/(2*A*h);if(N(-p*l,-_*l,l),l===1)T[M*4]=i[u*4]*g[u],T[M*4+1]=i[u*4+1]*g[u],T[M*4+2]=i[u*4+2]*g[u];else if(o)T[M*4]=o[u*4]*g[u],T[M*4+1]=o[u*4+1]*g[u],T[M*4+2]=o[u*4+2]*g[u];else{F(e,t,I);let n=g[u]*.86;T[M*4]=I[0]*n,T[M*4+1]=I[1]*n,T[M*4+2]=I[2]*n}return P(),M++};for(let e=0;e<r;e++)for(let t=0;t<n;t++){let r=e*n+t;g[r]!==0&&(O[r]=L(t,e,s.depth,1),_[r]&&(k[r]=L(t,e,c.depth,-1)))}let R=(e,t,n)=>{for(let r=1;r<=n;r++){let i=r/(n+1);for(let n=0;n<3;n++)w[M*3+n]=w[e*3+n]*(1-i)+w[t*3+n]*i,T[M*4+n]=T[e*4+n]*(1-i)+T[t*4+n]*i;let a=E[e*4]*(1-i)+E[t*4]*i,o=E[e*4+1]*(1-i)+E[t*4+1]*i,s=E[e*4+2]*(1-i)+E[t*4+2]*i,c=w[t*3]-w[e*3],l=w[t*3+1]-w[e*3+1],u=w[t*3+2]-w[e*3+2],d=Math.hypot(c,l);if(d>0){let e=Math.hypot(u,d)||1;a+=-u*c/d/e*254,o+=-u*l/d/e*254,s+=d/e*254}a*a+o*o+s*s<1&&(s=127),N(a,o,s),P(),M++}};for(let e=0;e<r;e++)for(let t=0;t<n;t++){let i=e*n+t;g[i]!==0&&(t+1<n&&(R(O[i],O[i+1],b(i,i+1)),R(k[i],k[i+1],x(i,i+1))),e+1<r&&(R(O[i],O[i+n],b(i,i+n)),R(k[i],k[i+n],x(i,i+n))),R(O[i],k[i],C(t,e)))}for(let e=0;e<M;e++)T[e*4+3]=128;if(l){let e=Math.min(255,Math.round(128*n/768));for(let t=0;t<l.count;t++){let n=l.positions[t*3],r=l.positions[t*3+1],i=d(n/a.width+.5,.5-r/a.height,!0);if(!(i<.04)){w[M*3]=n,w[M*3+1]=r,w[M*3+2]=l.positions[t*3+2];for(let e=0;e<3;e++)T[M*4+e]=l.tones[t*3+e]*i,E[M*4+e]=l.normals[t*3+e];T[M*4+3]=e,P(),M++}}}return{count:M,positions:w.subarray(0,M*3),tones:T.subarray(0,M*4),normals:E.subarray(0,M*4),seeds:D.subarray(0,M*2)}}let p={fov:2*Math.atan(1.496/14),distance:14,near:4,far:40};var m=`// The veil: a twisted parametric ribbon that leaves from the neck of the bust.
//   u in [0,1] runs along the ribbon, v in [-1,1] runs across it.
// The veil lines and the released particles share this surface.
// Coordinates are local to the image plane (3 x 2 units).
uniform float clock;
uniform float spread; // 0 = short veil beside the bust, 1 = crosses the whole window

vec3 ribbon(float u, float v, float t) {
  float e = spread;
  float x = mix(mix(-0.47, -2.7, e), mix(1.62, 3.0, e), u);
  float wave = sin(5.6 * u - t * 0.22) * (1.0 - 0.55 * u) * smoothstep(0.0, 0.3, u + e);
  float y = mix(-0.25, -0.6, e) + mix(1.06, 1.0, e) * u - mix(0.13, 0.27, e) * wave;
  float bell = sin(3.14159265 * u); // 0 at both ends, 1 in the middle
  // It starts behind the jaw, where the face hides it, and comes forward as it leaves.
  float z = mix(-0.55 + 0.6 * smoothstep(0.1, 0.5, u), 0.0, e) + 0.24 * sin(3.4 * u + t * 0.17) * bell;
  float width = (0.012 + 0.27 * pow(bell, 1.25) * (0.45 + 0.55 * u)) * mix(1.0, 2.2, e);
  float twist = 6.2831853 * (0.15 + 1.1 * u) + t * 0.12 + 0.6 * sin(u * 7.0 - t * 0.3);
  vec3 side = vec3(0.12 * sin(twist * 0.5), cos(twist), sin(twist));
  return vec3(x, y, z) + side * width * v;
}
`,h=`#version 300 es
precision highp float;
precision highp int;
layout(location = 0) in vec3 position;
layout(location = 1) in vec4 tone;
layout(location = 2) in vec4 facing;
layout(location = 3) in vec2 seed;

//#ribbon

uniform mat4 viewProjection, model, roseModel;
uniform highp sampler2D rosePlaces; // xyz = point on a petal, w = position along the petal
uniform highp sampler2D roseFacing; // xyz = petal normal
uniform ivec2 roseGrid;             // texture width, number of rose points
uniform float morph;        // 0 = formed bust, 1 = particles on the veil
uniform float lighting;     // 0 = exactly the engraving, 1 = lit by the moving light
uniform float pointSize;    // size in px of a solid point at distance 1
uniform float moteSize;     // size in px of a loose mote at distance 1
uniform float dim;          // brightness of loose particles
uniform float rose;         // 0 = veil dust, 1 = the rose
uniform float roseScatter;  // NUHRA: light leaves the petals
uniform float cameraDistance;
uniform vec2 keep;          // share of points that stays as dust, and as rose
uniform vec3 light;         // light direction, local to the bust
uniform vec3 roseLight;     // light direction, local to the rose
uniform vec3 tint;
uniform vec4 frame;         // scale x, scale y, offset x, offset y of the bust on screen

out vec3 shade;
out float loose;

void main() {
  float s1 = seed.x;
  float s2 = seed.y;
  float s3 = fract(s1 * 251.7 + s2 * 17.3);
  float s4 = fract(s2 * 331.1 + s1 * 7.7);

  // Each point leaves at its own moment: from the neck outwards, with some chance.
  float d = distance(position.xy, vec2(-0.45, -0.25));
  float delay = clamp(d / 2.2, 0.0, 1.0) * 0.5 + s2 * 0.25;
  float p = clamp((morph - delay * 0.8) / 0.4, 0.0, 1.0);
  p = p * p * (3.0 - 2.0 * p);

  // Fidelity to the engraving: with perspective, distant parts look smaller. Correcting
  // x and y by depth puts every point exactly over its pixel while the bust is at rest.
  vec3 base = position;
  vec2 onScreen = frame.xy * base.xy + frame.zw;
  // Asleep, every point lies exactly over its pixel of the engraving, which means undoing
  // the perspective of the camera. Awake, the figure is simply seen as it is.
  float k = mix(1.0 - (frame.y * base.z) / cameraDistance, 1.0, lighting);
  base.xy = (onScreen * k - frame.zw) / frame.xy;

  vec4 world = model * vec4(base, 1.0);
  // The fourth tone byte is the size of the point: 128/255 is a grid point.
  float solid = pointSize * tone.a * (255.0 / 128.0);
  float size = solid;
  float bloom = 0.0;
  vec3 glow = tint * (0.3 + 0.7 * s2) * dim;

  if (p > 0.0) {
    // Destination: a point that travels slowly along the veil.
    float u = fract(s1 + clock * 0.008 * (0.4 + s4));
    float v = s3 * 2.0 - 1.0;
    vec3 target = ribbon(u, v, clock) + (vec3(s2, s4, s3) - 0.5) * vec3(0.03, 0.05, 0.14);
    float arc = sin(p * 3.14159265);
    vec3 swirl = vec3(
      sin(s2 * 43.0 + clock * 0.7),
      cos(s1 * 37.0 + clock * 0.6),
      sin(s4 * 31.0 + clock * 0.5)
    ) * 0.25 * arc;
    world = model * vec4(mix(base, target, p) + swirl, 1.0);

    float ends = smoothstep(0.0, 0.07, u) * smoothstep(1.0, 0.8, u);
    float alive = step(s4, mix(keep.x, keep.y, rose));
    float mote = moteSize * (0.75 + 1.9 * s1 * s1) * alive;

    if (rose > 0.0) {
      // HARMONIA: the same particles settle on the 32 petals of the rose.
      bloom = clamp((rose - s3 * 0.5) / 0.5, 0.0, 1.0);
      bloom = bloom * bloom * (3.0 - 2.0 * bloom) * p;
      uint slot = (uint(gl_VertexID) * 2654435761u >> 8) % uint(roseGrid.y);
      ivec2 cell = ivec2(int(slot) % roseGrid.x, int(slot) / roseGrid.x);
      vec4 place = texelFetch(rosePlaces, cell, 0);
      vec4 facing = texelFetch(roseFacing, cell, 0);
      vec3 normal = facing.xyz;
      vec3 drift = vec3(s2, s4, s3) - 0.5;
      vec3 petal = place.xyz;
      // NUHRA: the light leaves the petals and returns.
      petal += roseScatter * (drift * (0.55 + 0.6 * s1) + normal * 0.09 * sin(clock * 0.9 + s1 * 31.0));
      petal += normal * 0.005 * sin(clock * 0.6 + place.w * 7.0 + s2 * 6.0) * place.w;
      vec4 settled = roseModel * vec4(petal, 1.0);
      world = mix(world, settled, bloom);

      float line = facing.w; // 1 outline, 0.5 engraved thread, 0 dust
      float lit = max(dot(normal, roseLight), 0.0);
      float glance = pow(1.0 - abs(normal.z), 1.6);
      float crest = smoothstep(0.72, 1.0, place.w);
      // Petals nearer the viewer carry more light, which keeps the layers apart.
      float layer = clamp(0.78 + 0.4 * settled.z / length(roseModel[0].xyz), 0.55, 1.0);
      float sparkle = clamp(0.1 + 0.5 * lit + 0.3 * glance + 0.26 * crest + 0.34 * line, 0.0, 1.0);
      vec3 petalGlow = mix(vec3(0.22, 0.46, 0.7), vec3(0.86, 0.95, 1.0), sparkle);
      petalGlow *= (0.3 + 0.7 * sparkle + 0.4 * s1 * s1 * s1) * layer * mix(0.7, 1.0, place.w);
      glow = mix(glow, petalGlow * (1.0 - 0.35 * roseScatter), bloom);
      mote = mix(mote, moteSize * (0.85 + 0.75 * s1 * s1 + 0.45 * line) * alive, bloom);
      ends = mix(ends, 1.0, bloom);
    }
    size = mix(solid, mote * ends, p);
  }

  gl_Position = viewProjection * world;

  // A plain diffuse term over the relief normal. The engraving already carries its own
  // painted light, so this only pushes it towards the pointer.
  vec3 n = normalize(facing.xyz);
  float diffuse = max(dot(n, light), 0.0);
  vec3 lit = tone.rgb * mix(1.0, 0.5 + 1.05 * diffuse, lighting);
  shade = mix(lit, glow, p);

  // Points spread apart on steep surfaces, so they grow a little there.
  float steep = clamp(1.0 / max(n.z, 0.4), 1.0, 1.9);
  size = mix(size * steep, size, p) / gl_Position.w;
  gl_PointSize = size;
  if (size < 0.6) gl_Position = vec4(2.0, 2.0, 2.0, 1.0); // off screen
  loose = p;
}
`,g=`#version 300 es
precision highp float;
in vec3 shade;
in float loose;
out vec4 color;

void main() {
  // Solid while it forms the bust (square points leave no gaps), a soft disc of light
  // once released. The output is premultiplied: alpha 1 replaces, alpha 0 adds.
  vec2 q = gl_PointCoord * 2.0 - 1.0;
  float r = dot(q, q);
  float disc = 1.0 - smoothstep(0.25, 1.0, r);
  float cover = mix(1.0, disc, smoothstep(0.02, 0.2, loose));
  if (cover < 0.02) discard;
  float solid = 1.0 - smoothstep(0.08, 0.5, loose);
  color = vec4(shade * cover, solid * cover);
}
`,_=`#version 300 es
precision highp float;
layout(location = 0) in vec2 place; // (u, v) on the ribbon; the shape is computed here

//#ribbon

uniform mat4 viewProjection, model;
uniform float strength;
out float alpha;

// How much further away the lines count for the depth test while the bust is formed, in
// clip-space depth: enough to place every one of them behind every point of the bust.
const float BEHIND = 0.16;

void main() {
  vec3 p = ribbon(place.x, place.y, clock);
  gl_Position = viewProjection * model * vec4(p, 1.0);

  // The veil leaves from behind the figure and never crosses it. While the bust is formed
  // its lines are tested as if they were further away, so the bust hides them wherever the
  // two overlap, at any turn; and the root, which lies behind the neck, is not drawn.
  float formed = 1.0 - spread;
  gl_Position.z += formed * BEHIND * gl_Position.w;
  float root = smoothstep(0.14 * formed, mix(0.05, 0.34, formed), place.x);

  float ends = root * smoothstep(1.0, 0.7, place.x);
  float shimmer = 0.55 + 0.45 * sin(place.y * 3.0 + place.x * 12.0 + clock * 0.4);
  alpha = strength * ends * shimmer;
}
`,v=`#version 300 es
precision highp float;
uniform vec3 tint;
in float alpha;
out vec4 color;

void main() {
  color = vec4(tint * alpha, 0.0); // premultiplied and additive
}
`,y=`#version 300 es
precision highp float;
layout(location = 0) in vec4 place; // xyz = position, w = seed
uniform mat4 viewProjection;
uniform float clock, pixelsPerUnit, strength;
out float alpha;

void main() {
  float s = place.w;
  vec3 p = place.xyz;
  // A slow rise with a sideways sway; a mote that leaves at the top returns at the bottom.
  p.y = mod(p.y + clock * 0.025 * (0.4 + s) + 2.6, 5.2) - 2.6;
  p.x += sin(clock * 0.13 + s * 40.0) * 0.22;
  p.z += cos(clock * 0.11 + s * 23.0) * 0.18;
  gl_Position = viewProjection * vec4(p, 1.0);
  gl_PointSize = (0.007 + 0.013 * fract(s * 7.3)) * pixelsPerUnit / gl_Position.w;
  float twinkle = 0.6 + 0.4 * sin(clock * (0.5 + s) + s * 50.0);
  alpha = (0.12 + 0.3 * fract(s * 13.7)) * twinkle * strength;
}
`,b=`#version 300 es
precision highp float;
uniform vec3 tint;
in float alpha;
out vec4 color;

void main() {
  float r = length(gl_PointCoord - 0.5);
  color = vec4(tint * smoothstep(0.5, 0.1, r) * alpha, 0.0);
}
`,x=`#version 300 es
precision highp float;
// The petals as a surface, drawn into the depth buffer only: light on the far side of a
// petal stays hidden behind it. Nothing here reaches the screen.
layout(location = 0) in vec3 position;
uniform mat4 viewProjection, roseModel;
uniform float recede; // pushes the surface away, in clip-space depth

void main() {
  gl_Position = viewProjection * roseModel * vec4(position, 1.0);
  gl_Position.z += recede * gl_Position.w;
}
`,S=`#version 300 es
precision mediump float;
out vec4 color;

void main() {
  color = vec4(0.0);
}
`;let C=[2/255,6/255,13/255],w=[180/255,212/255,226/255];async function T(e,t,n,r){let i=await fetch(e,{signal:t});if(!i.ok)throw Error(`Unable to load ${e}`);let a=await createImageBitmap(await i.blob(),{colorSpaceConversion:`none`,premultiplyAlpha:`none`}),o=n??a.width,s=r??a.height,c=(typeof OffscreenCanvas>`u`?Object.assign(document.createElement(`canvas`),{width:o,height:s}):new OffscreenCanvas(o,s)).getContext(`2d`,{willReadFrequently:!0});if(!c)throw Error(`2D canvas unavailable`);return c.drawImage(a,0,0,o,s),a.close(),{data:c.getImageData(0,0,o,s).data,width:o,height:s}}function E(e,t,n){let r=e.createProgram();if(!r)throw Error(`Unable to allocate a shader program`);for(let[i,a]of[[e.VERTEX_SHADER,t],[e.FRAGMENT_SHADER,n]]){let t=e.createShader(i);if(!t)throw Error(`Unable to allocate a shader`);e.shaderSource(t,a.replace(`//#ribbon`,m)),e.compileShader(t),e.attachShader(r,t),e.deleteShader(t)}return e.linkProgram(r),r}function D(e,t,n){if(!e.getProgramParameter(t,e.LINK_STATUS))throw Error(e.getProgramInfoLog(t)||`Shader link failed`);return Object.fromEntries(n.map(n=>[n,e.getUniformLocation(t,n)]))}function O(){let e=[];for(let t=0;t<38;t++){let n=t/37*2-1;for(let t=0;t<200;t++)e.push(t/200,n,(t+1)/200,n)}for(let t=1;t<110;t++){let n=t/110;for(let t=0;t<12;t++)e.push(n,t/12*2-1,n,(t+1)/12*2-1)}return new Float32Array(e)}function k(e){let t=new Float32Array(e*4);for(let n=0;n<e;n++)t[n*4]=(Math.random()-.5)*9,t[n*4+1]=(Math.random()-.5)*5.2,t[n*4+2]=(Math.random()-.5)*5+.5,t[n*4+3]=Math.random();return t}async function A(e,t,n){let o=e.getContext(`webgl2`,{alpha:!1,antialias:t.antialias,depth:!0,powerPreference:t.compact?`default`:`high-performance`});if(!o||!(`createVertexArray`in o))throw Error(`WebGL 2 unavailable`);let u=o,d=E(u,h,g),m=E(u,_,v),A=E(u,y,b),j=E(u,x,S),M=t.columns,N=Math.round(M*a.height/a.width),[P,F,I,L]=await Promise.all([T(t.color,n,M,N),T(t.volume,n),T(t.back,n,M,N),t.surround?T(t.surround,n):void 0]);if(n.aborted)throw Error(`Released before the first draw`);let R=c(F.data,F.width,F.height),z=e=>l(e,R.width,R.height,M,N),B=f({columns:M,rows:N,color:P.data,backColor:I.data,front:{depth:z(R.front.depth),cover:z(R.front.cover)},back:{depth:z(R.back.depth),cover:z(R.back.cover)},surround:L&&s(L.data,L.width,L.height)}),V=t.compact?352:Math.min(1536,Math.floor(B.count*.85/256)),H=256*V,U=[],ee=[],te=[],W=e=>{let t=u.createBuffer();if(!t)throw Error(`Unable to allocate a vertex buffer`);return U.push(t),u.bindBuffer(u.ARRAY_BUFFER,t),u.bufferData(u.ARRAY_BUFFER,e,u.STATIC_DRAW),t},G=()=>{let e=u.createVertexArray();if(!e)throw Error(`Unable to allocate a vertex array`);return ee.push(e),u.bindVertexArray(e),e},ne=e=>{let t=u.createTexture();if(!t)throw Error(`Unable to allocate a texture`);te.push(t),u.activeTexture(u.TEXTURE0+e),u.bindTexture(u.TEXTURE_2D,t),u.texImage2D(u.TEXTURE_2D,0,u.RGBA32F,256,V,0,u.RGBA,u.FLOAT,null);for(let e of[u.TEXTURE_MIN_FILTER,u.TEXTURE_MAG_FILTER])u.texParameteri(u.TEXTURE_2D,e,u.NEAREST);for(let e of[u.TEXTURE_WRAP_S,u.TEXTURE_WRAP_T])u.texParameteri(u.TEXTURE_2D,e,u.CLAMP_TO_EDGE)};n.addEventListener(`abort`,()=>{if(!u.isContextLost()){u.bindVertexArray(null),u.useProgram(null);for(let e of ee)u.deleteVertexArray(e);for(let e of U)u.deleteBuffer(e);for(let e of te)u.deleteTexture(e);for(let e of[d,m,A,j])u.deleteProgram(e)}},{once:!0});let re=G();W(B.positions),u.enableVertexAttribArray(0),u.vertexAttribPointer(0,3,u.FLOAT,!1,0,0),W(B.tones),u.enableVertexAttribArray(1),u.vertexAttribPointer(1,4,u.UNSIGNED_BYTE,!0,0,0),W(B.normals),u.enableVertexAttribArray(2),u.vertexAttribPointer(2,4,u.BYTE,!0,0,0),W(B.seeds),u.enableVertexAttribArray(3),u.vertexAttribPointer(3,2,u.UNSIGNED_SHORT,!0,0,0);let ie=O(),ae=G();W(ie),u.enableVertexAttribArray(0),u.vertexAttribPointer(0,2,u.FLOAT,!1,0,0);let oe=t.compact?360:700,se=G();W(k(oe)),u.enableVertexAttribArray(0),u.vertexAttribPointer(0,4,u.FLOAT,!1,0,0);let K=r(t.compact),q=new Float32Array(K.vertices.length/10*3);for(let e=0;e<q.length/3;e++)q.set(K.vertices.subarray(e*10,e*10+3),e*3);let ce=G();W(q),u.enableVertexAttribArray(0),u.vertexAttribPointer(0,3,u.FLOAT,!1,0,0);let J=u.createBuffer();if(!J)throw Error(`Unable to allocate an index buffer`);U.push(J),u.bindBuffer(u.ELEMENT_ARRAY_BUFFER,J),u.bufferData(u.ELEMENT_ARRAY_BUFFER,K.indices,u.STATIC_DRAW),u.bindVertexArray(null),ne(0),ne(1);let le=!1,Y=-1,X=/* @__PURE__ */ new Float32Array(49152),ue=/* @__PURE__ */ new Float32Array(49152);function de(e){if(n.aborted||u.isContextLost())return;let t=Math.min(48,V-e),r=i(H,Math.random,e*256,(e+t)*256);for(let e=0;e<t*256;e++){let t=e*8;X.set(r.subarray(t,t+3),e*4),X[e*4+3]=r[t+6],ue.set(r.subarray(t+3,t+6),e*4),ue[e*4+3]=r[t+7]}for(let[n,r]of[X,ue].entries())u.activeTexture(u.TEXTURE0+n),u.texSubImage2D(u.TEXTURE_2D,0,0,e,256,t,u.RGBA,u.FLOAT,r);e+t<V?setTimeout(de,0,e+t):Y=performance.now()}let Z=D(u,d,[`viewProjection`,`model`,`roseModel`,`rosePlaces`,`roseFacing`,`roseGrid`,`clock`,`spread`,`morph`,`lighting`,`pointSize`,`moteSize`,`dim`,`rose`,`roseScatter`,`cameraDistance`,`keep`,`light`,`roseLight`,`tint`,`frame`]),Q=D(u,m,[`viewProjection`,`model`,`clock`,`spread`,`strength`,`tint`]),fe=D(u,j,[`viewProjection`,`roseModel`,`recede`]),$=D(u,A,[`viewProjection`,`clock`,`pixelsPerUnit`,`strength`,`tint`]);if(u.useProgram(d),u.uniform1i(Z.rosePlaces,0),u.uniform1i(Z.roseFacing,1),u.uniform2i(Z.roseGrid,256,H),u.uniform1f(Z.cameraDistance,p.distance),u.uniform3f(Z.tint,...w),u.uniform2f(Z.keep,Math.min(1,(t.compact?26e3:45e3)/B.count),Math.min(1,H/B.count)),u.useProgram(m),u.uniform3f(Q.tint,...w),u.useProgram(A),u.uniform3f($.tint,...w),u.clearColor(C[0],C[1],C[2],1),u.enable(u.DEPTH_TEST),u.depthFunc(u.LESS),u.enable(u.BLEND),u.blendFunc(u.ONE,u.ONE_MINUS_SRC_ALPHA),u.getError()!==u.NO_ERROR)throw Error(`Sculpture initialization failed`);let pe=e=>e/(2*Math.tan(p.fov/2));function me(t,n){let r=Math.min(n,2,2560/Math.max(t.width,t.height)),i=Math.max(1,Math.round(t.width*r)),o=Math.max(1,Math.round(t.height*r));(e.width!==i||e.height!==o)&&(e.width=i,e.height=o);let s=pe(o);u.viewport(0,0,i,o),u.depthMask(!0),u.clear(u.COLOR_BUFFER_BIT|u.DEPTH_BUFFER_BIT),le||(le=!0,setTimeout(de,0,0));let c=Y<0?0:Math.min(1,(performance.now()-Y)/900);t.shell>=0&&c===1&&(u.useProgram(j),u.uniformMatrix4fv(fe.viewProjection,!1,t.viewProjection),u.uniformMatrix4fv(fe.roseModel,!1,t.roseModel),u.uniform1f(fe.recede,t.shell),u.colorMask(!1,!1,!1,!1),u.bindVertexArray(ce),u.drawElements(u.TRIANGLES,K.indices.length,u.UNSIGNED_INT,0),u.colorMask(!0,!0,!0,!0)),u.useProgram(d),u.uniformMatrix4fv(Z.viewProjection,!1,t.viewProjection),u.uniformMatrix4fv(Z.model,!1,t.model),u.uniformMatrix4fv(Z.roseModel,!1,t.roseModel),u.uniform1f(Z.clock,t.clock),u.uniform1f(Z.spread,t.spread),u.uniform1f(Z.morph,t.morph),u.uniform1f(Z.lighting,t.lighting),u.uniform1f(Z.pointSize,a.width/M*t.scale*1.7*s),u.uniform1f(Z.moteSize,.0042*s),u.uniform1f(Z.dim,t.dim),u.uniform1f(Z.rose,t.rose*c),u.uniform1f(Z.roseScatter,t.scatter),u.uniform3f(Z.light,...t.light),u.uniform3f(Z.roseLight,...t.roseLight),u.uniform4f(Z.frame,...t.frame),u.bindVertexArray(re),u.drawArrays(u.POINTS,0,B.count),u.depthMask(!1),t.veil>.002&&(u.useProgram(m),u.uniformMatrix4fv(Q.viewProjection,!1,t.viewProjection),u.uniformMatrix4fv(Q.model,!1,t.model),u.uniform1f(Q.clock,t.clock),u.uniform1f(Q.spread,t.spread),u.uniform1f(Q.strength,t.veil),u.bindVertexArray(ae),u.drawArrays(u.LINES,0,ie.length/2)),t.motes>.002&&(u.useProgram(A),u.uniformMatrix4fv($.viewProjection,!1,t.viewProjection),u.uniform1f($.clock,t.clock),u.uniform1f($.pixelsPerUnit,s),u.uniform1f($.strength,t.motes),u.bindVertexArray(se),u.drawArrays(u.POINTS,0,oe)),u.bindVertexArray(null)}return{points:B.count,draw:me}}let j=new AbortController,M;function N(e){self.postMessage(e)}function P(){j.abort(),N(`unavailable`)}self.onmessage=({data:e})=>{if(e===`dispose`)j.abort(),self.close();else if(`canvas`in e){let{canvas:t,...n}=e;t.addEventListener(`webglcontextlost`,P,{signal:j.signal}),A(t,n,j.signal).then(e=>{M=e,N({points:e.points})}).catch(()=>{j.signal.aborted||P()})}else if(M&&!j.signal.aborted)try{M.draw(e.view,e.pixelRatio),N(`painted`)}catch{P()}}})();