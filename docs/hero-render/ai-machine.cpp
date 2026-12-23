// ภาพเปิดหน้าแรก: เอกสารบนสายพานเข้าเครื่องประมวลผล AI แล้วออกมาเป็น dashboard และแชทตอบคำถาม (path tracer + SDF)
// clang++ -std=c++17 -O3 -ffast-math ai-machine.cpp -o ai-machine && ./ai-machine <w> <h> <0=wide 1=tall> <spp> out.ppm
#include <cmath>
#include <cstdio>
#include <cstdlib>
#include <vector>
#include <thread>
#include <atomic>
#include <algorithm>
using namespace std; typedef float F;
struct V{F x,y,z;};
static V operator+(V a,V b){return{a.x+b.x,a.y+b.y,a.z+b.z};} static V operator-(V a,V b){return{a.x-b.x,a.y-b.y,a.z-b.z};}
static V operator*(V a,F s){return{a.x*s,a.y*s,a.z*s};} static V operator*(V a,V b){return{a.x*b.x,a.y*b.y,a.z*b.z};}
static F dot(V a,V b){return a.x*b.x+a.y*b.y+a.z*b.z;} static F len(V a){return sqrtf(dot(a,a));} static V nrm(V a){return a*(1/len(a));}
static V cross(V a,V b){return{a.y*b.z-a.z*b.y,a.z*b.x-a.x*b.z,a.x*b.y-a.y*b.x};}
static F cl(F x,F a=0,F b=1){return x<a?a:x>b?b:x;} static V mix(V a,V b,F t){return a*(1-t)+b*t;} static F ss(F a,F b,F x){x=cl((x-a)/(b-a));return x*x*(3-2*x);}
static F hy(F a,F b){return sqrtf(a*a+b*b);}
static V hex(unsigned h){auto f=[](F c){return powf(c/255,2.2f);};return{f((h>>16)&255),f((h>>8)&255),f(h&255)};}
struct Rng{unsigned long long s;F operator()(){s^=s<<13;s^=s>>7;s^=s<<17;return ((s>>20)&0xffffff)/16777216.f;}};
enum{FLOOR,WHITE,NAVY,BLUE,STEEL,DARK,GLOW,BOARD,CHIP,GOLD,ALU,RUBBER,PAPER,SCREEN,BELT};
struct R{F d;int m;}; static inline void U(R&r,F d,int m){if(d<r.d){r.d=d;r.m=m;}}
static F box(V p,V b,F r){V q{fabsf(p.x)-b.x+r,fabsf(p.y)-b.y+r,fabsf(p.z)-b.z+r};V m{max(q.x,0.f),max(q.y,0.f),max(q.z,0.f)};return len(m)+min(max(q.x,max(q.y,q.z)),0.f)-r;}
static F cyl2(F rad,F ax,F R0,F h,F r){F a=rad-R0+r,b=fabsf(ax)-h+r;return hy(max(a,0.f),max(b,0.f))+min(max(a,b),0.f)-r;}
static F cylY(V p,F R0,F h,F r){return cyl2(hy(p.x,p.z),p.y,R0,h,r);} static F cylZ(V p,F R0,F h,F r){return cyl2(hy(p.x,p.y),p.z,R0,h,r);}
// 2D แคปซูลเรียว ยาว L รัศมี a->b ตามแกน x
static F ucap(F x,F y,F L,F a,F b){y=fabsf(y);F k=(a-b)/L,c=sqrtf(1-k*k);F t=(x+ y*k/c);t=cl(t/L);return hy(x-t*L,y)-(a+(b-a)*t);}
static F extr(F d2,F z,F h,F r){F a=d2+r,b=fabsf(z)-h+r;return hy(max(a,0.f),max(b,0.f))+min(max(a,b),0.f)-r;}
static F cone(V p,F L,F a,F b,F r){F t=cl(p.x/L);F R0=a+(b-a)*t;return cyl2(hy(p.y,p.z),p.x-L/2,R0,L/2,r)*.95f;} // ตามแกน x
static F seg(V p,V a,V b,F r){V q=p-a,d=b-a;return len(q-d*cl(dot(q,d)/dot(d,d)))-r;}
struct Arm{V o;F yaw,ex,ey,wx,wy;bool chip;F c,s;V bc;F br;};
static vector<Arm> arms;
static void arm(V p,const Arm&A,R&r){
  F bd=len(p-A.bc)-A.br; if(bd>.4f){U(r,bd,WHITE);return;}
  p=p-A.o; {F x=A.c*p.x-A.s*p.z,z=A.s*p.x+A.c*p.z;p.x=x;p.z=z;}
  const F SX=.16f,SY=1.22f; F az=fabsf(p.z);
  // ฐาน
  F bb=hy(hy(p.x,p.z),p.y-.55f)-1.35f;
  if(bb<.3f){
    U(r,cylY(p-V{0,.06f,0},.74f,.06f,.02f),STEEL);
    {F a=atan2f(p.z,p.x),n=6.2831853f/8;a=a-n*roundf(a/n);F q=hy(p.x,p.z);U(r,cylY(V{q*cosf(a)-.65f,p.y-.14f,q*sinf(a)},.045f,.035f,.01f),DARK);}
    F h=cl((p.y-.12f)/.55f);U(r,cyl2(hy(p.x,p.z),p.y-.38f,.56f-.10f*h,.27f,.05f)*.95f,WHITE);
    U(r,cylY(p-V{0,.68f,0},.45f,.03f,.01f),DARK);
    U(r,cylY(p-V{0,.79f,0},.50f,.085f,.04f),WHITE);
    F t=box(p-V{.05f,1.02f,0},{.36f,.24f,.29f},.09f);U(r,t,WHITE);
    U(r,box(p-V{-.42f,.98f,0},{.16f,.17f,.17f},.04f),DARK);
  } else U(r,bb,WHITE);
  // ไหล่
  V q=p-V{SX,SY,0};
  U(r,cylZ(q,.37f,.33f,.03f),WHITE); U(r,cylZ(q,.30f,.40f,.02f),NAVY); U(r,cylZ(q,.13f,.425f,.015f),STEEL);
  {F a=atan2f(q.y,q.x),n=6.2831853f/8;a=a-n*roundf(a/n);F l=hy(q.x,q.y);U(r,cylZ(V{l*cosf(a)-.215f,l*sinf(a),az-.40f},.026f,.016f,.006f),STEEL);}
  // ต้นแขน
  F dx=A.ex-SX,dy=A.ey-SY,L=hy(dx,dy),c=dx/L,s=dy/L; V u{q.x*c+q.y*s,-q.x*s+q.y*c,q.z};
  {F d2=ucap(u.x,u.y,L,.33f,.255f);F body=extr(d2,u.z,.185f,.055f);
   F in=ucap(u.x-.36f,u.y,L-.70f,.165f,.125f);F rec=extr(in,fabsf(u.z)-.20f,.05f,.02f);body=max(body,-rec);
   U(r,body,WHITE); U(r,extr(in+.03f,fabsf(u.z)-.150f,.012f,.004f),BLUE);
   U(r,extr(fabsf(d2+.0f)-.004f,u.z,.012f,.003f),DARK);}
  // ข้อศอก
  V e=p-V{A.ex,A.ey,0};
  U(r,cylZ(e,.275f,.27f,.03f),WHITE);U(r,cylZ(e,.215f,.33f,.02f),NAVY);U(r,cylZ(e,.095f,.35f,.01f),STEEL);
  F fx=A.wx-A.ex,fy=A.wy-A.ey,M=hy(fx,fy),fc=fx/M,fs=fy/M; V f{e.x*fc+e.y*fs,-e.x*fs+e.y*fc,e.z}; V g=f-V{0,.13f,0};
  U(r,box(g-V{-.02f,.02f,0},{.31f,.235f,.225f},.08f),WHITE);
  U(r,cone(V{-(g.x+.30f),g.y-.02f,g.z},.26f,.175f,.165f,.03f),DARK); U(r,cone(V{-(g.x+.54f),g.y-.02f,g.z},.05f,.13f,.12f,.02f),STEEL);
  U(r,cone(g-V{.28f,0,0},.10f,.205f,.20f,.02f),NAVY);
  U(r,cone(g-V{.37f,0,0},M-.72f,.185f,.135f,.03f),WHITE);
  U(r,cone(g-V{M-.36f,0,0},.05f,.142f,.142f,.01f),BLUE);
  // ข้อมือ
  {V w=f-V{M,.05f,0};U(r,box(V{w.x+.18f,w.y-.04f,fabsf(w.z)-.125f},{.19f,.105f,.035f},.03f),WHITE);}
  V w=p-V{A.wx,A.wy,0};{F x=w.x+.05f*fs,y=w.y-.05f*fc;w.x=x;w.y=y;}
  U(r,cylZ(w,.125f,.175f,.02f),NAVY);U(r,cylZ(w,.055f,.19f,.008f),STEEL);
  // หัวจับ
  U(r,cylY(w-V{0,-.16f,0},.088f,.12f,.015f),WHITE); U(r,cylY(w-V{0,-.30f,0},.115f,.03f,.008f),STEEL);
  U(r,cylY(w-V{0,-.345f,0},.095f,.014f,.004f),GLOW); U(r,cylY(w-V{0,-.385f,0},.12f,.026f,.008f),DARK);
  U(r,box(w-V{0,-.47f,0},{.235f,.062f,.09f},.018f),ALU);
  {V k{fabsf(w.x)-.205f,w.y+.63f,w.z};U(r,box(k,{.03f,.12f,.06f},.012f),DARK);U(r,box(k-V{-.02f,-.10f,0},{.03f,.022f,.05f},.006f),RUBBER);}
  if(A.chip){U(r,box(w-V{0,-.735f,0},{.185f,.016f,.185f},.006f),BOARD);U(r,box(w-V{0,-.707f,0},{.12f,.016f,.12f},.012f),ALU);U(r,box(w-V{0,-.752f,0},{.15f,.006f,.15f},.002f),GOLD);}
  // สายไฟ
  {V a{-.2f,1.25f,.0f};V pts[7];V p0{-.36f,1.05f,.26f},p1{A.ex-1.05f,A.ey-.45f,.36f},p2{A.ex-.28f,A.ey+.55f,.33f},p3{A.ex+.45f*fc-.13f*fs,A.ey+.45f*fs+.24f*fc,.17f};(void)a;
   F lb=len(p-V{A.ex-.45f,(A.ey+1.05f)/2,.3f})-1.45f;
   if(lb<.2f){for(int i=0;i<7;i++){F t=i/6.f,m=1-t;pts[i]=p0*(m*m*m)+p1*(3*m*m*t)+p2*(3*m*t*t)+p3*(t*t*t);}
    F d=1e9;for(int i=0;i<6;i++)d=min(d,seg(p,pts[i],pts[i+1],.045f));U(r,d,RUBBER);} else U(r,lb+.1f,RUBBER);}
}
static const F BY=.62f,MX=1.15f,FZ=.90f; // ผิวสายพาน, กลางเครื่อง, หน้าเครื่อง
struct Doc{V c;F tilt;int k;V h;}; static vector<Doc> docs; // k: 0=เอกสาร 1=กราฟ 2=แชท
static V loc(V p,const Doc&d){V q=p-d.c;F c=cosf(d.tilt),s=sinf(d.tilt);return{q.x,q.y*c-q.z*s,q.y*s+q.z*c};}
static R map(V p){
  R r{p.y,FLOOR};
  F bd=box(p-V{1.55f,.33f,0},{2.65f,.36f,.62f},0);
  if(bd>.25f)U(r,bd,WHITE);else{ // สายพาน
    V q=p-V{1.55f,0,0};
    U(r,extr(max(fabsf(q.y-(BY-.075f))-.075f,fabsf(q.x)-2.50f),q.z,.46f,.02f),BELT);
    {V k{q.x,q.y-.535f,fabsf(q.z)-.53f};U(r,box(k,{2.58f,.115f,.045f},.02f),WHITE);U(r,box(k-V{0,0,.043f},{2.48f,.014f,.006f},.003f),GLOW);}
    {F n=1.95f;F x=q.x-n*cl(roundf(q.x/n),-1,1);V k{fabsf(x)-0.f,q.y-.21f,fabsf(q.z)-.44f};U(r,box(k,{.06f,.21f,.05f},.012f),STEEL);U(r,box(k-V{0,-.19f,0},{.12f,.02f,.09f},.008f),DARK);}
  }
  V m=p-V{MX,0,0}; bd=box(m-V{0,1.22f,0},{1.05f,1.25f,1.05f},0);
  if(bd>.25f)U(r,bd,WHITE);else{ // เครื่องประมวลผล AI
    F b=box(m-V{0,1.17f,0},{.95f,1.03f,.85f},.10f);
    F t=box(m-V{0,1.02f,0},{1.4f,.46f,.56f},.05f); b=max(b,-t);
    b=max(b,-(box(m-V{0,1.24f,.92f},{.82f,.62f,.12f},.04f)));
    U(r,b,WHITE);
    U(r,box(m-V{0,.09f,0},{.90f,.09f,.80f},.02f),DARK);
    // ขอบเรืองแสงรอบช่องเข้า-ออก
    {F d2=box(V{0,m.y-1.02f,m.z},{1,.475f,.575f},.05f);U(r,max(fabsf(d2)-.012f,fabsf(fabsf(m.x)-.945f)-.014f),GLOW);}
    // แผงวงจรด้านหน้า + ชิป AI
    V f=m-V{0,1.24f,.80f};
    U(r,box(f,{.80f,.60f,.03f},.02f),BOARD);
    U(r,box(f-V{0,0,.05f},{.255f,.255f,.05f},.02f),ALU); U(r,box(f-V{0,0,.085f},{.215f,.215f,.04f},.015f),CHIP);
    {V k{fabsf(f.x)-.73f,fabsf(f.y)-.53f,f.z-.03f};U(r,cylZ(k,.022f,.012f,.004f),STEEL);}
    // ฝาบนและครีบระบายความร้อน
    {V k=m-V{0,2.24f,-.05f};F fb=box(k,{.66f,.09f,.52f},.015f);if(fb<.12f){F n=.10f;F x=k.x-n*roundf(k.x/n);fb=max(fb,-(max(fabsf(x)-.028f,-(k.y+.04f))))*.9f;}U(r,fb,NAVY);}
    U(r,box(m-V{0,.36f,.853f},{.80f,.012f,.008f},.004f),BLUE);
  }
  for(auto&d:docs){V q=loc(p,d);F b=box(q,d.h,d.k?.03f:.006f);if(d.k)U(r,b,SCREEN);else U(r,b,PAPER);
    V k=p-V{d.c.x,BY+.035f,d.c.z};U(r,box(k,{d.h.x*.8f,.035f,.13f},.015f),d.k?ALU:NAVY);}
  for(auto&a:arms)arm(p,a,r);
  return r;
}
static V N(V p,F e){V n{0,0,0};const V k[4]={{1,-1,-1},{-1,-1,1},{-1,1,-1},{1,1,1}};for(auto&a:k)n=n+a*map(p+a*e).d;return nrm(n);}
static bool march(V o,V d,F tm,F&t,int&m,F eps){for(int i=0;i<260&&t<tm;i++){R r=map(o+d*t);if(r.d<eps*(1+t*.15f)){m=r.m;return true;}t+=r.d*.93f;}return false;}
static V BGL=hex(0xf4f8fc),BGR=hex(0x86add0); static int SW;
static V KEY; static const F COSK=.985f;
static V env(V d){ // สตูดิโอ: ไฟกล่องใหญ่ด้านบน + ผนังฟ้าอ่อน
  V c=mix(V{.34f,.44f,.57f},V{.50f,.60f,.74f},ss(-.1f,.8f,d.y));
  if(d.y>.05f){F u=d.x/d.y,v=d.z/d.y; F s1=ss(1.0f,.85f,fabsf(u+.9f))*ss(.55f,.45f,fabsf(v-.7f));F s2=ss(.35f,.28f,fabsf(u-1.9f))*ss(1.8f,1.6f,fabsf(v));c=c+V{3.2f,3.3f,3.4f}*s1+V{2.2f,2.4f,2.7f}*s2;}
  c=c*(1-.55f*ss(.3f,.9f,-d.z)*ss(.35f,.0f,fabsf(d.y-.15f))); // แถบมืดด้านหลังให้โลหะมีมิติ
  return c;}
struct Mat{V a;F rough,f0,metal;V e;};
// ลายวงจร: เส้นออกจากซ็อกเก็ต 4 ด้าน หักมุม 45 องศา
static F trace(F x,F z,F&along){F best=1e9;along=0;for(int s=0;s<4;s++){F u=s==0?x:s==1?-x:s==2?z:-z,v=s<2?z:x;if(u<.38f)continue;
  for(int i=-7;i<=7;i++){F v0=i*.046f,k=s<2?3.0f:4.6f,v1=v0*k,a=.50f+.028f*(7-abs(i)),b=a+fabsf(v1-v0);F e=(s<2?1.62f:.98f)-.05f*((i*5+20)%4);if(u>e+.03f)continue;
   F t;if(u<a)t=fabsf(v-v0);else if(u<b)t=fabsf(v-(v0+(i<0?-1:1)*(u-a)))*.7071f;else t=fabsf(v-v1);
   F dot0=fabsf(hy(u-e,v-v1)-.014f)-.0f;if(u>e-.02f)t=min(max(t,u-e),dot0);if(t<best){best=t;along=u+i*.37f+s*1.3f;}}}return best;}
static Mat mat(int m,V p){switch(m){
  case FLOOR:return{{.52f,.62f,.73f},.30f,.04f,0,{0,0,0}};
  case WHITE:return{{.80f,.82f,.84f},.16f,.045f,0,{0,0,0}};
  case NAVY:return{hex(0x14406f),.22f,.045f,0,{0,0,0}};
  case BLUE:return{hex(0x1f63a8),.25f,.045f,0,{0,0,0}};
  case STEEL:return{{.50f,.53f,.57f},.24f,.5f,1,{0,0,0}};
  case ALU:return{{.80f,.82f,.85f},.20f,.8f,1,{0,0,0}};
  case GOLD:return{{.95f,.68f,.30f},.22f,.8f,1,{0,0,0}};
  case DARK:return{{.045f,.055f,.07f},.32f,.045f,0,{0,0,0}};
  case RUBBER:return{{.03f,.035f,.045f},.55f,.04f,0,{0,0,0}};
  case GLOW:return{{.1f,.3f,.5f},.3f,.04f,0,V{.10f,.75f,1.5f}*1.5f};
  case BELT:{F n=.16f,x=p.x-n*roundf(p.x/n);return{fabsf(x)<.006f?V{.02f,.025f,.03f}:V{.07f,.085f,.11f},.5f,.04f,0,{0,0,0}};}
  case CHIP:{F x=p.x-MX,y=p.y-1.24f;Mat a{{.02f,.045f,.09f},.25f,.045f,0,{0,0,0}};
    auto sg=[&](F ax,F ay,F bx,F by){F dx=bx-ax,dy=by-ay,t=cl(((x-ax)*dx+(y-ay)*dy)/(dx*dx+dy*dy));return hy(x-ax-dx*t,y-ay-dy*t);};
    F d=min(min(sg(-.135f,-.095f,-.055f,.095f),sg(-.055f,.095f,.025f,-.095f)),min(sg(-.10f,-.035f,-.01f,-.035f),sg(.105f,-.095f,.105f,.095f)));
    if(d<.019f){a.a={.6f,.9f,1};a.e=V{.35f,1.35f,2.2f};}
    else if(fabsf(max(fabsf(x),fabsf(y))-.185f)<.005f)a.e=V{.10f,.7f,1.35f};return a;}
  case BOARD:{Mat a{hex(0x0f3a66),.26f,.045f,0,{0,0,0}};F x=(p.x-MX)*1.75f,y=(p.y-1.24f)*1.62f,al;
    if(p.z>.82f){F t=trace(x,y,al);if(t<.011f){F f=al*1.1f-floorf(al*1.1f),g=ss(.45f,1.f,f);a.a=mix(hex(0x5aa6dc),hex(0x9fe4ff),g);a.e=V{.10f,.70f,1.35f}*(.15f+1.8f*g*g);}else if(t<.02f)a.a=hex(0x0b2d52);}return a;}
  case PAPER:case SCREEN:{const Doc*d=&docs[0];F bd=1e9;for(auto&q:docs){V l=loc(p,q);F b=box(l,q.h,.006f);if(b<bd){bd=b;d=&q;}}
    V l=loc(p,*d);F u=l.x/d->h.x,v=l.y/d->h.y;bool front=l.z>d->h.z*.5f;
    if(d->k==0){Mat a{{.86f,.88f,.90f},.45f,.04f,0,{0,0,0}};if(!front)return a;V ink=hex(0x8ea6bf);
      if(v>.62f&&v<.76f&&u>-.72f&&u<.15f)a.a=hex(0x14406f);
      if(v>.58f&&v<.82f&&u>.46f&&u<.74f)a.a=hex(0x2f7fc4);
      F n=.17f,k=roundf((v+.05f)/n);if(k>=-4&&k<=2&&fabsf(v+.05f-k*n)<.03f){F e=((int)k*7+30)%5*.09f;if(u>-.72f&&u<.74f-e)a.a=ink;}
      return a;}
    Mat a{{.02f,.05f,.10f},.18f,.045f,0,{0,0,0}};if(!front){a.a={.75f,.78f,.82f};return a;}
    if(fabsf(u)>.93f||fabsf(v)>.91f){a.a={.72f,.76f,.80f};return a;}
    a.e=V{.004f,.03f,.075f};V C1=V{.12f,.75f,1.35f},C2=V{.05f,.30f,.75f},W1=V{.65f,.85f,1.0f};
    F px=l.x,py=l.y;
    if(d->k==1){const F hb[6]={.28f,.42f,.36f,.60f,.74f,.95f};for(int i=0;i<6;i++){F x0=-.70f+i*.28f;if(fabsf(u-x0)<.085f&&v>-.70f&&v<-.70f+hb[i]*1.12f)a.e=i==5?C1:C2;}
      if(fabsf(v+.74f)<.015f&&fabsf(u)<.82f)a.e=W1*.5f;if(v>.62f&&v<.74f&&u>-.8f&&u<-.1f)a.e=W1*.8f;}
    else{auto rb=[&](F cx,F cy,F hx,F hy2){V q{px-cx*d->h.x,py-cy*d->h.y,0};return box(q,{hx*d->h.x,hy2*d->h.y,1},0)-.02f;};
      if(rb(.22f,.52f,.50f,.17f)<0){a.e=C2;if(fabsf(v-.52f)<.035f&&u>-.18f&&u<.6f)a.e=W1*.9f;}
      F bb=rb(-.17f,-.28f,.58f,.38f);if(bb<0){a.e=V{.55f,.72f,.85f};for(int i=0;i<3;i++)if(fabsf(v+.06f+i*.22f)<.035f&&u>-.64f&&u<(i==2?-.05f:.3f))a.e=C2*.6f;}
    }return a;}
 }return{{.5f,.5f,.5f},.5f,.04f,0,{0,0,0}};}
static V hemi(V n,Rng&g){F a=6.2831853f*g(),z=2*g()-1,r=sqrtf(max(0.f,1-z*z));return nrm(n+V{r*cosf(a),r*sinf(a),z}*.999f);}
static V ball(Rng&g){F a=6.2831853f*g(),z=2*g()-1,r=sqrtf(1-z*z),s=cbrtf(g());return V{r*cosf(a),r*sinf(a),z}*s;}
static F itone(F v){return v<.6f?v:.6f-.4f*logf(max(.02f,1-(v-.6f)/.4f));}
static V bg(F sx,F sy){V c=mix(BGL,BGR,ss(.22f,1.0f,sx*.95f+(1-sy)*.12f));return{itone(c.x),itone(c.y),itone(c.z)};}
static V CHIPL{MX,1.24f,1.35f};
static V path(V o,V d,V back,Rng&g,V&al,V&nn,F&dep){V thr{1,1,1},L{0,0,0};al={1,1,1};nn={0,0,0};dep=60;
  for(int b=0;b<5;b++){F t=b?.004f:.5f;int m=0;
    // พื้นชนแบบวิเคราะห์เพื่อความเร็ว
    if(!march(o,d,b?16.f:45.f,t,m,b?.0012f:.0006f)){L=L+thr*(b?env(d):back);break;}
    V p=o+d*t;V n=m==FLOOR?V{0,1,0}:N(p,.0009f*(1+t*.1f));if(dot(n,d)>0)n=n-d*(1.02f*dot(n,d)),n=nrm(n);
    Mat a=mat(m,p);
    F fade=0;if(m==FLOOR&&b==0){fade=ss(3.6f,8.5f,hy((p.x-1.3f)*.8f,p.z*1.05f+.6f));}
    if(b==0){al=a.a;nn=n;dep=t;}
    if(fade>0){if(g()<fade){L=L+thr*back;al={1,1,1};break;}}
    L=L+thr*a.e*(b?.6f:1.f);
    F c=cl(-dot(n,d));F fr=a.f0+(1-a.f0)*powf(1-c,5)*(1-a.rough*.8f);if(m==FLOOR)fr*=.55f;
    V off=p+n*.004f;
    if(a.metal>0||g()<fr){V rf=d-n*(2*dot(d,n));d=nrm(rf+ball(g)*(a.rough*a.rough*1.6f));if(dot(d,n)<=0)d=nrm(d-n*(1.9f*dot(d,n)));if(a.metal>0)thr=thr*mix(a.a,{1,1,1},powf(1-c,5));}
    else{
      thr=thr*a.a;
      // ไฟหลัก
      V k=nrm(KEY+ball(g)*.17f);F nl=dot(n,k);if(nl>0){F st=.004f;int sm;if(!march(off,k,9,st,sm,.0012f))L=L+thr*V{1.0f,.98f,.95f}*(nl*1.02f);}
      V cv=CHIPL-p;F cd=len(cv);if(cd<2.6f){V k2=cv*(1/cd);F n2=dot(n,k2);if(n2>0){F st=.004f;int sm;if(!march(off,k2,cd-.10f,st,sm,.0012f))L=L+thr*V{.05f,.42f,.85f}*(n2*.30f/(cd*cd+.06f)*ss(2.6f,1.6f,cd));}}
      d=hemi(n,g);thr=thr*.62f;
    }
    o=off;if(b>1){F q=max(thr.x,max(thr.y,thr.z));if(q<.9f){if(g()>q)break;thr=thr*(1/q);}}
  }
  F mx=max(L.x,max(L.y,L.z));if(mx>2.6f)L=L*(2.6f/mx);return L;}
static F tone(F x){x*=1.0f;x=x<.6f?x:.6f+.4f*(1-expf(-(x-.6f)/.4f));return powf(cl(x),1/2.2f);}
int main(int c,char**v){int W=atoi(v[1]),H=atoi(v[2]),mode=atoi(v[3]),spp=atoi(v[4]);KEY=nrm({-.55f,1.05f,.75f});
  arms.push_back({{3.55f,0,-2.3f},0,.70f,2.75f,0,0,false});
  arms.push_back({{5.6f,0,-7.5f},.15f,.95f,2.72f,2.7f,1.9f,false});
  docs.push_back({{-.58f,BY+.40f,0},.38f,0,{.27f,.36f,.008f}});docs.push_back({{.12f,BY+.40f,0},.38f,0,{.27f,.36f,.008f}});
  docs.push_back({{2.84f,BY+.42f,0},.20f,1,{.42f,.35f,.022f}});docs.push_back({{3.71f,BY+.42f,0},.20f,2,{.38f,.35f,.022f}});
  for(size_t i=0;i<arms.size();i++){auto&a=arms[i];if(i==0){F X=2.84f-a.o.x,Z=-.05f-a.o.z,D=hy(X,Z);a.wx=D;a.wy=BY+.78f+.72f;V t{X/D,0,Z/D};a.c=t.x;a.s=-t.z;}
    else{F y=3.14159f+a.yaw;a.c=cosf(y);a.s=-sinf(y);}
    V f{a.c,0,-a.s};a.bc=a.o+f*1.2f+V{0,1.6f,0};a.br=2.25f;}
  V ro,ta;F fov,ap,foc;
  if(mode==0){ro={-1.5f,2.7f,9.4f};ta={-.42f,1.24f,0};fov=4.25f;ap=.06f;}else{ro={-.2f,3.0f,11.5f};ta={1.5f,3.5f,0};fov=4.55f;ap=.05f;}
  V fw=nrm(ta-ro),ri=nrm(cross(fw,{0,1,0})),up=cross(ri,fw);foc=dot(V{1.f,1.1f,.6f}-ro,fw);
  F sc=mode==0?2.f/W*(W/(F)H)*.5f*2/ (W/(F)H)*(W/(F)H):2.f/W; (void)sc;
  vector<V> img(W*H),alb(W*H),nor(W*H);vector<F> dp(W*H);atomic<int> row{0};
  F asp=W/(F)H;
  auto work=[&]{for(int y;(y=row++)<H;)for(int x=0;x<W;x++){Rng g{0x9E3779B97F4A7C15ull*(y*(unsigned long long)W+x+1)|1};for(int i=0;i<8;i++)g();V s{0,0,0},A{0,0,0},NN{0,0,0};F D=0;V back=bg((x+.5f)/W,(y+.5f)/H);
    int sq=max(1,(int)sqrtf((F)spp));for(int i=0;i<spp;i++){F jx=i<sq*sq?((i%sq)+g())/sq:g(),jy=i<sq*sq?((i/sq)+g())/sq:g();
      F px,py;if(mode==0){px=(2*(x+jx)/W-1)*asp;py=1-2*(y+jy)/H;}else{px=2*(x+jx)/W-1;py=(1-2*(y+jy)/H)/asp;}
      V d=nrm(ri*px+up*py+fw*fov);V fp=ro+d*(foc/dot(d,fw));F a=6.2831853f*g(),q=ap*sqrtf(g());V o=ro+ri*(q*cosf(a))+up*(q*sinf(a));
      V al,n;F de;s=s+path(o,nrm(fp-o),back,g,al,n,de);A=A+al;NN=NN+n;D+=de;}
    int k=y*W+x;img[k]=s*(1.f/spp);alb[k]=A*(1.f/spp);nor[k]=NN*(1.f/spp);dp[k]=D/spp;}};
  auto par=[&](auto f){vector<thread> t;for(int i=0;i<(int)thread::hardware_concurrency();i++)t.emplace_back(f);for(auto&x:t)x.join();};
  par(work);
  // ลดเกรน: a-trous นำทางด้วยสีผิว ทิศผิว และความลึก
  for(int k=0;k<W*H;k++){V a=alb[k]+V{.12f,.12f,.12f};img[k]={img[k].x/a.x,img[k].y/a.y,img[k].z/a.z};}
  for(int it=0;it<4;it++){int st=1<<it;vector<V> out(W*H);row=0;F sl=.55f/(1<<it)*(spp<32?1.6f:1.f);
    par([&]{const F w1[3]={.375f,.25f,.0625f};for(int y;(y=row++)<H;)for(int x=0;x<W;x++){int k=y*W+x;V s{0,0,0};F w=0;for(int j=-2;j<=2;j++)for(int i=-2;i<=2;i++){int X=x+i*st,Y=y+j*st;if(X<0||Y<0||X>=W||Y>=H)continue;int q=Y*W+X;V dn=nor[q]-nor[k],da=alb[q]-alb[k],di=img[q]-img[k];F l=.15f+max(img[k].x,max(img[k].y,img[k].z));
      F e=w1[abs(i)]*w1[abs(j)]*expf(-dot(dn,dn)*50-dot(da,da)*300-fabsf(dp[q]-dp[k])*1.2f-dot(di,di)/(sl*sl*l*l));s=s+img[q]*e;w+=e;}out[k]=s*(1/w);}});img.swap(out);}
  for(int k=0;k<W*H;k++)img[k]=img[k]*(alb[k]+V{.12f,.12f,.12f});
  // แสงฟุ้งรอบจุดเรืองแสง
  {F sg=H*.012f;int rd=(int)(sg*3);vector<V> b(W*H),t2(W*H);for(int k=0;k<W*H;k++){V q=img[k];F e=max(0.f,q.z-1.15f)*(q.z>q.x*1.6f?1:0);b[k]=q*(e/(e+1));}vector<F> kw(rd+1);F s=0;for(int i=0;i<=rd;i++){kw[i]=expf(-i*i/(2*sg*sg));s+=i?2*kw[i]:kw[i];}
   row=0;par([&]{for(int y;(y=row++)<H;)for(int x=0;x<W;x++){V a{0,0,0};for(int i=-rd;i<=rd;i++)a=a+b[y*W+min(W-1,max(0,x+i))]*kw[abs(i)];t2[y*W+x]=a*(1/s);}});
   row=0;par([&]{for(int y;(y=row++)<H;)for(int x=0;x<W;x++){V a{0,0,0};for(int i=-rd;i<=rd;i++)a=a+t2[min(H-1,max(0,y+i))*W+x]*kw[abs(i)];b[y*W+x]=a*(1/s);}});for(int k=0;k<W*H;k++)img[k]=img[k]+b[k]*.9f;}
  FILE*f=fopen(v[5],"wb");fprintf(f,"P6\n%d %d\n255\n",W,H);Rng g{12345};for(auto&q:img){F n=(g()-.5f);unsigned char o[3]={(unsigned char)cl(tone(q.x)*255+.5f+n,0,255),(unsigned char)cl(tone(q.y)*255+.5f+n,0,255),(unsigned char)cl(tone(q.z)*255+.5f+n,0,255)};fwrite(o,1,3,f);}fclose(f);}
