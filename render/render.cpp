#include <cstdio>
#include <cmath>
#include <cstdlib>
#include <algorithm>
#include <initializer_list>
using namespace std;
constexpr int W=500,H=330;
unsigned char bg[H][W][3],out[H][W][3];
float rnd(){return rand()/(float)RAND_MAX;}
void pixel(int x,int y,int r,int g,int b,float a){
 if(x<0||x>=W||y<0||y>=H)return;
 auto p=out[y][x];p[0]+=(r-p[0])*a;p[1]+=(g-p[1])*a;p[2]+=(b-p[2])*a;}
void dot(float x,float y,float rad,int r,int g,int b,float a){
 for(int j=y-rad-1;j<=y+rad+1;j++)for(int i=x-rad-1;i<=x+rad+1;i++){
 float d=(i-x)*(i-x)+(j-y)*(j-y);if(d<rad*rad)pixel(i,j,r,g,b,a*(1-d/(rad*rad)));}}
int main(int argc,char**argv){
 int id=atoi(argv[1]);auto has=[id](initializer_list<int> m){return find(m.begin(),m.end(),id)!=m.end();};
 bool sea=has({18,19,20,21,28,42,54,55,56,57,58,63}),snow=has({30,40,41,49}),forest=has({22,26,29,35,43,59,60,62,75}),smoke=has({15,67,68,38}),wet=has({0,1,3,10,11,12,13,24,27,36,39,45,47,50,64,71,72,76,77,79,80});
 if(fread(bg,1,sizeof bg,stdin)!=sizeof bg)return 1;
 for(int f=0;f<120;f++){
 float t=f/24.f;srand(581+id);
 for(int y=0;y<H;y++)for(int x=0;x<W;x++){
 float a=(sea?.12:.045)*(1+sin(.019*x+.008*y-1.1*t+id));
 if(sea){float q=(x+.28*y)*.046+sin(.06*x+t)+sin(.03*y-t)*.18;a+=.17*powf(.5+.5*cosf(q+t*.66),6)*(1-y/330.f);}
 for(int c=0;c<3;c++){float v=bg[y][x][c];out[y][x][c]=v+(sea?185-v:235-v)*a*(sea?(.23+c*.36):(1-c*.23));}}
 if(wet)for(int i=0;i<190;i++){float x=rnd()*W,y=230+rnd()*97,ph=rnd()*6;float l=powf(max(0.f,sinf(ph+4*t)),4);for(int j=0;j<5;j++)pixel(x+j+3*sin(ph+t),y,255,235,191,.5*l*(1-abs(j-2)*.35));}
 if(smoke)for(int i=0;i<50;i++){float z=fmodf(rnd()*3+t,3),x=245+z*37+12*sin(i),y=125-z*46+6*cos(i);dot(x,y,9+12*z,208,203,195,.19*(1-z/3));}
 for(int i=0;i<(snow?420:sea?180:65);i++){
 float q=rnd(),x=rnd()*W,y=rnd()*H,k=6*rnd();
 x=fmodf(x+t*(9+q*18)+4*sin(t*2+k)+W,W);y=fmodf(y+t*(snow?32+q*43:sea?-8-q*13:forest?14+q*14:-5-q*9)+2*H,H);
 if(forest&&i<16){for(int j=0;j<5;j++)dot(x+j*sin(t*3+k),y+j*cos(t*2+k),1.25,218,156,56,.8);}
 else dot(x,y,.8+q*q*(snow?2.8:1.55),255,sea?255:239,snow||sea?255:165,.32+.33*cosf(t*2+k));}
 if(!snow&&!forest&&!has({18,19,20,22,23,54,55,56,57,43,38})){
 for(int i=0;i<(sea?13:7);i++){float z=.75+.65*rnd(),ph=6*rnd(),x=235+(t-2.5)*93+105*(rnd()-.5),y=(sea?106:53)+47*(rnd()-.5)+9*sin(t*1.35+id)+2*cos(t*4+ph);
 if(sea){for(int j=-12;j<=12;j++){float q=j/12.f;dot(x+j*z,y+2*sin(12*t+ph+q*4)*(1-q)*.45,z*(1+3*(1-q*q)),10,39,53,.86);}for(int j=0;j<9;j++)dot(x-(11+j*.7)*z,y+(j-4)*z*cos(t*12+ph),2,8,41,57,.7);}
 else for(int j=-10;j<=10;j++){float p=abs(j)*.1;dot(x+j*z,y+z*p*(6*sin(t*(13+z)+ph+p*.8)-4*(1-p)),z*(1.55-.86*p),30,29,25,.89);}
 }}
 fwrite(out,1,sizeof out,stdout);
 }}
