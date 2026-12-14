import{a as e,i as t,n,o as r,r as i,t as a}from"./Exhibition.astro_astro_type_script_index_0_lang.DgdxF5qm.js";var o=[[7,.26,1.04,-.43,-.005,.06,.57],[6,.19,.86,-.37,.14,.48,.7],[5,.13,.64,-.25,.27,.12,.9],[5,.09,.465,-.16,.38,.83,.94],[4,.04,.305,.015,.47,.36,1.1],[3,.012,.177,.2,.51,1.07,1.35],[2,.002,.081,.34,.56,.29,1.55]],s=Math.PI*2,c=10;function l(e,t){let[n,r,i,a,c,l,u]=o[e],d=(t+1)*2.39996+e*1.64,f=i**.78,p=l+s*t/n+.065*Math.sin(d*1.4),m=1+.058*Math.sin(d*1.91);function h(e){let t=Math.abs(e)**2.65;return{s:e,shoulder:t,reach:i*m*(1-.34*t+.055*e),hinge:.61+.12*e+.028*Math.sin(d),wave:.066*Math.sin(e*4.2+d),fold:.095*Math.sin(3.15*e+d*.3)+.038*Math.sin(8.3*e+d)+.14*e-.1*(1-e*e),lipWave:.075*Math.sin(4.5*e+d)}}function g(e){let t=Math.sin(e*Math.PI*.53),n=.12*Math.max(0,(e-.8)/.2)**1.65,r=e*(.36+.07*Math.sin(d))+e*e*.18;return{h:e,angle:p+r,spreadAt:u*(.32+.68*t**.8)*(1-n),curlAngle:.035*Math.sin(4*e+d),rise:e**1.45,arc:Math.sin(e*Math.PI),height:a+(c-a)*Math.sin(e*Math.PI*.55),roll:.105*e**7,tilt:.038*Math.cos(3.3*d)*e}}function _(e,t,n){let{s:i,shoulder:a,reach:o,hinge:s,wave:c,fold:l,lipWave:u}=e,{h:d,spreadAt:p,curlAngle:m,arc:h,rise:g,height:_,roll:v,tilt:y}=t,b=t.angle+i*p+.17*i*i*d+m*i,x=Math.max(0,(d-s)/(1-s)),S=Math.sin(Math.PI*x)**2,C=r+(o-r)*g+f*(c*d*d*d+.061*i*h+(.073+.04*i)*S);n[0]=C*Math.cos(b),n[1]=C*Math.sin(b),n[2]=_+f*(.15*h+.29*a*d+l*d*d-v*(1-.7*i*i)+(.13+.05*i)*S+u*d*d+y)}return{side:h,growth:g,sample:_}}function u(e){let t=o.map(([t],n)=>{let r=Math.max(.52,1-n*.1);return{count:t,width:Math.round((e?35:57)*r),height:Math.round((e?30:46)*r)}}),n=t.reduce((e,{count:t,width:n,height:r})=>e+t*(n+1)*(r+1),0),r=t.reduce((e,{count:t,width:n,height:r})=>e+t*n*r*6,0),i=new Float32Array(n*c),a=new Uint32Array(r),s=0,u=0,d=new Float64Array(3),f=new Float64Array(3),p=new Float64Array(3);for(let[e,{count:n,width:r,height:o}]of t.entries())for(let t=0;t<n;t++){let n=l(e,t),m=Array.from({length:r+1},(e,t)=>{let i=t/r,a=i*2-1,o=t===r?-.001:.001;return{u:i,ds:o,side:n.side(a),next:n.side(a+o)}});for(let l=0;l<=o;l++){let h=l/o,g=l===o?-.001:.001,_=n.growth(h),v=n.growth(h+g);for(let y=0;y<=r;y++){let{u:b,ds:x,side:S,next:C}=m[y];n.sample(S,_,d),n.sample(C,_,f),n.sample(S,v,p);let w=(f[0]-d[0])/x,T=(f[1]-d[1])/x,E=(f[2]-d[2])/x,D=(p[0]-d[0])/g,O=(p[1]-d[1])/g,k=(p[2]-d[2])/g,A=T*k-E*O,j=E*D-w*k,ee=w*O-T*D,M=Math.hypot(A,j,ee)||1,N=s*c;if(i[N]=d[0],i[N+1]=d[1],i[N+2]=d[2],i[N+3]=A/M,i[N+4]=j/M,i[N+5]=ee/M,i[N+6]=b,i[N+7]=h,i[N+8]=t+e*8,i[N+9]=e/6,y<r&&l<o){let e=s+r+1;a[u++]=s,a[u++]=e,a[u++]=s+1,a[u++]=s+1,a[u++]=e,a[u++]=e+1}s++}}}return{vertices:i,indices:a}}var d=26,f=9;function p(e,t=Math.random,n=0,r=e){let i=new Float32Array((r-n)*8),a=o.flatMap(([e],t)=>Array.from({length:e},(e,n)=>({weight:Math.max(.52,1-t*.1)**2,surface:l(t,n)}))),s=a.reduce((e,{weight:t})=>e+t,0),c=0,u=a.map(({weight:t},n)=>(c+=t,n===a.length-1?e:Math.round(e*c/s))),p=new Float64Array(3),m=new Float64Array(3),h=new Float64Array(3),g=0,_=n;for(let[e,{surface:n}]of a.entries()){let a=Math.min(r,u[e]);for(;_<a;_++){let e=t(),r=t()**.55,a=t()*2-1,o=0;e<.14?(r=1-.014*t(),o=1):e<.2?(a=(a<0?-1:1)*(1-.012*t()),o=1):e<.66?(a=(Math.floor(t()*d)+.5)/d*2-1,o=.5):e<.76&&(r=(Math.floor(t()*f)+1)/10,o=.5);let s=a>0?-.001:.001,c=r>.5?-.001:.001,l=n.side(a),u=n.growth(r);n.sample(l,u,p),n.sample(n.side(a+s),u,m),n.sample(l,n.growth(r+c),h);let _=(m[0]-p[0])/s,v=(m[1]-p[1])/s,y=(m[2]-p[2])/s,b=(h[0]-p[0])/c,x=(h[1]-p[1])/c,S=(h[2]-p[2])/c,C=v*S-y*x,w=y*b-_*S,T=_*x-v*b,E=-(Math.hypot(C,w,T)||1);i[g]=p[0],i[g+1]=p[1],i[g+2]=p[2],i[g+3]=C/E,i[g+4]=w/E,i[g+5]=T/E,i[g+6]=r,i[g+7]=o,g+=8}}return i}var m=`// The veil: a twisted parametric ribbon that leaves from the neck of the bust.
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
`,C=[2/255,6/255,13/255],w=[180/255,212/255,226/255],T=1.7,E=256,D=48;async function O(e,t,n,r){let i=await fetch(e,{signal:t});if(!i.ok)throw Error(`Unable to load ${e}`);let a=await createImageBitmap(await i.blob(),{colorSpaceConversion:`none`,premultiplyAlpha:`none`}),o=n??a.width,s=r??a.height,c=(typeof OffscreenCanvas>`u`?Object.assign(document.createElement(`canvas`),{width:o,height:s}):new OffscreenCanvas(o,s)).getContext(`2d`,{willReadFrequently:!0});if(!c)throw Error(`2D canvas unavailable`);return c.drawImage(a,0,0,o,s),a.close(),{data:c.getImageData(0,0,o,s).data,width:o,height:s}}function k(e,t,n){let r=e.createProgram();if(!r)throw Error(`Unable to allocate a shader program`);for(let[i,a]of[[e.VERTEX_SHADER,t],[e.FRAGMENT_SHADER,n]]){let t=e.createShader(i);if(!t)throw Error(`Unable to allocate a shader`);e.shaderSource(t,a.replace(`//#ribbon`,m)),e.compileShader(t),e.attachShader(r,t),e.deleteShader(t)}return e.linkProgram(r),r}function A(e,t,n){if(!e.getProgramParameter(t,e.LINK_STATUS))throw Error(e.getProgramInfoLog(t)||`Shader link failed`);return Object.fromEntries(n.map(n=>[n,e.getUniformLocation(t,n)]))}function j(){let e=[];for(let t=0;t<38;t++){let n=t/37*2-1;for(let t=0;t<200;t++)e.push(t/200,n,(t+1)/200,n)}for(let t=1;t<110;t++){let n=t/110;for(let t=0;t<12;t++)e.push(n,t/12*2-1,n,(t+1)/12*2-1)}return new Float32Array(e)}function ee(e){let t=new Float32Array(e*4);for(let n=0;n<e;n++)t[n*4]=(Math.random()-.5)*9,t[n*4+1]=(Math.random()-.5)*5.2,t[n*4+2]=(Math.random()-.5)*5+.5,t[n*4+3]=Math.random();return t}async function M(o,s,c){let l=o.getContext(`webgl2`,{alpha:!1,antialias:s.antialias,depth:!0,powerPreference:s.compact?`default`:`high-performance`});if(!l||!(`createVertexArray`in l))throw Error(`WebGL 2 unavailable`);let d=l,f=k(d,h,g),m=k(d,_,v),M=k(d,y,b),N=k(d,x,S),P=s.columns,F=Math.round(P*n.height/n.width),[te,ne,re,I]=await Promise.all([O(s.color,c,P,F),O(s.volume,c),O(s.back,c,P,F),s.surround?O(s.surround,c):void 0]);if(c.aborted)throw Error(`Released before the first draw`);let L=t(ne.data,ne.width,ne.height),R=e=>r(e,L.width,L.height,P,F),z=i({columns:P,rows:F,color:te.data,backColor:re.data,front:{depth:R(L.front.depth),cover:R(L.front.cover)},back:{depth:R(L.back.depth),cover:R(L.back.cover)},surround:I&&e(I.data,I.width,I.height)}),B=s.compact?352:Math.min(1536,Math.floor(z.count*.85/E)),V=E*B,H=[],ie=[],ae=[],U=e=>{let t=d.createBuffer();if(!t)throw Error(`Unable to allocate a vertex buffer`);return H.push(t),d.bindBuffer(d.ARRAY_BUFFER,t),d.bufferData(d.ARRAY_BUFFER,e,d.STATIC_DRAW),t},W=()=>{let e=d.createVertexArray();if(!e)throw Error(`Unable to allocate a vertex array`);return ie.push(e),d.bindVertexArray(e),e},oe=e=>{let t=d.createTexture();if(!t)throw Error(`Unable to allocate a texture`);ae.push(t),d.activeTexture(d.TEXTURE0+e),d.bindTexture(d.TEXTURE_2D,t),d.texImage2D(d.TEXTURE_2D,0,d.RGBA32F,E,B,0,d.RGBA,d.FLOAT,null);for(let e of[d.TEXTURE_MIN_FILTER,d.TEXTURE_MAG_FILTER])d.texParameteri(d.TEXTURE_2D,e,d.NEAREST);for(let e of[d.TEXTURE_WRAP_S,d.TEXTURE_WRAP_T])d.texParameteri(d.TEXTURE_2D,e,d.CLAMP_TO_EDGE)};c.addEventListener(`abort`,()=>{if(!d.isContextLost()){d.bindVertexArray(null),d.useProgram(null);for(let e of ie)d.deleteVertexArray(e);for(let e of H)d.deleteBuffer(e);for(let e of ae)d.deleteTexture(e);for(let e of[f,m,M,N])d.deleteProgram(e)}},{once:!0});let se=W();U(z.positions),d.enableVertexAttribArray(0),d.vertexAttribPointer(0,3,d.FLOAT,!1,0,0),U(z.tones),d.enableVertexAttribArray(1),d.vertexAttribPointer(1,4,d.UNSIGNED_BYTE,!0,0,0),U(z.normals),d.enableVertexAttribArray(2),d.vertexAttribPointer(2,4,d.BYTE,!0,0,0),U(z.seeds),d.enableVertexAttribArray(3),d.vertexAttribPointer(3,2,d.UNSIGNED_SHORT,!0,0,0);let ce=j(),le=W();U(ce),d.enableVertexAttribArray(0),d.vertexAttribPointer(0,2,d.FLOAT,!1,0,0);let ue=s.compact?360:700,de=W();U(ee(ue)),d.enableVertexAttribArray(0),d.vertexAttribPointer(0,4,d.FLOAT,!1,0,0);let G=u(s.compact),K=new Float32Array(G.vertices.length/10*3);for(let e=0;e<K.length/3;e++)K.set(G.vertices.subarray(e*10,e*10+3),e*3);let fe=W();U(K),d.enableVertexAttribArray(0),d.vertexAttribPointer(0,3,d.FLOAT,!1,0,0);let q=d.createBuffer();if(!q)throw Error(`Unable to allocate an index buffer`);H.push(q),d.bindBuffer(d.ELEMENT_ARRAY_BUFFER,q),d.bufferData(d.ELEMENT_ARRAY_BUFFER,G.indices,d.STATIC_DRAW),d.bindVertexArray(null),oe(0),oe(1);let pe=!1,J=-1,Y=new Float32Array(E*D*4),X=new Float32Array(E*D*4);function me(e){if(c.aborted||d.isContextLost())return;let t=Math.min(D,B-e),n=p(V,Math.random,e*E,(e+t)*E);for(let e=0;e<t*E;e++){let t=e*8;Y.set(n.subarray(t,t+3),e*4),Y[e*4+3]=n[t+6],X.set(n.subarray(t+3,t+6),e*4),X[e*4+3]=n[t+7]}for(let[n,r]of[Y,X].entries())d.activeTexture(d.TEXTURE0+n),d.texSubImage2D(d.TEXTURE_2D,0,0,e,E,t,d.RGBA,d.FLOAT,r);e+t<B?setTimeout(me,0,e+t):J=performance.now()}let Z=A(d,f,[`viewProjection`,`model`,`roseModel`,`rosePlaces`,`roseFacing`,`roseGrid`,`clock`,`spread`,`morph`,`lighting`,`pointSize`,`moteSize`,`dim`,`rose`,`roseScatter`,`cameraDistance`,`keep`,`light`,`roseLight`,`tint`,`frame`]),Q=A(d,m,[`viewProjection`,`model`,`clock`,`spread`,`strength`,`tint`]),he=A(d,N,[`viewProjection`,`roseModel`,`recede`]),$=A(d,M,[`viewProjection`,`clock`,`pixelsPerUnit`,`strength`,`tint`]);if(d.useProgram(f),d.uniform1i(Z.rosePlaces,0),d.uniform1i(Z.roseFacing,1),d.uniform2i(Z.roseGrid,E,V),d.uniform1f(Z.cameraDistance,a.distance),d.uniform3f(Z.tint,...w),d.uniform2f(Z.keep,Math.min(1,(s.compact?26e3:45e3)/z.count),Math.min(1,V/z.count)),d.useProgram(m),d.uniform3f(Q.tint,...w),d.useProgram(M),d.uniform3f($.tint,...w),d.clearColor(C[0],C[1],C[2],1),d.enable(d.DEPTH_TEST),d.depthFunc(d.LESS),d.enable(d.BLEND),d.blendFunc(d.ONE,d.ONE_MINUS_SRC_ALPHA),d.getError()!==d.NO_ERROR)throw Error(`Sculpture initialization failed`);let ge=e=>e/(2*Math.tan(a.fov/2));function _e(e,t){let r=Math.min(t,2,2560/Math.max(e.width,e.height)),i=Math.max(1,Math.round(e.width*r)),a=Math.max(1,Math.round(e.height*r));(o.width!==i||o.height!==a)&&(o.width=i,o.height=a);let s=ge(a);d.viewport(0,0,i,a),d.depthMask(!0),d.clear(d.COLOR_BUFFER_BIT|d.DEPTH_BUFFER_BIT),pe||(pe=!0,setTimeout(me,0,0));let c=J<0?0:Math.min(1,(performance.now()-J)/900);e.shell>=0&&c===1&&(d.useProgram(N),d.uniformMatrix4fv(he.viewProjection,!1,e.viewProjection),d.uniformMatrix4fv(he.roseModel,!1,e.roseModel),d.uniform1f(he.recede,e.shell),d.colorMask(!1,!1,!1,!1),d.bindVertexArray(fe),d.drawElements(d.TRIANGLES,G.indices.length,d.UNSIGNED_INT,0),d.colorMask(!0,!0,!0,!0)),d.useProgram(f),d.uniformMatrix4fv(Z.viewProjection,!1,e.viewProjection),d.uniformMatrix4fv(Z.model,!1,e.model),d.uniformMatrix4fv(Z.roseModel,!1,e.roseModel),d.uniform1f(Z.clock,e.clock),d.uniform1f(Z.spread,e.spread),d.uniform1f(Z.morph,e.morph),d.uniform1f(Z.lighting,e.lighting),d.uniform1f(Z.pointSize,n.width/P*e.scale*T*s),d.uniform1f(Z.moteSize,.0042*s),d.uniform1f(Z.dim,e.dim),d.uniform1f(Z.rose,e.rose*c),d.uniform1f(Z.roseScatter,e.scatter),d.uniform3f(Z.light,...e.light),d.uniform3f(Z.roseLight,...e.roseLight),d.uniform4f(Z.frame,...e.frame),d.bindVertexArray(se),d.drawArrays(d.POINTS,0,z.count),d.depthMask(!1),e.veil>.002&&(d.useProgram(m),d.uniformMatrix4fv(Q.viewProjection,!1,e.viewProjection),d.uniformMatrix4fv(Q.model,!1,e.model),d.uniform1f(Q.clock,e.clock),d.uniform1f(Q.spread,e.spread),d.uniform1f(Q.strength,e.veil),d.bindVertexArray(le),d.drawArrays(d.LINES,0,ce.length/2)),e.motes>.002&&(d.useProgram(M),d.uniformMatrix4fv($.viewProjection,!1,e.viewProjection),d.uniform1f($.clock,e.clock),d.uniform1f($.pixelsPerUnit,s),d.uniform1f($.strength,e.motes),d.bindVertexArray(de),d.drawArrays(d.POINTS,0,ue)),d.bindVertexArray(null)}return{points:z.count,draw:_e}}export{M as createEngine};