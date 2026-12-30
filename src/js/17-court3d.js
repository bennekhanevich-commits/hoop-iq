/* ---------- 3D court for Shot Clock (WebGL2, no libraries). Units are meters; the rim centre is above x=0, z=0, the shooter stands at z≈4. ---------- */
const HOOP={y:3.05,R:.2286,tube:.0095,board:-.38,ball:.12};
/* ball physics, fixed step so a shot tested in advance always plays out the same way */
const PH=1/240;
function ballStep(b){
  const r=HOOP.ball,p=b.p,v=b.v;b.t+=PH;v[1]-=9.81*PH;for(let i=0;i<3;i++)p[i]+=v[i]*PH;
  const bounce=(n,dep,e)=>{for(let i=0;i<3;i++)p[i]+=n[i]*dep;const s=v[0]*n[0]+v[1]*n[1]+v[2]*n[2];if(s<0){for(let i=0;i<3;i++)v[i]-=(1+e)*s*n[i];b.hit=Math.max(b.hit||0,-s)}};
  /* rim: nearest point on the ring */
  const h=Math.hypot(p[0],p[2])||1e-6,qx=p[0]/h*HOOP.R,qz=p[2]/h*HOOP.R,dx=p[0]-qx,dy=p[1]-HOOP.y,dz=p[2]-qz,dd=Math.hypot(dx,dy,dz),lim=r+HOOP.tube;
  if(dd<lim){bounce([dx/dd,dy/dd,dz/dd],lim-dd,.5);b.rim=1}
  /* glass */
  if(Math.abs(p[0])<.95&&p[1]>2.85&&p[1]<4.05&&p[2]-r<HOOP.board&&p[2]>HOOP.board-.1){bounce([0,0,1],HOOP.board-(p[2]-r),.62);b.glass=1}
  if(p[1]<r){bounce([0,1,0],r-p[1],.72);v[0]*=.985;v[2]*=.985;b.floor=1}
  /* net slows the ball and pulls it to the middle */
  if(p[1]<HOOP.y-.02&&p[1]>HOOP.y-.5&&h<HOOP.R){if(v[1]<0&&!b.floor)b.made=1;if(b.made&&!b.floor){const k=Math.exp(-9*PH);v[0]*=k;v[2]*=k;v[1]*=Math.exp(-2.2*PH);p[0]*=.997;p[2]*=.997}}
}
const SHOT_T=1.14,RELEASE=[.0,2.15,4];
function launch(tx,tz){const T=SHOT_T,p=RELEASE.slice();return{p,v:[(tx-p[0])/T,(HOOP.y-p[1]+.5*9.81*T*T)/T,(tz-p[2])/T],t:0,made:0}}
/* find a real trajectory that ends the way the timing says it should: k=0 swish, 1 bucket off the rim or glass, 2 miss; side -1 short, 1 long */
function planShot(k,side){
  const test=(x,z)=>{const b=launch(x,z);while(b.t<2.9&&!b.floor){ballStep(b);if(b.made&&!b.at)b.at=b.t}return b};
  for(let i=0;i<70;i++){const j=Math.random()-.5,x=k===0?j*.03:k===1?j*.12:j*.16,a=k===0?Math.random()*.02:k===1?.08+Math.random()*.16:.2+Math.random()*(side<0?.2:.24),z=-side*a,b=test(x,z);
    if(k===0?b.made&&!b.rim&&!b.glass:k===1?b.made&&b.at<1.95&&(b.rim||b.glass||i>45):!b.made&&(b.rim||b.glass||i>45))return launch(x,z)}
  return k<2?launch(0,0):launch(.1,-side*.62);
}
let COURT=null;
function court3D(cv){
  if(COURT){COURT.dispose();COURT=null}
  const gl=cv.getContext('webgl2',{antialias:true,alpha:false,powerPreference:'high-performance'});if(!gl)return null;
  /* ---- small matrix kit (column-major) ---- */
  const mul=(a,b)=>{const o=new Float32Array(16);for(let c=0;c<4;c++)for(let r=0;r<4;r++){let s=0;for(let k=0;k<4;k++)s+=a[k*4+r]*b[c*4+k];o[c*4+r]=s}return o};
  const nrm=a=>{const l=Math.hypot(...a)||1;return a.map(x=>x/l)},crs=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]];
  const persp=(f,asp,n,fr)=>{const t=1/Math.tan(f/2);return new Float32Array([t/asp,0,0,0,0,t,0,0,0,0,(fr+n)/(n-fr),-1,0,0,2*fr*n/(n-fr),0])};
  const look=(e,c)=>{const z=nrm(sub(e,c)),x=nrm(crs([0,1,0],z)),y=crs(z,x),d=(a)=>-(a[0]*e[0]+a[1]*e[1]+a[2]*e[2]);return new Float32Array([x[0],y[0],z[0],0,x[1],y[1],z[1],0,x[2],y[2],z[2],0,d(x),d(y),d(z),1])};
  const T=(x,y,z,s=1)=>new Float32Array([s,0,0,0,0,s,0,0,0,0,s,0,x,y,z,1]),I=T(0,0,0);
  const rotAx=(a,t)=>{const[x,y,z]=nrm(a),c=Math.cos(t),s=Math.sin(t),k=1-c;return new Float32Array([k*x*x+c,k*x*y+s*z,k*x*z-s*y,0,k*x*y-s*z,k*y*y+c,k*y*z+s*x,0,k*x*z+s*y,k*y*z-s*x,k*z*z+c,0,0,0,0,1])};
  /* ---- shaders ---- */
  /* one mesh, drawn many times: uInst 1 = a fan in the stands, 2 = one twisted cord of the net */
  const PLACE=`in vec3 aP;in vec3 aN;in vec4 aI;in vec3 aC;uniform mat4 uM,uL;uniform int uInst;uniform float uTime,uCheer;
void place(out vec3 p,out vec3 n){p=aP;n=aN;
  if(uInst==1){vec2 f=-normalize(aI.xz);p=vec3(f.y*p.x+f.x*p.z,p.y+uCheer*abs(sin(uTime*7.+aI.w*6.28))*.17+.01*sin(uTime*1.3+aI.w*40.),-f.x*p.x+f.y*p.z)+aI.xyz;n=vec3(f.y*n.x+f.x*n.z,n.y,-f.x*n.x+f.y*n.z);}
  if(uInst==3){vec3 z=normalize(aI.xyz),x=normalize(cross(z,vec3(.31,.87,.38))),y=cross(z,x);p=aI.xyz+x*aP.x+y*aP.y+z*aP.z;n=x*aN.x+y*aN.y+z*aN.z;}
  if(uInst==4){vec2 f=-normalize(aI.xz);p=vec3(f.y*p.x+f.x*p.z,p.y,-f.x*p.x+f.y*p.z)+aI.xyz;n=vec3(f.y*n.x+f.x*n.z,n.y,-f.x*n.x+f.y*n.z);}
  if(uInst==2){vec3 d=aC-aI.xyz,t=normalize(d),s=normalize(cross(t,vec3(.3,.1,1.))),b=cross(t,s);float w=aP.x,u=aP.y;n=s*cos(w)+b*sin(w);p=aI.xyz+d*u+n*.0037*(1.+.6*pow(abs(2.*u-1.),8.))*(1.+.2*cos(3.*w-u*26.));}}
`;
  const VS=`#version 300 es
${PLACE}uniform mat4 uVP;uniform float uFlip;out vec3 wP,wN,oP,vC;out vec4 lP;flat out float vS;
void main(){vec3 p,n;place(p,n);vec4 w=uM*vec4(p,1.);wP=w.xyz;wN=mat3(uM)*n;oP=uInst==3?p:aP;vC=aC;vS=aI.w;lP=uL*w;w.y*=uFlip;gl_Position=uVP*w;}`;
  const FS=`#version 300 es
precision highp float;precision highp sampler2DShadow;
in vec3 wP,wN,oP,vC;in vec4 lP;flat in float vS;out vec4 O;
uniform vec3 uEye,uCol,uLight;uniform float uRough,uMetal,uFlip,uTime,uGlow;uniform int uMat;uniform float uPeb;uniform vec3 uScore;uniform vec2 uDim;uniform sampler2DShadow uSh;
float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float h3(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
float ln(float d,float w){float a=fwidth(d);return 1.-smoothstep(w-a,w+a,abs(d));}
/* what a shiny surface sees: a dark arena with rows of lamps in the roof */
vec3 env(vec3 r){vec3 c=mix(vec3(.10,.065,.045),vec3(.035,.03,.035),smoothstep(-.2,.7,r.y));c+=vec3(.32,.17,.07)*smoothstep(.0,-.7,r.y);
  if(r.y>.12){vec2 q=r.xz/r.y;vec2 g=abs(fract(q*.8)-.5);c+=vec3(3.2,2.9,2.4)*(1.-smoothstep(.09,.2,max(g.x*.55,g.y)))*smoothstep(.12,.3,r.y)*smoothstep(3.6,1.,length(q));}return c;}
float shadow(vec3 n){vec3 p=lP.xyz/lP.w*.5+.5;if(p.z>1.||p.x<0.||p.y<0.||p.x>1.||p.y>1.)return 1.;float s=0.;float px=1./float(textureSize(uSh,0).x);
  for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++)s+=texture(uSh,vec3(p.xy+vec2(x,y)*px*1.4,p.z-.0006));return s/9.;}
/* LED digits */
float bx(vec2 p,vec2 b){vec2 q=abs(p)-b;return step(max(q.x,q.y),0.);}
float dg(vec2 p,float v){int d=int(v+.5),b=d==0?63:d==1?6:d==2?91:d==3?79:d==4?102:d==5?109:d==6?125:d==7?7:d==8?127:111;vec2 h=vec2(.32,.10),w=vec2(.10,.34);
  return max(max(max(float(b&1)*bx(p-vec2(0,.9),h),float(b>>1&1)*bx(p-vec2(.42,.45),w)),max(float(b>>2&1)*bx(p-vec2(.42,-.45),w),float(b>>3&1)*bx(p-vec2(0,-.9),h))),max(max(float(b>>4&1)*bx(p-vec2(-.42,-.45),w),float(b>>5&1)*bx(p-vec2(-.42,.45),w)),float(b>>6&1)*bx(p,h)));}
float num(vec2 p,float v){return v>9.5?max(dg(p+vec2(.68,0),floor(v/10.)),dg(p-vec2(.68,0),mod(v,10.))):dg(p,v);}
void main(){
  if(uFlip<0.&&wP.y<0.)discard;
  vec3 N=normalize(wN),V=normalize(uEye-wP),c=uCol;float ro=uRough,me=uMetal,al=1.;
  if(uMat==6){c=vec3(.035);vec2 p=oP.xy;if(N.z>.9&&abs(p.x)<uDim.x&&abs(p.y)<uDim.y){vec3 k=vec3(.012,.010,.010);
      if(uDim.x>1.){k+=vec3(1.,.42,.08)*num((p+vec2(1.05,0.))/.42,uScore.x);k+=vec3(.95)*num((p-vec2(1.05,0.))/.42,uScore.y);k+=vec3(.5)*bx(vec2(p.x-p.y*.35,p.y),vec2(.05,.42));k+=vec3(1.,.36,.07)*.6*step(uDim.y-.05,abs(p.y));}
      else k+=vec3(1.,.16,.06)*num(p/.09,uScore.z);
      float sc=uDim.x>1.?30.:110.;vec2 g=fract(p*sc)-.5;float fw=length(fwidth(p*sc));k*=mix(1.25*(1.-smoothstep(.3,.5,length(g)))+.12,.75,smoothstep(.4,1.,fw));O=vec4(pow(k,vec3(1./2.2)),1.);return;}}
  if(uMat==5){ /* fans: skin, hair, shirt and seat picked from where we are on the body */
    float id=vS*91.7,far=smoothstep(12.5,21.,length(wP.xz));vec3 skin=mix(vec3(.72,.46,.32),vec3(.15,.08,.05),h1(vec2(id,3.))),hair=mix(vec3(.018,.014,.012),vec3(.20,.10,.04),step(.72,h1(vec2(id,8.))));
    bool head=abs(oP.x)<.13&&oP.y>.6;vec3 k=head?((oP.y>.80-oP.z*.35||oP.z<-.03)&&oP.y>.70?hair:skin):(abs(oP.x)>.175&&(oP.y>.56||oP.y<.27)&&oP.z>-.1?skin:vC);if(oP.y<.055)k=oP.y<-.36?mix(vec3(.75),vec3(.04),step(.5,h1(vec2(id,4.)))):mix(vec3(.05,.07,.13),vec3(.035,.03,.03),step(.5,h1(vec2(id,5.))));if(oP.z<-.165)k=vec3(.20,.06,.02);
    vec3 L=normalize(vec3(0.,10.,1.)-wP);float l=.10+.75*max(dot(N,L),0.)+.22*max(dot(N,normalize(vec3(-wP.x,1.,-wP.z))),0.);k=mix(vec3(dot(k,vec3(.3,.5,.2))),k,.8);l*=mix(.46,.13,far);
    vec3 o=k*l+vec3(.9,.45,.18)*.05*pow(1.-max(dot(N,V),0.),3.);if(head)o+=vec3(2.4)*step(.9975,h1(vec2(id,floor(uTime*3.+vS*9.))));
    O=vec4(pow(o/(o+.75)*1.45,vec3(1./2.2)),1.);return;}
  if(uMat==4){ /* the bowl: LED board, concrete steps, back wall with lamps */
    float a=atan(wP.x,-wP.z)*13.,y=wP.y,r=length(wP.xz);vec3 k;
    if(r<12.75){k=vec3(.03,.02,.016)+vec3(.05,.025,.01)*smoothstep(.95,0.,y);float led=smoothstep(.93,.96,y)*smoothstep(1.34,1.31,y);k=mix(k,vec3(1.,.36,.07)*(.35+.3*step(.5,fract(a*.35-uTime*.12))),led);}
    else if(r<23.4)k=vec3(.030,.021,.018)*(.4+.8*max(N.y,0.))*mix(1.,.45,smoothstep(12.5,21.,r));
    else{k=vec3(.012,.009,.009)*smoothstep(14.,5.,y);}
    O=vec4(pow(k/(k+.75)*1.35,vec3(1./2.2)),1.);return;}
  if(uMat==1){ /* leather ball: seams and pebbles */
    vec3 n=normalize(oP);float w=.02;float s=max(max(ln(n.x,w),ln(n.y,w)),ln(abs(n.x)-(.46+.42*n.y*n.y),w*1.15));
    vec3 q=n*46.;float fd=uPeb*(1.-smoothstep(.25,.9,length(fwidth(q))));vec3 cell=floor(q),f=fract(q)-.5;float pb=smoothstep(.5,.1,length(f))*(.6+.4*h3(cell));
    N=normalize(N+(1.-s)*fd*.20*f*(1.-pb));
    c=mix(vec3(.80,.24,.045)*(.86+.2*pb*fd)*(.92+.16*ns(n.xy*5.+n.z*3.)),vec3(.012,.01,.01),s);ro=mix(.52,.75,s);}
  if(uMat==2){ /* hardwood with painted lines */
    vec2 p=wP.xz;float col=floor(p.x/.11),z=p.y+h1(vec2(col,1.))*3.,b=floor(z/1.6);float t=h1(vec2(col,b));float gr=ns(vec2(p.x*70.+t*40.,p.y*2.2+t*9.))*.6+ns(vec2(p.x*190.,p.y*7.))*.4;
    c=mix(vec3(.50,.255,.095),vec3(.66,.37,.155),t*.6+gr*.4);float fd=1.-smoothstep(.02,.07,length(fwidth(p)));c*=1.-.45*fd*max(ln(fract(p.x/.11)*.11,.0016),ln(fract(z/1.6)*1.6,.002));
    float in1=step(abs(p.x),2.44)*step(-1.575,p.y)*step(p.y,4.19);c=mix(c,vec3(.33,.085,.025)*(.8+.35*gr),in1*.86);
    float out1=max(step(7.62,abs(p.x)),step(p.y,-1.575));c=mix(c,vec3(.045,.03,.026),out1*.93);
    float inside=(1.-out1),L=0.;float d=length(p),d2=length(p-vec2(0.,4.19));
    L=max(L,ln(p.y+1.575,.025)*step(abs(p.x),7.65));L=max(L,ln(abs(p.x)-7.62,.025)*step(-1.575,p.y));
    L=max(L,inside*ln(abs(p.x)-2.44,.025)*step(p.y,4.215));L=max(L,ln(p.y-4.19,.025)*step(abs(p.x),2.44));
    L=max(L,ln(d2-1.83,.025)*max(step(4.19,p.y),step(.5,fract(atan(p.x,p.y-4.19)*5.))));L=max(L,inside*ln(d-7.24,.025)*step(2.75,p.y));L=max(L,inside*ln(abs(p.x)-6.7,.025)*step(p.y,2.75));
    L=max(L,ln(d-1.22,.025)*step(-.05,p.y));c=mix(c,vec3(.86,.83,.77),L*.95);ro=.24+gr*.10;}
  if(uMat==3){ /* glass backboard with its painted frame */
    vec2 p=wP.xy-vec2(0.,3.475);float ed=max(abs(p.x)-.87,abs(p.y)-.49);vec2 q=abs(p-vec2(0.,-.19));float sq=max(q.x-.28,q.y-.205);float m=max(smoothstep(-.004,.004,ed),1.-smoothstep(.020,.026,abs(sq)));
    c=mix(vec3(.55,.65,.68),vec3(.93),m);al=mix(.11,.96,m);ro=.06;}
  vec3 Ld=uLight-wP;float dl=length(Ld);Ld/=dl;float sh=shadow(N);
  vec3 F0=mix(vec3(.04),c,me),dif=c*(1.-me);float nv=max(dot(N,V),.001);vec3 o=vec3(0.);
  for(int i=0;i<3;i++){vec3 L=i==0?Ld:i==1?normalize(vec3(-.7,.55,.5)):normalize(vec3(.75,.5,-.6));vec3 lc=i==0?vec3(3.5,3.2,2.75)*sh*clamp(130./(dl*dl),0.,1.7):i==1?vec3(.38,.42,.55):vec3(.85,.42,.18);
    vec3 H=normalize(L+V);float nl=max(dot(N,L),0.),nh=max(dot(N,H),0.),a=ro*ro,a2=a*a,dn=nh*nh*(a2-1.)+1.,D=a2/(3.1416*dn*dn),k=a*.5,G=.25/((nl*(1.-k)+k)*(nv*(1.-k)+k));vec3 F=F0+(1.-F0)*pow(1.-max(dot(H,V),0.),5.);o+=(dif/3.1416+D*G*F)*lc*nl;}
  o+=dif*mix(vec3(.13,.075,.04),vec3(.15,.15,.17),N.y*.5+.5);
  vec3 F=F0+(max(vec3(1.-ro),F0)-F0)*pow(1.-nv,5.);o+=env(reflect(-V,N))*F*(1.-ro*.75);
  if(uMat==3){al=clamp(al+max(F.r,.0)*.7,0.,1.);}
  if(uMat==2)al=mix(.90,.62,pow(1.-nv,3.));
  o+=c*uGlow;o*=1.05;o=(o*(2.51*o+.03))/(o*(2.43*o+.59)+.14);
  O=vec4(pow(clamp(o,0.,1.),vec3(1./2.2)),al);}`;
  const SV=`#version 300 es
${PLACE}void main(){vec3 p,n;place(p,n);gl_Position=uL*uM*vec4(p,1.);}`,SF=`#version 300 es
precision mediump float;void main(){}`;
  const prog=(v,f)=>{const p=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(o)||'shader');gl.attachShader(p,o)}
    gl.bindAttribLocation(p,0,'aP');gl.bindAttribLocation(p,1,'aN');gl.bindAttribLocation(p,2,'aI');gl.bindAttribLocation(p,3,'aC');gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p)||'link');const u={};for(let i=0,n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);i<n;i++){const a=gl.getActiveUniform(p,i).name;u[a]=gl.getUniformLocation(p,a)}return{p,u}};
  let A,B;try{A=prog(VS,FS);B=prog(SV,SF)}catch(e){console.warn('3D court unavailable:',e.message);gl.getExtension('WEBGL_lose_context')?.loseContext();return null}
  /* ---- high-poly meshes ---- */
  let tris=0;
  const mesh=(v,ix,dyn)=>{const vao=gl.createVertexArray(),vb=gl.createBuffer(),ib=gl.createBuffer();gl.bindVertexArray(vao);gl.bindBuffer(gl.ARRAY_BUFFER,vb);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(v),dyn?gl.DYNAMIC_DRAW:gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,3,gl.FLOAT,false,24,0);gl.enableVertexAttribArray(1);gl.vertexAttribPointer(1,3,gl.FLOAT,false,24,12);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ib);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint32Array(ix),gl.STATIC_DRAW);gl.bindVertexArray(null);tris+=ix.length/3;return{vao,vb,n:ix.length}};
  /* many copies of one mesh; each copy has 7 numbers of its own */
  const copies=([v,ix],data,kind,dyn)=>{const m=mesh(v,ix);m.cnt=data.length/7;m.kind=kind;tris+=ix.length/3*(m.cnt-1);m.ib=gl.createBuffer();gl.bindVertexArray(m.vao);gl.bindBuffer(gl.ARRAY_BUFFER,m.ib);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(data),dyn?gl.DYNAMIC_DRAW:gl.STATIC_DRAW);
    for(const[l,s,o]of[[2,4,0],[3,3,16]]){gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,s,gl.FLOAT,false,28,o);gl.vertexAttribDivisor(l,1)}gl.bindVertexArray(null);return m};
  /* join parts into one mesh: [data, position, scale] */
  const join=parts=>{const v=[],ix=[];for(const[[a,b],p=[0,0,0],s=[1,1,1]]of parts){const b0=v.length/6;for(let i=0;i<a.length;i+=6){const n=nrm([a[i+3]/s[0],a[i+4]/s[1],a[i+5]/s[2]]);v.push(a[i]*s[0]+p[0],a[i+1]*s[1]+p[1],a[i+2]*s[2]+p[2],n[0],n[1],n[2])}for(const q of b)ix.push(q+b0)}return[v,ix]};
  const grid=(nu,nv,f)=>{const v=[],ix=[];for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++)v.push(...f(i/nu,j/nv));for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=j*(nu+1)+i,b=a+nu+1;ix.push(a,b,a+1,a+1,b,b+1)}return[v,ix]};
  const TAU=Math.PI*2,sphD=(nu,nv)=>grid(nu,nv,(u,v)=>{const a=u*TAU,b=v*Math.PI,x=Math.sin(b)*Math.cos(a),y=Math.cos(b),z=Math.sin(b)*Math.sin(a);return[x,y,z,x,y,z]}),sphere=(nu,nv)=>mesh(...sphD(nu,nv));
  /* the ball: seams are real grooves cut into the surface */
  const groove=(x,y,z)=>{const g=d=>{const q=Math.max(0,1-Math.abs(d)/.038);return q*q*(3-2*q)};return 1-.017*Math.max(g(x),g(y),g(Math.abs(x)-(.46+.42*y*y)))};
  const ballD=(nu,nv)=>grid(nu,nv,(u,v)=>{const P=(u,v)=>{const a=u*TAU,b=v*Math.PI,x=Math.sin(b)*Math.cos(a),y=Math.cos(b),z=Math.sin(b)*Math.sin(a),r=groove(x,y,z);return[x*r,y*r,z*r]},p=P(u,v);if(v<.004||v>.996)return[...p,...nrm(p)];const e=.0006;let n=nrm(crs(sub(P(u,v+e),P(u,v-e)),sub(P(u+e,v),P(u-e,v))));if(n[0]*p[0]+n[1]*p[1]+n[2]*p[2]<0)n=n.map(q=>-q);return[...p,...n]});
  const torD=(R0,r,nu,nv)=>grid(nu,nv,(u,v)=>{const a=u*TAU,b=v*TAU,cx=Math.cos(a),cz=Math.sin(a),k=Math.cos(b),y=Math.sin(b);return[(R0+r*k)*cx,r*y,(R0+r*k)*cz,k*cx,y,k*cz]}),torus=(...a)=>mesh(...torD(...a));
  /* box with rounded edges: cube faces pushed out from an inner box */
  const rbox=(...a)=>mesh(...rboxD(...a)),rboxD=(x,y,z,r,n=7)=>{const v=[],ix=[],h=[x/2-r,y/2-r,z/2-r];
    const st=[];for(let i=0;i<=n;i++)st.push([-1,-Math.cos(i/n*Math.PI/2)]);for(let i=0;i<=n;i++)st.push([1,Math.sin(i/n*Math.PI/2)]);const m=st.length;
    for(let f=0;f<6;f++){const ax=f>>1,sg=f&1?1:-1,u=(ax+1)%3,w=(ax+2)%3,b0=v.length/6;for(let j=0;j<m;j++)for(let i=0;i<m;i++){const d=[0,0,0];d[ax]=sg;d[u]=Math.tan(Math.asin(st[i][1])*.5)/Math.tan(Math.PI/4);d[w]=Math.tan(Math.asin(st[j][1])*.5)/Math.tan(Math.PI/4);const nn=nrm(d),p=[0,0,0];p[ax]=sg*h[ax]+nn[ax]*r;p[u]=st[i][0]*h[u]+nn[u]*r;p[w]=st[j][0]*h[w]+nn[w]*r;v.push(...p,...nn)}
      for(let j=0;j<m-1;j++)for(let i=0;i<m-1;i++){const a=b0+j*m+i,b=a+m;ix.push(a,a+1,b,a+1,b+1,b)}}return[v,ix]};
  const tube=(...a)=>mesh(...tubeD(...a)),tubeD=(a,b,r,nu=96)=>{const d=nrm(sub(b,a)),s=nrm(crs(d,Math.abs(d[1])>.9?[1,0,0]:[0,1,0])),t=crs(d,s);return grid(nu,1,(u,v)=>{const c=Math.cos(u*TAU),q=Math.sin(u*TAU),n=[0,1,2].map(i=>s[i]*c+t[i]*q);return[...[0,1,2].map(i=>a[i]+(b[i]-a[i])*v+n[i]*r),...n]})};
  const BALL=mesh(...(court3D.ball||(court3D.ball=ballD(384,240)))),BALL2=sphere(56,40),FLOOR=mesh([-13,0,-13,0,1,0,13,0,-13,0,1,0,13,0,13,0,1,0,-13,0,13,0,1,0],[0,2,1,0,3,2]),WALL=mesh(...grid(96,1,(u,v)=>{const a=u*TAU;return[Math.sin(a)*12.6,v*1.35,Math.cos(a)*12.6,-Math.sin(a),0,-Math.cos(a)]})),BACK=mesh(...grid(96,1,(u,v)=>{const a=u*TAU;return[Math.sin(a)*24,v*16,Math.cos(a)*24,-Math.sin(a),0,-Math.cos(a)]})),GLASS=rbox(1.83,1.07,.03,.012,4);
  /* the stands: concrete steps, seats and fans with real bodies */
  const ROWS=12,prof=[[12.6,1.35],[12.95,1.35],[12.95,.95]];for(let r=0;r<ROWS;r++){const R=12.95+.82*(r+1),y=.95+.5*r;prof.push([R,y],[R,y+.5])}
  const BOWL=mesh(...(()=>{const v=[],ix=[],N=160;for(let k=0;k<prof.length-1;k++){const p=prof[k],q=prof[k+1],up=p[1]===q[1],b0=v.length/6;for(let i=0;i<=N;i++){const a=i/N*TAU,s=Math.sin(a),c=Math.cos(a);for(const w of[p,q])v.push(s*w[0],w[1],c*w[0],up?0:-s,up?1:0,up?0:-c);if(i<N){const e=b0+i*2;ix.push(e,e+1,e+2,e+2,e+1,e+3)}}}return[v,ix]})());
  const fanD=(up,q,legs)=>{const hi=q===1,S=(a,b)=>sphD(Math.max(6,a*q|0),Math.max(4,b*q|0)),arm=s=>{const el=up?[s*.30,.62,.06]:[s*.27,.27,.03],ha=up?[s*.22,.98,.10]:[s*.12,.13,.24],n=hi?12:q>.4?6:5;return[[tubeD([s*.19,.50,0],el,.05,n)],...(q>.4?[[S(12,8),el,[.052,.052,.052]]]:[]),[tubeD(el,ha,.038,n)],[S(12,10),ha,[.05,.06,.045]]]};
    return join([[S(28,18),[0,.27,0],[.205,.33,.135]],[S(20,12),[0,.49,-.005],[.225,.10,.105]],[tubeD([0,.52,0],[0,.68,.01],.05,hi?14:6)],[S(26,20),[0,.765,.012],[.092,.125,.108]],...(hi?[[S(8,6),[0,.755,.12],[.016,.025,.02]],[S(8,6),[-.092,.76,.01],[.014,.03,.02]],[S(8,6),[.092,.76,.01],[.014,.03,.02]]]:[]),...arm(1),...arm(-1),...(legs?[1,-1].flatMap(s=>[[tubeD([s*.09,.03,0],[s*.115,.02,.42],.075,hi?16:6)],[S(16,12),[s*.115,.015,.42],[.075,.075,.075]],[tubeD([s*.115,.01,.43],[s*.12,-.36,.40],.055,hi?16:6)],[S(16,12),[s*.12,-.385,.45],[.05,.045,.13]]]):[]),...(legs&&hi?[[rboxD(.48,.05,.46,.02,3),[0,-.085,.02]],...[[-.2,-.17],[.2,-.17],[-.2,.2],[.2,.2]].map(([x,z])=>[tubeD([x,-.1,z],[x,-.42,z],.013,10)])]:[]),...(hi?[[rboxD(.46,.52,.05,.02,2),[0,.24,-.2]]]:[])])};
  const fans=[[[],[],[]],[[],[],[]]],near=[[],[]],ultra=[[[],[]],[[],[]]],side=[[],[]],SH=[[.75,.24,.05],[.75,.24,.05],[.62,.58,.52],[.07,.10,.24],[.05,.05,.06],[.45,.07,.05],[.62,.58,.52],[.10,.25,.30]];let sd=7;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;
  for(let r=0;r<ROWS;r++){const R=13.4+.82*r,n=Math.floor(2.3*R/.6);for(let i=0;i<n;i++){if(rnd()<.05)continue;const a=(i/(n-1)-.5)*2.3+(rnd()-.5)*.008,c=SH[Math.floor(rnd()*SH.length)],b=.6+rnd()*.35,f=[Math.sin(a)*R,.95+.5*r+.36+rnd()*.07,-Math.cos(a)*R,rnd(),c[0]*b,c[1]*b,c[2]*b],k=rnd()<.24?1:0;fans[k][r<2?0:r<6?1:2].push(...f);ultra[k][r<4?0:1].push(...f);if(r<4)near[k].push(...f)}}
  /* two rows of courtside chairs on the floor */
  for(const[R,o]of[[9.4,0],[10.4,.5]]){const n=Math.floor(2.4*R/.68);for(let i=0;i<n;i++){if(rnd()<.06)continue;const a=((i+o)/n-.5)*2.4,c=SH[Math.floor(rnd()*SH.length)],b=.7+rnd()*.35;side[rnd()<.16?1:0].push(Math.sin(a)*R,.425,-Math.cos(a)*R,rnd(),c[0]*b,c[1]*b,c[2]*b)}}
  const T9=tris,row=q=>[0,1].map(k=>copies(fanD(k,q,1),side[k],1)),FANS=[...[0,1].flatMap(k=>[1,.5,.34].map((q,j)=>copies(fanD(k,q),fans[k][j],1))),...row(.5)];tris=T9;
  const FANS0=[...[0,1].flatMap(k=>[1,.5].map((q,j)=>copies(fanD(k,q),ultra[k][j],1))),...row(1)],T0=tris,lo=row(.34),FANS2=[...[0,1].map(k=>copies(fanD(k,.34),fans[k].flat(),1)),...lo],MIRR=[...[0,1].map(k=>copies(fanD(k,.34),near[k],1)),...lo];tris=T0;
  /* leather pebbles: thousands of tiny domes standing on the ball */
  const peb=[],NP=6400;for(let i=0;i<NP;i++){const y=1-2*(i+.5)/NP,r=Math.sqrt(1-y*y),a=i*2.399963,x=Math.cos(a)*r,z=Math.sin(a)*r;if(groove(x,y,z)<.9995)continue;peb.push(x*.9985,y*.9985,z*.9985,0,0,0,0)}
  const PEB=copies(grid(8,3,(u,v)=>{const a=u*TAU,b=v*Math.PI/2,s=Math.sin(b),c=Math.cos(b),n=nrm([Math.cos(a)*s/.0195,Math.sin(a)*s/.0195,c/.008+1e-6]);return[Math.cos(a)*s*.0195,Math.sin(a)*s*.0195,c*.008,...n]}),peb,3);
  /* roof: a steel truss ring carrying spotlights */
  const at=[];for(let i=0;i<27;i++){const a=(i-13)*.1;at.push(Math.sin(a)*19.5,9.3,-Math.cos(a)*19.5,0,0,0,0)}
  const TRUSS=copies(join([...[[.35,.25],[.35,-.25],[-.35,.25],[-.35,-.25]].map(([y,z])=>[tubeD([-1,y,z],[1,y,z],.045,20)]),...[-1,-.5,0,.5].flatMap((x,i)=>[[tubeD([x,-.35,.25],[x+.5,.35,.25],.025,14)],[tubeD([x,.35,-.25],[x+.5,-.35,-.25],.025,14)],[tubeD([x,.35,.25],[x,.35,-.25],.025,14)]]),
    ...[-.5,.5].flatMap(x=>[[tubeD([x,-.35,.1],[x,-.62,.2],.03,14)],[tubeD([x,-.62,-.02],[x,-.86,.42],.17,48)],[sphD(36,20),[x,-.62,-.02],[.17,.17,.17]]])]),at,4),
    LENS=copies(join([-.5,.5].map(x=>[sphD(36,20),[x,-.86,.42],[.155,.155,.155]])),at,4);
  /* scoreboard hanging over the far side, and the shot clock on the backboard */
  const JUMBO=rbox(4.6,1.6,.9,.12,14),CLOCK=rbox(.54,.34,.14,.035,10),RIG=mesh(...join([...[-1.8,1.8].map(x=>[tubeD([x,8.9,-9],[x,15,-9],.03,24)]),[torD(2.1,.06,220,24),[0,9.15,-9]],[torD(2.1,.06,220,24),[0,7.05,-9]],[tubeD([0,4.0,HOOP.board-.09],[0,4.15,HOOP.board-.09],.03,32)]]));
  const ringOf=(n,f)=>join([...Array(n)].map((_,i)=>{const a=(i+.25)/n*TAU;return f(Math.cos(a),Math.sin(a))}));
  const solids=[
    [mesh(...ringOf(16,(c,s)=>[torD(.0115,.0028,32,14),[c*(HOOP.R+.002),HOOP.y-.013,s*(HOOP.R+.002)]])),I,[.8,.8,.82],.3,.9],
    [mesh(...join([[-.075,-.01],[.075,-.01],[-.075,-.06],[.075,-.06]].map(([x,y])=>[sphD(28,18),[x,HOOP.y+y,HOOP.board+.023],[.011,.011,.006]]))),I,[.8,.8,.82],.25,.95],
    [mesh(...join([-1,1].flatMap(s=>[-.45,-.15,.15,.45].map(y=>[sphD(24,16),[s*.925,3.475+y,HOOP.board-.008],[.011,.011,.006]])))),I,[.35,.35,.37],.3,.9],
    [mesh(...join([-1,1].flatMap(s=>[-.35,.35].map(z=>[torD(.085,.035,56,28),[0,0,0]]).map((p,i)=>{const[v,x]=p[0],w=[];for(let k=0;k<v.length;k+=6)w.push(v[k+1]+s*.5,v[k]+.1,v[k+2]-3+(i?.5:-.5),v[k+4],v[k+3],v[k+5]);return[[w,x]]})))),I,[.03,.03,.03],.6,0],
    [torus(HOOP.R,HOOP.tube,320,40),T(0,HOOP.y,0),[.92,.17,.03],.3,.35],
    [rbox(.2,.13,.02,.008),T(0,HOOP.y-.035,HOOP.board+.012),[.85,.15,.03],.35,.4],
    [rbox(.13,.03,.15,.01),T(0,HOOP.y-.02,HOOP.board+.075),[.85,.15,.03],.35,.4],
    [rbox(1.87,.05,.06,.02),T(0,2.93,HOOP.board-.035),[.09,.09,.1],.5,.3],[rbox(1.87,.05,.05,.02),T(0,4.02,HOOP.board-.035),[.75,.75,.77],.3,.9],
    [rbox(.05,1.1,.05,.02),T(-.925,3.475,HOOP.board-.035),[.75,.75,.77],.3,.9],[rbox(.05,1.1,.05,.02),T(.925,3.475,HOOP.board-.035),[.75,.75,.77],.3,.9],
    [rbox(1.9,.13,.09,.035),T(0,2.89,HOOP.board-.03),[.62,.14,.03],.7,0],
    [tube([-.35,3.7,-.44],[-.16,3.15,-1.7],.028),I,[.5,.5,.53],.32,.9],[tube([.35,3.7,-.44],[.16,3.15,-1.7],.028),I,[.5,.5,.53],.32,.9],[tube([0,3.05,-.44],[0,2.9,-1.75],.055),I,[.5,.5,.53],.32,.9],
    [tube([0,3.3,-1.7],[0,.5,-2.7],.1,56),I,[.12,.12,.14],.4,.7],[rbox(1.1,.95,1.5,.12,16),T(0,.48,-3),[.55,.12,.025],.62,0],[rbox(.42,1.7,.42,.12,16),T(0,1.55,-2.36),[.55,.12,.025],.62,0]];
  const big=solids.slice(4);big[0]=[torus(HOOP.R,HOOP.tube,96,14),...solids[4].slice(1)];/* tiny parts are left out of shadows and reflections */
  /* ---- net: a hanging mesh of cords, simulated with springs ---- */
  const NC=16,NR=8,nodes=[],links=[],rr=j=>HOOP.R*(1-.40*Math.pow(j/(NR-1),.75)),drop=.43/(NR-1),cord=(n,k)=>grid(k,n,(u,v)=>[u*TAU,v,0,0,1,0]);
  for(let j=0;j<NR;j++)for(let i=0;i<NC;i++){const a=(i+(j%2)*.5)/NC*TAU,x=Math.cos(a)*rr(j),y=HOOP.y-.012-j*drop,z=Math.sin(a)*rr(j);nodes.push({p:[x,y,z],o:[x,y,z],h:[x,y,z],f:j===0})}
  for(let j=0;j<NR-1;j++)for(let i=0;i<NC;i++){const a=j*NC+i,k=j%2?[(i+1)%NC,i]:[i,(i+NC-1)%NC];for(const q of k)links.push([a,(j+1)*NC+q])}
  links.forEach(l=>l.push(Math.hypot(...sub(nodes[l[0]].p,nodes[l[1]].p))));
  const nv=new Float32Array(links.length*7),NET=copies(cord(30,14),nv,2,1),T1=tris,NET2=copies(cord(7,6),nv,2,1);tris=T1;
  function netStep(b){
    for(const n of nodes)if(!n.f)for(let i=0;i<3;i++){const v=(n.p[i]-n.o[i])*.968;n.o[i]=n.p[i];n.p[i]+=v+(i===1?-9.81*.35:0)*PH*PH*4+(n.h[i]-n.p[i])*.006}
    for(let it=0;it<3;it++){for(const[a,c,L]of links){const p=nodes[a],q=nodes[c],d=sub(q.p,p.p),l=Math.hypot(...d)||1e-6,e=(l-L)/l*(p.f?1:.5);if(l<L*.9||l>L)for(let i=0;i<3;i++){if(!p.f)p.p[i]+=d[i]*e;q.p[i]-=d[i]*e}}
      if(b)for(const n of nodes)if(!n.f){const d=sub(n.p,b),l=Math.hypot(...d)||1e-6,k=HOOP.ball+.006;if(l<k)for(let i=0;i<3;i++)n.p[i]=b[i]+d[i]/l*k}}
  }
  function netMesh(m){let o=0;for(const[a,c]of links){const p=nodes[a].p,q=nodes[c].p;nv[o]=p[0];nv[o+1]=p[1];nv[o+2]=p[2];nv[o+4]=q[0];nv[o+5]=q[1];nv[o+6]=q[2];o+=7}
    for(const x of m){gl.bindBuffer(gl.ARRAY_BUFFER,x.ib);gl.bufferSubData(gl.ARRAY_BUFFER,0,nv)}}
  for(let i=0;i<120;i++)netStep(null);
  /* ---- shadow map ---- */
  const SZ=1536,stex=gl.createTexture(),fbo=gl.createFramebuffer();gl.bindTexture(gl.TEXTURE_2D,stex);gl.texStorage2D(gl.TEXTURE_2D,1,gl.DEPTH_COMPONENT24,SZ,SZ);
  for(const[k,v]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_COMPARE_MODE,gl.COMPARE_REF_TO_TEXTURE],[gl.TEXTURE_COMPARE_FUNC,gl.LEQUAL]])gl.texParameteri(gl.TEXTURE_2D,k,v);
  gl.bindFramebuffer(gl.FRAMEBUFFER,fbo);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,stex,0);gl.drawBuffers([gl.NONE]);gl.readBuffer(gl.NONE);gl.bindFramebuffer(gl.FRAMEBUFFER,null);
  const LP=[2.6,9.5,5.2],LM=mul(persp(.95,1,4,16),look(LP,[0,1.4,1.2]));
  let scale=1,slow=0,frames=0,was=0,settled=0,level=0,low=0,spin=I;const setLevel=n=>{level=court3D.level=n;low=n>1;scale=[1,1,.83,.66,.5][n]};setLevel(court3D.level||0);
  const draw=(m,M,u)=>{gl.uniformMatrix4fv(u.uM,false,M);gl.uniform1i(u.uInst,m.kind||0);gl.bindVertexArray(m.vao);if(m.cnt)gl.drawElementsInstanced(gl.TRIANGLES,m.n,gl.UNSIGNED_INT,0,m.cnt);else gl.drawElements(gl.TRIANGLES,m.n,gl.UNSIGNED_INT,0)};
  const api={gl,get tris(){return Math.round(tris)},get scale(){return scale},get level(){return level},setLevel,netStep,
    spinBy(ax,t){spin=mul(rotAx(ax,t),spin)},
    dispose(){api.dead=1;gl.getExtension('WEBGL_lose_context')?.loseContext()},
    frame(ball,cam,time,ms,cheer=0,score=[0,0,10]){
      /* keep it smooth on slower phones: first use lighter models, then lower the resolution */
      if(ms&&ms<500&&!settled){slow+=ms;if(++frames===30||slow>1500){const av=slow/frames;slow=frames=0;if(was&&av>was*.9){setLevel(level-1);settled=1}else if(av>25&&level<4){was=av;setLevel(level+1)}else was=0}}
      const dpr=Math.min(devicePixelRatio||1,2)*scale,w=Math.max(2,Math.round(cv.clientWidth*dpr)),h=Math.max(2,Math.round(cv.clientHeight*dpr));if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}
      netMesh(low?[NET2]:[NET,NET2]);const BM=mul(T(...ball),mul(spin,T(0,0,0,HOOP.ball)));
      gl.enable(gl.DEPTH_TEST);gl.disable(gl.BLEND);gl.depthMask(true);
      gl.bindFramebuffer(gl.FRAMEBUFFER,fbo);gl.viewport(0,0,SZ,SZ);gl.clear(gl.DEPTH_BUFFER_BIT);gl.useProgram(B.p);gl.uniformMatrix4fv(B.u.uL,false,LM);gl.enable(gl.POLYGON_OFFSET_FILL);gl.polygonOffset(1.5,2);
      draw(BALL2,BM,B.u);draw(NET2,I,B.u);for(const s of big)draw(s[0],s[1],B.u);gl.disable(gl.POLYGON_OFFSET_FILL);
      gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,w,h);gl.clearColor(.03,.02,.02,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
      const asp=w/h,fov=2*Math.atan(Math.tan(cam.fov/2)*Math.max(1,1.05/asp)),VP=mul(persp(fov,asp,.25,48),look(cam.eye,cam.at)),u=A.u;
      gl.useProgram(A.p);gl.uniformMatrix4fv(u.uVP,false,VP);gl.uniformMatrix4fv(u.uL,false,LM);gl.uniform3fv(u.uLight,LP);gl.uniform1f(u.uTime,time);gl.uniform1f(u.uCheer,cheer);gl.uniform3fv(u.uScore,score);gl.uniform1f(u.uPeb,1);gl.uniform1f(u.uGlow,0);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,stex);gl.uniform1i(u.uSh,0);
      const mat=(id,c,r,m)=>{gl.uniform1i(u.uMat,id);gl.uniform3fv(u.uCol,c);gl.uniform1f(u.uRough,r);gl.uniform1f(u.uMetal,m)};
      const things=hi=>{for(const s of hi?solids:big){mat(0,s[2],s[3],s[4]);draw(s[0],s[1],u)}mat(1,[1,1,1],.5,0);const fine=hi&&!level;gl.uniform1f(u.uPeb,fine?0:1);draw(hi?BALL:BALL2,BM,u);if(fine)draw(PEB,BM,u);
        mat(6,[1,1,1],.4,.3);gl.uniform2f(u.uDim,.24,.14);draw(CLOCK,T(0,4.27,HOOP.board-.09),u);gl.uniform2f(u.uDim,2.12,.64);draw(JUMBO,T(0,8.1,-9),u);mat(0,[.3,.3,.32],.4,.8);draw(RIG,I,u);if(hi){mat(0,[.34,.34,.37],.45,.5);draw(TRUSS,I,u);gl.uniform1f(u.uGlow,2.5);mat(0,[1,.9,.72],.5,0);draw(LENS,I,u);gl.uniform1f(u.uGlow,0)}mat(0,[.9,.89,.86],.8,0);draw(hi?NET:NET2,I,u)},stands=set=>{mat(5,[1,1,1],1,0);for(const f of set)draw(f,I,u);mat(4,[1,1,1],1,0);draw(WALL,I,u);draw(BOWL,I,u);draw(BACK,I,u)};
      const glass=()=>{gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);gl.depthMask(false);mat(3,[1,1,1],.06,0);draw(GLASS,T(0,3.475,HOOP.board-.016),u);gl.depthMask(true)};
      /* solid things, their mirror image, then the varnished floor over the mirror image */
      gl.uniform3fv(u.uEye,cam.eye);gl.uniform1f(u.uFlip,1);things(!low);gl.uniform1f(u.uFlip,-1);things(0);stands(MIRR);glass();
      gl.uniform1f(u.uFlip,1);mat(2,[1,1,1],.3,0);draw(FLOOR,I,u);gl.disable(gl.BLEND);stands(low?FANS2:level?FANS:FANS0);glass();gl.disable(gl.BLEND);gl.bindVertexArray(null)}
  };
  return COURT=api;
}

