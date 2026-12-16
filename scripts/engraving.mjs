// Print plates for Shoreline. All coordinates are in SVG user units.
// Rebuild with node scripts/engraving.mjs. No images, fonts or network inputs.
import { writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const navy = "#102e42", blue = "#25546a", lake = "#567d8a", fog = "#a0b6b6";
const cream = "#f8f6ef", ivory = "#fffdf5", brass = "#ba8e53";
let seed = 73;
function rand() { seed = seed * 16807 % 2147483647; return seed / 2147483647; }
const num = n => +n.toFixed(1);
const rep = (n, f) => Array.from({ length:n }, (_,i) => f(i)).join("");
const path = (d, fill = "none", stroke = navy, width = 1, extra = "") =>
  '<path d="'+d+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+width+'" '+extra+'/>';
const ink = (d, color=navy) => path(d,color,"none");
const group = (s, attr) => '<g '+attr+'>'+s+'</g>';
function plate(name, w, h, drawing) {
  const svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+w+' '+h+'" fill="none" stroke-linejoin="round" stroke-linecap="round">'+drawing+'</svg>\n';
  writeFileSync(fileURLToPath(new URL('../public/art/'+name+'.svg',import.meta.url)),svg);
}
const clip = (id,d,s) => '<defs><clipPath id="'+id+'"><path d="'+d+'"/></clipPath></defs>'+group(s,'clip-path="url(#'+id+')"');
const ray = (x,y,x2,y2) => 'M'+num(x)+' '+num(y)+'L'+num(x2)+' '+num(y2);
const circle = (x,y,r,f,s="none",w=1) => '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'" stroke="'+s+'" stroke-width="'+w+'"/>';
function hatch(n,x,y,step,dx,dy,color=navy,width=.65,rough=0) {
  return path(rep(n,i=>ray(x+i*step,y,x+i*step+dx+rand()*rough,y+dy)), "none",color,width);
}
function fir(x,y,h,color) {
  const w=h*.164;
  let d='M0 0';
  for(let i=1;i<16;i++){
    const a=i/16;
    d+='L'+num(-w*a*(.73+rand()*.52))+' '+num(a*h*.93)+'l'+num(w*a*.63)+' -'+num(h*.032);
  }
  d+='L0 '+num(h)+'l1 -'+num(.16*h);
  for(let i=15;i>=1;i--){
    const a=i/16;
    d+='L'+num(w*a*(.74+rand()*.52))+' '+num(a*h*.93)+'l-'+num(w*a*.72)+' -'+num(h*.062);
  }
  return group(ink(d+'Z',color),'transform="translate('+num(x)+' '+num(y-h)+')"');
}
function ridge(points,base,id,color,shade,detail,trees=0) {
  const xs=[], land=[];
  for(let j=1;j<points.length;j++){
    const [x,y]=points[j-1], [x2,y2]=points[j];
    const n=Math.ceil((x2-x)/7);
    for(let i=0;i<n;i++){
      const t=i/n, u=x+(x2-x)*t, v=y+(y2-y)*t;
      const z=v+detail*(.6*Math.sin(u/15)+.3*Math.cos(u/4)+rand()*.86);
      xs.push([u,z]);land.push(num(u)+' '+num(z));
    }
  }
  const d='M'+land.join('L')+'V'+base+'H'+points[0][0]+'Z';

  const tile = id+"-grain";
  let s='<defs><pattern id="'+tile+'" patternUnits="userSpaceOnUse" width="10" height="10">'+path('M-1 -1L11 11M4 -1L11 6M-1 4L6 11M-1 11L11 -1','none',shade,.66)+'</pattern></defs>'+ink(d,color)+ink(d,'url(#'+tile+')');
  if(trees) s+=rep(Math.floor(xs.length*.50),i=>{
    const [x,y]=xs[Math.floor(i/.50)];return fir(x,y+6,6+rand()*trees,color);
  });
  return s;
}
function sail(id, outline, shade, width, seams) {
  const lines=hatch(115,340,84,4.7,116,440,"#bca881",.65,8);
  return path(outline,ivory,navy,1.45)+clip('cloth'+id,outline,group(lines,'opacity=".46"')+
    path(outline,"none",shade,width)+path(outline,"none",cream,3)+path(seams,"none","#8a8877",.86))+
    path(outline,"none",navy,1.45);
}
function yacht() {
  const rig="M345 501L547 176L540 514M545 178L700 100L698 500M700 100L848 503M702 109L670 505M549 177L611 505M703 103L578 497M540 266L520 504M548 220L663 266M702 160L824 239M543 219L479 506M700 171L747 505";
  return path(rig,"none",blue,1.05)+path("M539 505L547 169M696 506L701 88","none",navy,4)+
    path("M536 247H559M688 189H714M685 279H718","none",navy,2.2)+
    ink("M702 94C718 85 734 105 758 99C733 117 719 95 702 106Z","#a05635")+
    ink("M549 174l36 8-37 3Z",brass)+
    sail(1,"M352 493L542 195Q478 342 445 477Q395 482 352 493Z","#e2d8bf",13,"M410 414Q453 417 470 403M457 336Q477 342 497 332")+
    sail(2,"M418 484L539 255Q515 352 522 465Q480 466 418 484Z","#d3c7a9",10,"M456 415Q485 410 519 411M481 372Q505 364 531 370")+
    sail(3,"M551 220L643 279Q626 375 671 475Q608 462 546 479Z","#e5d9bd",16,"M547 279Q607 287 644 315M547 330Q593 327 645 350M542 381Q603 370 657 392M546 426Q607 412 657 427")+
    sail(4,"M551 190L637 271L551 212Z","#f0e5cc",7,"")+
    sail(5,"M707 112L806 224L706 167Z","#d6cdaf",9,"M711 142Q742 152 781 191")+
    sail(6,"M707 176L815 237Q791 333 861 461Q793 443 702 476Z","#e5d7b9",17,"M704 229Q760 232 814 266M704 284Q779 280 811 304M704 335Q772 326 827 351M704 390Q786 367 838 395M704 434Q784 407 851 431")+
    path("M542 482L680 477M696 480L870 464M548 212L647 276M701 170L821 234M328 499L461 513","none",navy,3.2)+
    path("M700 474L766 503M702 470L790 503M860 467L839 504M658 482L642 503M375 501L540 229M345 499L543 212M547 173L698 116M701 96L869 462","none",blue,.82)+
    path("M516 499L528 488H575L584 499M604 504L615 490H689L702 501M720 498L735 486H772L787 501",cream,navy,2)+
    ink("M538 491h16v5h-16zM559 491h12v5h-12zM626 493h27v5h-27zM659 493h23v5h-23zM739 489h24v5h-24Z")+
    path("M372 503Q610 507 861 496L843 520L792 525L776 541L481 543Q424 538 372 503Z",navy,navy,2)+
    path("M388 508Q665 513 858 500M448 531Q592 539 795 527","none",cream,1.8)+
    path("M439 520Q645 529 842 512","none",brass,2.6)+
    rep(13,i=>circle(502+i*22,517-i*i*.027,1.9,cream))+
    path("M472 499H848M476 492H843M406 502L497 494M757 489L835 481L848 500M836 480L838 499","none",navy,1.2)+
    path(rep(22,i=>ray(485+i*17,492,485+i*17,504)),"none",blue,.88);
}
function sea() {
  let s=ink("M-1000 466H1190V702H-1000Z","#d6dfd9");
  let waves=""; for(let i=0;i<63;i++) {
    const t=i/63,y=466+234*t**1.55;let x=rand()*28-40,d="";
    while(x<520) {
      const len=rand()*74+7, a=rand()*3+1;
      d+="M"+num(x)+" "+num(y+rand()*4)+"q"+num(len*.43)+" -"+num(a)+" "+num(len)+" 0";
      x+=len+rand()*14;
    }
    waves+=path(d,"none",[blue,cream,lake,ivory,navy][i%5],num((.55+t*1.6)*(.42+rand()*.82)));
  }
  s+='<defs><pattern id="ripples" patternUnits="userSpaceOnUse" width="480" height="248" y="466"><g transform="translate(0 -466)">'+waves+'</g></pattern></defs>'+ink("M-1000 466H1190V702H-1000Z","url(#ripples)");
  return s+path(rep(55,()=>{const y=rand()**1.8*139;const x=486+rand()*275+rand()*y*.35;return ray(x,543+y,x+rand()*95,544+y)}),"none",blue,1.2)
    +path(rep(70,()=>{const x=320+rand()*560,y=540+rand()*124;return ray(x,y,x+rand()*75,y-.8)}),"none",cream,2.4);
}
function sky() {
  return circle(850,267,108,"#e4c796")+
  clip("solar","M740 150H961V380H740Z",path(rep(45,i=>ray(725,158+i*5,965,158+i*5)),"none",cream,1.2))+
  path(rep(60,()=>{const y=130+rand()*248;const x=80+rand()*1120;return ray(x,y,x+30+rand()*108,y)}),"none","#b6bfba",.68)+
  path("M365 227q14 -2 23 8q9 -12 26 -13M421 194q10 -1 17 7q9 -9 19 -10M332 261q11 -3 18 3q5 -7 16 -9","none",blue,2);
}
function coast(){
  return ridge([[-990,390],[-790,420],[-706,398],[-620,415],[-530,411],[-435,430],[-340,413],[-270,430],[-176,418],[-80,445],[8,422],[95,410],[145,382],[214,396],[311,337],[415,396],[555,344],[687,372],[738,351],[823,386],[989,303],[1170,345]],479,"shore1","#c9d6d2","#97adb1",6)
  +ridge([[-980,401],[-790,430],[-623,437],[-542,457],[-399,444],[-269,446],[-221,443],[-89,454],[88,437],[188,411],[245,422],[280,398],[367,415],[490,393],[634,420],[804,412],[898,375],[947,381],[1000,351],[1150,316]],467,"shore2",fog,lake,4)
  +ridge([[-972,444],[-711,461],[-248,465],[-62,458],[43,463],[298,459],[402,446],[631,458],[747,447],[841,454],[924,413],[993,420],[1145,378]],469,"shore3",lake,blue,3,8);
}
const ocean=sky()+coast()+sea()+group(yacht(),'transform="translate(19 14) scale(.96)"')+
  ridge([[789,605],[885,563],[905,528],[963,495],[1007,512],[1059,475],[1140,465]],617,"rocks1",blue,cream,9)
  +ridge([[948,495],[973,475],[1022,460],[1060,406],[1160,365]],518,"forest",navy,lake,6,38)
  +fir(1035,477,147,navy)+fir(1079,458,221,navy)+fir(1115,434,178,navy)+fir(997,480,98,navy)
  +ridge([[729,712],[801,674],[847,659],[893,609],[935,621],[986,559],[1059,543],[1140,499]],709,"rocks2",navy,lake,15)
  +path("M678 651q51 -6 146 -6l-51 -4L916 627M774 613l72 -4 -49 -5 96 -5M843 560l62 -5 -56 -3 53 -7","none",ivory,3);
const near = ridge([[-960,487],[-864,486],[-801,522],[-749,528],[-664,552],[-561,595],[-437,642],[-249,668],[-182,712]],719,"promontory",navy,lake,9)
 +rep(15,i=>fir(-860+i*11,513+i*2.8,25+rand()*30,navy));
plate("sound",1880,695,group(ocean+near,'transform="translate(760 0)"'));

// A separate study of an emerald cut. The diagonal hatching follows each facet.
const edges=[[122,42],[285,42],[366,123],[366,266],[285,347],[122,347],[41,266],[41,123]];
const inset=(scale)=>edges.map(([x,y])=>[num(204+(x-204)*scale),num(195+(y-195)*scale)]);
const shape=pts=>"M"+pts.map(p=>p.join(" ")).join("L")+"Z";
const facet = (id,points,color,step,tilt) => path(shape(points),color,navy,1.6)+clip(id,shape(points),hatch(97,-120,0,step,tilt,362,color===navy||color===blue?cream:blue,.8));
let gem=path(shape(inset(1.045)),cream,brass,2);
for(const [j,scale] of [1,.91,.76,.61].entries()){
  const outer=inset(scale), inner=inset(scale-[.09,.15,.15,.09][j]);
  for(let i=0;i<8;i++){
    const b=(i+1)%8;
    gem+=facet('f'+j+i,[outer[i],outer[b],inner[b],inner[i]],[ivory,navy,"#e8ce9e",fog,blue,"#e8ce9e",ivory,lake][(i+3*j)%8],6+j,((i+j)%2?1:-1)*118);
  }
}
gem+=path(shape(inset(.52)),cream,navy,2)+path(shape(inset(.477)),"none",brass,1.8)
+path("M142 157L241 256M154 152L252 250M149 174L223 248M219 146L274 201M219 132L276 189","none",fog,1.3);
plate("cut",550,455,group(gem,'transform="translate(66 30) rotate(25 204 195)"'));
