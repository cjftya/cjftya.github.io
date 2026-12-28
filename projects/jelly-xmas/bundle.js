(()=>{var Og=n=>Math.min(1,Math.max(0,n)),_i=n=>{let t=Og(n);return t*t*(3-2*t)},Nf={rabbit:["\uAE61\uCDA9! \uB098\uB3C4 \uB530\uB77C \uD574 \uBCFC\uAE4C?","\uADC0\uAC00 \uCAD1\uAE0B\uD588\uB124!","\uB208 \uC704\uC5D0 \uBC1C\uC790\uAD6D\uC774 \uCF55\uCF55!"],jelly:["\uB9D0\uB791\uB9D0\uB791, \uD55C \uBC88 \uB354!","\uD1B5\uD1B5 \uD280\uB294 \uAC8C \uAF2D \uBCC4 \uAC19\uC544!","\uAC19\uC774 \uBC15\uC790 \uB9DE\uCDB0 \uBCFC\uAE4C?"]};function vd(n){let t=n.state;return t?.at&&t.at!=="stage"&&!t.moving&&!t.pause&&!t.social&&!t.companion&&!n.invited&&!n.date&&!t.waiting&&t.age>.45}function Md(n){let t=n.filter(i=>Nf[i.kind]&&i.shade&&!i.route&&!i.floating).map((i,s)=>({pet:i,next:1.2+s*.28,lastTap:-10,count:s}));for(let i of t){let{pet:s}=i,r=s.home;i.room=.48,i.close=[];for(let o of n){if(o===s||!o.shade||Math.abs(o.home.y-r.y)>.5)continue;let c=Math.hypot(r.x-o.home.x,r.z-o.home.z);c<.96?i.close.push(o.home):i.room=Math.min(i.room,(c-.96)*.5)}i.phase=i.count*2.37}let e=new Map;return(i,s,r)=>{for(let o of t){let{pet:c}=o,a=c.home,l=c.touched>o.lastTap&&s-c.touched<1;o.lastTap=c.touched;let f=c.stroll;if(c.visit=null,c.stroll=null,r){o.friend=null;continue}if(o.friend&&(!vd(o.friend)||s-o.start>=3.35)&&(o.friend=null),!o.friend&&(l||s>=o.next)){o.next=s+.45;let P=c.roam?.[3]??2.6;for(let z of i){if(!vd(z)||z.state.activity?.duration-z.state.age<3.4||z.state.pet||(e.get(z)??0)>s&&!l)continue;let[N,O,B]=z.state.position,V=Math.hypot(N-a.x,B-a.z);Math.abs(O-a.y)>.34||V<1.03||V>=P||(P=V,o.friend=z)}o.friend&&(o.from=f,o.start=s,o.next=s+13+o.count%5,e.set(o.friend,s+11),o.count++)}let u=o.friend;if(!u&&!c.roam)continue;let d=o.room;for(let P of i){let[z,N,O]=P.state.position;if(Math.abs(N-a.y)>.5)continue;let B=(z-a.x)**2+(O-a.z)**2;B<2.56&&(d=Math.min(d,Math.max(0,Math.sqrt(B)-(P===u?1.15:1))))}if(!u){if(c.departure||s-c.touched<1)continue;let P=(s+o.phase)%12;if(P>=4)continue;let[z,N]=c.roam;for(let B of o.close)(B.x-a.x)*z+(B.z-a.z)*N>0&&(d=0);let O=_i(P/1.1)*_i((4-P)/1.1)*Math.min(1,d/Math.hypot(z,N));c.stroll={px:a.x+z*O,pz:a.z+N*O,age:P,yaw:Math.atan2(z,N),w:_i(P/.5)*_i((4-P)/.5)*Math.min(1,d/.25)};continue}if(u.state.pet){o.friend=null;continue}let g=u.state,[x,,M]=g.position,h=x-a.x,m=M-a.z,y=Math.hypot(h,m),v=s-o.start,_=_i(v/.56)*_i((3.35-v)/.61),S=_i(v/.64)*_i((3.35-v)/.64);for(let P of o.close)(P.x-a.x)*h+(P.z-a.z)*m>0&&(d=0);let b=Math.min(d,c.roam?.[2]??.48)*S,p=o.from,w=p?1-_i(v/.64):0,T=p?Math.min(1,d/Math.max(.001,Math.hypot(p.px-a.x,p.pz-a.z))):0,A=a.x+b*h/Math.max(.01,y)+((p?.px??a.x)-a.x)*w*T,E=a.z+b*m/Math.max(.01,y)+((p?.pz??a.z)-a.z)*w*T,C=Math.atan2(-h,-m)-g.yaw;g.yaw+=Math.atan2(Math.sin(C),Math.cos(C))*_*.78,g.weight*=1-_;let{kind:I}=c,L=v>.61&&v<2.75?Nf[I][o.count%3]:"";g.pet={kind:I,age:v,w:_,px:A,pz:E,line:L},c.visit={px:A,pz:E,age:v,w:_,yaw:Math.atan2(h,m)},u.label=I==="rabbit"?"\uD1A0\uB07C\uC640 \uC778\uC0AC\uD558\uAE30":"\uC2AC\uB77C\uC784\uACFC \uBC15\uC790 \uB9DE\uCD94\uAE30"}}}function bd(n,t=.4){if(!n.shade||n.route||n.floating||!Nf[n.kind])return;let{base:e,home:i,body:s,shade:r}=n,o=n.visit??n.stroll;if(e.position.copy(i),e.rotation.y=n.yaw,r.position.set(i.x,i.y+.022,i.z),r.material.opacity=.73,n.visit)n.departure={...o,elapsed:0};else if(n.stroll)n.departure=null;else if(!n.departure)return;let{age:c,w:a,px:l,pz:f,yaw:u}=o??n.departure,d=1;if(!o&&(n.departure.elapsed+=t,d=1-_i(n.departure.elapsed/.35),!d)){n.departure=null;return}let g=u-n.yaw;e.rotation.y+=Math.atan2(Math.sin(g),Math.cos(g))*a*d;let x=Math.sin(Math.PI*c/(n.jelly?.48:.67))**2,M=d*a*x*(n.jelly?.32:.19);e.position.set(i.x+(l-i.x)*d,i.y+M,i.z+(f-i.z)*d),r.position.set(e.position.x,i.y+.022,e.position.z),r.material.opacity-=M,s.scale.y*=1+d*a*(x-.6)*(n.jelly?.37:.13),n.jelly?s.scale.x=s.scale.z=s.scale.x*(1+.15*d*a*(.65-x)):n.head.rotation.z+=.21*d*a*Math.sin(c*4)}function Bg(n,t,e){if(t?.age>0&&t.age<32)return{id:"stage",duration:33-t.age};let i;for(let{id:s,state:r}of n){if(!r||r.ensemble)continue;let c=(r.social&&r.social.age<2.4?9:r.pet?8:r.companion?7:r.pause?.life?6:r.at&&r.weight>.4?4:r.moving?2:1)-(e.includes(s)||e.includes(r.social?.peerId)?6:0);(!i||c>i.rank)&&(i={id:s,rank:c,peer:r.social?.peerId,duration:r.companion?10:8})}return i}function zg(n,t,e){if(!n||!t||t.ensemble)return;t.companion||(n.walkShot=null);let i=n.camera;if(n.observed=!0,i[5]=Math.min(i[5],3.82,e*6.1),i[4]=Math.max(i[4],.22),t.companion||t.social){let[s,,r]=(t.social??t.companion).other,o=s-t.position[0],c=r-t.position[2],a=Math.hypot(o,c);if(i[5]=Math.min(i[5],16*e/(a+2.3)),t.companion){let l=Math.atan2(o,c)+Math.PI/2,f=n.walkShot,d=f&&f.peer===t.companion.peer&&t.companion.age>=f.age?f.angle:t.yaw;i[3]=l+(Math.cos(l-d)<0?Math.PI:0),n.walkShot={peer:t.companion.peer,age:t.companion.age,angle:i[3]},i[4]=.36}}else t.pet||(i[3]=t.yaw+.34,(t.pause?.motion==="nap"||t.pause?.motion==="sit")&&(i[1]-=.17))}function Sd(n,t,e){let i=n("observe"),s=n("cut"),r=matchMedia("(prefers-reduced-motion: reduce)"),o=!1,c=0,a,l=0,f=[],u=new Map(e.people.map(m=>[m.id,m])),d=new Map(e.views.map(m=>[m.id,m]));function g(m){c=m+a.duration,a.id!=="stage"&&(f.unshift(a.id),a.peer&&f.unshift(a.peer),f.length=Math.min(5,f.length))}function x(m){zg(d.get(m),u.get(m)?.state,innerWidth/innerHeight)}function M(m){o=m,i.setAttribute("aria-pressed",String(m)),i.title=m?"\uC790\uB3D9 \uAD00\uCC30 \uB044\uAE30":"\uC790\uB3D9 \uAD00\uCC30 \uCF1C\uAE30",i.querySelector("span").textContent=m?"\uAD00\uCC30 \uC911":"\uC790\uB3D9 \uAD00\uCC30",s.style.opacity=0,a=null,c=0}i.onclick=()=>{!o&&!n("planner").hidden&&n("walk").click(),!o&&!n("journal").hidden&&n("activityLabel").click(),!o&&t.lineup&&t.focus("overview"),M(!o)};let h=()=>{o&&M(!1)};for(let m of["scene","walk","reset","prev","next","places","activityLabel","showtime","liveFriends"])n(m).addEventListener("pointerdown",h);return n("scene").addEventListener("wheel",h,{passive:!0}),n("places").addEventListener("change",h),document.addEventListener("keydown",m=>{(m.key==="Escape"||m.target!==i&&["Enter"," "].includes(m.key))&&h()}),m=>{if(!o)return;if(!n("planner").hidden||!n("journal").hidden){h();return}x(t.current);let y=e.event,v=y?.age>0&&y.age<32;if(!a){if(m<c&&!(v&&t.current!=="stage")||(a=Bg(e.people,y,f),!a))return;if(a.id===t.current){g(m),a=null;return}l=m}let _=r.matches?0:.28;if(m-l<_){s.style.opacity=(m-l)/_;return}a.shown||(x(a.id),t.focus(a.id),a.shown=!0,g(m)),m-l<2*_?s.style.opacity=2-(m-l)/_:(s.style.opacity=0,a=null)}}var kg={honeyz:["\uB208\uAF43 \uD3EC\uC988 \uB9B4\uB808\uC774","#ffb1cf","\uB0B4 \uD3EC\uC988\uB3C4 \uB530\uB77C \uD574 \uBD10!"],acaxia:["\uC18C\uC6D0\uC758 \uBCC4 \uC787\uAE30","#c0acff","\uB2E4\uC74C \uBCC4\uC740 \uB0B4\uAC00 \uBC1D\uD790\uAC8C!"],lymslt:["\uC124\uD654\uC815 \uAC1C\uC778 \uC5F0\uBB34","#ffda79","\uC774\uBC88\uC5D4 \uB0B4 \uCC28\uB840\uC57C!"]};function wd({cast:n,leader:t,group:e},i){if(i<3||i>=13)return null;let s=10/n.length,r=Math.floor((i-3)/s),o=i-3-r*s,c=n.indexOf(t)+(r%2?-1:1)*Math.ceil(r/2),a=Math.min(1,o/.35,(s-o)/.35),[l,f,u]=kg[e];return{title:l,color:f,line:u,index:c,member:n[c],local:o,weight:a*a*(3-2*a)}}function Ad({world:n,ball:t}){let e=Array.from({length:8},()=>t(n,"#fff5de",0,0,0,.078)),i=e[0].material.clone();for(let s of e)s.material=i;return s=>{s&&i.color.set(s.color);for(let[r,o]of e.entries()){if(o.visible=!!s,!s)continue;let[c,a,l]=s.member.position,f=r*Math.PI/4+s.local*1.6,u=.53+.09*Math.sin(f*3);o.position.set(c+u*Math.sin(f),a+.23+s.local*.68+.15*Math.sin(r*3),l+u*Math.cos(f)),o.scale.set(.047,.125,.047).multiplyScalar(s.weight),o.rotation.z=Math.sin(f)*.46}}}var Gg=Math.PI*2;function Uf(n){let t=Gg*n/240,e=(.5+.5*Math.sin(t))**3,i=(.5-.5*Math.sin(t))**3,s=(.5-.5*Math.cos(t))**4,r=.28+.72*(.5+.5*Math.cos(3*t-.96))**1.45,o=Math.sin(4*t)*(.24+.93*r)+.15*Math.sin(19*t),c=Math.max(0,Math.cos(4*t))**28;return{dusk:e,dawn:i,night:s,snow:r,wind:o,lights:c}}function Td(n){let t=n.children.find(a=>a.isHemisphereLight),[e,i]=n.children.filter(a=>a.isDirectionalLight),s=n.fog.color.clone(),r=s.clone().setHex(15310001),o=s.clone().setHex(9553645),c=s.clone().setHex(6379672);return({dusk:a,dawn:l,night:f,snow:u},d)=>{t.intensity=1.04+.22*l+.09*a-.09*f,e.intensity=1.04+.53*a+.24*l-.2*f,i.intensity=2.34+.24*f-.39*a,n.fog.color.copy(s).lerp(r,a*.7).lerp(o,l*.75).lerp(c,f*.85),n.fog.far=d+34-5*u}}function Ed(n,t,e){let i=Array.from({length:16},(s,r)=>{let o=t(n,r%3?"#ffe592":"#ffafcb",0,0,0,.107,0);return o.material.map=e,o});return s=>{let r=(s+4)%60;for(let o=0;o<i.length;o++){let c=i[o],a=r-o*.105;if(c.visible=a>=0&&a<9,!c.visible)continue;let l=Math.min(1,a/6),f=Math.max(0,(a-6)/3),u=(.365-.254*l)*(1-l**14)+.6*f,d=l*12.56+f*(o*2.4-16);c.position.set(u*Math.sin(d),.15+.94*l+.69*f-1.39*f*f,u*Math.cos(d)),c.material.opacity=Math.min(1,a*2)*(1-f*f),c.userData.flash=c.material.opacity}}}function Cd({dawn:n,dusk:t,night:e,snow:i,wind:s}){let r=e>.36?"\uBC24":n>.4?"\uC0C8\uBCBD":t>.4?"\uB178\uC744":"\uB0AE",o=i>.81||Math.abs(s)>.88,c=Math.abs(s)>.88?"\uB208\uBC14\uB78C":i>.81?"\uD568\uBC15\uB208":i<.42?"\uC794\uB208":"\uB208 \uB0B4\uB9BC";return{period:r,cold:o,label:r+" \xB7 "+c}}var Vg={\uBC24:["scope","chart","chapel"],\uC0C8\uBCBD:["pond","flowers","bamboo"],\uB178\uC744:["piano","stage","dance"],\uB0AE:["market","ice","sled"]};function Rd(n,t){return n?n.cold?["tea","camp","cafe","spa","library"].includes(t)?23:-4:Vg[n.period]?.includes(t)?16:0:0}function Id(n){let t=n("snapshot"),e=n("sky"),i=n("scene"),s,r=0,o;return(c,a,l)=>{if(o&&l>r&&(URL.revokeObjectURL(o),t.removeAttribute("href"),o=null),t.hidden=!o||!a||!n("planner").hidden,!a||!c?.snapped||c===s||c.extra?.kind!=="photo")return;s=c;let f=document.createElement("canvas"),u=Math.min(1,1600/Math.max(i.width,i.height)),d=f.width=Math.round(i.width*u),g=f.height=Math.round(i.height*u),x=f.getContext("2d");!x||!d||!g||(x.fillStyle="#100c36",x.fillRect(0,0,d,g),x.drawImage(e,0,0,d,g),x.drawImage(i,0,0,d,g),f.toBlob(M=>{!M||c!==s||(o&&URL.revokeObjectURL(o),o=URL.createObjectURL(M),t.href=o,t.download="Jelly-Xmas-"+c.group+".png",r=l+45)}))}}function Pd(){let n=1,t=0,e=0,i=0;return s=>{if(s<=0||s>.5)return t=e=i=0,n;if(t+=s,e++,t<1.8||e<12)return n;let r=e/t;return r<34?(n=Math.max(.68,n-.16),i=0):r>54?++i>=3&&(n=Math.min(1,n+.16),i=0):i=0,e=t=0,n}}function Ld(n,t,e){return n?e>=(t?1/15:1/6):t&&e>=1/12}function Dd(n,t){if(n.reduce((i,s)=>i+s.attributes.position.count,0)<12e3)return[n];let e=new Map;for(let i of n){let s=i.attributes.position,r=Math.floor(s.getX(0)/t)+":"+Math.floor(s.getZ(0)/t);e.has(r)||e.set(r,[]),e.get(r).push(i)}return e.values()}function Nd(n,t){return t>=.13||n.social||n.pet||n.ensemble?0:n.moving||t>.075?30:20}function Ud(n,t,e){let i=Math.floor(t*e+n.phase),s=!e||e!==n.rate||i!==n.slot;return n.rate=e,n.slot=i,s}var ci={camp:[-2.33,.17,7.18],gate:[-1.03,.26,8.48],arch:[0,.84,11.06],stage:[0,.844,14.83],westStage:[-6.65,.816,14.83],eastStage:[6.65,.816,14.83],sw:[-16,.75,13],se:[16,.49,13],nw:[-17,1.37,-16],ne:[17,1.37,-16],westFoot:[-22.68,1.06,8.28],west:[-23.9,1.06,4.05],piano:[-27.35,1.06,4.61],cafe:[-27.4,1.06,2.21],ice:[-24,1.06,2.21],flowers:[-20.6,1.06,2.21],westGate:[-29.68,1.06,2.21],westRim:[-29.68,1.06,.22],alley:[-17.15,1.06,1.56],market:[-13.47,1.06,1.92],eastFoot:[20.08,.61,3.58],east:[23.78,.61,-.31],chart:[20.73,.61,.43],chartBypass:[19.37,.61,.54],fountain:[23.86,.61,.91],spa:[25.56,.61,-.31],eastLane:[23.78,.61,-1.77],library:[21.7,.61,-1.77],chapel:[25.8,.61,-1.77],eastRim:[23.78,.61,-6.67],pondGate:[16.94,.8,-1.78],pond:[12.32,.8,-1.78],westGarden:[-8.18,.58,-23.86],eastGarden:[8.18,.58,-23.86],bamboo:[-5.54,.58,-23.86],scope:[-5.36,.58,-25.21],garden:[0,.58,-23.86],dance:[0,.58,-21.46],tea:[5.39,.58,-24.86],eastGardenPath:[5.39,.58,-23.86],snowGate:[0,.58,-18.87],sled:[-2.52,.58,-18.87]},Od=n=>["bridge","existing","ramp"].includes(n.kind),yo=3.18,_o=[];function We(n,...t){for(let e=1;e<t.length;e++)_o.push({from:t[e-1],to:t[e],kind:n})}We("trail","camp","gate");We("ramp","gate","arch");We("floor","arch","stage");We("floor","westStage","stage","eastStage");We("bridge","westStage","sw","westFoot");We("trail","westFoot","west","ice");We("trail","west","piano","cafe");We("trail","westRim","westGate","cafe","ice","flowers","alley","market");We("bridge","westRim","nw","westGarden");We("trail","westGarden","bamboo","garden","eastGardenPath","eastGarden");We("trail","bamboo","scope");We("trail","eastGardenPath","tea");We("trail","garden","dance","snowGate","sled");We("bridge","eastGarden","ne","eastRim");We("trail","eastRim","eastLane","east","fountain");We("trail","east","spa");We("trail","library","eastLane","chapel");We("trail","library","chart","chartBypass","eastFoot");We("trail","chart","east");We("trail","library","pondGate");We("existing","pondGate","pond");We("bridge","eastFoot","se","eastStage");function ss(n,t){let e=ci[n.from],i=ci[n.to];if(t===0||t===1)return(t===0?e:i).slice();let s=e.map((r,o)=>r+(i[o]-r)*t);return n.kind==="bridge"&&(s[1]+=.48*Math.sin(Math.PI*t)),n.kind==="existing"&&(s[1]+=.46*Math.sin(Math.PI*t)),s}var Fd={cafe:[-26.04,2.05],ice:[-22.64,2.05],flowers:[-19.18,2.21],piano:[-25.88,4.61],market:[-13.47,3.2],bamboo:[-4.07,-23.86],scope:[-3.94,-25.21],tea:[3.95,-24.86],dance:[1.46,-21.46],sled:[-1.12,-18.87],chart:[19.37,.43],chapel:[24.41,-1.77],spa:[25.56,1.08],fountain:[22.46,.91],library:[20.3,-1.77]},on=[["camp","\uB514\uB514\uB514\uC6A9","\uBAA8\uB2E5\uBD88","\uCEA0\uD551","campfire",[-2.45,5.5]],["cafe","\uD5C8\uB2C8\uCE04\uB7EC\uC2A4","\uCE04\uB7EC\uC2A4 \uCE74\uD398","\uB514\uC800\uD2B8 \uB9CC\uB4E4\uAE30","honeyz",[-27.4,.55]],["ice","\uB2F4\uC720\uC774","\uC544\uC774\uC2A4\uD06C\uB9BC \uAC00\uAC8C","\uC544\uC774\uC2A4\uD06C\uB9BC \uACE0\uB974\uAE30","honeyz",[-24,.55]],["flowers","\uC544\uC57C","\uAF43\uC9D1","\uAF43\uB2E4\uBC1C \uB9CC\uB4E4\uAE30","honeyz",[-20.6,.55]],["piano","\uC624\uD654\uC694","\uC57C\uC678 \uD53C\uC544\uB178","\uC5F0\uC8FC","honeyz",[-27.35,5.67]],["chart","\uD558\uC2DC\uC694","\uC791\uC804 \uD14C\uC774\uBE14","\uC9C0\uB3C4 \uBCF4\uAE30","acaxia",[21.36,1.65]],["chapel","\uB958\uC2DC\uD638","\uBCC4\uBE5B \uC131\uB2F9","\uAE30\uB3C4","acaxia",[25.8,-4.25]],["spa","\uBE44\uC62C\uB808\uD0C0 \uBAA8\uB124","\uBCF4\uB78F\uBE5B \uC628\uCC9C","\uC785\uC695\uC81C \uB123\uAE30","acaxia",[27.8,-.43]],["library","\uBE14\uB808\uC5B4 \uB85C\uC988","\uB2EC\uBE5B \uC11C\uC7AC","\uB9C8\uBC95\uCC45 \uC77D\uAE30","acaxia",[21.7,-4.25]],["fountain","\uD3EC\uD3EC\uD3EC\uD3EC","\uC218\uC815 \uBD84\uC218","\uBB3C\uC7A5\uAD6C","acaxia",[24.5,3.13]],["bamboo","\uC9C0\uC720","\uB300\uB098\uBB34 \uC5F0\uBB34\uC7A5","\uAC80\uC220 \uC5F0\uC2B5","lymslt",[-5.5,-21.21]],["dance","\uCC44\uB9B0","\uC124\uD654\uC815","\uBD80\uCC44\uCDA4","lymslt",[0,-25]],["scope","\uCE74\uC57C","\uBCC4 \uAD00\uCE21\uB300","\uCC9C\uCCB4 \uAD00\uCE21","lymslt",[-5.36,-26.34]],["tea","\uC601\uC601","\uAD50\uC790 \uCC3B\uC9D1","\uB9CC\uB450 \uBE5A\uAE30","lymslt",[5.39,-26.21]],["stage",null,"\uBCC4\uBE5B \uACF5\uC5F0 \uAD11\uC7A5","\uACF5\uC5F0","stage",[0,19]],["market",null,"\uD06C\uB9AC\uC2A4\uB9C8\uC2A4 \uC2DC\uC7A5","\uC7A5\uBCF4\uAE30","market",[-15.86,3.68]],["pond",null,"\uC5BC\uC74C \uC5F0\uBABB","\uC5BC\uC74C \uAD6C\uACBD","pond",[14.63,-1.78]],["sled",null,"\uC370\uB9E4 \uC815\uB958\uC7A5","\uC120\uBB3C \uBC30\uB2EC","sled",[-1.41,-17.63]]].map(([n,t,e,i,s,[r,o]])=>{let c=ci[n],a=Math.atan2(r-c[0],o-c[2]),l=n==="stage"?Array.from({length:14},(f,u)=>({position:[(u%7-3)*1.48+(u<7?-.29:.29),.844,u<7?13.88:15.78],yaw:a})):[{position:c,yaw:a}];if(n==="camp"&&l.push({position:[-3.65,.17,6.83],yaw:a-.68}),n==="camp"&&l.push({position:[-1.02,.17,7.24],yaw:a+.38}),n==="pond"&&l.push({position:[c[0],c[1],c[2]+1.36],yaw:a+.32}),Fd[n]){let[f,u]=Fd[n];l.push({position:[f,c[1],u],yaw:Math.atan2(r-f,o-u)})}return{id:n,member:t,name:e,action:i,view:s,position:c,slots:l}});function Bd(n,t){if(n<19)return null;if(n<25){let e=Math.floor((n-19)/1.5),i=n-19-e*1.5,s=[0,t-1,1,t-2][e],r=t-1-s;return{kind:"snow",label:"\uB208\uC2F8\uC6C0",from:s,to:r,age:i}}return n<29?{kind:"photo",label:"\uB2E8\uCCB4 \uC0AC\uC9C4",age:n-25}:{kind:"festival",label:"\uBCC4\uBE5B \uCD95\uC81C",age:n-29}}var Ha=n=>Math.min(1,Math.max(0,n));function zd(n,t,e,i,s){let{index:r,extra:o}=t.ensemble,{kind:c,age:a}=o,l=c==="photo",f=c==="snow",u=Ha(a*4)*Ha(((f?1.5:4)-a)*4),d=l?["stars","choose","stretch"][r%3]:f?r===o.from?"offer":"peek":"dance";if(i(n,{activity:{motion:d},age:l?1.1:a,weight:u},{lead:!1}),n.visit.grip=s,n.smile+=.51*u,l)n.tilt+=(r%2?-.14:.14)*u,r%3===1?n.wink=u:n.blink=Math.max(n.blink,u);else if(f){if(r===o.from&&(n.visit.mode="throw",n.visit.throwArm=s?-s:Math.sign(o.to-r),n.visit.release=Ha((a-.17)/.26),n.roll+=.17*u*Math.sign(o.to-r)),r===o.to){let g=Math.sin(Math.PI*Ha((a-.78)/.66))**2;n.crouch+=.21*g,n.tilt+=.26*g,n.blink*=1-g}}else n.lift+=.09*u*Math.max(0,Math.sin(a*6-r*.65))}function kd({world:n,ball:t,box:e}){let i=t(n,15596287,0,0,0,.12),s=Array.from({length:26},(r,o)=>e(n,[16765560,16749767,9825791,15186943][o%4],0,0,0,.065,.13,.035));return r=>{let o=r?.extra;if(i.visible=!1,o?.kind==="snow"&&o.age>=.4&&o.age<1.16){let c=(o.age-.4)/.76,a=r.cast[o.from].position,l=r.cast[o.to].position;i.visible=!0,i.position.set(a[0]+(l[0]-a[0])*c,a[1]+1.14+.34*c+4.6*c*(1-c),a[2]+.61)}for(let c=0;c<s.length;c++){let a=s[c],l=o?.kind==="festival"?(o.age-c%7*.15)/2.85:-1;a.visible=l>=0&&l<1,a.visible&&(a.position.set((c%2?1:-1)*(3.9-l*(c%9)*.64),1+14*l*(1-l),15.6+.85*Math.sin(c*4)),a.rotation.set(l*12,c+l*5,l*8+c))}}}function Gd(n,t){let e=n("activityLabel"),i=n("journal"),s=(a,l)=>{let f=n(a);f.textContent!==l&&(f.textContent=l)},r,o=0;function c(a){i.hidden=!a,e.setAttribute("aria-expanded",String(a)),o=0}return e.onclick=()=>{e.disabled||c(i.hidden)},document.addEventListener("keydown",a=>{a.key==="Escape"&&c(!1)}),(a,l)=>{if(a!==r&&(r=a,c(!1),e.disabled=!t.describe(a)),!n("planner").hidden&&!i.hidden&&c(!1),i.hidden||l<o)return;o=l+.3;let f=t.describe(a);if(!f)return c(!1);let u=t.views.find(d=>d.id===a).name;s("feeling",u+" \xB7 "+f.label),s("energy","\uAE30\uB825 "+Math.round(f.energy*100)+"%"),s("wish",f.wish??""),s("previous",f.previous?"\uC9C0\uB09C \uCD94\uC5B5 \xB7 "+f.previous:""),s("relation",f.friend?f.level:"\uAC00\uC7A5 \uCE5C\uD55C \uCE5C\uAD6C"),s("others",f.others?"\uB2E4\uB978 \uCE5C\uAD6C\uB4E4 \xB7 "+f.others:""),s("closest",f.friend?f.friend+" \xB7 \uCE5C\uBC00\uB3C4 "+f.score+"/100 \xB7 \uD568\uAED8\uD55C \uD65C\uB3D9 "+f.count+"\uD68C":"\uC0C8 \uCE5C\uAD6C\uB97C \uC54C\uC544\uAC00\uB294 \uC911"),s("memory",f.memory),n("bondLevel").style.width=(f.score??0)+"%"}}var C0=0,bh=1,R0=2;var ks=1,I0=2,Yr=3,Ci=0,In=1,cn=2,Gs=0,ps=1,ms=2,Sh=3,wh=4,P0=5;var Vs=100,L0=101,D0=102,N0=103,U0=104,F0=200,O0=201,B0=202,z0=203,Ah=204,Th=205,k0=206,G0=207,V0=208,H0=209,W0=210,X0=211,q0=212,Y0=213,Z0=214,wc=0,Ac=1,Tc=2,Sr=3,Ec=4,Cc=5,Rc=6,Ic=7,Eh=0,J0=1,j0=2,Ri=0,Ch=1,Rh=2,Ih=3,ha=4,Ph=5,Lh=6,Dh=7;var Nh=300,Yi=301,gs=302,ua=303,da=304,Pc=1e3,bi=1001,Lc=1002,ke=1003,nl=1004;var Uh=1005;var Qe=1006,K0=1007;var Zi=1008;var vn=1009,Fh=1010,Oh=1011,Zr=1012,il=1013,pi=1014,Nn=1015,Vn=1016,sl=1017,rl=1018,Hs=1020,Bh=35902,zh=35899,kh=1021,Gh=1022,Hn=1023,Ai=1026,Ii=1027,Vh=1028,ol=1029,xs=1030,al=1031;var cl=1033,pa=33776,ma=33777,ga=33778,xa=33779,ll=35840,fl=35841,hl=35842,ul=35843,dl=36196,pl=37492,ml=37496,gl=37488,xl=37489,ya=37490,yl=37491,_l=37808,vl=37809,Ml=37810,bl=37811,Sl=37812,wl=37813,Al=37814,Tl=37815,El=37816,Cl=37817,Rl=37818,Il=37819,Pl=37820,Ll=37821,Dl=36492,Nl=36494,Ul=36495,Fl=36283,Ol=36284,_a=36285,Bl=36286;var Lo=2300,Dc=2301,bc=2302,ch=2303,lh=2400,fh=2401,hh=2402;var $0=3200;var zl=0,Q0=1,Ji="",$e="srgb",Do="srgb-linear",No="linear",Re="srgb";var Sc=7680;var tp=519,ep=512,np=513,ip=514,Hh=515,sp=516,rp=517,Wh=518,Xh=519,qh=35044;var Yh="300 es",Kn=2e3,wr=2001;function Hg(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var Wg={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Wg.Float16Array=Float16Array);function Xg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Uo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function op(){let n=Uo("canvas");return n.style.display="block",n}var Vd={},Ar=null;function Fo(...n){let t="THREE."+n.shift();Ar?Ar("log",t,...n):console.log(t,...n)}function ap(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function ce(...n){n=ap(n);let t="THREE."+n.shift();if(Ar)Ar("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function se(...n){n=ap(n);let t="THREE."+n.shift();if(Ar)Ar("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Si(...n){let t=n.join(" ");t in Vd||(Vd[t]=!0,ce(...n))}function cp(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var lp={[wc]:wc,[Tc]:Rc,[Ec]:Ec,[Sr]:Cc,[Ac]:Ac,[Rc]:Tc,[Ic]:Ic,[Cc]:Sr},Ti=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Hd=1234567,Co=Math.PI/180,Tr=180/Math.PI;function ji(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(mn[n&255]+mn[n>>8&255]+mn[n>>16&255]+mn[n>>24&255]+"-"+mn[t&255]+mn[t>>8&255]+"-"+mn[t>>16&15|64]+mn[t>>24&255]+"-"+mn[e&63|128]+mn[e>>8&255]+"-"+mn[e>>16&255]+mn[e>>24&255]+mn[i&255]+mn[i>>8&255]+mn[i>>16&255]+mn[i>>24&255]).toLowerCase()}function _e(n,t,e){return Math.max(t,Math.min(e,n))}function Zh(n,t){return(n%t+t)%t}function qg(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function Yg(n,t,e){return n!==t?(e-n)/(t-n):0}function Ro(n,t,e){return(1-e)*n+e*t}function Zg(n,t,e,i){return Ro(n,t,1-Math.exp(-e*i))}function Jg(n,t=1){return t-Math.abs(Zh(n,t*2)-t)}function jg(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Kg(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function $g(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Qg(n,t){return n+Math.random()*(t-n)}function t2(n){return n*(.5-Math.random())}function e2(n){n!==void 0&&(Hd=n);let t=Hd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function n2(n){return n*Co}function i2(n){return n*Tr}function s2(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function r2(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function va(n){return Math.pow(2,Math.floor(Math.log2(n)))}function o2(n,t,e,i,s){let r=Math.cos,o=Math.sin,c=r(e/2),a=o(e/2),l=r((t+i)/2),f=o((t+i)/2),u=r((t-i)/2),d=o((t-i)/2),g=r((i-t)/2),x=o((i-t)/2);switch(s){case"XYX":n.set(c*f,a*u,a*d,c*l);break;case"YZY":n.set(a*d,c*f,a*u,c*l);break;case"ZXZ":n.set(a*u,a*d,c*f,c*l);break;case"XZX":n.set(c*f,a*x,a*g,c*l);break;case"YXY":n.set(a*g,c*f,a*x,c*l);break;case"ZYZ":n.set(a*x,a*g,c*f,c*l);break;default:ce("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function kl(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Jh(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=kl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function jh(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=kl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var ei={DEG2RAD:Co,RAD2DEG:Tr,generateUUID:ji,clamp:_e,euclideanModulo:Zh,mapLinear:qg,inverseLerp:Yg,lerp:Ro,damp:Zg,pingpong:Jg,smoothstep:jg,smootherstep:Kg,randInt:$g,randFloat:Qg,randFloatSpread:t2,seededRandom:e2,degToRad:n2,radToDeg:i2,isPowerOfTwo:s2,ceilPowerOfTwo:r2,floorPowerOfTwo:va,setQuaternionFromProperEuler:o2,normalize:jh,denormalize:Jh},_t=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(_e(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(_e(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},En=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,c){let a=i[s+0],l=i[s+1],f=i[s+2],u=i[s+3],d=r[o+0],g=r[o+1],x=r[o+2],M=r[o+3];if(u!==M||a!==d||l!==g||f!==x){let h=a*d+l*g+f*x+u*M;h<0&&(d=-d,g=-g,x=-x,M=-M,h=-h);let m=1-c;if(h<.9995){let y=Math.acos(h),v=Math.sin(y);m=Math.sin(m*y)/v,c=Math.sin(c*y)/v,a=a*m+d*c,l=l*m+g*c,f=f*m+x*c,u=u*m+M*c}else{a=a*m+d*c,l=l*m+g*c,f=f*m+x*c,u=u*m+M*c;let y=1/Math.sqrt(a*a+l*l+f*f+u*u);a*=y,l*=y,f*=y,u*=y}}t[e]=a,t[e+1]=l,t[e+2]=f,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){let c=i[s],a=i[s+1],l=i[s+2],f=i[s+3],u=r[o],d=r[o+1],g=r[o+2],x=r[o+3];return t[e]=c*x+f*u+a*g-l*d,t[e+1]=a*x+f*d+l*u-c*g,t[e+2]=l*x+f*g+c*d-a*u,t[e+3]=f*x-c*u-a*d-l*g,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,c=Math.cos,a=Math.sin,l=c(i/2),f=c(s/2),u=c(r/2),d=a(i/2),g=a(s/2),x=a(r/2);switch(o){case"XYZ":this._x=d*f*u+l*g*x,this._y=l*g*u-d*f*x,this._z=l*f*x+d*g*u,this._w=l*f*u-d*g*x;break;case"YXZ":this._x=d*f*u+l*g*x,this._y=l*g*u-d*f*x,this._z=l*f*x-d*g*u,this._w=l*f*u+d*g*x;break;case"ZXY":this._x=d*f*u-l*g*x,this._y=l*g*u+d*f*x,this._z=l*f*x+d*g*u,this._w=l*f*u-d*g*x;break;case"ZYX":this._x=d*f*u-l*g*x,this._y=l*g*u+d*f*x,this._z=l*f*x-d*g*u,this._w=l*f*u+d*g*x;break;case"YZX":this._x=d*f*u+l*g*x,this._y=l*g*u+d*f*x,this._z=l*f*x-d*g*u,this._w=l*f*u-d*g*x;break;case"XZY":this._x=d*f*u-l*g*x,this._y=l*g*u-d*f*x,this._z=l*f*x+d*g*u,this._w=l*f*u+d*g*x;break;default:ce("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],c=e[5],a=e[9],l=e[2],f=e[6],u=e[10],d=i+c+u;if(d>0){let g=.5/Math.sqrt(d+1);this._w=.25/g,this._x=(f-a)*g,this._y=(r-l)*g,this._z=(o-s)*g}else if(i>c&&i>u){let g=2*Math.sqrt(1+i-c-u);this._w=(f-a)/g,this._x=.25*g,this._y=(s+o)/g,this._z=(r+l)/g}else if(c>u){let g=2*Math.sqrt(1+c-i-u);this._w=(r-l)/g,this._x=(s+o)/g,this._y=.25*g,this._z=(a+f)/g}else{let g=2*Math.sqrt(1+u-i-c);this._w=(o-s)/g,this._x=(r+l)/g,this._y=(a+f)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(_e(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,c=e._x,a=e._y,l=e._z,f=e._w;return this._x=i*f+o*c+s*l-r*a,this._y=s*f+o*a+r*c-i*l,this._z=r*f+o*l+i*a-s*c,this._w=o*f-i*c-s*a-r*l,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,c=this.dot(t);c<0&&(i=-i,s=-s,r=-r,o=-o,c=-c);let a=1-e;if(c<.9995){let l=Math.acos(c),f=Math.sin(l);a=Math.sin(a*l)/f,e=Math.sin(e*l)/f,this._x=this._x*a+i*e,this._y=this._y*a+s*e,this._z=this._z*a+r*e,this._w=this._w*a+o*e,this._onChangeCallback()}else this._x=this._x*a+i*e,this._y=this._y*a+s*e,this._z=this._z*a+r*e,this._w=this._w*a+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Wd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Wd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,c=t.z,a=t.w,l=2*(o*s-c*i),f=2*(c*e-r*s),u=2*(r*i-o*e);return this.x=e+a*l+o*u-c*f,this.y=i+a*f+c*l-r*u,this.z=s+a*u+r*f-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this.z=_e(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this.z=_e(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(_e(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,c=e.y,a=e.z;return this.x=s*a-r*c,this.y=r*o-i*a,this.z=i*c-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Ff.copy(this).projectOnVector(t),this.sub(Ff)}reflect(t){return this.sub(Ff.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(_e(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ff=new k,Wd=new En,fe=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,o,c,a,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,c,a,l)}set(t,e,i,s,r,o,c,a,l){let f=this.elements;return f[0]=t,f[1]=s,f[2]=c,f[3]=e,f[4]=r,f[5]=a,f[6]=i,f[7]=o,f[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],c=i[3],a=i[6],l=i[1],f=i[4],u=i[7],d=i[2],g=i[5],x=i[8],M=s[0],h=s[3],m=s[6],y=s[1],v=s[4],_=s[7],S=s[2],b=s[5],p=s[8];return r[0]=o*M+c*y+a*S,r[3]=o*h+c*v+a*b,r[6]=o*m+c*_+a*p,r[1]=l*M+f*y+u*S,r[4]=l*h+f*v+u*b,r[7]=l*m+f*_+u*p,r[2]=d*M+g*y+x*S,r[5]=d*h+g*v+x*b,r[8]=d*m+g*_+x*p,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],c=t[5],a=t[6],l=t[7],f=t[8];return e*o*f-e*c*l-i*r*f+i*c*a+s*r*l-s*o*a}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],c=t[5],a=t[6],l=t[7],f=t[8],u=f*o-c*l,d=c*a-f*r,g=l*r-o*a,x=e*u+i*d+s*g;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/x;return t[0]=u*M,t[1]=(s*l-f*i)*M,t[2]=(c*i-s*o)*M,t[3]=d*M,t[4]=(f*e-s*a)*M,t[5]=(s*r-c*e)*M,t[6]=g*M,t[7]=(i*a-l*e)*M,t[8]=(o*e-i*r)*M,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,c){let a=Math.cos(r),l=Math.sin(r);return this.set(i*a,i*l,-i*(a*o+l*c)+o+t,-s*l,s*a,-s*(-l*o+a*c)+c+e,0,0,1),this}scale(t,e){return Si("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Of.makeScale(t,e)),this}rotate(t){return Si("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Of.makeRotation(-t)),this}translate(t,e){return Si("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Of.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Of=new fe,Xd=new fe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),qd=new fe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function a2(){let n={enabled:!0,workingColorSpace:Do,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Re&&(s.r=Vi(s.r),s.g=Vi(s.g),s.b=Vi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Re&&(s.r=br(s.r),s.g=br(s.g),s.b=br(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ji?No:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Do]:{primaries:t,whitePoint:i,transfer:No,toXYZ:Xd,fromXYZ:qd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:$e},outputColorSpaceConfig:{drawingBufferColorSpace:$e}},[$e]:{primaries:t,whitePoint:i,transfer:Re,toXYZ:Xd,fromXYZ:qd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:$e}}}),n}var Ae=a2();function Vi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function br(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var rr,Nc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{rr===void 0&&(rr=Uo("canvas")),rr.width=t.width,rr.height=t.height;let s=rr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=rr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Uo("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Vi(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Vi(e[i]/255)*255):e[i]=Vi(e[i]);return{data:e,width:t.width,height:t.height}}else return ce("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},c2=0,Er=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:c2++}),this.uuid=ji(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,c=s.length;o<c;o++)s[o].isDataTexture?r.push(Bf(s[o].image)):r.push(Bf(s[o]))}else r=Bf(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Bf(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Nc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(ce("Texture: Unable to serialize Texture."),{})}var l2=0,zf=new k,Cn=class n extends Ti{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=bi,s=bi,r=Qe,o=Zi,c=Hn,a=vn,l=n.DEFAULT_ANISOTROPY,f=Ji){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:l2++}),this.uuid=ji(),this.name="",this.source=new Er(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=c,this.internalFormat=null,this.type=a,this.offset=new _t(0,0),this.repeat=new _t(1,1),this.center=new _t(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new fe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(zf).x}get height(){return this.source.getSize(zf).y}get depth(){return this.source.getSize(zf).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){ce(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ce(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Nh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Pc:t.x=t.x-Math.floor(t.x);break;case bi:t.x=t.x<0?0:1;break;case Lc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Pc:t.y=t.y-Math.floor(t.y);break;case bi:t.y=t.y<0?0:1;break;case Lc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Cn.DEFAULT_IMAGE=null;Cn.DEFAULT_MAPPING=Nh;Cn.DEFAULT_ANISOTROPY=1;var Ie=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=_e(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,a=t.elements,l=a[0],f=a[4],u=a[8],d=a[1],g=a[5],x=a[9],M=a[2],h=a[6],m=a[10];if(Math.abs(f-d)<.01&&Math.abs(u-M)<.01&&Math.abs(x-h)<.01){if(Math.abs(f+d)<.1&&Math.abs(u+M)<.1&&Math.abs(x+h)<.1&&Math.abs(l+g+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(l+1)/2,_=(g+1)/2,S=(m+1)/2,b=(f+d)/4,p=(u+M)/4,w=(x+h)/4;return v>_&&v>S?v<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(v),s=b/i,r=p/i):_>S?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=b/s,r=w/s):S<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),i=p/r,s=w/r),this.set(i,s,r,e),this}let y=Math.sqrt((h-x)*(h-x)+(u-M)*(u-M)+(d-f)*(d-f));return Math.abs(y)<.001&&(y=1),this.x=(h-x)/y,this.y=(u-M)/y,this.z=(d-f)/y,this.w=Math.acos((l+g+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this.z=_e(this.z,t.z,e.z),this.w=_e(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this.z=_e(this.z,t,e),this.w=_e(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(_e(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Uc=class extends Ti{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qe,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Ie(0,0,t,e),this.scissorTest=!1,this.viewport=new Ie(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Cn({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Qe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++){let c=this.textures[r],a=c.images?c.images[0]:c.image;a.width=t,a.height=e,a.depth=i,c.isData3DTexture!==!0&&(c.isArrayTexture=a.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Er(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Rn=class extends Uc{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Oo=class extends Cn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=ke,this.minFilter=ke,this.wrapR=bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Cr=class extends Cn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=ke,this.minFilter=ke,this.wrapR=bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var me=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,o,c,a,l,f,u,d,g,x,M,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,c,a,l,f,u,d,g,x,M,h)}set(t,e,i,s,r,o,c,a,l,f,u,d,g,x,M,h){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=c,m[13]=a,m[2]=l,m[6]=f,m[10]=u,m[14]=d,m[3]=g,m[7]=x,m[11]=M,m[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/or.setFromMatrixColumn(t,0).length(),r=1/or.setFromMatrixColumn(t,1).length(),o=1/or.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),c=Math.sin(i),a=Math.cos(s),l=Math.sin(s),f=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*f,g=o*u,x=c*f,M=c*u;e[0]=a*f,e[4]=-a*u,e[8]=l,e[1]=g+x*l,e[5]=d-M*l,e[9]=-c*a,e[2]=M-d*l,e[6]=x+g*l,e[10]=o*a}else if(t.order==="YXZ"){let d=a*f,g=a*u,x=l*f,M=l*u;e[0]=d+M*c,e[4]=x*c-g,e[8]=o*l,e[1]=o*u,e[5]=o*f,e[9]=-c,e[2]=g*c-x,e[6]=M+d*c,e[10]=o*a}else if(t.order==="ZXY"){let d=a*f,g=a*u,x=l*f,M=l*u;e[0]=d-M*c,e[4]=-o*u,e[8]=x+g*c,e[1]=g+x*c,e[5]=o*f,e[9]=M-d*c,e[2]=-o*l,e[6]=c,e[10]=o*a}else if(t.order==="ZYX"){let d=o*f,g=o*u,x=c*f,M=c*u;e[0]=a*f,e[4]=x*l-g,e[8]=d*l+M,e[1]=a*u,e[5]=M*l+d,e[9]=g*l-x,e[2]=-l,e[6]=c*a,e[10]=o*a}else if(t.order==="YZX"){let d=o*a,g=o*l,x=c*a,M=c*l;e[0]=a*f,e[4]=M-d*u,e[8]=x*u+g,e[1]=u,e[5]=o*f,e[9]=-c*f,e[2]=-l*f,e[6]=g*u+x,e[10]=d-M*u}else if(t.order==="XZY"){let d=o*a,g=o*l,x=c*a,M=c*l;e[0]=a*f,e[4]=-u,e[8]=l*f,e[1]=d*u+M,e[5]=o*f,e[9]=g*u-x,e[2]=x*u-g,e[6]=c*f,e[10]=M*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(f2,t,h2)}lookAt(t,e,i){let s=this.elements;return On.subVectors(t,e),On.lengthSq()===0&&(On.z=1),On.normalize(),rs.crossVectors(i,On),rs.lengthSq()===0&&(Math.abs(i.z)===1?On.x+=1e-4:On.z+=1e-4,On.normalize(),rs.crossVectors(i,On)),rs.normalize(),Wa.crossVectors(On,rs),s[0]=rs.x,s[4]=Wa.x,s[8]=On.x,s[1]=rs.y,s[5]=Wa.y,s[9]=On.y,s[2]=rs.z,s[6]=Wa.z,s[10]=On.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],c=i[4],a=i[8],l=i[12],f=i[1],u=i[5],d=i[9],g=i[13],x=i[2],M=i[6],h=i[10],m=i[14],y=i[3],v=i[7],_=i[11],S=i[15],b=s[0],p=s[4],w=s[8],T=s[12],A=s[1],E=s[5],C=s[9],I=s[13],L=s[2],P=s[6],z=s[10],N=s[14],O=s[3],B=s[7],V=s[11],X=s[15];return r[0]=o*b+c*A+a*L+l*O,r[4]=o*p+c*E+a*P+l*B,r[8]=o*w+c*C+a*z+l*V,r[12]=o*T+c*I+a*N+l*X,r[1]=f*b+u*A+d*L+g*O,r[5]=f*p+u*E+d*P+g*B,r[9]=f*w+u*C+d*z+g*V,r[13]=f*T+u*I+d*N+g*X,r[2]=x*b+M*A+h*L+m*O,r[6]=x*p+M*E+h*P+m*B,r[10]=x*w+M*C+h*z+m*V,r[14]=x*T+M*I+h*N+m*X,r[3]=y*b+v*A+_*L+S*O,r[7]=y*p+v*E+_*P+S*B,r[11]=y*w+v*C+_*z+S*V,r[15]=y*T+v*I+_*N+S*X,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],c=t[5],a=t[9],l=t[13],f=t[2],u=t[6],d=t[10],g=t[14],x=t[3],M=t[7],h=t[11],m=t[15],y=a*g-l*d,v=c*g-l*u,_=c*d-a*u,S=o*g-l*f,b=o*d-a*f,p=o*u-c*f;return e*(M*y-h*v+m*_)-i*(x*y-h*S+m*b)+s*(x*v-M*S+m*p)-r*(x*_-M*b+h*p)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],o=t[5],c=t[9],a=t[2],l=t[6],f=t[10];return e*(o*f-c*l)-i*(r*f-c*a)+s*(r*l-o*a)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],c=t[5],a=t[6],l=t[7],f=t[8],u=t[9],d=t[10],g=t[11],x=t[12],M=t[13],h=t[14],m=t[15],y=e*c-i*o,v=e*a-s*o,_=e*l-r*o,S=i*a-s*c,b=i*l-r*c,p=s*l-r*a,w=f*M-u*x,T=f*h-d*x,A=f*m-g*x,E=u*h-d*M,C=u*m-g*M,I=d*m-g*h,L=y*I-v*C+_*E+S*A-b*T+p*w;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/L;return t[0]=(c*I-a*C+l*E)*P,t[1]=(s*C-i*I-r*E)*P,t[2]=(M*p-h*b+m*S)*P,t[3]=(d*b-u*p-g*S)*P,t[4]=(a*A-o*I-l*T)*P,t[5]=(e*I-s*A+r*T)*P,t[6]=(h*_-x*p-m*v)*P,t[7]=(f*p-d*_+g*v)*P,t[8]=(o*C-c*A+l*w)*P,t[9]=(i*A-e*C-r*w)*P,t[10]=(x*b-M*_+m*y)*P,t[11]=(u*_-f*b-g*y)*P,t[12]=(c*T-o*E-a*w)*P,t[13]=(e*E-i*T+s*w)*P,t[14]=(M*v-x*S-h*y)*P,t[15]=(f*S-u*v+d*y)*P,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,c=t.y,a=t.z,l=r*o,f=r*c;return this.set(l*o+i,l*c-s*a,l*a+s*c,0,l*c+s*a,f*c+i,f*a-s*o,0,l*a-s*c,f*a+s*o,r*a*a+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,c=e._z,a=e._w,l=r+r,f=o+o,u=c+c,d=r*l,g=r*f,x=r*u,M=o*f,h=o*u,m=c*u,y=a*l,v=a*f,_=a*u,S=i.x,b=i.y,p=i.z;return s[0]=(1-(M+m))*S,s[1]=(g+_)*S,s[2]=(x-v)*S,s[3]=0,s[4]=(g-_)*b,s[5]=(1-(d+m))*b,s[6]=(h+y)*b,s[7]=0,s[8]=(x+v)*p,s[9]=(h-y)*p,s[10]=(1-(d+M))*p,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=or.set(s[0],s[1],s[2]).length(),c=or.set(s[4],s[5],s[6]).length(),a=or.set(s[8],s[9],s[10]).length();r<0&&(o=-o),li.copy(this);let l=1/o,f=1/c,u=1/a;return li.elements[0]*=l,li.elements[1]*=l,li.elements[2]*=l,li.elements[4]*=f,li.elements[5]*=f,li.elements[6]*=f,li.elements[8]*=u,li.elements[9]*=u,li.elements[10]*=u,e.setFromRotationMatrix(li),i.x=o,i.y=c,i.z=a,this}makePerspective(t,e,i,s,r,o,c=Kn,a=!1){let l=this.elements,f=2*r/(e-t),u=2*r/(i-s),d=(e+t)/(e-t),g=(i+s)/(i-s),x,M;if(a)x=r/(o-r),M=o*r/(o-r);else if(c===Kn)x=-(o+r)/(o-r),M=-2*o*r/(o-r);else if(c===wr)x=-o/(o-r),M=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return l[0]=f,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=g,l[13]=0,l[2]=0,l[6]=0,l[10]=x,l[14]=M,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,c=Kn,a=!1){let l=this.elements,f=2/(e-t),u=2/(i-s),d=-(e+t)/(e-t),g=-(i+s)/(i-s),x,M;if(a)x=1/(o-r),M=o/(o-r);else if(c===Kn)x=-2/(o-r),M=-(o+r)/(o-r);else if(c===wr)x=-1/(o-r),M=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return l[0]=f,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=g,l[2]=0,l[6]=0,l[10]=x,l[14]=M,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},or=new k,li=new me,f2=new k(0,0,0),h2=new k(1,1,1),rs=new k,Wa=new k,On=new k,Yd=new me,Zd=new En,Hi=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],c=s[8],a=s[1],l=s[5],f=s[9],u=s[2],d=s[6],g=s[10];switch(e){case"XYZ":this._y=Math.asin(_e(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,g),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-_e(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(c,g),this._z=Math.atan2(a,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(_e(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,g),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(a,r));break;case"ZYX":this._y=Math.asin(-_e(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,g),this._z=Math.atan2(a,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(_e(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(c,g));break;case"XZY":this._z=Math.asin(-_e(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(c,r)):(this._x=Math.atan2(-f,g),this._y=0);break;default:ce("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Yd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Yd,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Zd.setFromEuler(this),this.setFromQuaternion(Zd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Hi.DEFAULT_ORDER="XYZ";var Rr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},u2=0,Jd=new k,ar=new En,Fi=new me,Xa=new k,vo=new k,d2=new k,p2=new En,jd=new k(1,0,0),Kd=new k(0,1,0),$d=new k(0,0,1),Qd={type:"added"},m2={type:"removed"},cr={type:"childadded",child:null},kf={type:"childremoved",child:null},Gf=!0,Vf=!0,yn=class n extends Ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:u2++}),this.uuid=ji(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new k,e=new Hi,i=new En,s=new k(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new me},normalMatrix:{value:new fe}}),this.matrix=new me,this.matrixWorld=new me,this.matrixAutoUpdate=Gf,this.matrixWorldAutoUpdate=Vf,this.matrixWorldNeedsUpdate=!1,this.layers=new Rr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ar.setFromAxisAngle(t,e),this.quaternion.multiply(ar),this}rotateOnWorldAxis(t,e){return ar.setFromAxisAngle(t,e),this.quaternion.premultiply(ar),this}rotateX(t){return this.rotateOnAxis(jd,t)}rotateY(t){return this.rotateOnAxis(Kd,t)}rotateZ(t){return this.rotateOnAxis($d,t)}translateOnAxis(t,e){return Jd.copy(t).applyQuaternion(this.quaternion),this.position.add(Jd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(jd,t)}translateY(t){return this.translateOnAxis(Kd,t)}translateZ(t){return this.translateOnAxis($d,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Fi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Xa.copy(t):Xa.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),vo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fi.lookAt(vo,Xa,this.up):Fi.lookAt(Xa,vo,this.up),this.quaternion.setFromRotationMatrix(Fi),s&&(Fi.extractRotation(s.matrixWorld),ar.setFromRotationMatrix(Fi),this.quaternion.premultiply(ar.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(se("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Qd),cr.child=t,this.dispatchEvent(cr),cr.child=null):se("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(m2),kf.child=t,this.dispatchEvent(kf),kf.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Fi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Fi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Fi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Qd),cr.child=t,this.dispatchEvent(cr),cr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vo,t,d2),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vo,p2,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,c=r.length;o<c;o++)r[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(c=>({...c,boundingBox:c.boundingBox?c.boundingBox.toJSON():void 0,boundingSphere:c.boundingSphere?c.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(c=>({...c})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(c,a){return c[a.uuid]===void 0&&(c[a.uuid]=a.toJSON(t)),a.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){let a=c.shapes;if(Array.isArray(a))for(let l=0,f=a.length;l<f;l++){let u=a[l];r(t.shapes,u)}else r(t.shapes,a)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let c=[];for(let a=0,l=this.material.length;a<l;a++)c.push(r(t.materials,this.material[a]));s.material=c}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let c=0;c<this.children.length;c++)s.children.push(this.children[c].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let c=0;c<this.animations.length;c++){let a=this.animations[c];s.animations.push(r(t.animations,a))}}if(e){let c=o(t.geometries),a=o(t.materials),l=o(t.textures),f=o(t.images),u=o(t.shapes),d=o(t.skeletons),g=o(t.animations),x=o(t.nodes);c.length>0&&(i.geometries=c),a.length>0&&(i.materials=a),l.length>0&&(i.textures=l),f.length>0&&(i.images=f),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),g.length>0&&(i.animations=g),x.length>0&&(i.nodes=x)}return i.object=s,i;function o(c){let a=[];for(let l in c){let f=c[l];delete f.metadata,a.push(f)}return a}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Si('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Gf}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Si('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Gf=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Si('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Vf}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Si('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Vf=t}};yn.DEFAULT_UP=new k(0,1,0);var Gi=class extends yn{constructor(){super(),this.isGroup=!0,this.type="Group"}},g2={type:"move"},Ir=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Gi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Gi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Gi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,c=this._targetRay,a=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let M of t.hand.values()){let h=e.getJointPose(M,i),m=this._getHandJoint(l,M);h!==null&&(m.matrix.fromArray(h.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=h.radius),m.visible=h!==null}let f=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=f.position.distanceTo(u.position),g=.02,x=.005;l.inputState.pinching&&d>g+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=g-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else a!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,a.eventsEnabled&&a.dispatchEvent({type:"gripUpdated",data:t,target:this})));c!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,this.dispatchEvent(g2)))}return c!==null&&(c.visible=s!==null),a!==null&&(a.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Gi;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},fp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fi={h:0,s:0,l:0},Ds={h:0,s:0,l:0};function Hf(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var St=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=$e){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ae.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Ae.workingColorSpace){return this.r=t,this.g=e,this.b=i,Ae.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Ae.workingColorSpace){if(t=Zh(t,1),e=_e(e,0,1),i=_e(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Hf(o,r,t+1/3),this.g=Hf(o,r,t),this.b=Hf(o,r,t-1/3)}return Ae.colorSpaceToWorking(this,s),this}setStyle(t,e=$e){function i(r){r!==void 0&&parseFloat(r)<1&&ce("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],c=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ce("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);ce("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=$e){let i=fp[t.toLowerCase()];return i!==void 0?this.setHex(i,e):ce("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Vi(t.r),this.g=Vi(t.g),this.b=Vi(t.b),this}copyLinearToSRGB(t){return this.r=br(t.r),this.g=br(t.g),this.b=br(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=$e){return Ae.workingToColorSpace(gn.copy(this),t),Math.round(_e(gn.r*255,0,255))*65536+Math.round(_e(gn.g*255,0,255))*256+Math.round(_e(gn.b*255,0,255))}getHexString(t=$e){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ae.workingColorSpace){Ae.workingToColorSpace(gn.copy(this),e);let i=gn.r,s=gn.g,r=gn.b,o=Math.max(i,s,r),c=Math.min(i,s,r),a,l,f=(c+o)/2;if(c===o)a=0,l=0;else{let u=o-c;switch(l=f<=.5?u/(o+c):u/(2-o-c),o){case i:a=(s-r)/u+(s<r?6:0);break;case s:a=(r-i)/u+2;break;case r:a=(i-s)/u+4;break}a/=6}return t.h=a,t.s=l,t.l=f,t}getRGB(t,e=Ae.workingColorSpace){return Ae.workingToColorSpace(gn.copy(this),e),t.r=gn.r,t.g=gn.g,t.b=gn.b,t}getStyle(t=$e){Ae.workingToColorSpace(gn.copy(this),t);let e=gn.r,i=gn.g,s=gn.b;return t!==$e?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(fi),this.setHSL(fi.h+t,fi.s+e,fi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(fi),t.getHSL(Ds),fi.s===0&&(fi.h=Ds.h),Ds.s===0&&(Ds.h=fi.h);let i=Ro(fi.h,Ds.h,e),s=Ro(fi.s,Ds.s,e),r=Ro(fi.l,Ds.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},gn=new St;St.NAMES=fp;var Bo=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new St(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Pr=class extends yn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Hi,this.environmentIntensity=1,this.environmentRotation=new Hi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},hi=new k,Oi=new k,Wf=new k,Bi=new k,lr=new k,fr=new k,t0=new k,Xf=new k,qf=new k,Yf=new k,Zf=new Ie,Jf=new Ie,jf=new Ie,Lr=class n{constructor(t=new k,e=new k,i=new k){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),hi.subVectors(t,e),s.cross(hi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){hi.subVectors(s,e),Oi.subVectors(i,e),Wf.subVectors(t,e);let o=hi.dot(hi),c=hi.dot(Oi),a=hi.dot(Wf),l=Oi.dot(Oi),f=Oi.dot(Wf),u=o*l-c*c;if(u===0)return r.set(0,0,0),null;let d=1/u,g=(l*a-c*f)*d,x=(o*f-c*a)*d;return r.set(1-g-x,x,g)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Bi)===null?!1:Bi.x>=0&&Bi.y>=0&&Bi.x+Bi.y<=1}static getInterpolation(t,e,i,s,r,o,c,a){return this.getBarycoord(t,e,i,s,Bi)===null?(a.x=0,a.y=0,"z"in a&&(a.z=0),"w"in a&&(a.w=0),null):(a.setScalar(0),a.addScaledVector(r,Bi.x),a.addScaledVector(o,Bi.y),a.addScaledVector(c,Bi.z),a)}static getInterpolatedAttribute(t,e,i,s,r,o){return Zf.setScalar(0),Jf.setScalar(0),jf.setScalar(0),Zf.fromBufferAttribute(t,e),Jf.fromBufferAttribute(t,i),jf.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Zf,r.x),o.addScaledVector(Jf,r.y),o.addScaledVector(jf,r.z),o}static isFrontFacing(t,e,i,s){return hi.subVectors(i,e),Oi.subVectors(t,e),hi.cross(Oi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return hi.subVectors(this.c,this.b),Oi.subVectors(this.a,this.b),hi.cross(Oi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,c;lr.subVectors(s,i),fr.subVectors(r,i),Xf.subVectors(t,i);let a=lr.dot(Xf),l=fr.dot(Xf);if(a<=0&&l<=0)return e.copy(i);qf.subVectors(t,s);let f=lr.dot(qf),u=fr.dot(qf);if(f>=0&&u<=f)return e.copy(s);let d=a*u-f*l;if(d<=0&&a>=0&&f<=0&&a-f>0)return o=a/(a-f),e.copy(i).addScaledVector(lr,o);Yf.subVectors(t,r);let g=lr.dot(Yf),x=fr.dot(Yf);if(x>=0&&g<=x)return e.copy(r);let M=g*l-a*x;if(M<=0&&l>=0&&x<=0)return c=l/(l-x),e.copy(i).addScaledVector(fr,c);let h=f*x-g*u;if(h<=0&&u-f>=0&&g-x>=0)return t0.subVectors(r,s),c=(u-f)/(u-f+(g-x)),e.copy(s).addScaledVector(t0,c);let m=1/(h+M+d);return o=M*m,c=d*m,e.copy(i).addScaledVector(lr,o).addScaledVector(fr,c)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ls=class{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(ui.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(ui.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=ui.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,c=r.count;o<c;o++)t.isMesh===!0?t.getVertexPosition(o,ui):ui.fromBufferAttribute(r,o),ui.applyMatrix4(t.matrixWorld),this.expandByPoint(ui);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),qa.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),qa.copy(i.boundingBox)),qa.applyMatrix4(t.matrixWorld),this.union(qa)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,ui),ui.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Mo),Ya.subVectors(this.max,Mo),hr.subVectors(t.a,Mo),ur.subVectors(t.b,Mo),dr.subVectors(t.c,Mo),!Kf(x2,hr,ur,dr,Ya)))return!1;os.subVectors(ur,hr),as.subVectors(dr,ur),Ns.subVectors(hr,dr);let e=[0,-os.z,os.y,0,-as.z,as.y,0,-Ns.z,Ns.y,os.z,0,-os.x,as.z,0,-as.x,Ns.z,0,-Ns.x,-os.y,os.x,0,-as.y,as.x,0,-Ns.y,Ns.x,0];return Kf(e,hr,ur,dr,Ya)?(Za.crossVectors(os,as),e=[Za.x,Za.y,Za.z],Kf(e,hr,ur,dr,Ya)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ui).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ui).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(zi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},zi=[new k,new k,new k,new k,new k,new k,new k,new k],ui=new k,qa=new ls,hr=new k,ur=new k,dr=new k,os=new k,as=new k,Ns=new k,Mo=new k,Ya=new k,Za=new k,Us=new k,x2=[1,0,0,0,1,0,0,0,1];function Kf(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Us.fromArray(n,r);let c=s.x*Math.abs(Us.x)+s.y*Math.abs(Us.y)+s.z*Math.abs(Us.z),a=t.dot(Us),l=e.dot(Us),f=i.dot(Us);if(Math.max(-Math.max(a,l,f),Math.min(a,l,f))>c)return!1}return!0}var Ze=new k,Ja=new _t,y2=0,Je=class extends Ti{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:y2++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=qh,this.updateRanges=[],this.gpuType=Nn,this.version=0,this._normalizationScale=t!==void 0?kl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Ja.fromBufferAttribute(this,e),Ja.applyMatrix3(t),this.setXY(e,Ja.x,Ja.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix3(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix4(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ze.fromBufferAttribute(this,e),Ze.applyNormalMatrix(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ze.fromBufferAttribute(this,e),Ze.transformDirection(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Jh(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):jh(t,this.array)}};var Dr=class extends Je{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Nr=class extends Je{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Kt=class extends Je{constructor(t,e,i){super(new Float32Array(t),e,i)}},_2=new ls,bo=new k,$f=new k,Wi=class{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):_2.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;bo.subVectors(t,this.center);let e=bo.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(bo,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):($f.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(bo.copy(t.center).add($f)),this.expandByPoint(bo.copy(t.center).sub($f))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},v2=0,jn=new me,Qf=new yn,pr=new k,Bn=new ls,So=new ls,vi=new k,ja=new k,Ka=new k,Pe=class n extends Ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:v2++}),this.uuid=ji(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Hg(t)?Nr:Dr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new fe().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return jn.makeRotationFromQuaternion(t),this.applyMatrix4(jn),this}rotateX(t){return jn.makeRotationX(t),this.applyMatrix4(jn),this}rotateY(t){return jn.makeRotationY(t),this.applyMatrix4(jn),this}rotateZ(t){return jn.makeRotationZ(t),this.applyMatrix4(jn),this}translate(t,e,i){return jn.makeTranslation(t,e,i),this.applyMatrix4(jn),this}scale(t,e,i){return jn.makeScale(t,e,i),this.applyMatrix4(jn),this}lookAt(t){return Qf.lookAt(t),Qf.updateMatrix(),this.applyMatrix4(Qf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(pr).negate(),this.translate(pr.x,pr.y,pr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Kt(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ce("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ls);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){se("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Bn.setFromBufferAttribute(r),this.morphTargetsRelative?(ja.addVectors(this.boundingBox.min,Bn.min),Ka.addVectors(this.boundingBox.max,Bn.max),this.boundingBox.expandByPoint(ja),this.boundingBox.expandByPoint(Ka)):(this.boundingBox.expandByPoint(Bn.min),this.boundingBox.expandByPoint(Bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&se('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Wi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){se("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){let i=this.boundingSphere.center;if(Bn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let c=e[r];So.setFromBufferAttribute(c),this.morphTargetsRelative?(ja.addVectors(Bn.min,So.min),Ka.addVectors(Bn.max,So.max),Bn.expandByPoint(ja),Bn.expandByPoint(Ka)):(Bn.expandByPoint(So.min),Bn.expandByPoint(So.max))}Bn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)vi.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(vi));if(e)for(let r=0,o=e.length;r<o;r++){let c=e[r],a=this.morphTargetsRelative;for(let l=0,f=c.count;l<f;l++)vi.fromBufferAttribute(c,l),a&&(pr.fromBufferAttribute(t,l),vi.add(pr)),s=Math.max(s,i.distanceToSquared(vi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&se('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){se("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Je(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let c=[],a=[],l=new Uint8Array(i.count);for(let T=0;T<i.count;T++)c[T]=new k,a[T]=new k;let f=new k,u=new k,d=new k,g=new _t,x=new _t,M=new _t,h=new k,m=new k;function y(T,A,E){l[T]=l[A]=l[E]=1,f.fromBufferAttribute(i,T),u.fromBufferAttribute(i,A),d.fromBufferAttribute(i,E),g.fromBufferAttribute(r,T),x.fromBufferAttribute(r,A),M.fromBufferAttribute(r,E),u.sub(f),d.sub(f),x.sub(g),M.sub(g);let C=1/(x.x*M.y-M.x*x.y);isFinite(C)&&(h.copy(u).multiplyScalar(M.y).addScaledVector(d,-x.y).multiplyScalar(C),m.copy(d).multiplyScalar(x.x).addScaledVector(u,-M.x).multiplyScalar(C),c[T].add(h),c[A].add(h),c[E].add(h),a[T].add(m),a[A].add(m),a[E].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let T=0,A=v.length;T<A;++T){let E=v[T],C=E.start,I=E.count;for(let L=C,P=Math.min(t.count,C+I);L<P;L+=3)y(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let _=new k,S=new k,b=new k,p=new k;function w(T){b.fromBufferAttribute(s,T),p.copy(b);let A=c[T];_.copy(A),_.sub(b.multiplyScalar(b.dot(A))).normalize(),_.lengthSq()===0&&(Math.abs(p.x)<.9?_.set(1,0,0):_.set(0,1,0),_.crossVectors(p,_).normalize()),S.crossVectors(p,A);let C=S.dot(a[T])<0?-1:1;o.setXYZW(T,_.x,_.y,_.z,C)}for(let T=0,A=i.count;T<A;++T)l[T]&&w(T);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Je(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,g=i.count;d<g;d++)i.setXYZ(d,0,0,0);let s=new k,r=new k,o=new k,c=new k,a=new k,l=new k,f=new k,u=new k;if(t)for(let d=0,g=t.count;d<g;d+=3){let x=t.getX(d+0),M=t.getX(d+1),h=t.getX(d+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,M),o.fromBufferAttribute(e,h),f.subVectors(o,r),u.subVectors(s,r),f.cross(u),c.fromBufferAttribute(i,x),a.fromBufferAttribute(i,M),l.fromBufferAttribute(i,h),c.add(f),a.add(f),l.add(f),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(M,a.x,a.y,a.z),i.setXYZ(h,l.x,l.y,l.z)}else for(let d=0,g=e.count;d<g;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),f.subVectors(o,r),u.subVectors(s,r),f.cross(u),i.setXYZ(d+0,f.x,f.y,f.z),i.setXYZ(d+1,f.x,f.y,f.z),i.setXYZ(d+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)vi.fromBufferAttribute(t,e),vi.normalize(),t.setXYZ(e,vi.x,vi.y,vi.z)}toNonIndexed(){function t(c,a){let l=c.array,f=c.itemSize,u=c.normalized,d=new l.constructor(a.length*f),g=0,x=0;for(let M=0,h=a.length;M<h;M++){c.isInterleavedBufferAttribute?g=a[M]*c.data.stride+c.offset:g=a[M]*f;for(let m=0;m<f;m++)d[x++]=l[g++]}return new Je(d,f,u)}if(this.index===null)return ce("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let c in s){let a=s[c],l=t(a,i);e.setAttribute(c,l)}let r=this.morphAttributes;for(let c in r){let a=[],l=r[c];for(let f=0,u=l.length;f<u;f++){let d=l[f],g=t(d,i);a.push(g)}e.morphAttributes[c]=a}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let c=0,a=o.length;c<a;c++){let l=o[c];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let a=this.parameters;for(let l in a)a[l]!==void 0&&(t[l]=a[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let a in i){let l=i[a];t.data.attributes[a]=l.toJSON(t.data)}let s={},r=!1;for(let a in this.morphAttributes){let l=this.morphAttributes[a],f=[];for(let u=0,d=l.length;u<d;u++){let g=l[u];f.push(g.toJSON(t.data))}f.length>0&&(s[a]=f,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let c=this.boundingSphere;return c!==null&&(t.data.boundingSphere=c.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let l in s){let f=s[l];this.setAttribute(l,f.clone(e))}let r=t.morphAttributes;for(let l in r){let f=[],u=r[l];for(let d=0,g=u.length;d<g;d++)f.push(u[d].clone(e));this.morphAttributes[l]=f}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,f=o.length;l<f;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let c=t.boundingBox;c!==null&&(this.boundingBox=c.clone());let a=t.boundingSphere;return a!==null&&(this.boundingSphere=a.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},zo=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=qh,this.updateRanges=[],this.version=0,this.uuid=ji()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=e0(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=e0(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function e0(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=ji()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var Tn=new k,Ur=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s,this._normalizationScale=t!==void 0?kl(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Tn.fromBufferAttribute(this,e),Tn.applyMatrix4(t),this.setXYZ(e,Tn.x,Tn.y,Tn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Tn.fromBufferAttribute(this,e),Tn.applyNormalMatrix(t),this.setXYZ(e,Tn.x,Tn.y,Tn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Tn.fromBufferAttribute(this,e),Tn.transformDirection(t),this.setXYZ(e,Tn.x,Tn.y,Tn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Fo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Je(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Fo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Jh(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):jh(t,this.data.array)}},th=new k,M2=new k,b2=new fe,zn=class{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=th.subVectors(i,e).cross(M2.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(th),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||b2.getNormalMatrix(t),s=this.coplanarPoint(th).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},S2=0,Ei=class extends Ti{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:S2++}),this.uuid=ji(),this.name="",this.type="Material",this.blending=ps,this.side=Ci,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ah,this.blendDst=Th,this.blendEquation=Vs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new St(0,0,0),this.blendAlpha=0,this.depthFunc=Sr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=tp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Sc,this.stencilZFail=Sc,this.stencilZPass=Sc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){ce(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ce(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let c in r){let a=r[c];delete a.metadata,o.push(a)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new St().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new zn().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new _t().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new _t().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Fr=class extends Ei{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new St(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},mr,wo=new k,gr=new k,xr=new k,yr=new _t,Ao=new _t,hp=new me,$a=new k,To=new k,Qa=new k,n0=new _t,eh=new _t,i0=new _t,ko=class extends yn{constructor(t=new Fr){if(super(),this.isSprite=!0,this.type="Sprite",mr===void 0){mr=new Pe;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new zo(e,5);mr.setIndex([0,1,2,0,2,3]),mr.setAttribute("position",new Ur(i,3,0,!1)),mr.setAttribute("uv",new Ur(i,2,3,!1))}this.geometry=mr,this.material=t,this.center=new _t(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&se('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),gr.setFromMatrixScale(this.matrixWorld),hp.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),xr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&gr.multiplyScalar(-xr.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;tc($a.set(-.5,-.5,0),xr,o,gr,s,r),tc(To.set(.5,-.5,0),xr,o,gr,s,r),tc(Qa.set(.5,.5,0),xr,o,gr,s,r),n0.set(0,0),eh.set(1,0),i0.set(1,1);let c=t.ray.intersectTriangle($a,To,Qa,!1,wo);if(c===null&&(tc(To.set(-.5,.5,0),xr,o,gr,s,r),eh.set(0,1),c=t.ray.intersectTriangle($a,Qa,To,!1,wo),c===null))return;let a=t.ray.origin.distanceTo(wo);a<t.near||a>t.far||e.push({distance:a,point:wo.clone(),uv:Lr.getInterpolation(wo,$a,To,Qa,n0,eh,i0,new _t),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function tc(n,t,e,i,s,r){yr.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(Ao.x=r*yr.x-s*yr.y,Ao.y=s*yr.x+r*yr.y):Ao.copy(yr),n.copy(t),n.x+=Ao.x,n.y+=Ao.y,n.applyMatrix4(hp)}var ki=new k,nh=new k,ec=new k,nc=new k,Or=class{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ki)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ki.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ki.copy(this.origin).addScaledVector(this.direction,e),ki.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){nh.copy(t).add(e).multiplyScalar(.5),ec.copy(e).sub(t).normalize(),nc.copy(this.origin).sub(nh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(ec),c=nc.dot(this.direction),a=-nc.dot(ec),l=nc.lengthSq(),f=Math.abs(1-o*o),u,d,g,x;if(f>0)if(u=o*a-c,d=o*c-a,x=r*f,u>=0)if(d>=-x)if(d<=x){let M=1/f;u*=M,d*=M,g=u*(u+o*d+2*c)+d*(o*u+d+2*a)+l}else d=r,u=Math.max(0,-(o*d+c)),g=-u*u+d*(d+2*a)+l;else d=-r,u=Math.max(0,-(o*d+c)),g=-u*u+d*(d+2*a)+l;else d<=-x?(u=Math.max(0,-(-o*r+c)),d=u>0?-r:Math.min(Math.max(-r,-a),r),g=-u*u+d*(d+2*a)+l):d<=x?(u=0,d=Math.min(Math.max(-r,-a),r),g=d*(d+2*a)+l):(u=Math.max(0,-(o*r+c)),d=u>0?r:Math.min(Math.max(-r,-a),r),g=-u*u+d*(d+2*a)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+c)),g=-u*u+d*(d+2*a)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(nh).addScaledVector(ec,d),g}intersectSphere(t,e){if(t.radius<0)return null;ki.subVectors(t.center,this.origin);let i=ki.dot(this.direction),s=ki.dot(ki)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),c=i-o,a=i+o;return a<0?null:c<0?this.at(a,e):this.at(c,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,c,a,l=1/this.direction.x,f=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(i=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(i=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),f>=0?(r=(t.min.y-d.y)*f,o=(t.max.y-d.y)*f):(r=(t.max.y-d.y)*f,o=(t.min.y-d.y)*f),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(c=(t.min.z-d.z)*u,a=(t.max.z-d.z)*u):(c=(t.max.z-d.z)*u,a=(t.min.z-d.z)*u),i>a||c>s)||((c>i||i!==i)&&(i=c),(a<s||s!==s)&&(s=a),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,ki)!==null}intersectTriangle(t,e,i,s,r){let o=this.origin,c=this.direction,a=c.x,l=c.y,f=c.z,u=t.x-o.x,d=t.y-o.y,g=t.z-o.z,x=e.x-o.x,M=e.y-o.y,h=e.z-o.z,m=i.x-o.x,y=i.y-o.y,v=i.z-o.z,_=Math.abs(a),S=Math.abs(l),b=Math.abs(f),p,w,T,A,E,C,I,L,P,z,N,O;if(_>=S&&_>=b?(T=a,C=u,P=x,O=m,a>=0?(p=l,w=f,A=d,E=g,I=M,L=h,z=y,N=v):(p=f,w=l,A=g,E=d,I=h,L=M,z=v,N=y)):S>=b?(T=l,C=d,P=M,O=y,l>=0?(p=f,w=a,A=g,E=u,I=h,L=x,z=v,N=m):(p=a,w=f,A=u,E=g,I=x,L=h,z=m,N=v)):(T=f,C=g,P=h,O=v,f>=0?(p=a,w=l,A=u,E=d,I=x,L=M,z=m,N=y):(p=l,w=a,A=d,E=u,I=M,L=x,z=y,N=m)),T===0)return null;let B=p/T,V=w/T,X=1/T,J=A-B*C,Z=E-V*C,H=I-B*P,Q=L-V*P,ut=z-B*O,ct=N-V*O,$=ut*Q-ct*H,lt=J*ct-Z*ut,Rt=H*Z-Q*J;if(s){if($<0||lt<0||Rt<0)return null}else if(($<0||lt<0||Rt<0)&&($>0||lt>0||Rt>0))return null;let wt=$+lt+Rt;if(wt===0)return null;let Vt=X*($*C+lt*P+Rt*O);return(wt>0?Vt<0:Vt>0)?null:this.at(Vt/wt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},an=class extends Ei{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new St(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hi,this.combine=Eh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},s0=new me,Fs=new Or,ic=new Wi,r0=new k,sc=new k,rc=new k,oc=new k,o0=new k,a0=new k,c0=new k,ac=new _t,cc=new _t,lc=new _t,ih=new Ie,fc=new Ie,l0=new k,hc=new k,Ge=class extends yn{constructor(t=new Pe,e=new an){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let c=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],c=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(o&&a){fc.setScalar(0);for(let l=0,f=o.length;l<f;l++){let u=a[l];u!==0&&(ih.fromBufferAttribute(o[l],e),c?fc.addScaledVector(ih,u):fc.addScaledVector(ih.sub(i),u))}i.add(fc)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ic.copy(i.boundingSphere),ic.applyMatrix4(r),Fs.copy(t.ray).recast(t.near),!(ic.containsPoint(Fs.origin)===!1&&(Fs.intersectSphere(ic,r0)===null||Fs.origin.distanceToSquared(r0)>(t.far-t.near)**2))&&(s0.copy(r).invert(),Fs.copy(t.ray).applyMatrix4(s0),!(i.boundingBox!==null&&Fs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Fs)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,c=r.index,a=r.attributes.position,l=r.attributes.uv,f=r.attributes.uv1,u=r.attributes.normal,d=r.groups,g=r.drawRange;if(c!==null)if(Array.isArray(o))for(let x=0,M=d.length;x<M;x++){let h=d[x],m=o[h.materialIndex],y=Math.max(h.start,g.start),v=Math.min(c.count,Math.min(h.start+h.count,g.start+g.count));for(let _=y,S=v;_<S;_+=3){let b=c.getX(_),p=c.getX(_+1),w=c.getX(_+2);s=uc(this,m,t,i,l,f,u,b,p,w),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=h.materialIndex,e.push(s))}}else{let x=Math.max(0,g.start),M=Math.min(c.count,g.start+g.count);for(let h=x,m=M;h<m;h+=3){let y=c.getX(h),v=c.getX(h+1),_=c.getX(h+2);s=uc(this,o,t,i,l,f,u,y,v,_),s&&(s.faceIndex=Math.floor(h/3),e.push(s))}}else if(a!==void 0)if(Array.isArray(o))for(let x=0,M=d.length;x<M;x++){let h=d[x],m=o[h.materialIndex],y=Math.max(h.start,g.start),v=Math.min(a.count,Math.min(h.start+h.count,g.start+g.count));for(let _=y,S=v;_<S;_+=3){let b=_,p=_+1,w=_+2;s=uc(this,m,t,i,l,f,u,b,p,w),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=h.materialIndex,e.push(s))}}else{let x=Math.max(0,g.start),M=Math.min(a.count,g.start+g.count);for(let h=x,m=M;h<m;h+=3){let y=h,v=h+1,_=h+2;s=uc(this,o,t,i,l,f,u,y,v,_),s&&(s.faceIndex=Math.floor(h/3),e.push(s))}}}};function w2(n,t,e,i,s,r,o,c){let a;if(t.side===In?a=i.intersectTriangle(o,r,s,!0,c):a=i.intersectTriangle(s,r,o,t.side===Ci,c),a===null)return null;hc.copy(c),hc.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(hc);return l<e.near||l>e.far?null:{distance:l,point:hc.clone(),object:n}}function uc(n,t,e,i,s,r,o,c,a,l){n.getVertexAttribute("position",c,sc),n.getVertexAttribute("position",a,rc),n.getVertexAttribute("position",l,oc);let f=w2(n,t,e,i,sc,rc,oc,l0);if(f){let u=new k;Lr.getBarycoord(l0,sc,rc,oc,u),s&&(n.getVertexAttribute("uv",c,ac),n.getVertexAttribute("uv",a,cc),n.getVertexAttribute("uv",l,lc),f.uv=new _t().addScaledVector(ac,u.x).addScaledVector(cc,u.y).addScaledVector(lc,u.z)),r&&(n.getVertexAttribute("uv1",c,ac),n.getVertexAttribute("uv1",a,cc),n.getVertexAttribute("uv1",l,lc),f.uv1=new _t().addScaledVector(ac,u.x).addScaledVector(cc,u.y).addScaledVector(lc,u.z)),o&&(n.getVertexAttribute("normal",c,o0),n.getVertexAttribute("normal",a,a0),n.getVertexAttribute("normal",l,c0),f.normal=new k().addScaledVector(o0,u.x).addScaledVector(a0,u.y).addScaledVector(c0,u.z),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));let d={a:c,b:a,c:l,normal:new k,materialIndex:0};Lr.getNormal(sc,rc,oc,d.normal),f.face=d,f.barycoord=u}return f}var Br=class extends Cn{constructor(t=null,e=1,i=1,s,r,o,c,a,l=ke,f=ke,u,d){super(null,o,c,a,l,f,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Os=new Wi,A2=new _t(.5,.5),dc=new k,$n=class{constructor(t=new zn,e=new zn,i=new zn,s=new zn,r=new zn,o=new zn){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let c=this.planes;return c[0].copy(t),c[1].copy(e),c[2].copy(i),c[3].copy(s),c[4].copy(r),c[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Kn,i=!1){let s=this.planes,r=t.elements,o=r[0],c=r[1],a=r[2],l=r[3],f=r[4],u=r[5],d=r[6],g=r[7],x=r[8],M=r[9],h=r[10],m=r[11],y=r[12],v=r[13],_=r[14],S=r[15];if(s[0].setComponents(l-o,g-f,m-x,S-y).normalize(),s[1].setComponents(l+o,g+f,m+x,S+y).normalize(),s[2].setComponents(l+c,g+u,m+M,S+v).normalize(),s[3].setComponents(l-c,g-u,m-M,S-v).normalize(),i)s[4].setComponents(a,d,h,_).normalize(),s[5].setComponents(l-a,g-d,m-h,S-_).normalize();else if(s[4].setComponents(l-a,g-d,m-h,S-_).normalize(),e===Kn)s[5].setComponents(l+a,g+d,m+h,S+_).normalize();else if(e===wr)s[5].setComponents(a,d,h,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Os.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Os.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Os)}intersectsSprite(t){Os.center.set(0,0,0);let e=A2.distanceTo(t.center);return Os.radius=.7071067811865476+e,Os.applyMatrix4(t.matrixWorld),this.intersectsSphere(Os)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(dc.x=s.normal.x>0?t.max.x:t.min.x,dc.y=s.normal.y>0?t.max.y:t.min.y,dc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(dc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},f0=new me,Fc=class n{constructor(){this.coordinateSystem=Kn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];f0.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new $n),i[s].setFromProjectionMatrix(f0,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new $n),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var zr=class extends Ei{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new St(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},h0=new me,uh=new Or,pc=new Wi,mc=new k,kr=class extends yn{constructor(t=new Pe,e=new zr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),pc.copy(i.boundingSphere),pc.applyMatrix4(s),pc.radius+=r,t.ray.intersectsSphere(pc)===!1)return;h0.copy(s).invert(),uh.copy(t.ray).applyMatrix4(h0);let c=r/s.getMaxScaleOnAxis(),a=c*c,l=i.index,u=i.attributes.position;if(l!==null){let d=Math.max(0,o.start),g=Math.min(l.count,o.start+o.count);for(let x=d,M=g;x<M;x++){let h=l.getX(x);mc.fromBufferAttribute(u,h),u0(mc,h,a,s,t,e,this)}}else{let d=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let x=d,M=g;x<M;x++)mc.fromBufferAttribute(u,x),u0(mc,x,a,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let c=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=r}}}}};function u0(n,t,e,i,s,r,o){let c=uh.distanceSqToPoint(n);if(c<e){let a=new k;uh.closestPointToPoint(n,a),a.applyMatrix4(i);let l=s.ray.origin.distanceTo(a);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(c),point:a,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Go=class extends Cn{constructor(t=[],e=Yi,i,s,r,o,c,a,l,f){super(t,e,i,s,r,o,c,a,l,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Qn=class extends Cn{constructor(t,e,i,s,r,o,c,a,l){super(t,e,i,s,r,o,c,a,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Xi=class extends Cn{constructor(t,e,i=pi,s,r,o,c=ke,a=ke,l,f=Ai,u=1){if(f!==Ai&&f!==Ii)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,o,c,a,f,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Er(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Vo=class extends Xi{constructor(t,e=pi,i=Yi,s,r,o=ke,c=ke,a,l=Ai){let f={width:t,height:t,depth:1},u=[f,f,f,f,f,f];super(t,t,e,i,s,r,o,c,a,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ho=class extends Cn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},fs=class n extends Pe{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let c=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let a=[],l=[],f=[],u=[],d=0,g=0;x("z","y","x",-1,-1,i,e,t,o,r,0),x("z","y","x",1,-1,i,e,-t,o,r,1),x("x","z","y",1,1,t,i,e,s,o,2),x("x","z","y",1,-1,t,i,-e,s,o,3),x("x","y","z",1,-1,t,e,i,s,r,4),x("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(a),this.setAttribute("position",new Kt(l,3)),this.setAttribute("normal",new Kt(f,3)),this.setAttribute("uv",new Kt(u,2));function x(M,h,m,y,v,_,S,b,p,w,T){let A=_/p,E=S/w,C=_/2,I=S/2,L=b/2,P=p+1,z=w+1,N=0,O=0,B=new k;for(let V=0;V<z;V++){let X=V*E-I;for(let J=0;J<P;J++){let Z=J*A-C;B[M]=Z*y,B[h]=X*v,B[m]=L,l.push(B.x,B.y,B.z),B[M]=0,B[h]=0,B[m]=b>0?1:-1,f.push(B.x,B.y,B.z),u.push(J/p),u.push(1-V/w),N+=1}}for(let V=0;V<w;V++)for(let X=0;X<p;X++){let J=d+X+P*V,Z=d+X+P*(V+1),H=d+(X+1)+P*(V+1),Q=d+(X+1)+P*V;a.push(J,Z,Q),a.push(Z,H,Q),O+=6}c.addGroup(g,O,T),g+=O,d+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Wo=class n extends Pe{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,c=0,a=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:c,thetaLength:a};let l=this;s=Math.floor(s),r=Math.floor(r);let f=[],u=[],d=[],g=[],x=0,M=[],h=i/2,m=0;y(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(f),this.setAttribute("position",new Kt(u,3)),this.setAttribute("normal",new Kt(d,3)),this.setAttribute("uv",new Kt(g,2));function y(){let _=new k,S=new k,b=0,p=(e-t)/i;for(let w=0;w<=r;w++){let T=[],A=w/r,E=A*(e-t)+t;for(let C=0;C<=s;C++){let I=C/s,L=I*a+c,P=Math.sin(L),z=Math.cos(L);S.x=E*P,S.y=-A*i+h,S.z=E*z,u.push(S.x,S.y,S.z),_.set(P,p,z).normalize(),d.push(_.x,_.y,_.z),g.push(I,1-A),T.push(x++)}M.push(T)}for(let w=0;w<s;w++)for(let T=0;T<r;T++){let A=M[T][w],E=M[T+1][w],C=M[T+1][w+1],I=M[T][w+1];(t>0||T!==0)&&(f.push(A,E,I),b+=3),(e>0||T!==r-1)&&(f.push(E,C,I),b+=3)}l.addGroup(m,b,0),m+=b}function v(_){let S=x,b=new _t,p=new k,w=0,T=_===!0?t:e,A=_===!0?1:-1;for(let C=1;C<=s;C++)u.push(0,h*A,0),d.push(0,A,0),g.push(.5,.5),x++;let E=x;for(let C=0;C<=s;C++){let L=C/s*a+c,P=Math.cos(L),z=Math.sin(L);p.x=T*z,p.y=h*A,p.z=T*P,u.push(p.x,p.y,p.z),d.push(0,A,0),b.x=P*.5+.5,b.y=z*.5*A+.5,g.push(b.x,b.y),x++}for(let C=0;C<s;C++){let I=S+C,L=E+C;_===!0?f.push(L,L+1,I):f.push(L+1,L,I),w+=3}l.addGroup(m,w,_===!0?1:2),m+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Xo=class n extends Pe{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];c(s),l(i),f(),this.setAttribute("position",new Kt(r,3)),this.setAttribute("normal",new Kt(r.slice(),3)),this.setAttribute("uv",new Kt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function c(y){let v=new k,_=new k,S=new k;for(let b=0;b<e.length;b+=3)g(e[b+0],v),g(e[b+1],_),g(e[b+2],S),a(v,_,S,y)}function a(y,v,_,S){let b=S+1,p=[];for(let w=0;w<=b;w++){p[w]=[];let T=y.clone().lerp(_,w/b),A=v.clone().lerp(_,w/b),E=b-w;for(let C=0;C<=E;C++)C===0&&w===b?p[w][C]=T:p[w][C]=T.clone().lerp(A,C/E)}for(let w=0;w<b;w++)for(let T=0;T<2*(b-w)-1;T++){let A=Math.floor(T/2);T%2===0?(d(p[w][A+1]),d(p[w+1][A]),d(p[w][A])):(d(p[w][A+1]),d(p[w+1][A+1]),d(p[w+1][A]))}}function l(y){let v=new k;for(let _=0;_<r.length;_+=3)v.x=r[_+0],v.y=r[_+1],v.z=r[_+2],v.normalize().multiplyScalar(y),r[_+0]=v.x,r[_+1]=v.y,r[_+2]=v.z}function f(){let y=new k;for(let v=0;v<r.length;v+=3){y.x=r[v+0],y.y=r[v+1],y.z=r[v+2];let _=h(y)/2/Math.PI+.5,S=m(y)/Math.PI+.5;o.push(_,1-S)}x(),u()}function u(){for(let y=0;y<o.length;y+=6){let v=o[y+0],_=o[y+2],S=o[y+4],b=Math.max(v,_,S),p=Math.min(v,_,S);b>.9&&p<.1&&(v<.2&&(o[y+0]+=1),_<.2&&(o[y+2]+=1),S<.2&&(o[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function g(y,v){let _=y*3;v.x=t[_+0],v.y=t[_+1],v.z=t[_+2]}function x(){let y=new k,v=new k,_=new k,S=new k,b=new _t,p=new _t,w=new _t;for(let T=0,A=0;T<r.length;T+=9,A+=6){y.set(r[T+0],r[T+1],r[T+2]),v.set(r[T+3],r[T+4],r[T+5]),_.set(r[T+6],r[T+7],r[T+8]),b.set(o[A+0],o[A+1]),p.set(o[A+2],o[A+3]),w.set(o[A+4],o[A+5]),S.copy(y).add(v).add(_).divideScalar(3);let E=h(S);M(b,A+0,y,E),M(p,A+2,v,E),M(w,A+4,_,E)}}function M(y,v,_,S){S<0&&y.x===1&&(o[v]=y.x-1),_.x===0&&_.z===0&&(o[v]=S/2/Math.PI+.5)}function h(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}},qo=class n extends Xo{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var kn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ce("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let c=0,a=r-1,l;for(;c<=a;)if(s=Math.floor(c+(a-c)/2),l=i[s]-o,l<0)c=s+1;else if(l>0)a=s-1;else{a=s;break}if(s=a,i[s]===o)return s/(r-1);let f=i[s],d=i[s+1]-f,g=(o-f)/d;return(s+g)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),c=this.getPoint(r),a=e||(o.isVector2?new _t:new k);return a.copy(c).sub(o).normalize(),a}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new k,s=[],r=[],o=[],c=new k,a=new me;for(let g=0;g<=t;g++){let x=g/t;s[g]=this.getTangentAt(x,new k)}r[0]=new k,o[0]=new k;let l=Number.MAX_VALUE,f=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);f<=l&&(l=f,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),d<=l&&i.set(0,0,1),c.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],c),o[0].crossVectors(s[0],r[0]);for(let g=1;g<=t;g++){if(r[g]=r[g-1].clone(),o[g]=o[g-1].clone(),c.crossVectors(s[g-1],s[g]),c.length()>Number.EPSILON){c.normalize();let x=Math.acos(_e(s[g-1].dot(s[g]),-1,1));r[g].applyMatrix4(a.makeRotationAxis(c,x))}o[g].crossVectors(s[g],r[g])}if(e===!0){let g=Math.acos(_e(r[0].dot(r[t]),-1,1));g/=t,s[0].dot(c.crossVectors(r[0],r[t]))>0&&(g=-g);for(let x=1;x<=t;x++)r[x].applyMatrix4(a.makeRotationAxis(s[x],g*x)),o[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Gr=class extends kn{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,c=!1,a=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=c,this.aRotation=a}getPoint(t,e=new _t){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let c=this.aStartAngle+t*r,a=this.aX+this.xRadius*Math.cos(c),l=this.aY+this.yRadius*Math.sin(c);if(this.aRotation!==0){let f=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=a-this.aX,g=l-this.aY;a=d*f-g*u+this.aX,l=d*u+g*f+this.aY}return i.set(a,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Oc=class extends Gr{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Kh(){let n=0,t=0,e=0,i=0;function s(r,o,c,a){n=r,t=c,e=-3*r+3*o-2*c-a,i=2*r-2*o+c+a}return{initCatmullRom:function(r,o,c,a,l){s(o,c,l*(c-r),l*(a-o))},initNonuniformCatmullRom:function(r,o,c,a,l,f,u){let d=(o-r)/l-(c-r)/(l+f)+(c-o)/f,g=(c-o)/f-(a-o)/(f+u)+(a-c)/u;d*=f,g*=f,s(o,c,d,g)},calc:function(r){let o=r*r,c=o*r;return n+t*r+e*o+i*c}}}var d0=new k,p0=new k,sh=new Kh,rh=new Kh,oh=new Kh,qi=class extends kn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new k){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,c=Math.floor(o),a=o-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/r)+1)*r:a===0&&c===r-1&&(c=r-2,a=1);let l,f;this.closed||c>0?l=s[(c-1)%r]:(p0.subVectors(s[0],s[1]).add(s[0]),l=p0);let u=s[c%r],d=s[(c+1)%r];if(this.closed||c+2<r?f=s[(c+2)%r]:(d0.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=d0),this.curveType==="centripetal"||this.curveType==="chordal"){let g=this.curveType==="chordal"?.5:.25,x=Math.pow(l.distanceToSquared(u),g),M=Math.pow(u.distanceToSquared(d),g),h=Math.pow(d.distanceToSquared(f),g);M<1e-4&&(M=1),x<1e-4&&(x=M),h<1e-4&&(h=M),sh.initNonuniformCatmullRom(l.x,u.x,d.x,f.x,x,M,h),rh.initNonuniformCatmullRom(l.y,u.y,d.y,f.y,x,M,h),oh.initNonuniformCatmullRom(l.z,u.z,d.z,f.z,x,M,h)}else this.curveType==="catmullrom"&&(sh.initCatmullRom(l.x,u.x,d.x,f.x,this.tension),rh.initCatmullRom(l.y,u.y,d.y,f.y,this.tension),oh.initCatmullRom(l.z,u.z,d.z,f.z,this.tension));return i.set(sh.calc(a),rh.calc(a),oh.calc(a)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new k().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function m0(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,c=n*n,a=n*c;return(2*e-2*i+r+o)*a+(-3*e+3*i-2*r-o)*c+r*n+e}function T2(n,t){let e=1-n;return e*e*t}function E2(n,t){return 2*(1-n)*n*t}function C2(n,t){return n*n*t}function Io(n,t,e,i){return T2(n,t)+E2(n,e)+C2(n,i)}function R2(n,t){let e=1-n;return e*e*e*t}function I2(n,t){let e=1-n;return 3*e*e*n*t}function P2(n,t){return 3*(1-n)*n*n*t}function L2(n,t){return n*n*n*t}function Po(n,t,e,i,s){return R2(n,t)+I2(n,e)+P2(n,i)+L2(n,s)}var Yo=class extends kn{constructor(t=new _t,e=new _t,i=new _t,s=new _t){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new _t){let i=e,s=this.v0,r=this.v1,o=this.v2,c=this.v3;return i.set(Po(t,s.x,r.x,o.x,c.x),Po(t,s.y,r.y,o.y,c.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Bc=class extends kn{constructor(t=new k,e=new k,i=new k,s=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new k){let i=e,s=this.v0,r=this.v1,o=this.v2,c=this.v3;return i.set(Po(t,s.x,r.x,o.x,c.x),Po(t,s.y,r.y,o.y,c.y),Po(t,s.z,r.z,o.z,c.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Zo=class extends kn{constructor(t=new _t,e=new _t){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new _t){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new _t){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},zc=class extends kn{constructor(t=new k,e=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new k){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new k){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Jo=class extends kn{constructor(t=new _t,e=new _t,i=new _t){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new _t){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Io(t,s.x,r.x,o.x),Io(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},kc=class extends kn{constructor(t=new k,e=new k,i=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new k){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Io(t,s.x,r.x,o.x),Io(t,s.y,r.y,o.y),Io(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},jo=class extends kn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new _t){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),c=r-o,a=s[o===0?o:o-1],l=s[o],f=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(m0(c,a.x,l.x,f.x,u.x),m0(c,a.y,l.y,f.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new _t().fromArray(s))}return this}},dh=Object.freeze({__proto__:null,ArcCurve:Oc,CatmullRomCurve3:qi,CubicBezierCurve:Yo,CubicBezierCurve3:Bc,EllipseCurve:Gr,LineCurve:Zo,LineCurve3:zc,QuadraticBezierCurve:Jo,QuadraticBezierCurve3:kc,SplineCurve:jo}),Gc=class extends kn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new dh[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,c=this.curves[r],a=c.getLength(),l=a===0?0:1-o/a;return c.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],c=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,a=o.getPoints(c);for(let l=0;l<a.length;l++){let f=a[l];i&&i.equals(f)||(e.push(f),i=f)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new dh[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Ko=class extends Gc{constructor(t){super(),this.type="Path",this.currentPoint=new _t,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Zo(this.currentPoint.clone(),new _t(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new Jo(this.currentPoint.clone(),new _t(t,e),new _t(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let c=new Yo(this.currentPoint.clone(),new _t(t,e),new _t(i,s),new _t(r,o));return this.curves.push(c),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new jo(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let c=this.currentPoint.x,a=this.currentPoint.y;return this.absarc(t+c,e+a,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,c,a){let l=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(t+l,e+f,i,s,r,o,c,a),this}absellipse(t,e,i,s,r,o,c,a){let l=new Gr(t,e,i,s,r,o,c,a);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let f=l.getPoint(1);return this.currentPoint.copy(f),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Dn=class extends Ko{constructor(t){super(t),this.uuid=ji(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new Ko().fromJSON(s))}return this}};function D2(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=up(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let c,a,l;if(i&&(r=B2(n,t,r,e)),n.length>80*e){c=n[0],a=n[1];let f=c,u=a;for(let d=e;d<s;d+=e){let g=n[d],x=n[d+1];g<c&&(c=g),x<a&&(a=x),g>f&&(f=g),x>u&&(u=x)}l=Math.max(f-c,u-a),l=l!==0?32767/l:0}return $o(r,o,e,c,a,l,0),o}function up(n,t,e,i,s){let r;if(s===J2(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=g0(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=g0(o/i|0,n[o],n[o+1],r);return r&&Vr(r,r.next)&&(ta(r),r=r.next),r}function Bs(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Vr(e,e.next)||ze(e.prev,e,e.next)===0)){if(ta(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function $o(n,t,e,i,s,r,o){if(!n)return;!o&&r&&H2(n,i,s,r);let c=n;for(;n.prev!==n.next;){let a=n.prev,l=n.next;if(r?U2(n,i,s,r):N2(n)){t.push(a.i,n.i,l.i),ta(n),n=l.next,c=l.next;continue}if(n=l,n===c){o?o===1?(n=F2(Bs(n),t),$o(n,t,e,i,s,r,2)):o===2&&O2(n,t,e,i,s,r):$o(Bs(n),t,e,i,s,r,1);break}}}function N2(n){let t=n.prev,e=n,i=n.next;if(ze(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,c=t.y,a=e.y,l=i.y,f=Math.min(s,r,o),u=Math.min(c,a,l),d=Math.max(s,r,o),g=Math.max(c,a,l),x=i.next;for(;x!==t;){if(x.x>=f&&x.x<=d&&x.y>=u&&x.y<=g&&Eo(s,c,r,a,o,l,x.x,x.y)&&ze(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function U2(n,t,e,i){let s=n.prev,r=n,o=n.next;if(ze(s,r,o)>=0)return!1;let c=s.x,a=r.x,l=o.x,f=s.y,u=r.y,d=o.y,g=Math.min(c,a,l),x=Math.min(f,u,d),M=Math.max(c,a,l),h=Math.max(f,u,d),m=ph(g,x,t,e,i),y=ph(M,h,t,e,i),v=n.prevZ,_=n.nextZ;for(;v&&v.z>=m&&_&&_.z<=y;){if(v.x>=g&&v.x<=M&&v.y>=x&&v.y<=h&&v!==s&&v!==o&&Eo(c,f,a,u,l,d,v.x,v.y)&&ze(v.prev,v,v.next)>=0||(v=v.prevZ,_.x>=g&&_.x<=M&&_.y>=x&&_.y<=h&&_!==s&&_!==o&&Eo(c,f,a,u,l,d,_.x,_.y)&&ze(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;v&&v.z>=m;){if(v.x>=g&&v.x<=M&&v.y>=x&&v.y<=h&&v!==s&&v!==o&&Eo(c,f,a,u,l,d,v.x,v.y)&&ze(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;_&&_.z<=y;){if(_.x>=g&&_.x<=M&&_.y>=x&&_.y<=h&&_!==s&&_!==o&&Eo(c,f,a,u,l,d,_.x,_.y)&&ze(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function F2(n,t){let e=n;do{let i=e.prev,s=e.next.next;!Vr(i,s)&&pp(i,e,e.next,s)&&Qo(i,s)&&Qo(s,i)&&(t.push(i.i,e.i,s.i),ta(e),ta(e.next),e=n=s),e=e.next}while(e!==n);return Bs(e)}function O2(n,t,e,i,s,r){let o=n;do{let c=o.next.next;for(;c!==o.prev;){if(o.i!==c.i&&q2(o,c)){let a=mp(o,c);o=Bs(o,o.next),a=Bs(a,a.next),$o(o,t,e,i,s,r,0),$o(a,t,e,i,s,r,0);return}c=c.next}o=o.next}while(o!==n)}function B2(n,t,e,i){let s=[];for(let r=0,o=t.length;r<o;r++){let c=t[r]*i,a=r<o-1?t[r+1]*i:n.length,l=up(n,c,a,i,!1);l===l.next&&(l.steiner=!0),s.push(X2(l))}s.sort(z2);for(let r=0;r<s.length;r++)e=k2(s[r],e);return e}function z2(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function k2(n,t){let e=G2(n,t);if(!e)return t;let i=mp(e,n);return Bs(i,i.next),Bs(e,e.next)}function G2(n,t){let e=t,i=n.x,s=n.y,r=-1/0,o;if(Vr(n,e))return e;do{if(Vr(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===i))return o}e=e.next}while(e!==t);if(!o)return null;let c=o,a=o.x,l=o.y,f=1/0;e=o;do{if(i>=e.x&&e.x>=a&&i!==e.x&&dp(s<l?i:r,s,a,l,s<l?r:i,s,e.x,e.y)){let u=Math.abs(s-e.y)/(i-e.x);Qo(e,n)&&(u<f||u===f&&(e.x>o.x||e.x===o.x&&V2(o,e)))&&(o=e,f=u)}e=e.next}while(e!==c);return o}function V2(n,t){return ze(n.prev,n,t.prev)<0&&ze(t.next,n,n.next)<0}function H2(n,t,e,i){let s=n;do s.z===0&&(s.z=ph(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,W2(s)}function W2(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,c=0;for(let l=0;l<e&&(c++,o=o.nextZ,!!o);l++);let a=e;for(;c>0||a>0&&o;)c!==0&&(a===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,c--):(s=o,o=o.nextZ,a--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function ph(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function X2(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function dp(n,t,e,i,s,r,o,c){return(s-o)*(t-c)>=(n-o)*(r-c)&&(n-o)*(i-c)>=(e-o)*(t-c)&&(e-o)*(r-c)>=(s-o)*(i-c)}function Eo(n,t,e,i,s,r,o,c){return!(n===o&&t===c)&&dp(n,t,e,i,s,r,o,c)}function q2(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Y2(n,t)&&(Qo(n,t)&&Qo(t,n)&&Z2(n,t)&&(ze(n.prev,n,t.prev)||ze(n,t.prev,t))||Vr(n,t)&&ze(n.prev,n,n.next)>0&&ze(t.prev,t,t.next)>0)}function ze(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Vr(n,t){return n.x===t.x&&n.y===t.y}function pp(n,t,e,i){let s=xc(ze(n,t,e)),r=xc(ze(n,t,i)),o=xc(ze(e,i,n)),c=xc(ze(e,i,t));return!!(s!==r&&o!==c||s===0&&gc(n,e,t)||r===0&&gc(n,i,t)||o===0&&gc(e,n,i)||c===0&&gc(e,t,i))}function gc(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function xc(n){return n>0?1:n<0?-1:0}function Y2(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&pp(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Qo(n,t){return ze(n.prev,n,n.next)<0?ze(n,t,n.next)>=0&&ze(n,n.prev,t)>=0:ze(n,t,n.prev)<0||ze(n,n.next,t)<0}function Z2(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function mp(n,t){let e=mh(n.i,n.x,n.y),i=mh(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function g0(n,t,e,i){let s=mh(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function ta(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function mh(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function J2(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var gh=class{static triangulate(t,e,i=2){return D2(t,e,i)}},wi=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];x0(t),y0(i,t);let o=t.length;e.forEach(x0);for(let a=0;a<e.length;a++)s.push(o),o+=e[a].length,y0(i,e[a]);let c=gh.triangulate(i,s);for(let a=0;a<c.length;a+=3)r.push(c.slice(a,a+3));return r}};function x0(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function y0(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var di=class n extends Pe{constructor(t=new Dn([new _t(.5,.5),new _t(-.5,.5),new _t(-.5,-.5),new _t(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let c=0,a=t.length;c<a;c++){let l=t[c];o(l)}this.setAttribute("position",new Kt(s,3)),this.setAttribute("uv",new Kt(r,2)),this.computeVertexNormals();function o(c){let a=[],l=e.curveSegments!==void 0?e.curveSegments:12,f=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,g=e.bevelThickness!==void 0?e.bevelThickness:.2,x=e.bevelSize!==void 0?e.bevelSize:g-.1,M=e.bevelOffset!==void 0?e.bevelOffset:0,h=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:j2,v,_=!1,S,b,p,w;if(m){v=m.getSpacedPoints(f),_=!0,d=!1;let it=m.isCatmullRomCurve3?m.closed:!1;S=m.computeFrenetFrames(f,it),b=new k,p=new k,w=new k}d||(h=0,g=0,x=0,M=0);let T=c.extractPoints(l),A=T.shape,E=T.holes;!wi.isClockWise(A)&&(A=A.reverse());for(let it=0,K=E.length;it<K;it++){let ft=E[it];wi.isClockWise(ft)&&(E[it]=ft.reverse())}function I(it){let ft=10000000000000001e-36,vt=it[0];for(let mt=1;mt<=it.length;mt++){let Bt=mt%it.length,Dt=it[Bt],ie=Dt.x-vt.x,oe=Dt.y-vt.y,ae=ie*ie+oe*oe,G=Math.max(Math.abs(Dt.x),Math.abs(Dt.y),Math.abs(vt.x),Math.abs(vt.y)),de=ft*G*G;if(ae<=de){it.splice(Bt,1),mt--;continue}vt=Dt}}I(A),E.forEach(I);let L=E.length,P=A;for(let it=0;it<L;it++){let K=E[it];A=A.concat(K)}function z(it,K,ft){return K||se("ExtrudeGeometry: vec does not exist"),it.clone().addScaledVector(K,ft)}let N=A.length;function O(it,K,ft){let vt,mt,Bt,Dt=it.x-K.x,ie=it.y-K.y,oe=ft.x-it.x,ae=ft.y-it.y,G=Dt*Dt+ie*ie,de=Dt*ae-ie*oe;if(Math.abs(de)>Number.EPSILON){let jt=Math.sqrt(G),Me=Math.sqrt(oe*oe+ae*ae),dt=K.x-ie/jt,Te=K.y+Dt/jt,Gt=ft.x-ae/Me,Xt=ft.y+oe/Me,U=((Gt-dt)*ae-(Xt-Te)*oe)/(Dt*ae-ie*oe);vt=dt+Dt*U-it.x,mt=Te+ie*U-it.y;let R=vt*vt+mt*mt;if(R<=2)return new _t(vt,mt);Bt=Math.sqrt(R/2)}else{let jt=!1;Dt>Number.EPSILON?oe>Number.EPSILON&&(jt=!0):Dt<-Number.EPSILON?oe<-Number.EPSILON&&(jt=!0):Math.sign(ie)===Math.sign(ae)&&(jt=!0),jt?(vt=-ie,mt=Dt,Bt=Math.sqrt(G)):(vt=Dt,mt=ie,Bt=Math.sqrt(G/2))}return new _t(vt/Bt,mt/Bt)}let B=[];for(let it=0,K=P.length,ft=K-1,vt=it+1;it<K;it++,ft++,vt++)ft===K&&(ft=0),vt===K&&(vt=0),B[it]=O(P[it],P[ft],P[vt]);let V=[],X,J=B.concat();for(let it=0,K=L;it<K;it++){let ft=E[it];X=[];for(let vt=0,mt=ft.length,Bt=mt-1,Dt=vt+1;vt<mt;vt++,Bt++,Dt++)Bt===mt&&(Bt=0),Dt===mt&&(Dt=0),X[vt]=O(ft[vt],ft[Bt],ft[Dt]);V.push(X),J=J.concat(X)}let Z;if(h===0)Z=wi.triangulateShape(P,E);else{let it=[],K=[];for(let ft=0;ft<h;ft++){let vt=ft/h,mt=g*Math.cos(vt*Math.PI/2),Bt=x*Math.sin(vt*Math.PI/2)+M;for(let Dt=0,ie=P.length;Dt<ie;Dt++){let oe=z(P[Dt],B[Dt],Bt);lt(oe.x,oe.y,-mt),vt===0&&it.push(oe)}for(let Dt=0,ie=L;Dt<ie;Dt++){let oe=E[Dt];X=V[Dt];let ae=[];for(let G=0,de=oe.length;G<de;G++){let jt=z(oe[G],X[G],Bt);lt(jt.x,jt.y,-mt),vt===0&&ae.push(jt)}vt===0&&K.push(ae)}}Z=wi.triangulateShape(it,K)}let H=Z.length,Q=x+M;for(let it=0;it<N;it++){let K=d?z(A[it],J[it],Q):A[it];_?(p.copy(S.normals[0]).multiplyScalar(K.x),b.copy(S.binormals[0]).multiplyScalar(K.y),w.copy(v[0]).add(p).add(b),lt(w.x,w.y,w.z)):lt(K.x,K.y,0)}for(let it=1;it<=f;it++)for(let K=0;K<N;K++){let ft=d?z(A[K],J[K],Q):A[K];_?(p.copy(S.normals[it]).multiplyScalar(ft.x),b.copy(S.binormals[it]).multiplyScalar(ft.y),w.copy(v[it]).add(p).add(b),lt(w.x,w.y,w.z)):lt(ft.x,ft.y,u/f*it)}for(let it=h-1;it>=0;it--){let K=it/h,ft=g*Math.cos(K*Math.PI/2),vt=x*Math.sin(K*Math.PI/2)+M;for(let mt=0,Bt=P.length;mt<Bt;mt++){let Dt=z(P[mt],B[mt],vt);lt(Dt.x,Dt.y,u+ft)}for(let mt=0,Bt=E.length;mt<Bt;mt++){let Dt=E[mt];X=V[mt];for(let ie=0,oe=Dt.length;ie<oe;ie++){let ae=z(Dt[ie],X[ie],vt);_?lt(ae.x,ae.y+v[f-1].y,v[f-1].x+ft):lt(ae.x,ae.y,u+ft)}}}ut(),ct();function ut(){let it=s.length/3;if(d){let K=0,ft=N*K;for(let vt=0;vt<H;vt++){let mt=Z[vt];Rt(mt[2]+ft,mt[1]+ft,mt[0]+ft)}K=f+h*2,ft=N*K;for(let vt=0;vt<H;vt++){let mt=Z[vt];Rt(mt[0]+ft,mt[1]+ft,mt[2]+ft)}}else{for(let K=0;K<H;K++){let ft=Z[K];Rt(ft[2],ft[1],ft[0])}for(let K=0;K<H;K++){let ft=Z[K];Rt(ft[0]+N*f,ft[1]+N*f,ft[2]+N*f)}}i.addGroup(it,s.length/3-it,0)}function ct(){let it=s.length/3,K=0;$(P,K),K+=P.length;for(let ft=0,vt=E.length;ft<vt;ft++){let mt=E[ft];$(mt,K),K+=mt.length}i.addGroup(it,s.length/3-it,1)}function $(it,K){let ft=it.length;for(;--ft>=0;){let vt=ft,mt=ft-1;mt<0&&(mt=it.length-1);for(let Bt=0,Dt=f+h*2;Bt<Dt;Bt++){let ie=N*Bt,oe=N*(Bt+1),ae=K+vt+ie,G=K+mt+ie,de=K+mt+oe,jt=K+vt+oe;wt(ae,G,de,jt)}}}function lt(it,K,ft){a.push(it),a.push(K),a.push(ft)}function Rt(it,K,ft){Vt(it),Vt(K),Vt(ft);let vt=s.length/3,mt=y.generateTopUV(i,s,vt-3,vt-2,vt-1);qt(mt[0]),qt(mt[1]),qt(mt[2])}function wt(it,K,ft,vt){Vt(it),Vt(K),Vt(vt),Vt(K),Vt(ft),Vt(vt);let mt=s.length/3,Bt=y.generateSideWallUV(i,s,mt-6,mt-3,mt-2,mt-1);qt(Bt[0]),qt(Bt[1]),qt(Bt[3]),qt(Bt[1]),qt(Bt[2]),qt(Bt[3])}function Vt(it){s.push(a[it*3+0]),s.push(a[it*3+1]),s.push(a[it*3+2])}function qt(it){r.push(it.x),r.push(it.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return K2(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let c=e[t.shapes[r]];i.push(c)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new dh[s.type]().fromJSON(s)),new n(i,t.options)}},j2={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],c=t[i*3],a=t[i*3+1],l=t[s*3],f=t[s*3+1];return[new _t(r,o),new _t(c,a),new _t(l,f)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],c=t[e*3+1],a=t[e*3+2],l=t[i*3],f=t[i*3+1],u=t[i*3+2],d=t[s*3],g=t[s*3+1],x=t[s*3+2],M=t[r*3],h=t[r*3+1],m=t[r*3+2];return Math.abs(c-f)<Math.abs(o-l)?[new _t(o,1-a),new _t(l,1-u),new _t(d,1-x),new _t(M,1-m)]:[new _t(c,1-a),new _t(f,1-u),new _t(g,1-x),new _t(h,1-m)]}};function K2(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Hr=class n extends Xo{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var ti=class n extends Pe{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,c=Math.floor(i),a=Math.floor(s),l=c+1,f=a+1,u=t/c,d=e/a,g=[],x=[],M=[],h=[];for(let m=0;m<f;m++){let y=m*d-o;for(let v=0;v<l;v++){let _=v*u-r;x.push(_,-y,0),M.push(0,0,1),h.push(v/c),h.push(1-m/a)}}for(let m=0;m<a;m++)for(let y=0;y<c;y++){let v=y+l*m,_=y+l*(m+1),S=y+1+l*(m+1),b=y+1+l*m;g.push(v,_,b),g.push(_,S,b)}this.setIndex(g),this.setAttribute("position",new Kt(x,3)),this.setAttribute("normal",new Kt(M,3)),this.setAttribute("uv",new Kt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},ea=class n extends Pe{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let c=[],a=[],l=[],f=[],u=t,d=(e-t)/s,g=new k,x=new _t;for(let M=0;M<=s;M++){for(let h=0;h<=i;h++){let m=r+h/i*o;g.x=u*Math.cos(m),g.y=u*Math.sin(m),a.push(g.x,g.y,g.z),l.push(0,0,1),x.x=(g.x/e+1)/2,x.y=(g.y/e+1)/2,f.push(x.x,x.y)}u+=d}for(let M=0;M<s;M++){let h=M*(i+1);for(let m=0;m<i;m++){let y=m+h,v=y,_=y+i+1,S=y+i+2,b=y+1;c.push(v,_,b),c.push(_,S,b)}}this.setIndex(c),this.setAttribute("position",new Kt(a,3)),this.setAttribute("normal",new Kt(l,3)),this.setAttribute("uv",new Kt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},na=class n extends Pe{constructor(t=new Dn([new _t(0,.5),new _t(-.5,-.5),new _t(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],r=[],o=[],c=0,a=0;if(Array.isArray(t)===!1)l(t);else for(let f=0;f<t.length;f++)l(t[f]),this.addGroup(c,a,f),c+=a,a=0;this.setIndex(i),this.setAttribute("position",new Kt(s,3)),this.setAttribute("normal",new Kt(r,3)),this.setAttribute("uv",new Kt(o,2));function l(f){let u=s.length/3,d=f.extractPoints(e),g=d.shape,x=d.holes;wi.isClockWise(g)===!1&&(g=g.reverse());for(let h=0,m=x.length;h<m;h++){let y=x[h];wi.isClockWise(y)===!0&&(x[h]=y.reverse())}let M=wi.triangulateShape(g,x);for(let h=0,m=x.length;h<m;h++){let y=x[h];g=g.concat(y)}for(let h=0,m=g.length;h<m;h++){let y=g[h];s.push(y.x,y.y,0),r.push(0,0,1),o.push(y.x,y.y)}for(let h=0,m=M.length;h<m;h++){let y=M[h],v=y[0]+u,_=y[1]+u,S=y[2]+u;i.push(v,_,S),a+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return $2(e,t)}static fromJSON(t,e){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];i.push(o)}return new n(i,t.curveSegments)}};function $2(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}var Wr=class n extends Pe{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,c=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:c},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let a=Math.min(o+c,Math.PI),l=0,f=[],u=new k,d=new k,g=[],x=[],M=[],h=[];for(let m=0;m<=i;m++){let y=[],v=m/i,_=o+v*c,S=t*Math.cos(_),b=Math.sqrt(t*t-S*S),p=0;m===0&&o===0?p=.5/e:m===i&&a===Math.PI&&(p=-.5/e);for(let w=0;w<=e;w++){let T=w/e,A=s+T*r;u.x=-b*Math.cos(A),u.y=S,u.z=b*Math.sin(A),x.push(u.x,u.y,u.z),d.copy(u).normalize(),M.push(d.x,d.y,d.z),h.push(T+p,1-v),y.push(l++)}f.push(y)}for(let m=0;m<i;m++)for(let y=0;y<e;y++){let v=f[m][y+1],_=f[m][y],S=f[m+1][y],b=f[m+1][y+1];(m!==0||o>0)&&g.push(v,_,b),(m!==i-1||a<Math.PI)&&g.push(_,S,b)}this.setIndex(g),this.setAttribute("position",new Kt(x,3)),this.setAttribute("normal",new Kt(M,3)),this.setAttribute("uv",new Kt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Ws(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(_0(s))s.isRenderTargetTexture?(ce("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(_0(s[0])){let r=[];for(let o=0,c=s.length;o<c;o++)r[o]=s[o].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function Mn(n){let t={};for(let e=0;e<n.length;e++){let i=Ws(n[e]);for(let s in i)t[s]=i[s]}return t}function _0(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Q2(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function $h(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ae.workingColorSpace}var Gl={clone:Ws,merge:Mn},tx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ex=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,_n=class extends Ei{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=tx,this.fragmentShader=ex,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ws(t.uniforms),this.uniformsGroups=Q2(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new St().setHex(s.value);break;case"v2":this.uniforms[i].value=new _t().fromArray(s.value);break;case"v3":this.uniforms[i].value=new k().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Ie().fromArray(s.value);break;case"m3":this.uniforms[i].value=new fe().fromArray(s.value);break;case"m4":this.uniforms[i].value=new me().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Vc=class extends _n{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},zs=class extends Ei{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new St(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new St(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=zl,this.normalScale=new _t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Hc=class extends Ei{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=$0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Wc=class extends Ei{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function _r(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function yc(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var hs=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];t:{e:{let o;n:{i:if(!(t<s)){for(let c=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===c)break;if(r=s,s=e[++i],t<s)break e}o=e.length;break n}if(!(t>=r)){let c=e[1];t<c&&(i=2,r=c);for(let a=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===a)break;if(s=r,r=e[--i-1],t>=r)break e}o=i,i=0;break n}break t}for(;i<o;){let c=i+o>>>1;t<e[c]?o=c:i=c+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Xc=class extends hs{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:lh,endingEnd:lh}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,c=s[r],a=s[o];if(c===void 0)switch(this.getSettings_().endingStart){case fh:r=t,c=2*e-i;break;case hh:r=s.length-2,c=e+s[r]-s[r+1];break;default:r=t,c=i}if(a===void 0)switch(this.getSettings_().endingEnd){case fh:o=t,a=2*i-e;break;case hh:o=1,a=i+s[1]-s[0];break;default:o=t-1,a=e}let l=(i-e)*.5,f=this.valueSize;this._weightPrev=l/(e-c),this._weightNext=l/(a-i),this._offsetPrev=r*f,this._offsetNext=o*f}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,c=this.valueSize,a=t*c,l=a-c,f=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,g=this._weightNext,x=(i-e)/(s-e),M=x*x,h=M*x,m=-d*h+2*d*M-d*x,y=(1+d)*h+(-1.5-2*d)*M+(-.5+d)*x+1,v=(-1-g)*h+(1.5+g)*M+.5*x,_=g*h-g*M;for(let S=0;S!==c;++S)r[S]=m*o[f+S]+y*o[l+S]+v*o[a+S]+_*o[u+S];return r}},qc=class extends hs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,c=this.valueSize,a=t*c,l=a-c,f=(i-e)/(s-e),u=1-f;for(let d=0;d!==c;++d)r[d]=o[l+d]*u+o[a+d]*f;return r}},Yc=class extends hs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Zc=class extends hs{interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,c=this.valueSize,a=t*c,l=a-c,f=this.inTangents,u=this.outTangents;if(!f||!u){let x=(i-e)/(s-e),M=1-x;for(let h=0;h!==c;++h)r[h]=o[l+h]*M+o[a+h]*x;return r}let d=c*2,g=t-1;for(let x=0;x!==c;++x){let M=o[l+x],h=o[a+x],m=g*d+x*2,y=u[m],v=u[m+1],_=t*d+x*2,S=f[_],b=f[_+1],p=ix(i,e,y,S,s);r[x]=gp(p,M,v,b,h)}return r}};function gp(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function nx(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function ix(n,t,e,i,s){let r=(n-t)/(s-t);for(let o=0;o<8;o++){let c=gp(r,t,e,i,s)-n;if(Math.abs(c)<1e-10)break;let a=nx(r,t,e,i,s);if(Math.abs(a)<1e-10)break;r=Math.max(0,Math.min(1,r-c/a))}return r}var Gn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=_r(e,this.TimeBufferType),this.values=_r(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:_r(t.times,Array),values:_r(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),yc(t.settings)&&(i.settings={inTangents:_r(t.settings.inTangents,Array),outTangents:_r(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Yc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new qc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Xc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Zc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Lo:e=this.InterpolantFactoryMethodDiscrete;break;case Dc:e=this.InterpolantFactoryMethodLinear;break;case bc:e=this.InterpolantFactoryMethodSmooth;break;case ch:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return ce("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Lo;case this.InterpolantFactoryMethodLinear:return Dc;case this.InterpolantFactoryMethodSmooth:return bc;case this.InterpolantFactoryMethodBezier:return ch}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;yc(this.settings)&&(v0(this.settings.inTangents,t),v0(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;yc(this.settings)&&(M0(this.settings.inTangents,t),M0(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let c=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*c,o*c)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(se("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(se("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let c=0;c!==r;c++){let a=i[c];if(typeof a=="number"&&isNaN(a)){se("KeyframeTrack: Time is not a valid number.",this,c,a),t=!1;break}if(o!==null&&o>a){se("KeyframeTrack: Out of order keys.",this,c,a,o),t=!1;break}o=a}if(s!==void 0&&Xg(s))for(let c=0,a=s.length;c!==a;++c){let l=s[c];if(isNaN(l)){se("KeyframeTrack: Value is not a valid number.",this,c,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===bc,r=t.length-1,o=1;for(let c=1;c<r;++c){let a=!1,l=t[c],f=t[c+1];if(l!==f&&(c!==1||l!==t[0]))if(s)a=!0;else{let u=c*i,d=u-i,g=u+i;for(let x=0;x!==i;++x){let M=e[u+x];if(M!==e[d+x]||M!==e[g+x]){a=!0;break}}}if(a){if(c!==o){t[o]=t[c];let u=c*i,d=o*i;for(let g=0;g!==i;++g)e[d+g]=e[u+g]}++o}}if(r>0){t[o]=t[r];for(let c=r*i,a=o*i,l=0;l!==i;++l)e[a+l]=e[c+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,yc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function v0(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function M0(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Gn.prototype.ValueTypeName="";Gn.prototype.TimeBufferType=Float32Array;Gn.prototype.ValueBufferType=Float32Array;Gn.prototype.DefaultInterpolation=Dc;var us=class extends Gn{constructor(t,e,i){super(t,e,i)}};us.prototype.ValueTypeName="bool";us.prototype.ValueBufferType=Array;us.prototype.DefaultInterpolation=Lo;us.prototype.InterpolantFactoryMethodLinear=void 0;us.prototype.InterpolantFactoryMethodSmooth=void 0;var Jc=class extends Gn{constructor(t,e,i,s){super(t,e,i,s)}};Jc.prototype.ValueTypeName="color";var jc=class extends Gn{constructor(t,e,i,s){super(t,e,i,s)}};jc.prototype.ValueTypeName="number";var Kc=class extends hs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,c=this.valueSize,a=(i-e)/(s-e),l=t*c;for(let f=l+c;l!==f;l+=4)En.slerpFlat(r,0,o,l-c,o,l,a);return r}},ia=class extends Gn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Kc(this.times,this.values,this.getValueSize(),t)}};ia.prototype.ValueTypeName="quaternion";ia.prototype.InterpolantFactoryMethodSmooth=void 0;var ds=class extends Gn{constructor(t,e,i){super(t,e,i)}};ds.prototype.ValueTypeName="string";ds.prototype.ValueBufferType=Array;ds.prototype.DefaultInterpolation=Lo;ds.prototype.InterpolantFactoryMethodLinear=void 0;ds.prototype.InterpolantFactoryMethodSmooth=void 0;var $c=class extends Gn{constructor(t,e,i,s){super(t,e,i,s)}};$c.prototype.ValueTypeName="vector";var Qc=class{constructor(t,e,i){let s=this,r=!1,o=0,c=0,a,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(f){c++,r===!1&&s.onStart!==void 0&&s.onStart(f,o,c),r=!0},this.itemEnd=function(f){o++,s.onProgress!==void 0&&s.onProgress(f,o,c),o===c&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),a?a(f):f},this.setURLModifier=function(f){return a=f,this},this.addHandler=function(f,u){return l.push(f,u),this},this.removeHandler=function(f){let u=l.indexOf(f);return u!==-1&&l.splice(u,2),this},this.getHandler=function(f){for(let u=0,d=l.length;u<d;u+=2){let g=l[u],x=l[u+1];if(g.global&&(g.lastIndex=0),g.test(f))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},xp=new Qc,tl=class{constructor(t){this.manager=t!==void 0?t:xp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};tl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Xr=class extends yn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new St(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},sa=class extends Xr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(yn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new St(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},ah=new me,b0=new k,S0=new k,ra=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new _t(512,512),this.mapType=vn,this.map=null,this.mapPass=null,this.matrix=new me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $n,this._frameExtents=new _t(1,1),this._viewportCount=1,this._viewports=[new Ie(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;b0.setFromMatrixPosition(t.matrixWorld),e.position.copy(b0),S0.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(S0),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){ah.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(ah,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,c=s?s.w/r.y:1,a=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===wr||t.reversedDepth?e.set(.5*o,0,0,.5*o+a,0,.5*c,0,.5*c+l,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+a,0,.5*c,0,.5*c+l,0,0,.5,.5,0,0,0,1),e.multiply(ah)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},_c=new k,vc=new En,Mi=new k,oa=class extends yn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new me,this.projectionMatrix=new me,this.projectionMatrixInverse=new me,this.coordinateSystem=Kn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(_c,vc,Mi),Mi.x===1&&Mi.y===1&&Mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_c,vc,Mi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(_c,vc,Mi),Mi.x===1&&Mi.y===1&&Mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_c,vc,Mi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},cs=new k,w0=new _t,A0=new _t,xn=class extends oa{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Tr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Co*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Tr*2*Math.atan(Math.tan(Co*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){cs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(cs.x,cs.y).multiplyScalar(-t/cs.z),cs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(cs.x,cs.y).multiplyScalar(-t/cs.z)}getViewSize(t,e){return this.getViewBounds(t,w0,A0),e.subVectors(A0,w0)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Co*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let a=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/a,e-=o.offsetY*i/l,s*=o.width/a,i*=o.height/l}let c=this.filmOffset;c!==0&&(r+=t*c/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var xh=class extends ra{constructor(){super(new xn(90,1,.5,500)),this.isPointLightShadow=!0}},aa=class extends Xr{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new xh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},ca=class extends oa{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,c=s+e,a=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,c-=f*this.view.offsetY,a=c-f*this.view.height}this.projectionMatrix.makeOrthographic(r,o,c,a,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},yh=class extends ra{constructor(){super(new ca(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},la=class extends Xr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(yn.DEFAULT_UP),this.updateMatrix(),this.target=new yn,this.shadow=new yh}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var vr=-90,Mr=1,qr=class extends yn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new xn(vr,Mr,t,e);s.layers=this.layers,this.add(s);let r=new xn(vr,Mr,t,e);r.layers=this.layers,this.add(r);let o=new xn(vr,Mr,t,e);o.layers=this.layers,this.add(o);let c=new xn(vr,Mr,t,e);c.layers=this.layers,this.add(c);let a=new xn(vr,Mr,t,e);a.layers=this.layers,this.add(a);let l=new xn(vr,Mr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,c,a]=e;for(let l of e)this.remove(l);if(t===Kn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),c.up.set(0,1,0),c.lookAt(0,0,1),a.up.set(0,1,0),a.lookAt(0,0,-1);else if(t===wr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),c.up.set(0,-1,0),c.lookAt(0,0,1),a.up.set(0,-1,0),a.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,c,a,l,f]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),g=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let M=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let h=!1;t.isWebGLRenderer===!0?h=t.state.buffers.depth.getReversed():h=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),h&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),h&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,s),h&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(i,3,s),h&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,4,s),h&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),i.texture.mipmapsAutoUpdate=M,t.setRenderTarget(i,5,s),h&&t.autoClear===!1&&t.clearDepth(),t.render(e,f),t.setRenderTarget(u,d,g),t.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},el=class extends xn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Qh="\\[\\]\\.:\\/",sx=new RegExp("["+Qh+"]","g"),tu="[^"+Qh+"]",rx="[^"+Qh.replace("\\.","")+"]",ox=/((?:WC+[\/:])*)/.source.replace("WC",tu),ax=/(WCOD+)?/.source.replace("WCOD",rx),cx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",tu),lx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",tu),fx=new RegExp("^"+ox+ax+cx+lx+"$"),hx=["material","materials","bones","map"],Mc=["__proto__","constructor","prototype"],_h=class{constructor(t,e,i){let s=i||Fe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Fe=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(sx,"")}static parseTrackName(t){let e=fx.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);hx.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let c=r[o];if(c.name===e||c.uuid===e)return c;let a=i(c.children);if(a)return a}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ce("PropertyBinding: No target node found for track: "+this.path+".");return}if(Mc.includes(i)||Mc.includes(e.objectIndex)||Mc.includes(s)||Mc.includes(r)){se("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){se("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){se("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){se("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===l){l=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){se("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){se("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){se("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){se("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;se("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let c=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?c=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(c=this.Versioning.MatrixWorldNeedsUpdate);let a=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){se("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){se("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){se("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}a=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(a=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(a=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][c]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Fe.Composite=_h;Fe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Fe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Fe.prototype.GetterByBindingType=[Fe.prototype._getValue_direct,Fe.prototype._getValue_array,Fe.prototype._getValue_arrayElement,Fe.prototype._getValue_toArray];Fe.prototype.SetterByBindingTypeAndVersioning=[[Fe.prototype._setValue_direct,Fe.prototype._setValue_direct_setNeedsUpdate,Fe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_array,Fe.prototype._setValue_array_setNeedsUpdate,Fe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_arrayElement,Fe.prototype._setValue_arrayElement_setNeedsUpdate,Fe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_fromArray,Fe.prototype._setValue_fromArray_setNeedsUpdate,Fe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Y4=new Float32Array(1);var T0=new me,fa=class{constructor(t,e,i=0,s=1/0){this.ray=new Or(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Rr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):se("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return T0.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(T0),this}intersectObject(t,e=!0,i=[]){return vh(t,this,i,e),i.sort(E0),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)vh(t[s],this,i,e);return i.sort(E0),i}};function E0(n,t){return n.distance-t.distance}function vh(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,c=r.length;o<c;o++)vh(r[o],t,e,!0)}}var Mh=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};function eu(n,t,e,i){let s=ux(i);switch(e){case kh:return n*t;case Vh:return n*t/s.components*s.byteLength;case ol:return n*t/s.components*s.byteLength;case xs:return n*t*2/s.components*s.byteLength;case al:return n*t*2/s.components*s.byteLength;case Gh:return n*t*3/s.components*s.byteLength;case Hn:return n*t*4/s.components*s.byteLength;case cl:return n*t*4/s.components*s.byteLength;case pa:case ma:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ga:case xa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case fl:case ul:return Math.max(n,16)*Math.max(t,8)/4;case ll:case hl:return Math.max(n,8)*Math.max(t,8)/2;case dl:case pl:case gl:case xl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ml:case ya:case yl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case _l:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case vl:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Ml:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case bl:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Sl:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case wl:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Al:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Tl:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case El:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Cl:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Rl:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Il:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Pl:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Ll:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Dl:case Nl:case Ul:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Fl:case Ol:return Math.ceil(n/4)*Math.ceil(t/4)*8;case _a:case Bl:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ux(n){switch(n){case vn:case Fh:return{byteLength:1,components:1};case Zr:case Oh:case Vn:return{byteLength:2,components:1};case sl:case rl:return{byteLength:2,components:4};case pi:case il:case Nn:return{byteLength:4,components:1};case Bh:case zh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ce("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function zp(){let n=null,t=!1,e=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function yx(n){let t=new WeakMap;function e(a,l){let f=a.array,u=a.usage,d=f.byteLength,g=n.createBuffer();n.bindBuffer(l,g),n.bufferData(l,f,u),a.onUploadCallback();let x;if(f instanceof Float32Array)x=n.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)x=n.HALF_FLOAT;else if(f instanceof Uint16Array)x=n.UNSIGNED_SHORT;else if(f instanceof Int16Array)x=n.SHORT;else if(f instanceof Uint32Array)x=n.UNSIGNED_INT;else if(f instanceof Int32Array)x=n.INT;else if(f instanceof Int8Array)x=n.BYTE;else if(f instanceof Uint8Array)x=n.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)x=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:g,type:x,bytesPerElement:f.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,l,f){let u=l.array,d=l.updateRanges;if(n.bindBuffer(f,a),d.length===0)n.bufferSubData(f,0,u);else{d.sort(s);let g=0;for(let x=1;x<d.length;x++){let M=d[g],h=d[x];h.start<=M.start+M.count+1?M.count=Math.max(M.count,h.start+h.count-M.start):(++g,d[g]=h)}d.length=g+1;for(let x=0,M=d.length;x<M;x++){let h=d[x];n.bufferSubData(f,h.start*u.BYTES_PER_ELEMENT,u,h.start,h.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a,l){return a.start-l.start}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function c(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let f=t.get(a);if(f===void 0)t.set(a,e(a,l));else if(f.version<a.version){if(f.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(f.buffer,a,l),f.version=a.version}}return{get:r,remove:o,update:c}}var _x=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,vx=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Mx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,bx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Sx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,wx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ax=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Tx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ex=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Cx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Rx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ix=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Px=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Lx=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Dx=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Nx=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Ux=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Fx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ox=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Bx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,zx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,kx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Gx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Vx=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Hx=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Wx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Xx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,qx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Yx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Zx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Jx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,jx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Kx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,$x=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Qx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,t3=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,e3=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,n3=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,i3=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,s3=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,r3=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,o3=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,a3=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,c3=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,l3=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,f3=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,h3=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,u3=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,d3=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,p3=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,m3=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,g3=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,x3=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,y3=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,_3=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,v3=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,M3=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,b3=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,S3=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,w3=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,A3=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,T3=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,E3=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,C3=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,R3=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,I3=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,P3=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,L3=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,D3=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,N3=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,U3=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,F3=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,O3=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,B3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,z3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,k3=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,G3=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,V3=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,H3=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,W3=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,X3=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,q3=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Y3=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Z3=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,J3=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,j3=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,K3=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,$3=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Q3=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ty=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,ey=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,ny=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,iy=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,sy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ry=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,oy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ay=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,cy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ly=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,fy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,hy=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,uy=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,dy=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,py=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,my=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,gy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,xy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,yy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,_y=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,My=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,by=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wy=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Ay=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Ty=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Ey=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Cy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ry=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Iy=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Py=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Ly=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Dy=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ny=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Uy=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Fy=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Oy=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,By=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,zy=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,ky=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Gy=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Vy=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Hy=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Wy=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Xy=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,qy=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Yy=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Zy=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Jy=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,jy=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Ky=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ye={alphahash_fragment:_x,alphahash_pars_fragment:vx,alphamap_fragment:Mx,alphamap_pars_fragment:bx,alphatest_fragment:Sx,alphatest_pars_fragment:wx,aomap_fragment:Ax,aomap_pars_fragment:Tx,batching_pars_vertex:Ex,batching_vertex:Cx,begin_vertex:Rx,beginnormal_vertex:Ix,bsdfs:Px,iridescence_fragment:Lx,bumpmap_pars_fragment:Dx,clipping_planes_fragment:Nx,clipping_planes_pars_fragment:Ux,clipping_planes_pars_vertex:Fx,clipping_planes_vertex:Ox,color_fragment:Bx,color_pars_fragment:zx,color_pars_vertex:kx,color_vertex:Gx,common:Vx,defaultnormal_vertex:Hx,displacementmap_pars_vertex:Wx,displacementmap_vertex:Xx,emissivemap_fragment:qx,emissivemap_pars_fragment:Yx,colorspace_fragment:Zx,colorspace_pars_fragment:Jx,envmap_fragment:jx,envmap_common_pars_fragment:Kx,envmap_pars_fragment:$x,envmap_pars_vertex:Qx,envmap_physical_pars_fragment:f3,envmap_vertex:t3,fog_vertex:e3,fog_pars_vertex:n3,fog_fragment:i3,fog_pars_fragment:s3,gradientmap_pars_fragment:r3,lightmap_pars_fragment:o3,lights_lambert_fragment:a3,lights_lambert_pars_fragment:c3,lights_pars_begin:l3,lights_toon_fragment:h3,lights_toon_pars_fragment:u3,lights_phong_fragment:d3,lights_phong_pars_fragment:p3,lights_physical_fragment:m3,lights_physical_pars_fragment:g3,lights_fragment_begin:x3,lights_fragment_maps:y3,lights_fragment_end:_3,lightprobes_pars_fragment:v3,logdepthbuf_fragment:M3,logdepthbuf_pars_fragment:b3,logdepthbuf_pars_vertex:S3,logdepthbuf_vertex:w3,map_fragment:A3,map_pars_fragment:T3,map_particle_fragment:E3,map_particle_pars_fragment:C3,metalnessmap_fragment:R3,metalnessmap_pars_fragment:I3,morphinstance_vertex:P3,morphcolor_vertex:L3,morphnormal_vertex:D3,morphtarget_pars_vertex:N3,morphtarget_vertex:U3,normal_fragment_begin:F3,normal_fragment_maps:O3,normal_pars_fragment:B3,normal_pars_vertex:z3,normal_vertex:k3,normalmap_pars_fragment:G3,clearcoat_normal_fragment_begin:V3,clearcoat_normal_fragment_maps:H3,clearcoat_pars_fragment:W3,iridescence_pars_fragment:X3,opaque_fragment:q3,packing:Y3,premultiplied_alpha_fragment:Z3,project_vertex:J3,dithering_fragment:j3,dithering_pars_fragment:K3,roughnessmap_fragment:$3,roughnessmap_pars_fragment:Q3,shadowmap_pars_fragment:ty,shadowmap_pars_vertex:ey,shadowmap_vertex:ny,shadowmask_pars_fragment:iy,skinbase_vertex:sy,skinning_pars_vertex:ry,skinning_vertex:oy,skinnormal_vertex:ay,specularmap_fragment:cy,specularmap_pars_fragment:ly,tonemapping_fragment:fy,tonemapping_pars_fragment:hy,transmission_fragment:uy,transmission_pars_fragment:dy,uv_pars_fragment:py,uv_pars_vertex:my,uv_vertex:gy,worldpos_vertex:xy,background_vert:yy,background_frag:_y,backgroundCube_vert:vy,backgroundCube_frag:My,cube_vert:by,cube_frag:Sy,depth_vert:wy,depth_frag:Ay,distance_vert:Ty,distance_frag:Ey,equirect_vert:Cy,equirect_frag:Ry,linedashed_vert:Iy,linedashed_frag:Py,meshbasic_vert:Ly,meshbasic_frag:Dy,meshlambert_vert:Ny,meshlambert_frag:Uy,meshmatcap_vert:Fy,meshmatcap_frag:Oy,meshnormal_vert:By,meshnormal_frag:zy,meshphong_vert:ky,meshphong_frag:Gy,meshphysical_vert:Vy,meshphysical_frag:Hy,meshtoon_vert:Wy,meshtoon_frag:Xy,points_vert:qy,points_frag:Yy,shadow_vert:Zy,shadow_frag:Jy,sprite_vert:jy,sprite_frag:Ky},Sa=class extends Rn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Go(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new fs(5,5,5),r=new _n({name:"CubemapFromEquirect",uniforms:Ws(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:In,blending:Gs});r.uniforms.tEquirect.value=e;let o=new Ge(s,r),c=e.minFilter;return e.minFilter===Zi&&(e.minFilter=Qe),new qr(1,10,this).update(t,o),e.minFilter=c,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},Wl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new qr(1,10,null),this._boxMesh=new Ge(new fs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===Yi||t.mapping===gs?(this._cubemapMaterial===null&&(this._cubemapMaterial=_p(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=yp(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_p(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Xl(n,t,e){return new Sa(n,{minFilter:Zi,generateMipmaps:t,type:Vn,colorSpace:Do,depthBuffer:e})}function jr(n,t,e){return new _n({name:n,uniforms:t,vertexShader:ye.cube_vert,fragmentShader:e,side:In,blending:Gs,depthTest:!1,depthWrite:!1})}function yp(n){return jr(n+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function _p(n){return jr(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var $y=256,vp=256,Qy=512,su=class{constructor(t){this._cubeMapGenerator=new Wl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(va(6/r),16),$y),c=Math.min(2*o,vp),a=2/c,l=2/o,f=Math.max(Math.sqrt(Math.max(r*r-l*l/3-a*a/6,0)),.25*l);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=Xl(o,!1,!1),i.texture.minFilter=Qe);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=t_());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(f*f),d.level.value=Math.log2(u.width/c),d.sourceSize.value=c,d.radius.value=o>16?Math.ceil(4*f/a):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Yi||t.mapping===gs?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(va(s),vp),Qy);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Xl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function t_(){return jr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Ft={common:{diffuse:{value:new St(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new fe},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new fe}},envmap:{envMap:{value:null},envMapRotation:{value:new fe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new fe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new fe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new fe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new fe},normalScale:{value:new _t(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new fe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new fe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new fe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new fe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new St(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new St(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0},uvTransform:{value:new fe}},sprite:{diffuse:{value:new St(16777215)},opacity:{value:1},center:{value:new _t(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new fe},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0}}},Li={basic:{uniforms:Mn([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.fog]),vertexShader:ye.meshbasic_vert,fragmentShader:ye.meshbasic_frag},lambert:{uniforms:Mn([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new St(0)},envMapIntensity:{value:1}}]),vertexShader:ye.meshlambert_vert,fragmentShader:ye.meshlambert_frag},phong:{uniforms:Mn([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new St(0)},specular:{value:new St(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ye.meshphong_vert,fragmentShader:ye.meshphong_frag},standard:{uniforms:Mn([Ft.common,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.roughnessmap,Ft.metalnessmap,Ft.fog,Ft.lights,{emissive:{value:new St(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ye.meshphysical_vert,fragmentShader:ye.meshphysical_frag},toon:{uniforms:Mn([Ft.common,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.gradientmap,Ft.fog,Ft.lights,{emissive:{value:new St(0)}}]),vertexShader:ye.meshtoon_vert,fragmentShader:ye.meshtoon_frag},matcap:{uniforms:Mn([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,{matcap:{value:null}}]),vertexShader:ye.meshmatcap_vert,fragmentShader:ye.meshmatcap_frag},points:{uniforms:Mn([Ft.points,Ft.fog]),vertexShader:ye.points_vert,fragmentShader:ye.points_frag},dashed:{uniforms:Mn([Ft.common,Ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ye.linedashed_vert,fragmentShader:ye.linedashed_frag},depth:{uniforms:Mn([Ft.common,Ft.displacementmap]),vertexShader:ye.depth_vert,fragmentShader:ye.depth_frag},normal:{uniforms:Mn([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,{opacity:{value:1}}]),vertexShader:ye.meshnormal_vert,fragmentShader:ye.meshnormal_frag},sprite:{uniforms:Mn([Ft.sprite,Ft.fog]),vertexShader:ye.sprite_vert,fragmentShader:ye.sprite_frag},background:{uniforms:{uvTransform:{value:new fe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ye.background_vert,fragmentShader:ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new fe}},vertexShader:ye.backgroundCube_vert,fragmentShader:ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ye.cube_vert,fragmentShader:ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ye.equirect_vert,fragmentShader:ye.equirect_frag},distance:{uniforms:Mn([Ft.common,Ft.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ye.distance_vert,fragmentShader:ye.distance_frag},shadow:{uniforms:Mn([Ft.lights,Ft.fog,{color:{value:new St(0)},opacity:{value:1}}]),vertexShader:ye.shadow_vert,fragmentShader:ye.shadow_frag}};Li.physical={uniforms:Mn([Li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new fe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new fe},clearcoatNormalScale:{value:new _t(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new fe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new fe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new fe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new fe},sheen:{value:0},sheenColor:{value:new St(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new fe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new fe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new fe},transmissionSamplerSize:{value:new _t},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new fe},attenuationDistance:{value:0},attenuationColor:{value:new St(0)},specularColor:{value:new St(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new fe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new fe},anisotropyVector:{value:new _t},anisotropyMap:{value:null},anisotropyMapTransform:{value:new fe}}]),vertexShader:ye.meshphysical_vert,fragmentShader:ye.meshphysical_frag};var Vl={r:0,b:0,g:0},e_=new me,kp=new fe;kp.set(-1,0,0,0,1,0,0,0,1);function n_(n,t,e,i,s,r){let o=new St(0),c=s===!0?0:1,a,l,f=null,u=0,d=null,g=new WeakMap,x=null;function M(S){let b=S.isScene===!0?S.background:null;if(b&&b.isTexture){let p=b.mapping;(p===Yi||p===gs||p===ua||p===da)&&S.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=h(S):b=t.get(b)}return b}function h(S){let b=S.background,p=g.get(S);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},g.set(S,p));let w=S.backgroundBlurriness;if(p.texture!==b||p.version!==b.pmremVersion||p.blurriness!==w){let T=b.image;if(!(T&&(b.isCubeTexture===!0?T.length===6&&T.includes(void 0)===!1:T.height>0)))return null;x===null&&(x=new su(n)),p.renderTarget=x.fromTexture(b,w,p.renderTarget),p.texture!==b&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),b.addEventListener("dispose",p.onTextureDispose),p.texture=b),p.version=b.pmremVersion,p.blurriness=w}return p.renderTarget.texture}function m(S){let b=!1,p=M(S);p===null?v(o,c):p&&p.isColor&&(v(p,1),b=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function y(S,b){let p=M(b);p&&p.isCubeTexture?(l===void 0&&(l=new Ge(new fs(1,1,1),new _n({name:"BackgroundCubeMaterial",uniforms:Ws(Li.backgroundCube.uniforms),vertexShader:Li.backgroundCube.vertexShader,fragmentShader:Li.backgroundCube.fragmentShader,side:In,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(w,T,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=p,l.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(e_.makeRotationFromEuler(b.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(kp),l.material.toneMapped=Ae.getTransfer(p.colorSpace)!==Re,(f!==p||u!==p.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,f=p,u=p.version,d=n.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null)):p&&p.isTexture&&(a===void 0&&(a=new Ge(new ti(2,2),new _n({name:"BackgroundMaterial",uniforms:Ws(Li.background.uniforms),vertexShader:Li.background.vertexShader,fragmentShader:Li.background.fragmentShader,side:Ci,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),a.geometry.deleteAttribute("normal"),Object.defineProperty(a.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(a)),a.material.uniforms.t2D.value=p,a.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,a.material.toneMapped=Ae.getTransfer(p.colorSpace)!==Re,p.matrixAutoUpdate===!0&&p.updateMatrix(),a.material.uniforms.uvTransform.value.copy(p.matrix),(f!==p||u!==p.version||d!==n.toneMapping)&&(a.material.needsUpdate=!0,f=p,u=p.version,d=n.toneMapping),a.layers.enableAll(),S.unshift(a,a.geometry,a.material,0,0,null))}function v(S,b){S.getRGB(Vl,$h(n)),e.buffers.color.setClear(Vl.r,Vl.g,Vl.b,b,r)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),a!==void 0&&(a.geometry.dispose(),a.material.dispose(),a=void 0),g=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return o},setClearColor:function(S,b=1){o.set(S),c=b,v(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(S){c=S,v(o,c)},render:m,addToRenderList:y,dispose:_}}function i_(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function c(E,C,I,L,P){let z=!1,N=u(E,L,I,C);r!==N&&(r=N,l(r.object)),z=g(E,L,I,P),z&&x(E,L,I,P),P!==null&&t.update(P,n.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,_(E,C,I,L),P!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(P).buffer))}function a(){return n.createVertexArray()}function l(E){return n.bindVertexArray(E)}function f(E){return n.deleteVertexArray(E)}function u(E,C,I,L){let P=L.wireframe===!0,z=i[C.id];z===void 0&&(z={},i[C.id]=z);let N=E.isInstancedMesh===!0?E.id:0,O=z[N];O===void 0&&(O={},z[N]=O);let B=O[I.id];B===void 0&&(B={},O[I.id]=B);let V=B[P];return V===void 0&&(V=d(a()),B[P]=V),V}function d(E){let C=[],I=[],L=[];for(let P=0;P<e;P++)C[P]=0,I[P]=0,L[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:I,attributeDivisors:L,object:E,attributes:{},index:null}}function g(E,C,I,L){let P=r.attributes,z=C.attributes,N=0,O=I.getAttributes();for(let B in O)if(O[B].location>=0){let X=P[B],J=z[B];if(J===void 0&&(B==="instanceMatrix"&&E.instanceMatrix&&(J=E.instanceMatrix),B==="instanceColor"&&E.instanceColor&&(J=E.instanceColor)),X===void 0||X.attribute!==J||J&&X.data!==J.data)return!0;N++}return r.attributesNum!==N||r.index!==L}function x(E,C,I,L){let P={},z=C.attributes,N=0,O=I.getAttributes();for(let B in O)if(O[B].location>=0){let X=z[B];X===void 0&&(B==="instanceMatrix"&&E.instanceMatrix&&(X=E.instanceMatrix),B==="instanceColor"&&E.instanceColor&&(X=E.instanceColor));let J={};J.attribute=X,X&&X.data&&(J.data=X.data),P[B]=J,N++}r.attributes=P,r.attributesNum=N,r.index=L}function M(){let E=r.newAttributes;for(let C=0,I=E.length;C<I;C++)E[C]=0}function h(E){m(E,0)}function m(E,C){let I=r.newAttributes,L=r.enabledAttributes,P=r.attributeDivisors;I[E]=1,L[E]===0&&(n.enableVertexAttribArray(E),L[E]=1),P[E]!==C&&(n.vertexAttribDivisor(E,C),P[E]=C)}function y(){let E=r.newAttributes,C=r.enabledAttributes;for(let I=0,L=C.length;I<L;I++)C[I]!==E[I]&&(n.disableVertexAttribArray(I),C[I]=0)}function v(E,C,I,L,P,z,N){N===!0?n.vertexAttribIPointer(E,C,I,P,z):n.vertexAttribPointer(E,C,I,L,P,z)}function _(E,C,I,L){M();let P=L.attributes,z=I.getAttributes(),N=C.defaultAttributeValues;for(let O in z){let B=z[O];if(B.location>=0){let V=P[O];if(V===void 0&&(O==="instanceMatrix"&&E.instanceMatrix&&(V=E.instanceMatrix),O==="instanceColor"&&E.instanceColor&&(V=E.instanceColor)),V!==void 0){let X=V.normalized,J=V.itemSize,Z=t.get(V);if(Z===void 0)continue;let H=Z.buffer,Q=Z.type,ut=Z.bytesPerElement,ct=Q===n.INT||Q===n.UNSIGNED_INT||V.gpuType===il;if(V.isInterleavedBufferAttribute){let $=V.data,lt=$.isInterleavedBuffer===!0?$.stride:$.itemSize,Rt=V.offset;if($.isInstancedInterleavedBuffer||$.isInstancedBufferAttribute){for(let wt=0;wt<B.locationSize;wt++)m(B.location+wt,$.meshPerAttribute);E.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let wt=0;wt<B.locationSize;wt++)h(B.location+wt);n.bindBuffer(n.ARRAY_BUFFER,H);for(let wt=0;wt<B.locationSize;wt++)v(B.location+wt,J/B.locationSize,Q,X,lt*ut,(Rt+J/B.locationSize*wt)*ut,ct)}else{if(V.isInstancedBufferAttribute){for(let $=0;$<B.locationSize;$++)m(B.location+$,V.meshPerAttribute);E.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let $=0;$<B.locationSize;$++)h(B.location+$);n.bindBuffer(n.ARRAY_BUFFER,H);for(let $=0;$<B.locationSize;$++)v(B.location+$,J/B.locationSize,Q,X,J*ut,J/B.locationSize*$*ut,ct)}}else if(N!==void 0){let X=N[O];if(X!==void 0)switch(X.length){case 2:n.vertexAttrib2fv(B.location,X);break;case 3:n.vertexAttrib3fv(B.location,X);break;case 4:n.vertexAttrib4fv(B.location,X);break;default:n.vertexAttrib1fv(B.location,X)}}}}y()}function S(){T();for(let E in i){let C=i[E];for(let I in C){let L=C[I];for(let P in L){let z=L[P];for(let N in z)f(z[N].object),delete z[N];delete L[P]}}delete i[E]}}function b(E){if(i[E.id]===void 0)return;let C=i[E.id];for(let I in C){let L=C[I];for(let P in L){let z=L[P];for(let N in z)f(z[N].object),delete z[N];delete L[P]}}delete i[E.id]}function p(E){for(let C in i){let I=i[C];for(let L in I){let P=I[L];if(P[E.id]===void 0)continue;let z=P[E.id];for(let N in z)f(z[N].object),delete z[N];delete P[E.id]}}}function w(E){for(let C in i){let I=i[C],L=E.isInstancedMesh===!0?E.id:0,P=I[L];if(P!==void 0){for(let z in P){let N=P[z];for(let O in N)f(N[O].object),delete N[O];delete P[z]}delete I[L],Object.keys(I).length===0&&delete i[C]}}}function T(){A(),o=!0,r!==s&&(r=s,l(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:c,reset:T,resetDefaultState:A,dispose:S,releaseStatesOfGeometry:b,releaseStatesOfObject:w,releaseStatesOfProgram:p,initAttributes:M,enableAttribute:h,disableUnusedAttributes:y}}function s_(n,t,e){let i;function s(a){i=a}function r(a,l){n.drawArrays(i,a,l),e.update(l,i,1)}function o(a,l,f){f!==0&&(n.drawArraysInstanced(i,a,l,f),e.update(l,i,f))}function c(a,l,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,a,0,l,0,f);let d=0;for(let g=0;g<f;g++)d+=l[g];e.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=c}function r_(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let p=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(p){return!(p!==Hn&&i.convert(p)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function c(p){let w=p===Vn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(p!==vn&&p!==Nn&&!w&&i.convert(p)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function a(p){if(p==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",f=a(l);f!==l&&(ce("WebGLRenderer:",l,"not supported, using",f,"instead."),l=f);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&ce("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&ce("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=n.getParameter(n.MAX_TEXTURE_SIZE),h=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),S=n.getParameter(n.MAX_SAMPLES),b=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:a,textureFormatReadable:o,textureTypeReadable:c,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:g,maxVertexTextures:x,maxTextureSize:M,maxCubemapSize:h,maxAttributes:m,maxVertexUniforms:y,maxVaryings:v,maxFragmentUniforms:_,maxSamples:S,samples:b}}function o_(n){let t=this,e=null,i=0,s=!1,r=!1,o=new zn,c=new fe,a={value:null,needsUpdate:!1};this.uniform=a,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let g=u.length!==0||d||i!==0||s;return s=d,i=u.length,g},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=f(u,d,0)},this.setState=function(u,d,g){let x=u.clippingPlanes,M=u.clipIntersection,h=u.clipShadows,m=n.get(u);if(!s||x===null||x.length===0||r&&!h)r?f(null):l();else{let y=r?0:i,v=y*4,_=m.clippingState||null;a.value=_,_=f(x,d,v,g);for(let S=0;S!==v;++S)_[S]=e[S];m.clippingState=_,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=y}};function l(){a.value!==e&&(a.value=e,a.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function f(u,d,g,x){let M=u!==null?u.length:0,h=null;if(M!==0){if(h=a.value,x!==!0||h===null){let m=g+M*4,y=d.matrixWorldInverse;c.getNormalMatrix(y),(h===null||h.length<m)&&(h=new Float32Array(m));for(let v=0,_=g;v!==M;++v,_+=4)o.copy(u[v]).applyMatrix4(y,c),o.normal.toArray(h,_),h[_+3]=o.constant}a.value=h,a.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,h}}var Mp=256,a_=3,c_=20,Gp=256,Vp=16,l_=3,f_=new k,h_=new St,ql=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Wl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:c=f_}=r,a=this._renderer;this._setSize(o);let l=this._allocateTarget(),f=this._getSourceTarget(!0);e>0&&(f.texture.mipmapsAutoUpdate=!1);let u=a.autoClear,d=a.autoClearColor,g=a.autoClearDepth,x=a.autoClearStencil,M=t.background;a.autoClear=!0,a.autoClearColor=!0,a.autoClearDepth=!0,a.autoClearStencil=!0,M===null&&(t.background=a.getClearColor(h_));let h=new qr(i,s,f);return h.position.copy(c),h.update(a,t),a.autoClear=u,a.autoClearColor=d,a.autoClearDepth=g,a.autoClearStencil=x,t.background=M,e>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Mp,va(t))}_fromTexture(t,e){t.mapping===Yi||t.mapping===gs?this._setSize(t.image.length===0?Mp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Xl(t,!1,!1),i=Math.log2(t)-a_;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Xl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=u_(),this._integrationMaterial=d_());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Vp);for(let o=0;o<=i;o++){let c=n.lodToRoughness(o,i);if(o>i-l_)r.roughness.value=c,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let a=c>0?Math.log2(e)+.5*Math.log2(6/(Gp*Math.pow(c,4)))+.5:0;s.roughness.value=c,s.lodBias.value=a,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=p_());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function u_(){return jr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Gp}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function d_(){return jr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Vp}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function p_(){return jr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${c_}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function m_(n){let t=new WeakMap,e=new WeakMap,i=null;function s(d,g=!1){return d==null?null:g?o(d):r(d)}function r(d){if(d&&d.isTexture){let g=d.mapping;if(g===ua||g===da)if(t.has(d)){let x=t.get(d).texture;return c(x,d.mapping)}else{let x=d.image;if(x&&x.height>0){let M=new Sa(x.height);return M.fromEquirectangularTexture(n,d),t.set(d,M),d.addEventListener("dispose",l),c(M.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let g=d.mapping,x=g===ua||g===da,M=g===Yi||g===gs;if(x||M){let h=e.get(d),m=h!==void 0?h.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return i===null&&(i=new ql(n)),h=x?i.fromEquirectangular(d,h):i.fromCubemap(d,h),h.texture.pmremVersion=d.pmremVersion,e.set(d,h),h.texture;if(h!==void 0)return h.texture;{let y=d.image;return x&&y&&y.height>0||M&&y&&a(y)?(i===null&&(i=new ql(n)),h=x?i.fromEquirectangular(d):i.fromCubemap(d),h.texture.pmremVersion=d.pmremVersion,e.set(d,h),d.addEventListener("dispose",f),h.texture):null}}}return d}function c(d,g){return g===ua?d.mapping=Yi:g===da&&(d.mapping=gs),d}function a(d){let g=0,x=6;for(let M=0;M<x;M++)d[M]!==void 0&&g++;return g===x}function l(d){let g=d.target;g.removeEventListener("dispose",l);let x=t.get(g);x!==void 0&&(t.delete(g),x.dispose())}function f(d){let g=d.target;g.removeEventListener("dispose",f);let x=e.get(g);x!==void 0&&(e.delete(g),x.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function g_(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Si("WebGLRenderer: "+i+" extension not supported."),s}}}function x_(n,t,e,i){let s={},r=new WeakMap,o=new FinalizationRegistry(x=>delete s[x]);function c(x){a(x.target)}function a(x){x.index!==null&&t.remove(x.index);for(let h in x.attributes)t.remove(x.attributes[h]);x.removeEventListener("dispose",c),delete s[x.id],o.unregister(x);let M=r.get(x);M&&(t.remove(M),r.delete(x)),i.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,e.memory.geometries--}function l(x,M){return s[M.id]!==void 0||(M.addEventListener("dispose",c),s[M.id]=new WeakRef(M),o.register(M,M.id,M),e.memory.geometries++),M}function f(x){let M=x.attributes;for(let h in M)t.update(M[h],n.ARRAY_BUFFER)}function u(x){let M=x.index,h=x.attributes.position,m=0;if(h===void 0)return;let y=M!==null?M.count:h.count-1,v=h.count>=65535?Nr:Dr,_=new v(Math.ceil(y/3)*6,1),S=_.array;if(M!==null){let p=M.array;m=M.version;for(let w=0,T=0;w<y;w+=3){let A=p[w+0],E=p[w+1],C=p[w+2];S[T++]=A,S[T++]=E,S[T++]=E,S[T++]=C,S[T++]=C,S[T++]=A}}else{m=h.version;for(let p=0,w=0;p<y;p+=3){let T=p+0,A=p+1,E=p+2;S[w++]=T,S[w++]=A,S[w++]=A,S[w++]=E,S[w++]=E,S[w++]=T}}_.version=m;let b=r.get(x);b&&t.remove(b),r.set(x,_)}function d(x){let M=r.get(x);if(M){let h=x.index;h!==null&&M.version<h.version&&u(x)}else u(x);return r.get(x)}function g(){for(let x in s){let M=s[x].deref();M!==void 0&&a(M)}}return{get:l,update:f,getWireframeAttribute:d,dispose:g}}function y_(n,t,e){let i;function s(u){i=u}let r,o;function c(u){r=u.type,o=u.bytesPerElement}function a(u,d){n.drawElements(i,d,r,u*o),e.update(d,i,1)}function l(u,d,g){g!==0&&(n.drawElementsInstanced(i,d,r,u*o,g),e.update(d,i,g))}function f(u,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,g);let M=0;for(let h=0;h<g;h++)M+=d[h];e.update(M,i,1)}this.setMode=s,this.setIndex=c,this.render=a,this.renderInstances=l,this.renderMultiDraw=f}function __(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,c){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=c*(r/3);break;case n.LINES:e.lines+=c*(r/2);break;case n.LINE_STRIP:e.lines+=c*(r-1);break;case n.LINE_LOOP:e.lines+=c*r;break;case n.POINTS:e.points+=c*r;break;default:se("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function v_(n,t,e){let i=new WeakMap,s=new Ie;function r(o,c,a){let l=o.morphTargetInfluences,f=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,u=f!==void 0?f.length:0,d=i.get(c);if(d===void 0||d.count!==u){let T=function(){p.dispose(),i.delete(c),c.removeEventListener("dispose",T)};d!==void 0&&d.texture.dispose();let g=c.morphAttributes.position!==void 0,x=c.morphAttributes.normal!==void 0,M=c.morphAttributes.color!==void 0,h=c.morphAttributes.position||[],m=c.morphAttributes.normal||[],y=c.morphAttributes.color||[],v=0;g===!0&&(v=1),x===!0&&(v=2),M===!0&&(v=3);let _=c.attributes.position.count*v,S=1;_>t.maxTextureSize&&(S=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let b=new Float32Array(_*S*4*u),p=new Oo(b,_,S,u);p.type=Nn,p.needsUpdate=!0;let w=v*4;for(let A=0;A<u;A++){let E=h[A],C=m[A],I=y[A],L=_*S*4*A;for(let P=0;P<E.count;P++){let z=P*w;g===!0&&(s.fromBufferAttribute(E,P),b[L+z+0]=s.x,b[L+z+1]=s.y,b[L+z+2]=s.z,b[L+z+3]=0),x===!0&&(s.fromBufferAttribute(C,P),b[L+z+4]=s.x,b[L+z+5]=s.y,b[L+z+6]=s.z,b[L+z+7]=0),M===!0&&(s.fromBufferAttribute(I,P),b[L+z+8]=s.x,b[L+z+9]=s.y,b[L+z+10]=s.z,b[L+z+11]=I.itemSize===4?s.w:1)}}d={count:u,texture:p,size:new _t(_,S)},i.set(c,d),c.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)a.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let g=0;for(let M=0;M<l.length;M++)g+=l[M];let x=c.morphTargetsRelative?1:1-g;a.getUniforms().setValue(n,"morphTargetBaseInfluence",x),a.getUniforms().setValue(n,"morphTargetInfluences",l)}a.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),a.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function M_(n,t,e,i,s){let r=new WeakMap;function o(l){let f=s.render.frame,u=l.geometry,d=t.get(l,u);if(r.get(d)!==f&&(t.update(d),r.set(d,f)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==f&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,f))),l.isSkinnedMesh){let g=l.skeleton;r.get(g)!==f&&(g.update(),r.set(g,f))}return d}function c(){r=new WeakMap}function a(l){let f=l.target;f.removeEventListener("dispose",a),i.releaseStatesOfObject(f),e.remove(f.instanceMatrix),f.instanceColor!==null&&e.remove(f.instanceColor)}return{update:o,dispose:c}}var b_={[Ch]:"LINEAR_TONE_MAPPING",[Rh]:"REINHARD_TONE_MAPPING",[Ih]:"CINEON_TONE_MAPPING",[ha]:"ACES_FILMIC_TONE_MAPPING",[Lh]:"AGX_TONE_MAPPING",[Dh]:"NEUTRAL_TONE_MAPPING",[Ph]:"CUSTOM_TONE_MAPPING"};function S_(n,t,e,i,s,r){let o=new Rn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),c=null,a=null,l=null,f=new Pe;f.setAttribute("position",new Kt([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new Kt([0,2,0,0,2,0],2));let u=new Vc({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new Ge(f,u),g=new ca(-1,1,1,-1,0,1),x=null,M=null,h=!1,m,y=null,v=[],_=!1,S=performance.now();this.setSize=function(b,p){o.setSize(b,p),c!==null&&c.setSize(b,p),a!==null&&a.setSize(b,p);for(let w=0;w<v.length;w++){let T=v[w];T.setSize&&T.setSize(b,p)}},this.setEffects=function(b){v=b,_=v.length>0&&v[0].isRenderPass===!0;let p=o.width,w=o.height;v.length>0&&c===null&&(c=new Rn(p,w,{type:Vn,depthBuffer:!1,stencilBuffer:!1}),a=new Rn(p,w,{type:Vn,depthBuffer:!1,stencilBuffer:!1}));let T=s===!0&&v.some(A=>A.needsDepthTexture===!0);T!==(o.depthTexture!==null)&&(T===!0&&l===null&&(l=new Xi(p,w),r===!0&&(l.format=Ii,l.type=Hs)),o.dispose(),o.depthTexture=T?l:null,o.resolveDepthBuffer=T,o.storeMultisampledDepthBuffer=T);for(let A=0;A<v.length;A++){let E=v[A];E.setSize&&E.setSize(p,w),T&&E.needsDepthTexture===!0&&E.setDepthTexture&&E.setDepthTexture(l)}},this.begin=function(b,p){if(h||b.toneMapping===Ri&&v.length===0)return!1;if(y=p,p!==null){let w=p.width,T=p.height;(o.width!==w||o.height!==T)&&this.setSize(w,T)}return _===!1&&b.setRenderTarget(o),m=b.toneMapping,b.toneMapping=Ri,!0},this.hasRenderPass=function(){return _},this.end=function(b){b.toneMapping=m,h=!0;let p=performance.now(),w=(p-S)/1e3;S=p;let T=o,A=c;for(let E=0;E<v.length;E++){let C=v[E];C.enabled!==!1&&(C.render(b,A,T,w),C.needsSwap!==!1&&(T=A,A=A===c?a:c))}if(x!==b.outputColorSpace||M!==b.toneMapping){x=b.outputColorSpace,M=b.toneMapping,u.defines={},Ae.getTransfer(x)===Re&&(u.defines.SRGB_TRANSFER="");let E=b_[M];E&&(u.defines[E]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=T.texture,b.setRenderTarget(y),b.render(d,g),y=null,h=!1},this.isCompositing=function(){return h},this.dispose=function(){o.dispose(),c!==null&&c.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),f.dispose(),u.dispose()}}var Hp=new Cn,Wp=new Xi(1,1),Xp=new Vo(1),qp=new Oo,Yp=new Cr,Zp=new Go,bp=[],Sp=[],wp=new Float32Array(16),Ap=new Float32Array(9),Tp=new Float32Array(4);function Kr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=bp[s];if(r===void 0&&(r=new Float32Array(s),bp[s]=r),t!==0){i.toArray(r,0);for(let o=1,c=0;o!==t;++o)c+=e,n[o].toArray(r,c)}return r}function tn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function en(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Zl(n,t){let e=Sp[t];e===void 0&&(e=new Int32Array(t),Sp[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function w_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function A_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(tn(e,t))return;n.uniform2fv(this.addr,t),en(e,t)}}function T_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(tn(e,t))return;n.uniform3fv(this.addr,t),en(e,t)}}function E_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(tn(e,t))return;n.uniform4fv(this.addr,t),en(e,t)}}function C_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(tn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),en(e,t)}else{if(tn(e,i))return;Tp.set(i),n.uniformMatrix2fv(this.addr,!1,Tp),en(e,i)}}function R_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(tn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),en(e,t)}else{if(tn(e,i))return;Ap.set(i),n.uniformMatrix3fv(this.addr,!1,Ap),en(e,i)}}function I_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(tn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),en(e,t)}else{if(tn(e,i))return;wp.set(i),n.uniformMatrix4fv(this.addr,!1,wp),en(e,i)}}function P_(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function L_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(tn(e,t))return;n.uniform2iv(this.addr,t),en(e,t)}}function D_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(tn(e,t))return;n.uniform3iv(this.addr,t),en(e,t)}}function N_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(tn(e,t))return;n.uniform4iv(this.addr,t),en(e,t)}}function U_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function F_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(tn(e,t))return;n.uniform2uiv(this.addr,t),en(e,t)}}function O_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(tn(e,t))return;n.uniform3uiv(this.addr,t),en(e,t)}}function B_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(tn(e,t))return;n.uniform4uiv(this.addr,t),en(e,t)}}function Jl(n){return n.version===0&&(n.compareFunction=Xh,n.needsUpdate=!0),n}function z_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Jl(Wp):r=Hp,e.setTexture2D(t||r,s)}function k_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Yp,s)}function G_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Jl(Xp):r=Zp,e.setTextureCube(t||r,s)}function V_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||qp,s)}function H_(n){switch(n){case 5126:return w_;case 35664:return A_;case 35665:return T_;case 35666:return E_;case 35674:return C_;case 35675:return R_;case 35676:return I_;case 5124:case 35670:return P_;case 35667:case 35671:return L_;case 35668:case 35672:return D_;case 35669:case 35673:return N_;case 5125:return U_;case 36294:return F_;case 36295:return O_;case 36296:return B_;case 35678:case 36198:case 36298:case 36306:case 35682:return z_;case 35679:case 36299:case 36307:return k_;case 35680:case 36300:case 36308:case 36293:return G_;case 36289:case 36303:case 36311:case 36292:return V_}}function W_(n,t){n.uniform1fv(this.addr,t)}function X_(n,t){let e=Kr(t,this.size,2);n.uniform2fv(this.addr,e)}function q_(n,t){let e=Kr(t,this.size,3);n.uniform3fv(this.addr,e)}function Y_(n,t){let e=Kr(t,this.size,4);n.uniform4fv(this.addr,e)}function Z_(n,t){let e=Kr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function J_(n,t){let e=Kr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function j_(n,t){let e=Kr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function K_(n,t){n.uniform1iv(this.addr,t)}function $_(n,t){n.uniform2iv(this.addr,t)}function Q_(n,t){n.uniform3iv(this.addr,t)}function tv(n,t){n.uniform4iv(this.addr,t)}function ev(n,t){n.uniform1uiv(this.addr,t)}function nv(n,t){n.uniform2uiv(this.addr,t)}function iv(n,t){n.uniform3uiv(this.addr,t)}function sv(n,t){n.uniform4uiv(this.addr,t)}function rv(n,t,e){let i=this.cache,s=t.length,r=Zl(e,s);tn(i,r)||(n.uniform1iv(this.addr,r),en(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=Jl(Wp):o=Hp;for(let c=0;c!==s;++c)e.setTexture2D(t[c]||o,r[c])}function ov(n,t,e){let i=this.cache,s=t.length,r=Zl(e,s);tn(i,r)||(n.uniform1iv(this.addr,r),en(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Yp,r[o])}function av(n,t,e){let i=this.cache,s=t.length,r=Zl(e,s);tn(i,r)||(n.uniform1iv(this.addr,r),en(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=Jl(Xp):o=Zp;for(let c=0;c!==s;++c)e.setTextureCube(t[c]||o,r[c])}function cv(n,t,e){let i=this.cache,s=t.length,r=Zl(e,s);tn(i,r)||(n.uniform1iv(this.addr,r),en(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||qp,r[o])}function lv(n){switch(n){case 5126:return W_;case 35664:return X_;case 35665:return q_;case 35666:return Y_;case 35674:return Z_;case 35675:return J_;case 35676:return j_;case 5124:case 35670:return K_;case 35667:case 35671:return $_;case 35668:case 35672:return Q_;case 35669:case 35673:return tv;case 5125:return ev;case 36294:return nv;case 36295:return iv;case 36296:return sv;case 35678:case 36198:case 36298:case 36306:case 35682:return rv;case 35679:case 36299:case 36307:return ov;case 35680:case 36300:case 36308:case 36293:return av;case 36289:case 36303:case 36311:case 36292:return cv}}var ru=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=H_(e.type)}},ou=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=lv(e.type)}},au=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let c=s[r];c.setValue(t,e[c.id],i)}}},nu=/(\w+)(\])?(\[|\.)?/g;function Ep(n,t){n.seq.push(t),n.map[t.id]=t}function fv(n,t,e){let i=n.name,s=i.length;for(nu.lastIndex=0;;){let r=nu.exec(i),o=nu.lastIndex,c=r[1],a=r[2]==="]",l=r[3];if(a&&(c=c|0),l===void 0||l==="["&&o+2===s){Ep(e,l===void 0?new ru(c,n,t):new ou(c,n,t));break}else{let u=e.map[c];u===void 0&&(u=new au(c),Ep(e,u)),e=u}}}var Jr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let c=t.getActiveUniform(e,o),a=t.getUniformLocation(e,c.name);fv(c,a,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let c=e[r],a=i[c.id];a.needsUpdate!==!1&&c.setValue(t,a.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function Cp(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var hv=37297,uv=0;function dv(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let c=o+1;i.push(`${c===t?">":" "} ${c}: ${e[o]}`)}return i.join(`
`)}var Rp=new fe;function pv(n){Ae._getMatrix(Rp,Ae.workingColorSpace,n);let t=`mat3( ${Rp.elements.map(e=>e.toFixed(4))} )`;switch(Ae.getTransfer(n)){case No:return[t,"LinearTransferOETF"];case Re:return[t,"sRGBTransferOETF"];default:return ce("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Ip(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let c=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+dv(n.getShaderSource(t),c)}else return r}function mv(n,t){let e=pv(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var gv={[Ch]:"Linear",[Rh]:"Reinhard",[Ih]:"Cineon",[ha]:"ACESFilmic",[Lh]:"AgX",[Dh]:"Neutral",[Ph]:"Custom"};function xv(n,t){let e=gv[t];return e===void 0?(ce("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Hl=new k;function yv(){Ae.getLuminanceCoefficients(Hl);let n=Hl.x.toFixed(4),t=Hl.y.toFixed(4),e=Hl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _v(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ba).join(`
`)}function vv(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Mv(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,c=1;r.type===n.FLOAT_MAT2&&(c=2),r.type===n.FLOAT_MAT3&&(c=3),r.type===n.FLOAT_MAT4&&(c=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:c}}return e}function ba(n){return n!==""}function Pp(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Lp(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var bv=/^[ \t]*#include +<([\w\d./]+)>/gm;function cu(n){return n.replace(bv,Sv)}function Sv(n,t){let e=ye[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return cu(e)}var wv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Dp(n){return n.replace(wv,Av)}function Av(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Np(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Tv={[ks]:"SHADOWMAP_TYPE_PCF",[Yr]:"SHADOWMAP_TYPE_VSM"};function Ev(n){return Tv[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Cv={[gs]:"ENVMAP_MODE_REFRACTION"};function Rv(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Cv[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Iv={[Eh]:"ENVMAP_BLENDING_MULTIPLY",[J0]:"ENVMAP_BLENDING_MIX",[j0]:"ENVMAP_BLENDING_ADD"};function Pv(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Iv[n.combine]||"ENVMAP_BLENDING_NONE"}function Lv(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,c=e.fragmentShader,a=Ev(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=Rv(e),u=Pv(e),d=_v(e),g=vv(r),x=s.createProgram(),M,h,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(M=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ba).join(`
`),M.length>0&&(M+=`
`),h=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ba).join(`
`),h.length>0&&(h+=`
`)):(M=[Np(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+a:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ba).join(`
`),h=[Np(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+f:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+a:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ri?"#define TONE_MAPPING":"",e.toneMapping!==Ri?ye.tonemapping_pars_fragment:"",e.toneMapping!==Ri?xv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ye.colorspace_pars_fragment,mv("linearToOutputTexel",e.outputColorSpace),yv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ba).join(`
`)),o=cu(o),o=Pp(o,e),o=Lp(o,e),c=cu(c),c=Pp(c,e),c=Lp(c,e),o=Dp(o),c=Dp(c),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,M=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,h=["#define varying in",e.glslVersion===Yh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Yh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);let y=m+M+o,v=m+h+c,_=Cp(s,s.VERTEX_SHADER,y),S=Cp(s,s.FRAGMENT_SHADER,v);s.attachShader(x,_),s.attachShader(x,S),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function b(A){if(n.debug.checkShaderErrors){let E=s.getProgramInfoLog(x)||"",C=s.getShaderInfoLog(_)||"",I=s.getShaderInfoLog(S)||"",L=E.trim(),P=C.trim(),z=I.trim(),N=!0,O=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(N=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,_,S);else{let B=Ip(s,_,"vertex"),V=Ip(s,S,"fragment");se("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+L+`
`+B+`
`+V)}else L!==""?ce("WebGLProgram: Program Info Log:",L):(P===""||z==="")&&(O=!1);O&&(A.diagnostics={runnable:N,programLog:L,vertexShader:{log:P,prefix:M},fragmentShader:{log:z,prefix:h}})}s.deleteShader(_),s.deleteShader(S),p=new Jr(s,x),w=Mv(s,x)}let p;this.getUniforms=function(){return p===void 0&&b(this),p};let w;this.getAttributes=function(){return w===void 0&&b(this),w};let T=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=s.getProgramParameter(x,hv)),T},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=uv++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=_,this.fragmentShader=S,this}var Dv=0,lu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new fu(t),e.set(t,i)),i}},fu=class{constructor(t){this.id=Dv++,this.code=t,this.usedTimes=0}};function Nv(n){return n===xs||n===ya||n===_a}function Uv(n,t,e,i,s,r){let o=new Rr,c=new lu,a=new Set,l=[],f=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(p){return a.add(p),p===0?"uv":`uv${p}`}function x(p,w,T,A,E,C){let I=A.fog,L=E.geometry,P=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?A.environment:null,z=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,N=t.get(p.envMap||P,z),O=d[p.type],B=i.precision;p.precision!==null&&(B=i.getMaxPrecision(p.precision),B!==p.precision&&ce("WebGLProgram.getParameters:",p.precision,"not supported, using",B,"instead."));let V=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,X=V!==void 0?V.length:0,J=0;L.morphAttributes.position!==void 0&&(J=1),L.morphAttributes.normal!==void 0&&(J=2),L.morphAttributes.color!==void 0&&(J=3);let Z,H,Q,ut;if(O){let Nt=Li[O];Z=Nt.vertexShader,H=Nt.fragmentShader}else{Z=p.vertexShader,H=p.fragmentShader;let Nt=c.getVertexShaderStage(p),xe=c.getFragmentShaderStage(p);c.update(p,Nt,xe),Q=Nt.id,ut=xe.id}let ct=n.getRenderTarget(),$=n.state.buffers.depth.getReversed(),lt=E.isInstancedMesh===!0,Rt=E.isBatchedMesh===!0,wt=!!p.map,Vt=!!p.matcap,qt=!!N,it=qt&&N.isPMREMTexture===!0,K=!!p.aoMap,ft=!!p.lightMap,vt=!!p.bumpMap&&p.wireframe===!1,mt=!!p.normalMap,Bt=!!p.displacementMap,Dt=!!p.emissiveMap,ie=!!p.metalnessMap,oe=!!p.roughnessMap,ae=p.anisotropy>0,G=p.clearcoat>0,de=p.diffuseRoughness>0,jt=p.dispersion>0,Me=p.retroreflectivity>0,dt=p.iridescence>0,Te=p.sheen>0,Gt=p.transmission>0,Xt=ae&&!!p.anisotropyMap,U=G&&!!p.clearcoatMap,R=G&&!!p.clearcoatNormalMap,q=G&&!!p.clearcoatRoughnessMap,pt=de&&!!p.diffuseRoughnessMap,at=dt&&!!p.iridescenceMap,At=dt&&!!p.iridescenceThicknessMap,Ct=Te&&!!p.sheenColorMap,st=Te&&!!p.sheenRoughnessMap,rt=!!p.specularMap,gt=!!p.specularColorMap,ht=!!p.specularIntensityMap,F=Gt&&!!p.transmissionMap,nt=Gt&&!!p.thicknessMap,ot=!!p.gradientMap,yt=!!p.alphaMap,bt=p.alphaTest>0,Tt=!!p.alphaHash,$t=!!p.extensions,xt=Ri;p.toneMapped&&(ct===null||ct.isXRRenderTarget===!0)&&(xt=n.toneMapping);let pe=it?N.isCompressedCubeTexture?N.image[0].mipmaps:N.mipmaps:null,Yt={shaderID:O,shaderType:p.type,shaderName:p.name,vertexShader:Z,fragmentShader:H,defines:p.defines,customVertexShaderID:Q,customFragmentShaderID:ut,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:B,batching:Rt,batchingColor:Rt&&E._colorsTexture!==null,instancing:lt,instancingColor:lt&&E.instanceColor!==null,instancingMorph:lt&&E.morphTexture!==null,outputColorSpace:ct===null?n.outputColorSpace:ct.isXRRenderTarget===!0?ct.texture.colorSpace:Ae.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:wt,matcap:Vt,envMap:qt,envMapMode:qt&&N.mapping,envMapPMREM:it,envMapMaxLod:it?pe.length-1:null,envMapSize:it?pe[0].width:null,aoMap:K,lightMap:ft,bumpMap:vt,normalMap:mt,displacementMap:Bt,emissiveMap:Dt,normalMapObjectSpace:mt&&p.normalMapType===Q0,normalMapTangentSpace:mt&&p.normalMapType===zl,packedNormalMap:mt&&p.normalMapType===zl&&Nv(p.normalMap.format),metalnessMap:ie,roughnessMap:oe,anisotropy:ae,anisotropyMap:Xt,clearcoat:G,clearcoatMap:U,clearcoatNormalMap:R,clearcoatRoughnessMap:q,diffuseRoughness:de,diffuseRoughnessMap:pt,dispersion:jt,retroreflection:Me,iridescence:dt,iridescenceMap:at,iridescenceThicknessMap:At,sheen:Te,sheenColorMap:Ct,sheenRoughnessMap:st,specularMap:rt,specularColorMap:gt,specularIntensityMap:ht,transmission:Gt,transmissionMap:F,thicknessMap:nt,gradientMap:ot,opaque:p.transparent===!1&&p.blending===ps&&p.alphaToCoverage===!1,alphaMap:yt,alphaTest:bt,alphaHash:Tt,combine:p.combine,mapUv:wt&&g(p.map.channel),aoMapUv:K&&g(p.aoMap.channel),lightMapUv:ft&&g(p.lightMap.channel),bumpMapUv:vt&&g(p.bumpMap.channel),normalMapUv:mt&&g(p.normalMap.channel),displacementMapUv:Bt&&g(p.displacementMap.channel),emissiveMapUv:Dt&&g(p.emissiveMap.channel),metalnessMapUv:ie&&g(p.metalnessMap.channel),roughnessMapUv:oe&&g(p.roughnessMap.channel),anisotropyMapUv:Xt&&g(p.anisotropyMap.channel),clearcoatMapUv:U&&g(p.clearcoatMap.channel),clearcoatNormalMapUv:R&&g(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&g(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:pt&&g(p.diffuseRoughnessMap.channel),iridescenceMapUv:at&&g(p.iridescenceMap.channel),iridescenceThicknessMapUv:At&&g(p.iridescenceThicknessMap.channel),sheenColorMapUv:Ct&&g(p.sheenColorMap.channel),sheenRoughnessMapUv:st&&g(p.sheenRoughnessMap.channel),specularMapUv:rt&&g(p.specularMap.channel),specularColorMapUv:gt&&g(p.specularColorMap.channel),specularIntensityMapUv:ht&&g(p.specularIntensityMap.channel),transmissionMapUv:F&&g(p.transmissionMap.channel),thicknessMapUv:nt&&g(p.thicknessMap.channel),alphaMapUv:yt&&g(p.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(mt||ae),vertexNormals:!!L.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:E.isPoints===!0&&!!L.attributes.uv&&(wt||yt),fog:!!I,useFog:p.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||L.attributes.normal===void 0&&mt===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:$,skinning:E.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:X,morphTextureStride:J,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:C.filter(Nt=>Nt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:n.shadowMap.enabled&&T.length>0,shadowMapType:n.shadowMap.type,toneMapping:xt,decodeVideoTexture:wt&&p.map.isVideoTexture===!0&&Ae.getTransfer(p.map.colorSpace)===Re,decodeVideoTextureEmissive:Dt&&p.emissiveMap.isVideoTexture===!0&&Ae.getTransfer(p.emissiveMap.colorSpace)===Re,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===cn,flipSided:p.side===In,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:$t&&p.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($t&&p.extensions.multiDraw===!0||Rt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return Yt.vertexUv1s=a.has(1),Yt.vertexUv2s=a.has(2),Yt.vertexUv3s=a.has(3),a.clear(),Yt}function M(p){let w=[];if(p.shaderID?w.push(p.shaderID):(w.push(p.customVertexShaderID),w.push(p.customFragmentShaderID)),p.defines!==void 0)for(let T in p.defines)w.push(T),w.push(p.defines[T]);return p.isRawShaderMaterial===!1&&(h(w,p),m(w,p)),w.push(p.customProgramCacheKey),w.join()}function h(p,w){p.push(w.precision),p.push(w.outputColorSpace),p.push(w.envMapMode),p.push(w.envMapPMREM),p.push(w.envMapMaxLod),p.push(w.envMapSize),p.push(w.mapUv),p.push(w.alphaMapUv),p.push(w.lightMapUv),p.push(w.aoMapUv),p.push(w.bumpMapUv),p.push(w.normalMapUv),p.push(w.displacementMapUv),p.push(w.emissiveMapUv),p.push(w.metalnessMapUv),p.push(w.roughnessMapUv),p.push(w.anisotropyMapUv),p.push(w.clearcoatMapUv),p.push(w.clearcoatNormalMapUv),p.push(w.clearcoatRoughnessMapUv),p.push(w.diffuseRoughnessMapUv),p.push(w.iridescenceMapUv),p.push(w.iridescenceThicknessMapUv),p.push(w.sheenColorMapUv),p.push(w.sheenRoughnessMapUv),p.push(w.specularMapUv),p.push(w.specularColorMapUv),p.push(w.specularIntensityMapUv),p.push(w.transmissionMapUv),p.push(w.thicknessMapUv),p.push(w.combine),p.push(w.fogExp2),p.push(w.sizeAttenuation),p.push(w.morphTargetsCount),p.push(w.numSunLights),p.push(w.numDirLights),p.push(w.numPointLights),p.push(w.numSpotLights),p.push(w.numSpotLightMaps),p.push(w.numHemiLights),p.push(w.numRectAreaLights),p.push(w.numSunLightShadows),p.push(w.numDirLightShadows),p.push(w.numPointLightShadows),p.push(w.numSpotLightShadows),p.push(w.numSpotLightShadowsWithMaps),p.push(w.numLightProbeGrids),p.push(w.shadowMapType),p.push(w.toneMapping),p.push(w.numClippingPlanes),p.push(w.numClipIntersection),p.push(w.depthPacking)}function m(p,w){o.disableAll(),w.instancing&&o.enable(0),w.instancingColor&&o.enable(1),w.instancingMorph&&o.enable(2),w.matcap&&o.enable(3),w.envMap&&o.enable(4),w.normalMapObjectSpace&&o.enable(5),w.normalMapTangentSpace&&o.enable(6),w.clearcoat&&o.enable(7),w.iridescence&&o.enable(8),w.alphaTest&&o.enable(9),w.vertexColors&&o.enable(10),w.vertexAlphas&&o.enable(11),w.vertexUv1s&&o.enable(12),w.vertexUv2s&&o.enable(13),w.vertexUv3s&&o.enable(14),w.vertexTangents&&o.enable(15),w.anisotropy&&o.enable(16),w.alphaHash&&o.enable(17),w.batching&&o.enable(18),w.dispersion&&o.enable(19),w.retroreflection&&o.enable(24),w.diffuseRoughness&&o.enable(25),w.batchingColor&&o.enable(20),w.gradientMap&&o.enable(21),w.packedNormalMap&&o.enable(22),w.vertexNormals&&o.enable(23),p.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),w.numLightProbeGrids>0&&o.enable(22),w.hasPositionAttribute&&o.enable(23),p.push(o.mask)}function y(p){let w=d[p.type],T;if(w){let A=Li[w];T=Gl.clone(A.uniforms)}else T=p.uniforms;return T}function v(p,w){let T=f.get(w);return T!==void 0?++T.usedTimes:(T=new Lv(n,w,p,s),l.push(T),f.set(w,T)),T}function _(p){if(--p.usedTimes===0){let w=l.indexOf(p);l[w]=l[l.length-1],l.pop(),f.delete(p.cacheKey),p.destroy()}}function S(p){c.remove(p)}function b(){c.dispose()}return{getParameters:x,getProgramCacheKey:M,getUniforms:y,acquireProgram:v,releaseProgram:_,releaseShaderCache:S,programs:l,dispose:b}}function Fv(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let c=n.get(o);return c===void 0&&(c={},n.set(o,c)),c}function i(o){n.delete(o)}function s(o,c,a){n.get(o)[c]=a}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Ov(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Up(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Fp(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(d){let g=0;return d.isInstancedMesh&&(g+=2),d.isSkinnedMesh&&(g+=1),g}function c(d,g,x,M,h,m){let y=n[t];return y===void 0?(y={id:d.id,object:d,geometry:g,material:x,materialVariant:o(d),groupOrder:M,renderOrder:d.renderOrder,z:h,group:m},n[t]=y):(y.id=d.id,y.object=d,y.geometry=g,y.material=x,y.materialVariant=o(d),y.groupOrder=M,y.renderOrder=d.renderOrder,y.z=h,y.group=m),t++,y}function a(d,g,x,M,h,m,y){y.reversedDepth===!0&&(h=-h);let v=c(d,g,x,M,h,m);x.transmission>0?i.push(v):x.transparent===!0?s.push(v):e.push(v)}function l(d,g,x,M,h,m){let y=c(d,g,x,M,h,m);x.transmission>0?i.unshift(y):x.transparent===!0?s.unshift(y):e.unshift(y)}function f(d,g){e.length>1&&e.sort(d||Ov),i.length>1&&i.sort(g||Up),s.length>1&&s.sort(g||Up)}function u(){for(let d=t,g=n.length;d<g;d++){let x=n[d];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:u,sort:f}}function Bv(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new Fp,n.set(i,[o])):s>=r.length?(o=new Fp,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function zv(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new k,color:new St};break;case"SpotLight":e={position:new k,direction:new k,color:new St,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new St,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new St,groundColor:new St};break;case"RectAreaLight":e={color:new St,position:new k,halfWidth:new k,halfHeight:new k};break}return n[t.id]=e,e}}}function kv(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Gv=0;function Vv(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Hv(n){let t=new zv,e=kv(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new k,r=new me,o=new me;function c(l){let f=0,u=0,d=0,g=0,x=0,M=0,h=0,m=0,y=0,v=0,_=0,S=0,b=0,p=0,w=0,T=0;l.sort(Vv);for(let E=0,C=l.length;E<C;E++){let I=l[E],L=I.color,P=I.intensity,z=I.distance,N=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===xs?N=I.shadow.map.texture:N=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)f+=L.r*P,u+=L.g*P,d+=L.b*P;else if(I.isSunLight){let O=t.get(I);if(O.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let B=I.shadow,V=e.get(I);V.shadowIntensity=B.intensity,V.shadowBias=B.bias,V.shadowNormalBias=B.normalBias,V.shadowRadius=B.radius,V.shadowMapSize.copy(B.mapSize).multiply(B.getFrameExtents()),i.sunShadow[x]=V,i.sunShadowMap[x]=N;let X=B.getViewportCount();for(let J=0;J<X;J++)i.sunShadowMatrix[M+J]=B.getMatrix(J),i.sunShadowCascade[M+J]=B._cascadeData[J];M+=X,x++}i.sun[g]=O,g++}else if(I.isDirectionalLight){let O=t.get(I);if(O.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let B=I.shadow,V=e.get(I);V.shadowIntensity=B.intensity,V.shadowBias=B.bias,V.shadowNormalBias=B.normalBias,V.shadowRadius=B.radius,V.shadowMapSize=B.mapSize,i.directionalShadow[h]=V,i.directionalShadowMap[h]=N,i.directionalShadowMatrix[h]=I.shadow.matrix,S++}i.directional[h]=O,h++}else if(I.isSpotLight){let O=t.get(I);O.position.setFromMatrixPosition(I.matrixWorld),O.color.copy(L).multiplyScalar(P),O.distance=z,O.coneCos=Math.cos(I.angle),O.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),O.decay=I.decay,i.spot[y]=O;let B=I.shadow;if(I.map&&(i.spotLightMap[w]=I.map,w++,B.updateMatrices(I),I.castShadow&&T++),i.spotLightMatrix[y]=B.matrix,I.castShadow){let V=e.get(I);V.shadowIntensity=B.intensity,V.shadowBias=B.bias,V.shadowNormalBias=B.normalBias,V.shadowRadius=B.radius,V.shadowMapSize=B.mapSize,i.spotShadow[y]=V,i.spotShadowMap[y]=N,p++}y++}else if(I.isRectAreaLight){let O=t.get(I);O.color.copy(L).multiplyScalar(P),O.halfWidth.set(I.width*.5,0,0),O.halfHeight.set(0,I.height*.5,0),i.rectArea[v]=O,v++}else if(I.isPointLight){let O=t.get(I);if(O.color.copy(I.color).multiplyScalar(I.intensity),O.distance=I.distance,O.decay=I.decay,I.castShadow){let B=I.shadow,V=e.get(I);V.shadowIntensity=B.intensity,V.shadowBias=B.bias,V.shadowNormalBias=B.normalBias,V.shadowRadius=B.radius,V.shadowMapSize=B.mapSize,V.shadowCameraNear=B.camera.near,V.shadowCameraFar=B.camera.far,i.pointShadow[m]=V,i.pointShadowMap[m]=N,i.pointShadowMatrix[m]=I.shadow.matrix,b++}i.point[m]=O,m++}else if(I.isHemisphereLight){let O=t.get(I);O.skyColor.copy(I.color).multiplyScalar(P),O.groundColor.copy(I.groundColor).multiplyScalar(P),i.hemi[_]=O,_++}}v>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ft.LTC_FLOAT_1,i.rectAreaLTC2=Ft.LTC_FLOAT_2):(i.rectAreaLTC1=Ft.LTC_HALF_1,i.rectAreaLTC2=Ft.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=u,i.ambient[2]=d;let A=i.hash;(A.sunLength!==g||A.directionalLength!==h||A.pointLength!==m||A.spotLength!==y||A.rectAreaLength!==v||A.hemiLength!==_||A.numSunShadows!==x||A.numDirectionalShadows!==S||A.numPointShadows!==b||A.numSpotShadows!==p||A.numSpotMaps!==w)&&(i.sun.length=g,i.directional.length=h,i.spot.length=y,i.rectArea.length=v,i.point.length=m,i.hemi.length=_,i.sunShadow.length=x,i.sunShadowMap.length=x,i.sunShadowMatrix.length=M,i.sunShadowCascade.length=M,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.directionalShadowMatrix.length=S,i.pointShadow.length=b,i.pointShadowMap.length=b,i.pointShadowMatrix.length=b,i.spotShadow.length=p,i.spotShadowMap.length=p,i.spotLightMatrix.length=p+w-T,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=T,A.sunLength=g,A.directionalLength=h,A.pointLength=m,A.spotLength=y,A.rectAreaLength=v,A.hemiLength=_,A.numSunShadows=x,A.numDirectionalShadows=S,A.numPointShadows=b,A.numSpotShadows=p,A.numSpotMaps=w,i.version=Gv++)}function a(l,f){let u=0,d=0,g=0,x=0,M=0,h=0,m=f.matrixWorldInverse;for(let y=0,v=l.length;y<v;y++){let _=l[y];if(_.isSunLight){let S=i.sun[u];S.direction.setFromMatrixPosition(_.matrixWorld),S.direction.transformDirection(m),u++}else if(_.isDirectionalLight){let S=i.directional[d];S.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),d++}else if(_.isSpotLight){let S=i.spot[x];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),x++}else if(_.isRectAreaLight){let S=i.rectArea[M];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(m),o.identity(),r.copy(_.matrixWorld),r.premultiply(m),o.extractRotation(r),S.halfWidth.set(_.width*.5,0,0),S.halfHeight.set(0,_.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),M++}else if(_.isPointLight){let S=i.point[g];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(m),g++}else if(_.isHemisphereLight){let S=i.hemi[h];S.direction.setFromMatrixPosition(_.matrixWorld),S.direction.transformDirection(m),h++}}}return{setup:c,setupView:a,state:i}}function Op(n){let t=new Hv(n),e=[],i=[],s=[];function r(u){f.camera=u,e.length=0,i.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):e.push(u)}function c(u){i.push(u)}function a(){t.setup(e),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function l(u){t.setupView(e,u)}let f={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:a,setupLightsView:l,pushLight:o,pushShadow:c}}function Wv(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),c;return o===void 0?(c=new Op(n),t.set(s,[c])):r>=o.length?(c=new Op(n),o.push(c)):c=o[r],c}function i(){t=new WeakMap}return{get:e,dispose:i}}var Xv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,qv=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Yv=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],Zv=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],Bp=new me,Ma=new k,iu=new k;function Jv(n,t,e){let i=new $n,s=new _t,r=new _t,o=new Ie,c=new Hc,a=new Wc,l={},f=e.maxTextureSize,u={[Ci]:In,[In]:Ci,[cn]:cn},d=new _n({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _t},radius:{value:4}},vertexShader:Xv,fragmentShader:qv}),g=d.clone();g.defines.HORIZONTAL_PASS=1;let x=new Pe;x.setAttribute("position",new Je(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new Ge(x,d),h=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ks;let m=this.type;this.render=function(b,p,w){if(h.enabled===!1||h.autoUpdate===!1&&h.needsUpdate===!1||b.length===0)return;this.type===I0&&(ce("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ks);let T=n.getRenderTarget(),A=n.getActiveCubeFace(),E=n.getActiveMipmapLevel(),C=n.state;C.setBlending(Gs),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let I=m!==this.type;I&&p.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(P=>P.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,P=b.length;L<P;L++){let z=b[L],N=z.shadow;if(N===void 0){ce("WebGLShadowMap:",z,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);let O=N.getFrameExtents();s.multiply(O),r.copy(N.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/O.x),s.x=r.x*O.x,N.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/O.y),s.y=r.y*O.y,N.mapSize.y=r.y));let B=n.state.buffers.depth.getReversed();if(N.camera._reversedDepth=B,N.map===null||I===!0){if(N.map!==null&&(N.map.depthTexture!==null&&(N.map.depthTexture.dispose(),N.map.depthTexture=null),N.map.dispose()),this.type===Yr){if(z.isPointLight){ce("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}N.map=new Rn(s.x,s.y,{format:xs,type:Vn,minFilter:Qe,magFilter:Qe,generateMipmaps:!1}),N.map.texture.name=z.name+".shadowMap",N.map.depthTexture=new Xi(s.x,s.y,Nn),N.map.depthTexture.name=z.name+".shadowMapDepth",N.map.depthTexture.format=Ai,N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=ke,N.map.depthTexture.magFilter=ke}else z.isPointLight?(N.map=new Sa(s.x),N.map.depthTexture=new Vo(s.x,pi)):(N.map=new Rn(s.x,s.y),N.map.depthTexture=new Xi(s.x,s.y,pi)),N.map.depthTexture.name=z.name+".shadowMap",N.map.depthTexture.format=Ai,this.type===ks?(N.map.depthTexture.compareFunction=B?Wh:Hh,N.map.depthTexture.minFilter=Qe,N.map.depthTexture.magFilter=Qe):(N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=ke,N.map.depthTexture.magFilter=ke);N.camera.updateProjectionMatrix()}N.map.isWebGLCubeRenderTarget!==!0&&(N.map.width!==s.x||N.map.height!==s.y)&&N.map.setSize(s.x,s.y);let V=N.map.isWebGLCubeRenderTarget?6:N.getViewportCount();z.isPointLight!==!0&&N.updateMatrices(z,w);let X=(N.camera.layers.mask&4294967294)!==0?N.camera.layers:w.layers;for(let J=0;J<V;J++){let Z=N.getCamera(J);if(z.isPointLight){let H=N.camera,Q=N.matrix,ut=z.distance||H.far;ut!==H.far&&(H.far=ut,H.updateProjectionMatrix()),Ma.setFromMatrixPosition(z.matrixWorld),H.position.copy(Ma),iu.copy(H.position),iu.add(Yv[J]),H.up.copy(Zv[J]),H.lookAt(iu),H.updateMatrixWorld(),Q.makeTranslation(-Ma.x,-Ma.y,-Ma.z),Bp.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),N._frustum.setFromProjectionMatrix(Bp,H.coordinateSystem,H.reversedDepth)}if(N.map.isWebGLCubeRenderTarget)n.setRenderTarget(N.map,J),n.clear();else{J===0&&(n.setRenderTarget(N.map),n.clear());let H=N.getViewport(J);o.set(r.x*H.x,r.y*H.y,r.x*H.z,r.y*H.w),C.viewport(o)}i=N.getFrustum(J),_(p,w,Z,z,X,this.type)}N.isPointLightShadow!==!0&&this.type===Yr&&y(N,w),N.needsUpdate=!1}m=this.type,h.needsUpdate=!1,n.setRenderTarget(T,A,E)};function y(b,p){let w=t.update(M);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,g.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,g.needsUpdate=!0),b.mapPass===null?b.mapPass=new Rn(s.x,s.y,{format:xs,type:Vn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),d.uniforms.shadow_pass.value=b.map.depthTexture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,n.setRenderTarget(b.mapPass),n.clear(),n.renderBufferDirect(p,null,w,d,M,null),g.uniforms.shadow_pass.value=b.mapPass.texture,g.uniforms.resolution.value.set(b.map.width,b.map.height),g.uniforms.radius.value=b.radius,n.setRenderTarget(b.map),n.clear(),n.renderBufferDirect(p,null,w,g,M,null)}function v(b,p,w,T){let A=null,E=w.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(E!==void 0)A=E;else if(A=w.isPointLight===!0?a:c,n.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let C=A.uuid,I=p.uuid,L=l[C];L===void 0&&(L={},l[C]=L);let P=L[I];P===void 0&&(P=A.clone(),L[I]=P,p.addEventListener("dispose",S)),A=P}if(A.visible=p.visible,A.wireframe=p.wireframe,T===Yr?A.side=p.shadowSide!==null?p.shadowSide:p.side:A.side=p.shadowSide!==null?p.shadowSide:u[p.side],A.alphaMap=p.alphaMap,A.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,A.map=p.map,A.clipShadows=p.clipShadows,A.clippingPlanes=p.clippingPlanes,A.clipIntersection=p.clipIntersection,A.displacementMap=p.displacementMap,A.displacementScale=p.displacementScale,A.displacementBias=p.displacementBias,A.wireframeLinewidth=p.wireframeLinewidth,A.linewidth=p.linewidth,w.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let C=n.properties.get(A);C.light=w}return A}function _(b,p,w,T,A,E){if(b.visible===!1)return;if(b.layers.test(A)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&E===Yr)&&(!b.frustumCulled||b.intersectsFrustum(i))){b.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,b.matrixWorld);let L=t.update(b),P=b.material;if(Array.isArray(P)){let z=L.groups;for(let N=0,O=z.length;N<O;N++){let B=z[N],V=P[B.materialIndex];if(V&&V.visible){let X=v(b,V,T,E);b.onBeforeShadow(n,b,p,w,L,X,B),n.renderBufferDirect(w,null,L,X,b,B),b.onAfterShadow(n,b,p,w,L,X,B)}}}else if(P.visible){let z=v(b,P,T,E);b.onBeforeShadow(n,b,p,w,L,z,null),n.renderBufferDirect(w,null,L,z,b,null),b.onAfterShadow(n,b,p,w,L,z,null)}}let I=b.children;for(let L=0,P=I.length;L<P;L++)_(I[L],p,w,T,A,E)}function S(b){b.target.removeEventListener("dispose",S);for(let w in l){let T=l[w],A=b.target.uuid;A in T&&(T[A].dispose(),delete T[A])}}}function jv(n,t){function e(){let F=!1,nt=new Ie,ot=null,yt=new Ie(0,0,0,0);return{setMask:function(bt){ot!==bt&&!F&&(n.colorMask(bt,bt,bt,bt),ot=bt)},setLocked:function(bt){F=bt},setClear:function(bt,Tt,$t,xt,pe){pe===!0&&(bt*=xt,Tt*=xt,$t*=xt),nt.set(bt,Tt,$t,xt),yt.equals(nt)===!1&&(n.clearColor(bt,Tt,$t,xt),yt.copy(nt))},reset:function(){F=!1,ot=null,yt.set(-1,0,0,0)}}}function i(){let F=!1,nt=!1,ot=null,yt=null,bt=null;return{setReversed:function(Tt){if(nt!==Tt){let $t=t.get("EXT_clip_control");Tt?$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.ZERO_TO_ONE_EXT):$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.NEGATIVE_ONE_TO_ONE_EXT),nt=Tt;let xt=bt;bt=null,this.setClear(xt)}},getReversed:function(){return nt},setTest:function(Tt){Tt?$(n.DEPTH_TEST):lt(n.DEPTH_TEST)},setMask:function(Tt){ot!==Tt&&!F&&(n.depthMask(Tt),ot=Tt)},setFunc:function(Tt){if(nt&&(Tt=lp[Tt]),yt!==Tt){switch(Tt){case wc:n.depthFunc(n.NEVER);break;case Ac:n.depthFunc(n.ALWAYS);break;case Tc:n.depthFunc(n.LESS);break;case Sr:n.depthFunc(n.LEQUAL);break;case Ec:n.depthFunc(n.EQUAL);break;case Cc:n.depthFunc(n.GEQUAL);break;case Rc:n.depthFunc(n.GREATER);break;case Ic:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}yt=Tt}},setLocked:function(Tt){F=Tt},setClear:function(Tt){bt!==Tt&&(bt=Tt,nt&&(Tt=1-Tt),n.clearDepth(Tt))},reset:function(){F=!1,ot=null,yt=null,bt=null,nt=!1}}}function s(){let F=!1,nt=null,ot=null,yt=null,bt=null,Tt=null,$t=null,xt=null,pe=null;return{setTest:function(Yt){F||(Yt?$(n.STENCIL_TEST):lt(n.STENCIL_TEST))},setMask:function(Yt){nt!==Yt&&!F&&(n.stencilMask(Yt),nt=Yt)},setFunc:function(Yt,Nt,xe){(ot!==Yt||yt!==Nt||bt!==xe)&&(n.stencilFunc(Yt,Nt,xe),ot=Yt,yt=Nt,bt=xe)},setOp:function(Yt,Nt,xe){(Tt!==Yt||$t!==Nt||xt!==xe)&&(n.stencilOp(Yt,Nt,xe),Tt=Yt,$t=Nt,xt=xe)},setLocked:function(Yt){F=Yt},setClear:function(Yt){pe!==Yt&&(n.clearStencil(Yt),pe=Yt)},reset:function(){F=!1,nt=null,ot=null,yt=null,bt=null,Tt=null,$t=null,xt=null,pe=null}}}let r=new e,o=new i,c=new s,a={},l=new WeakMap,f={},u={},d={},g=new WeakMap,x=[],M=null,h=!1,m=null,y=null,v=null,_=null,S=null,b=null,p=null,w=new St(0,0,0),T=0,A=!1,E=null,C=null,I=null,L=null,P=null,z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,O=0,B=n.getParameter(n.VERSION);B.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(B)[1]),N=O>=1):B.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),N=O>=2);let V=null,X={},J=n.getParameter(n.SCISSOR_BOX),Z=n.getParameter(n.VIEWPORT),H=new Ie().fromArray(J),Q=new Ie().fromArray(Z);function ut(F,nt,ot,yt){let bt=new Uint8Array(4),Tt=n.createTexture();n.bindTexture(F,Tt),n.texParameteri(F,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(F,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let $t=0;$t<ot;$t++)F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY?n.texImage3D(nt,0,n.RGBA,1,1,yt,0,n.RGBA,n.UNSIGNED_BYTE,bt):n.texImage2D(nt+$t,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,bt);return Tt}let ct={};ct[n.TEXTURE_2D]=ut(n.TEXTURE_2D,n.TEXTURE_2D,1),ct[n.TEXTURE_CUBE_MAP]=ut(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ct[n.TEXTURE_2D_ARRAY]=ut(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ct[n.TEXTURE_3D]=ut(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),c.setClear(0),$(n.DEPTH_TEST),o.setFunc(Sr),mt(!1),Bt(bh),$(n.CULL_FACE),ft(Gs);function $(F){f[F]!==!0&&(n.enable(F),f[F]=!0)}function lt(F){f[F]!==!1&&(n.disable(F),f[F]=!1)}function Rt(F,nt){return F===n.FRAMEBUFFER?d[n.DRAW_FRAMEBUFFER]===nt&&d[n.READ_FRAMEBUFFER]===nt?!1:(n.bindFramebuffer(n.FRAMEBUFFER,nt),d[n.DRAW_FRAMEBUFFER]=nt,d[n.READ_FRAMEBUFFER]=nt,!0):d[F]===nt?!1:(n.bindFramebuffer(F,nt),d[F]=nt,!0)}function wt(F){return F===n.FRAMEBUFFER&&(F=n.DRAW_FRAMEBUFFER),d[F]||null}function Vt(F,nt){let ot=x,yt=!1;if(F){ot=g.get(nt),ot===void 0&&(ot=[],g.set(nt,ot));let bt=F.textures;if(ot.length!==bt.length||ot[0]!==n.COLOR_ATTACHMENT0){for(let Tt=0,$t=bt.length;Tt<$t;Tt++)ot[Tt]=n.COLOR_ATTACHMENT0+Tt;ot.length=bt.length,yt=!0}}else ot[0]!==n.BACK&&(ot[0]=n.BACK,yt=!0);yt&&n.drawBuffers(ot)}function qt(F){return M!==F?(n.useProgram(F),M=F,!0):!1}let it={[Vs]:n.FUNC_ADD,[L0]:n.FUNC_SUBTRACT,[D0]:n.FUNC_REVERSE_SUBTRACT};it[N0]=n.MIN,it[U0]=n.MAX;let K={[F0]:n.ZERO,[O0]:n.ONE,[B0]:n.SRC_COLOR,[Ah]:n.SRC_ALPHA,[W0]:n.SRC_ALPHA_SATURATE,[V0]:n.DST_COLOR,[k0]:n.DST_ALPHA,[z0]:n.ONE_MINUS_SRC_COLOR,[Th]:n.ONE_MINUS_SRC_ALPHA,[H0]:n.ONE_MINUS_DST_COLOR,[G0]:n.ONE_MINUS_DST_ALPHA,[X0]:n.CONSTANT_COLOR,[q0]:n.ONE_MINUS_CONSTANT_COLOR,[Y0]:n.CONSTANT_ALPHA,[Z0]:n.ONE_MINUS_CONSTANT_ALPHA};function ft(F,nt,ot,yt,bt,Tt,$t,xt,pe,Yt){if(F===Gs){h===!0&&(lt(n.BLEND),h=!1);return}if(h===!1&&($(n.BLEND),h=!0),F!==P0){if(F!==m||Yt!==A){if((y!==Vs||S!==Vs)&&(n.blendEquation(n.FUNC_ADD),y=Vs,S=Vs),Yt)switch(F){case ps:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ms:n.blendFunc(n.ONE,n.ONE);break;case Sh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case wh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:se("WebGLState: Invalid blending: ",F);break}else switch(F){case ps:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ms:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Sh:se("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case wh:se("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:se("WebGLState: Invalid blending: ",F);break}v=null,_=null,b=null,p=null,w.set(0,0,0),T=0,m=F,A=Yt}return}bt=bt||nt,Tt=Tt||ot,$t=$t||yt,(nt!==y||bt!==S)&&(n.blendEquationSeparate(it[nt],it[bt]),y=nt,S=bt),(ot!==v||yt!==_||Tt!==b||$t!==p)&&(n.blendFuncSeparate(K[ot],K[yt],K[Tt],K[$t]),v=ot,_=yt,b=Tt,p=$t),(xt.equals(w)===!1||pe!==T)&&(n.blendColor(xt.r,xt.g,xt.b,pe),w.copy(xt),T=pe),m=F,A=!1}function vt(F,nt){F.side===cn?lt(n.CULL_FACE):$(n.CULL_FACE);let ot=F.side===In;nt&&(ot=!ot),mt(ot),F.blending===ps&&F.transparent===!1?ft(Gs):ft(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);let yt=F.stencilWrite;c.setTest(yt),yt&&(c.setMask(F.stencilWriteMask),c.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),c.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),ie(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?$(n.SAMPLE_ALPHA_TO_COVERAGE):lt(n.SAMPLE_ALPHA_TO_COVERAGE)}function mt(F){E!==F&&(F?n.frontFace(n.CW):n.frontFace(n.CCW),E=F)}function Bt(F){F!==C0?($(n.CULL_FACE),F!==C&&(F===bh?n.cullFace(n.BACK):F===R0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):lt(n.CULL_FACE),C=F}function Dt(F){F!==I&&(N&&n.lineWidth(F),I=F)}function ie(F,nt,ot){F?($(n.POLYGON_OFFSET_FILL),(L!==nt||P!==ot)&&(L=nt,P=ot,o.getReversed()&&(nt=-nt,ot=-ot),n.polygonOffset(nt,ot))):lt(n.POLYGON_OFFSET_FILL)}function oe(F){F?$(n.SCISSOR_TEST):lt(n.SCISSOR_TEST)}function ae(F){F===void 0&&(F=n.TEXTURE0+z-1),V!==F&&(n.activeTexture(F),V=F)}function G(F,nt,ot){ot===void 0&&(V===null?ot=n.TEXTURE0+z-1:ot=V);let yt=X[ot];yt===void 0&&(yt={type:void 0,texture:void 0},X[ot]=yt),(yt.type!==F||yt.texture!==nt)&&(V!==ot&&(n.activeTexture(ot),V=ot),n.bindTexture(F,nt||ct[F]),yt.type=F,yt.texture=nt)}function de(){let F=X[V];F!==void 0&&F.type!==void 0&&(n.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function jt(){try{n.compressedTexImage2D(...arguments)}catch(F){se("WebGLState:",F)}}function Me(){try{n.compressedTexImage3D(...arguments)}catch(F){se("WebGLState:",F)}}function dt(){try{n.texSubImage2D(...arguments)}catch(F){se("WebGLState:",F)}}function Te(){try{n.texSubImage3D(...arguments)}catch(F){se("WebGLState:",F)}}function Gt(){try{n.compressedTexSubImage2D(...arguments)}catch(F){se("WebGLState:",F)}}function Xt(){try{n.compressedTexSubImage3D(...arguments)}catch(F){se("WebGLState:",F)}}function U(){try{n.texStorage2D(...arguments)}catch(F){se("WebGLState:",F)}}function R(){try{n.texStorage3D(...arguments)}catch(F){se("WebGLState:",F)}}function q(){try{n.texImage2D(...arguments)}catch(F){se("WebGLState:",F)}}function pt(){try{n.texImage3D(...arguments)}catch(F){se("WebGLState:",F)}}function at(F){return u[F]!==void 0?u[F]:n.getParameter(F)}function At(F,nt){u[F]!==nt&&(n.pixelStorei(F,nt),u[F]=nt)}function Ct(F){H.equals(F)===!1&&(n.scissor(F.x,F.y,F.z,F.w),H.copy(F))}function st(F){Q.equals(F)===!1&&(n.viewport(F.x,F.y,F.z,F.w),Q.copy(F))}function rt(F,nt){let ot=l.get(nt);ot===void 0&&(ot=new WeakMap,l.set(nt,ot));let yt=ot.get(F);yt===void 0&&(yt=n.getUniformBlockIndex(nt,F.name),n.uniformBlockBinding(nt,yt,yt),ot.set(F,yt))}function gt(F,nt,ot){let bt=l.get(nt).get(F);a[bt]!==ot&&(n.bindBufferBase(n.UNIFORM_BUFFER,bt,ot),a[bt]=ot)}function ht(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),f={},u={},V=null,X={},d={},a={},g=new WeakMap,x=[],M=null,h=!1,m=null,y=null,v=null,_=null,S=null,b=null,p=null,w=new St(0,0,0),T=0,A=!1,E=null,C=null,I=null,L=null,P=null,H.set(0,0,n.canvas.width,n.canvas.height),Q.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),c.reset()}return{buffers:{color:r,depth:o,stencil:c},enable:$,disable:lt,bindFramebuffer:Rt,getBoundFramebuffer:wt,drawBuffers:Vt,useProgram:qt,setBlending:ft,setMaterial:vt,setFlipSided:mt,setCullFace:Bt,setLineWidth:Dt,setPolygonOffset:ie,setScissorTest:oe,activeTexture:ae,bindTexture:G,unbindTexture:de,compressedTexImage2D:jt,compressedTexImage3D:Me,texImage2D:q,texImage3D:pt,pixelStorei:At,getParameter:at,updateUBOMapping:rt,uniformBlockBinding:gt,texStorage2D:U,texStorage3D:R,texSubImage2D:dt,texSubImage3D:Te,compressedTexSubImage2D:Gt,compressedTexSubImage3D:Xt,scissor:Ct,viewport:st,reset:ht}}function Kv(n,t,e,i,s,r,o){let c=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,a=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new _t,f=new WeakMap,u=new Set,d,g=new WeakMap,x=new Set,M=new FinalizationRegistry(U=>x.delete(U)),h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(U,R){return h?new OffscreenCanvas(U,R):Uo("canvas")}function y(U,R,q){let pt=1,at=Xt(U);if((at.width>q||at.height>q)&&(pt=q/Math.max(at.width,at.height)),pt<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){let At=Math.floor(pt*at.width),Ct=Math.floor(pt*at.height);d===void 0&&(d=m(At,Ct));let st=R?m(At,Ct):d;return st.width=At,st.height=Ct,st.getContext("2d").drawImage(U,0,0,At,Ct),ce("WebGLRenderer: Texture has been resized from ("+at.width+"x"+at.height+") to ("+At+"x"+Ct+")."),st}else return"data"in U&&ce("WebGLRenderer: Image in DataTexture is too big ("+at.width+"x"+at.height+")."),U;return U}function v(U){return U.type===Nn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:U.generateMipmaps}function _(U){n.generateMipmap(U)}function S(U){return U.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?n.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(U,R,q,pt,at,At=!1){if(U!==null){if(n[U]!==void 0)return n[U];ce("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let Ct;pt&&(Ct=t.get("EXT_texture_norm16"),Ct||ce("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let st=R;if(R===n.RED&&(q===n.FLOAT&&(st=n.R32F),q===n.HALF_FLOAT&&(st=n.R16F),q===n.UNSIGNED_BYTE&&(st=n.R8),q===n.UNSIGNED_SHORT&&Ct&&(st=Ct.R16_EXT),q===n.SHORT&&Ct&&(st=Ct.R16_SNORM_EXT)),R===n.RED_INTEGER&&(q===n.UNSIGNED_BYTE&&(st=n.R8UI),q===n.UNSIGNED_SHORT&&(st=n.R16UI),q===n.UNSIGNED_INT&&(st=n.R32UI),q===n.BYTE&&(st=n.R8I),q===n.SHORT&&(st=n.R16I),q===n.INT&&(st=n.R32I)),R===n.RG&&(q===n.FLOAT&&(st=n.RG32F),q===n.HALF_FLOAT&&(st=n.RG16F),q===n.UNSIGNED_BYTE&&(st=n.RG8),q===n.UNSIGNED_SHORT&&Ct&&(st=Ct.RG16_EXT),q===n.SHORT&&Ct&&(st=Ct.RG16_SNORM_EXT)),R===n.RG_INTEGER&&(q===n.UNSIGNED_BYTE&&(st=n.RG8UI),q===n.UNSIGNED_SHORT&&(st=n.RG16UI),q===n.UNSIGNED_INT&&(st=n.RG32UI),q===n.BYTE&&(st=n.RG8I),q===n.SHORT&&(st=n.RG16I),q===n.INT&&(st=n.RG32I)),R===n.RGB_INTEGER&&(q===n.UNSIGNED_BYTE&&(st=n.RGB8UI),q===n.UNSIGNED_SHORT&&(st=n.RGB16UI),q===n.UNSIGNED_INT&&(st=n.RGB32UI),q===n.BYTE&&(st=n.RGB8I),q===n.SHORT&&(st=n.RGB16I),q===n.INT&&(st=n.RGB32I)),R===n.RGBA_INTEGER&&(q===n.UNSIGNED_BYTE&&(st=n.RGBA8UI),q===n.UNSIGNED_SHORT&&(st=n.RGBA16UI),q===n.UNSIGNED_INT&&(st=n.RGBA32UI),q===n.BYTE&&(st=n.RGBA8I),q===n.SHORT&&(st=n.RGBA16I),q===n.INT&&(st=n.RGBA32I)),R===n.RGB&&(q===n.UNSIGNED_SHORT&&Ct&&(st=Ct.RGB16_EXT),q===n.SHORT&&Ct&&(st=Ct.RGB16_SNORM_EXT),q===n.UNSIGNED_INT_5_9_9_9_REV&&(st=n.RGB9_E5),q===n.UNSIGNED_INT_10F_11F_11F_REV&&(st=n.R11F_G11F_B10F)),R===n.RGBA){let rt=At?No:Ae.getTransfer(at);q===n.FLOAT&&(st=n.RGBA32F),q===n.HALF_FLOAT&&(st=n.RGBA16F),q===n.UNSIGNED_BYTE&&(st=rt===Re?n.SRGB8_ALPHA8:n.RGBA8),q===n.UNSIGNED_SHORT&&Ct&&(st=Ct.RGBA16_EXT),q===n.SHORT&&Ct&&(st=Ct.RGBA16_SNORM_EXT),q===n.UNSIGNED_SHORT_4_4_4_4&&(st=n.RGBA4),q===n.UNSIGNED_SHORT_5_5_5_1&&(st=n.RGB5_A1)}return(st===n.R16F||st===n.R32F||st===n.RG16F||st===n.RG32F||st===n.RGBA16F||st===n.RGBA32F)&&t.get("EXT_color_buffer_float"),st}function p(U,R){let q;return U?R===null||R===pi||R===Hs?q=n.DEPTH24_STENCIL8:R===Nn?q=n.DEPTH32F_STENCIL8:R===Zr&&(q=n.DEPTH24_STENCIL8,ce("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===pi||R===Hs?q=n.DEPTH_COMPONENT24:R===Nn?q=n.DEPTH_COMPONENT32F:R===Zr&&(q=n.DEPTH_COMPONENT16),q}function w(U,R){return v(U)===!0||U.isFramebufferTexture&&U.minFilter!==ke&&U.minFilter!==Qe?Math.log2(Math.max(R.width,R.height))+1:U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?R.mipmaps.length:1}function T(U){let R=new WeakRef(U);i.get(U).__ref=R,x.add(R),M.register(U,R,R)}function A(U){let R=i.get(U).__ref;R!==void 0&&(x.delete(R),M.unregister(R))}function E(U){I(U.target)}function C(U){L(U.target)}function I(U){U.removeEventListener("dispose",E),A(U),z(U),U.isVideoTexture&&f.delete(U),U.isHTMLTexture&&u.delete(U)}function L(U){U.removeEventListener("dispose",C),A(U),O(U)}function P(){for(let U of x){let R=U.deref();R!==void 0&&(R.isRenderTarget===!0?L(R):I(R))}x.clear(),u.clear()}function z(U){let R=i.get(U);if(R.__webglInit===void 0)return;let q=U.source,pt=g.get(q);if(pt){let at=pt[R.__cacheKey];at.usedTimes--,at.usedTimes===0&&N(U),Object.keys(pt).length===0&&g.delete(q)}i.remove(U)}function N(U){let R=i.get(U);n.deleteTexture(R.__webglTexture);let q=U.source,pt=g.get(q);delete pt[R.__cacheKey],o.memory.textures--}function O(U){let R=i.get(U);R.__depthDisposeCallback&&R.__depthDisposeCallback();let q=U.depthTexture;if(q&&q.renderTarget===U&&I(q),U.isWebGLCubeRenderTarget)for(let at=0;at<6;at++){if(Array.isArray(R.__webglFramebuffer[at]))for(let At=0;At<R.__webglFramebuffer[at].length;At++)n.deleteFramebuffer(R.__webglFramebuffer[at][At]);else n.deleteFramebuffer(R.__webglFramebuffer[at]);R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer[at])}else{if(Array.isArray(R.__webglFramebuffer))for(let at=0;at<R.__webglFramebuffer.length;at++)n.deleteFramebuffer(R.__webglFramebuffer[at]);else n.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&n.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let at=0;at<R.__webglColorRenderbuffer.length;at++)R.__webglColorRenderbuffer[at]&&n.deleteRenderbuffer(R.__webglColorRenderbuffer[at]);R.__webglDepthRenderbuffer&&n.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let pt=U.textures;for(let at=0,At=pt.length;at<At;at++){let Ct=i.get(pt[at]);Ct.__webglTexture&&(n.deleteTexture(Ct.__webglTexture),o.memory.textures--),i.remove(pt[at])}i.remove(U)}let B=0;function V(){B=0}function X(){return B}function J(U){B=U}function Z(){let U=B;return U>=s.maxTextures&&ce("WebGLTextures: Trying to use "+(U+1)+" texture units while this GPU supports only "+s.maxTextures),B+=1,U}function H(U){let R=[];return R.push(U.wrapS),R.push(U.wrapT),R.push(U.wrapR||0),R.push(U.magFilter),R.push(U.minFilter),R.push(U.anisotropy),R.push(U.internalFormat),R.push(U.format),R.push(U.type),R.push(U.generateMipmaps),R.push(U.mipmapsAutoUpdate),R.push(U.premultiplyAlpha),R.push(U.flipY),R.push(U.unpackAlignment),R.push(U.colorSpace),R.join()}function Q(U,R){let q=i.get(U);if(U.isVideoTexture&&Te(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&q.__version!==U.version){let pt=U.image;if(pt===null)ce("WebGLRenderer: Texture marked for update but no image data found.");else if(pt.complete===!1)ce("WebGLRenderer: Texture marked for update but image is incomplete");else{ft(q,U,R);return}}else U.isExternalTexture&&(q.__webglTexture=U.sourceTexture?U.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,q.__webglTexture,n.TEXTURE0+R)}function ut(U,R){let q=i.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&q.__version!==U.version){ft(q,U,R);return}else U.isExternalTexture&&(q.__webglTexture=U.sourceTexture?U.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,q.__webglTexture,n.TEXTURE0+R)}function ct(U,R){let q=i.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&q.__version!==U.version){ft(q,U,R);return}e.bindTexture(n.TEXTURE_3D,q.__webglTexture,n.TEXTURE0+R)}function $(U,R){let q=i.get(U);if(U.version>0&&q.__version!==U.version){vt(q,U,R);return}e.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture,n.TEXTURE0+R)}let lt={[Pc]:n.REPEAT,[bi]:n.CLAMP_TO_EDGE,[Lc]:n.MIRRORED_REPEAT},Rt={[ke]:n.NEAREST,[nl]:n.NEAREST_MIPMAP_NEAREST,[Uh]:n.NEAREST_MIPMAP_LINEAR,[Qe]:n.LINEAR,[K0]:n.LINEAR_MIPMAP_NEAREST,[Zi]:n.LINEAR_MIPMAP_LINEAR},wt={[ep]:n.NEVER,[Xh]:n.ALWAYS,[np]:n.LESS,[Hh]:n.LEQUAL,[ip]:n.EQUAL,[Wh]:n.GEQUAL,[sp]:n.GREATER,[rp]:n.NOTEQUAL};function Vt(U,R){let q=R.magFilter,pt=R.minFilter;if(R.type===Nn&&R.format!==Ai&&R.format!==Ii&&t.has("OES_texture_float_linear")===!1&&((q!==ke||pt!==ke&&pt!==nl)&&Si("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),q=ke,pt=pt!==ke&&pt!==Qe&&R.mipmaps.length>0?nl:ke),n.texParameteri(U,n.TEXTURE_WRAP_S,lt[R.wrapS]),n.texParameteri(U,n.TEXTURE_WRAP_T,lt[R.wrapT]),(U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY)&&n.texParameteri(U,n.TEXTURE_WRAP_R,lt[R.wrapR]),n.texParameteri(U,n.TEXTURE_MAG_FILTER,Rt[q]),n.texParameteri(U,n.TEXTURE_MIN_FILTER,Rt[pt]),R.compareFunction&&(n.texParameteri(U,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(U,n.TEXTURE_COMPARE_FUNC,wt[R.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===ke||R.minFilter!==Uh&&R.minFilter!==Zi||R.type===Nn&&t.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||i.get(R).__currentAnisotropy){let at=t.get("EXT_texture_filter_anisotropic");n.texParameterf(U,at.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),i.get(R).__currentAnisotropy=R.anisotropy}}}function qt(U,R){let q=!1;U.__webglInit===void 0&&(U.__webglInit=!0,R.addEventListener("dispose",E),T(R));let pt=R.source,at=g.get(pt);at===void 0&&(at={},g.set(pt,at));let At=H(R);if(At!==U.__cacheKey){at[At]===void 0&&(at[At]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,q=!0),at[At].usedTimes++;let Ct=at[U.__cacheKey];Ct!==void 0&&(at[U.__cacheKey].usedTimes--,Ct.usedTimes===0&&N(R)),U.__cacheKey=At,U.__webglTexture=at[At].texture}return q}function it(U,R,q){return Math.floor(Math.floor(U/q)/R)}function K(U,R,q,pt){let At=U.updateRanges;if(At.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,R.width,R.height,q,pt,R.data);else{At.sort((ht,F)=>ht.start-F.start);let Ct=0;for(let ht=1;ht<At.length;ht++){let F=At[Ct],nt=At[ht],ot=F.start+F.count,yt=it(nt.start,R.width,4),bt=it(F.start,R.width,4);nt.start<=ot+1&&yt===bt&&it(nt.start+nt.count-1,R.width,4)===yt?F.count=Math.max(F.count,nt.start+nt.count-F.start):(++Ct,At[Ct]=nt)}At.length=Ct+1;let st=e.getParameter(n.UNPACK_ROW_LENGTH),rt=e.getParameter(n.UNPACK_SKIP_PIXELS),gt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,R.width);for(let ht=0,F=At.length;ht<F;ht++){let nt=At[ht],ot=Math.floor(nt.start/4),yt=Math.ceil(nt.count/4),bt=ot%R.width,Tt=Math.floor(ot/R.width),$t=yt,xt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,bt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Tt),e.texSubImage2D(n.TEXTURE_2D,0,bt,Tt,$t,xt,q,pt,R.data)}U.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,st),e.pixelStorei(n.UNPACK_SKIP_PIXELS,rt),e.pixelStorei(n.UNPACK_SKIP_ROWS,gt)}}function ft(U,R,q){let pt=n.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(pt=n.TEXTURE_2D_ARRAY),R.isData3DTexture&&(pt=n.TEXTURE_3D);let at=qt(U,R),At=R.source;e.bindTexture(pt,U.__webglTexture,n.TEXTURE0+q);let Ct=i.get(At);if(At.version!==Ct.__version||at===!0){if(e.activeTexture(n.TEXTURE0+q),(typeof ImageBitmap<"u"&&R.image instanceof ImageBitmap)===!1){let xt=Ae.getPrimaries(Ae.workingColorSpace),pe=R.colorSpace===Ji?null:Ae.getPrimaries(R.colorSpace),Yt=R.colorSpace===Ji||xt===pe?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Yt)}e.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment);let rt=y(R.image,!1,s.maxTextureSize);rt=Gt(R,rt);let gt=r.convert(R.format,R.colorSpace),ht=r.convert(R.type),F=b(R.internalFormat,gt,ht,R.normalized,R.colorSpace,R.isVideoTexture);Vt(pt,R);let nt,ot=R.mipmaps,yt=R.isVideoTexture!==!0,bt=Ct.__version===void 0||at===!0,Tt=At.dataReady,$t=w(R,rt);if(R.isDepthTexture)F=p(R.format===Ii,R.type),bt&&(yt?e.texStorage2D(n.TEXTURE_2D,1,F,rt.width,rt.height):e.texImage2D(n.TEXTURE_2D,0,F,rt.width,rt.height,0,gt,ht,null));else if(R.isDataTexture)if(ot.length>0){yt&&bt&&e.texStorage2D(n.TEXTURE_2D,$t,F,ot[0].width,ot[0].height);for(let xt=0,pe=ot.length;xt<pe;xt++)nt=ot[xt],yt?Tt&&e.texSubImage2D(n.TEXTURE_2D,xt,0,0,nt.width,nt.height,gt,ht,nt.data):e.texImage2D(n.TEXTURE_2D,xt,F,nt.width,nt.height,0,gt,ht,nt.data);R.generateMipmaps=!1}else yt?(bt&&e.texStorage2D(n.TEXTURE_2D,$t,F,rt.width,rt.height),Tt&&K(R,rt,gt,ht)):e.texImage2D(n.TEXTURE_2D,0,F,rt.width,rt.height,0,gt,ht,rt.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){yt&&bt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,$t,F,ot[0].width,ot[0].height,rt.depth);for(let xt=0,pe=ot.length;xt<pe;xt++)if(nt=ot[xt],R.format!==Hn)if(gt!==null)if(yt){if(Tt)if(R.layerUpdates.size>0){let Yt=eu(nt.width,nt.height,R.format,R.type);for(let Nt of R.layerUpdates){let xe=nt.data.subarray(Nt*Yt/nt.data.BYTES_PER_ELEMENT,(Nt+1)*Yt/nt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,xt,0,0,Nt,nt.width,nt.height,1,gt,xe)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,xt,0,0,0,nt.width,nt.height,rt.depth,gt,nt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,xt,F,nt.width,nt.height,rt.depth,0,nt.data,0,0);else ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else yt?Tt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,xt,0,0,0,nt.width,nt.height,rt.depth,gt,ht,nt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,xt,F,nt.width,nt.height,rt.depth,0,gt,ht,nt.data);R.layerUpdates.size>0&&R.clearLayerUpdates()}else{yt&&bt&&e.texStorage2D(n.TEXTURE_2D,$t,F,ot[0].width,ot[0].height);for(let xt=0,pe=ot.length;xt<pe;xt++)nt=ot[xt],R.format!==Hn?gt!==null?yt?Tt&&e.compressedTexSubImage2D(n.TEXTURE_2D,xt,0,0,nt.width,nt.height,gt,nt.data):e.compressedTexImage2D(n.TEXTURE_2D,xt,F,nt.width,nt.height,0,nt.data):ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):yt?Tt&&e.texSubImage2D(n.TEXTURE_2D,xt,0,0,nt.width,nt.height,gt,ht,nt.data):e.texImage2D(n.TEXTURE_2D,xt,F,nt.width,nt.height,0,gt,ht,nt.data)}else if(R.isDataArrayTexture)if(yt){if(bt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,$t,F,rt.width,rt.height,rt.depth),Tt)if(R.layerUpdates.size>0){let xt=eu(rt.width,rt.height,R.format,R.type);for(let pe of R.layerUpdates){let Yt=rt.data.subarray(pe*xt/rt.data.BYTES_PER_ELEMENT,(pe+1)*xt/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,pe,rt.width,rt.height,1,gt,ht,Yt)}R.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,gt,ht,rt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,F,rt.width,rt.height,rt.depth,0,gt,ht,rt.data);else if(R.isData3DTexture)yt?(bt&&e.texStorage3D(n.TEXTURE_3D,$t,F,rt.width,rt.height,rt.depth),Tt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,gt,ht,rt.data)):e.texImage3D(n.TEXTURE_3D,0,F,rt.width,rt.height,rt.depth,0,gt,ht,rt.data);else if(R.isFramebufferTexture){if(bt)if(yt)e.texStorage2D(n.TEXTURE_2D,$t,F,rt.width,rt.height);else{let xt=rt.width,pe=rt.height;for(let Yt=0;Yt<$t;Yt++)e.texImage2D(n.TEXTURE_2D,Yt,F,xt,pe,0,gt,ht,null),xt>>=1,pe>>=1}}else if(R.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let xt=n.canvas;if(xt.getAttribute("content")!=="drawable"&&xt.setAttribute("content","drawable"),rt.hasAttribute("drawable")||rt.setAttribute("drawable",""),rt.parentNode!==xt){xt.appendChild(rt),u.add(R),xt.onpaint=xe=>{let Ye=xe.changedElements;for(let oi of u)Ye.includes(oi.image)&&(oi.needsUpdate=!0)},xt.requestPaint();return}let pe;try{pe=xt.getElementImageDefaultSize(rt)}catch(xe){if(xe.name!=="InvalidStateError")throw xe;xt.requestPaint();return}let Yt=Math.ceil(pe.width),Nt=Math.ceil(pe.height);if(Yt===0||Nt===0)return;(bt||U.__width!==Yt||U.__height!==Nt)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Yt,Nt,0,n.RGBA,n.UNSIGNED_BYTE,null),U.__width=Yt,U.__height=Nt),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,rt,{width:Yt,height:Nt}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ot.length>0){if(yt&&bt){let xt=Xt(ot[0]);e.texStorage2D(n.TEXTURE_2D,$t,F,xt.width,xt.height)}for(let xt=0,pe=ot.length;xt<pe;xt++)nt=ot[xt],yt?Tt&&e.texSubImage2D(n.TEXTURE_2D,xt,0,0,gt,ht,nt):e.texImage2D(n.TEXTURE_2D,xt,F,gt,ht,nt);R.generateMipmaps=!1}else if(yt){if(bt){let xt=Xt(rt);e.texStorage2D(n.TEXTURE_2D,$t,F,xt.width,xt.height)}Tt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,gt,ht,rt)}else e.texImage2D(n.TEXTURE_2D,0,F,gt,ht,rt);v(R)&&R.mipmapsAutoUpdate===!0&&_(pt),Ct.__version=At.version,R.onUpdate&&R.onUpdate(R)}U.__version=R.version}function vt(U,R,q){if(R.image.length!==6)return;let pt=qt(U,R),at=R.source;e.bindTexture(n.TEXTURE_CUBE_MAP,U.__webglTexture,n.TEXTURE0+q);let At=i.get(at);if(at.version!==At.__version||pt===!0){e.activeTexture(n.TEXTURE0+q);let Ct=Ae.getPrimaries(Ae.workingColorSpace),st=R.colorSpace===Ji?null:Ae.getPrimaries(R.colorSpace),rt=R.colorSpace===Ji||Ct===st?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,rt);let gt=R.isCompressedTexture||R.image[0].isCompressedTexture,ht=R.image[0]&&R.image[0].isDataTexture,F=[];for(let Nt=0;Nt<6;Nt++)!gt&&!ht?F[Nt]=y(R.image[Nt],!0,s.maxCubemapSize):F[Nt]=ht?R.image[Nt].image:R.image[Nt],F[Nt]=Gt(R,F[Nt]);let nt=F[0],ot=r.convert(R.format,R.colorSpace),yt=r.convert(R.type),bt=b(R.internalFormat,ot,yt,R.normalized,R.colorSpace),Tt=R.isVideoTexture!==!0,$t=At.__version===void 0||pt===!0,xt=at.dataReady,pe=w(R,nt);Vt(n.TEXTURE_CUBE_MAP,R);let Yt;if(R.isDepthTexture){if(bt=p(R.format===Ii,R.type),$t)if(Tt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,bt,nt.width,nt.height);else for(let Nt=0;Nt<6;Nt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,bt,nt.width,nt.height,0,ot,yt,null)}else if(gt){Tt&&$t&&e.texStorage2D(n.TEXTURE_CUBE_MAP,pe,bt,nt.width,nt.height);for(let Nt=0;Nt<6;Nt++){Yt=F[Nt].mipmaps;for(let xe=0;xe<Yt.length;xe++){let Ye=Yt[xe];R.format!==Hn?ot!==null?Tt?xt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,xe,0,0,Ye.width,Ye.height,ot,Ye.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,xe,bt,Ye.width,Ye.height,0,Ye.data):ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Tt?xt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,xe,0,0,Ye.width,Ye.height,ot,yt,Ye.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,xe,bt,Ye.width,Ye.height,0,ot,yt,Ye.data)}}}else{if(Yt=R.mipmaps,Tt&&$t){Yt.length>0&&pe++;let Nt=Xt(F[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,pe,bt,Nt.width,Nt.height)}for(let Nt=0;Nt<6;Nt++)if(ht){Tt?xt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,0,0,F[Nt].width,F[Nt].height,ot,yt,F[Nt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,bt,F[Nt].width,F[Nt].height,0,ot,yt,F[Nt].data);for(let xe=0;xe<Yt.length;xe++){let oi=Yt[xe].image[Nt].image;Tt?xt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,xe+1,0,0,oi.width,oi.height,ot,yt,oi.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,xe+1,bt,oi.width,oi.height,0,ot,yt,oi.data)}}else{Tt?xt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,0,0,ot,yt,F[Nt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,bt,ot,yt,F[Nt]);for(let xe=0;xe<Yt.length;xe++){let Ye=Yt[xe];Tt?xt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,xe+1,0,0,ot,yt,Ye.image[Nt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,xe+1,bt,ot,yt,Ye.image[Nt])}}}v(R)&&R.mipmapsAutoUpdate===!0&&_(n.TEXTURE_CUBE_MAP),At.__version=at.version,R.onUpdate&&R.onUpdate(R)}U.__version=R.version}function mt(U,R,q,pt,at,At){let Ct=r.convert(q.format,q.colorSpace),st=r.convert(q.type),rt=b(q.internalFormat,Ct,st,q.normalized,q.colorSpace),gt=i.get(R),ht=i.get(q);if(ht.__renderTarget=R,!gt.__hasExternalTextures){let F=Math.max(1,R.width>>At),nt=Math.max(1,R.height>>At);at===n.TEXTURE_3D||at===n.TEXTURE_2D_ARRAY?e.texImage3D(at,At,rt,F,nt,R.depth,0,Ct,st,null):e.texImage2D(at,At,rt,F,nt,0,Ct,st,null)}e.bindFramebuffer(n.FRAMEBUFFER,U),dt(R)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,pt,at,ht.__webglTexture,0,Me(R)):(at===n.TEXTURE_2D||at>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&at<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,pt,at,ht.__webglTexture,At),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Bt(U,R,q){if(n.bindRenderbuffer(n.RENDERBUFFER,U),R.depthBuffer){let pt=R.depthTexture,at=pt&&pt.isDepthTexture?pt.type:null,At=p(R.stencilBuffer,at),Ct=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;dt(R)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Me(R),At,R.width,R.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,Me(R),At,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,At,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ct,n.RENDERBUFFER,U)}else{let pt=R.textures;for(let at=0;at<pt.length;at++){let At=pt[at],Ct=r.convert(At.format,At.colorSpace),st=r.convert(At.type),rt=b(At.internalFormat,Ct,st,At.normalized,At.colorSpace);dt(R)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Me(R),rt,R.width,R.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,Me(R),rt,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,rt,R.width,R.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Dt(U,R,q){let pt=R.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,U),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let at=i.get(R.depthTexture);at.__renderTarget=R;let At=pt?R.depthTexture.image[0]:R.depthTexture.image;(!at.__webglTexture||At.width!==R.width||At.height!==R.height)&&(At.width=R.width,At.height=R.height,R.depthTexture.needsUpdate=!0),pt?$(R.depthTexture,0):Q(R.depthTexture,0);let Ct=at.__webglTexture,st=Me(R),rt=pt?n.TEXTURE_CUBE_MAP_POSITIVE_X+q:n.TEXTURE_2D,gt=R.depthTexture.format===Ii?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(R.depthTexture.format===Ai)dt(R)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,gt,rt,Ct,0,st):n.framebufferTexture2D(n.FRAMEBUFFER,gt,rt,Ct,0);else if(R.depthTexture.format===Ii)dt(R)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,gt,rt,Ct,0,st):n.framebufferTexture2D(n.FRAMEBUFFER,gt,rt,Ct,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ie(U){let R=i.get(U),q=U.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==U.depthTexture){let pt=U.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),pt){let at=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,pt.removeEventListener("dispose",at)};pt.addEventListener("dispose",at),R.__depthDisposeCallback=at}R.__boundDepthTexture=pt}if(U.depthTexture&&!R.__autoAllocateDepthBuffer)if(q)for(let pt=0;pt<6;pt++)Dt(R.__webglFramebuffer[pt],U,pt);else U.texture.mipmaps.length>0?Dt(R.__webglFramebuffer[0],U,0):Dt(R.__webglFramebuffer,U,0);else if(q){R.__webglDepthbuffer=[];for(let pt=0;pt<6;pt++)if(e.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[pt]),R.__webglDepthbuffer[pt]===void 0)R.__webglDepthbuffer[pt]=n.createRenderbuffer(),Bt(R.__webglDepthbuffer[pt],U,!1);else{let at=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,At=R.__webglDepthbuffer[pt];n.bindRenderbuffer(n.RENDERBUFFER,At),n.framebufferRenderbuffer(n.FRAMEBUFFER,at,n.RENDERBUFFER,At)}}else if(U.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=n.createRenderbuffer(),Bt(R.__webglDepthbuffer,U,!1);else{let at=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,At=R.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,At),n.framebufferRenderbuffer(n.FRAMEBUFFER,at,n.RENDERBUFFER,At)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function oe(U,R,q){let pt=i.get(U);R!==void 0&&mt(pt.__webglFramebuffer,U,U.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),q!==void 0&&ie(U)}function ae(U){let R=U.texture,q=i.get(U),pt=i.get(R);U.addEventListener("dispose",C),T(U);let at=U.textures,At=U.isWebGLCubeRenderTarget===!0,Ct=at.length>1;if(Ct||(pt.__webglTexture===void 0&&(pt.__webglTexture=n.createTexture()),pt.__version=R.version,o.memory.textures++),At){q.__webglFramebuffer=[];for(let st=0;st<6;st++)if(R.mipmaps.length>0){q.__webglFramebuffer[st]=[];for(let rt=0;rt<R.mipmaps.length;rt++)q.__webglFramebuffer[st][rt]=n.createFramebuffer()}else q.__webglFramebuffer[st]=n.createFramebuffer()}else{if(R.mipmaps.length>0){q.__webglFramebuffer=[];for(let st=0;st<R.mipmaps.length;st++)q.__webglFramebuffer[st]=n.createFramebuffer()}else q.__webglFramebuffer=n.createFramebuffer();if(Ct)for(let st=0,rt=at.length;st<rt;st++){let gt=i.get(at[st]);gt.__webglTexture===void 0&&(gt.__webglTexture=n.createTexture(),o.memory.textures++)}if(U.samples>0&&dt(U)===!1){q.__webglMultisampledFramebuffer=n.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let st=0;st<at.length;st++){let rt=at[st];q.__webglColorRenderbuffer[st]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,q.__webglColorRenderbuffer[st]);let gt=r.convert(rt.format,rt.colorSpace),ht=r.convert(rt.type),F=b(rt.internalFormat,gt,ht,rt.normalized,rt.colorSpace,U.isXRRenderTarget===!0),nt=Me(U);n.renderbufferStorageMultisample(n.RENDERBUFFER,nt,F,U.width,U.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+st,n.RENDERBUFFER,q.__webglColorRenderbuffer[st])}n.bindRenderbuffer(n.RENDERBUFFER,null),U.depthBuffer&&(q.__webglDepthRenderbuffer=n.createRenderbuffer(),Bt(q.__webglDepthRenderbuffer,U,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(At){e.bindTexture(n.TEXTURE_CUBE_MAP,pt.__webglTexture),Vt(n.TEXTURE_CUBE_MAP,R);for(let st=0;st<6;st++)if(R.mipmaps.length>0)for(let rt=0;rt<R.mipmaps.length;rt++)mt(q.__webglFramebuffer[st][rt],U,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+st,rt);else mt(q.__webglFramebuffer[st],U,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+st,0);v(R)?_(n.TEXTURE_CUBE_MAP):R.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),e.unbindTexture()}else if(Ct){for(let st=0,rt=at.length;st<rt;st++){let gt=at[st],ht=i.get(gt),F=n.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(F=U.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(F,ht.__webglTexture),Vt(F,gt),mt(q.__webglFramebuffer,U,gt,n.COLOR_ATTACHMENT0+st,F,0),v(gt)&&_(F)}e.unbindTexture()}else{let st=n.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(st=U.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(st,pt.__webglTexture),Vt(st,R),R.mipmaps.length>0)for(let rt=0;rt<R.mipmaps.length;rt++)mt(q.__webglFramebuffer[rt],U,R,n.COLOR_ATTACHMENT0,st,rt);else mt(q.__webglFramebuffer,U,R,n.COLOR_ATTACHMENT0,st,0);v(R)?_(st):R.mipmaps.length>0&&n.texParameteri(st,n.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),e.unbindTexture()}U.depthBuffer&&ie(U)}function G(U){let R=U.textures;for(let q=0,pt=R.length;q<pt;q++){let at=R[q];if(v(at)&&at.mipmapsAutoUpdate===!0){let At=S(U),Ct=i.get(at).__webglTexture;e.bindTexture(At,Ct),_(At),e.unbindTexture()}}}let de=[];function jt(U){if(U.samples>0){if(dt(U)===!1){let R=U.textures,q=U.width,pt=U.height,at=n.COLOR_BUFFER_BIT,At=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ct=i.get(U),st=R.length>1;if(st)for(let gt=0;gt<R.length;gt++)e.bindFramebuffer(n.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+gt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Ct.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+gt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),U.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer);for(let gt=0;gt<R.length;gt++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(at|=n.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(at|=n.STENCIL_BUFFER_BIT)),st){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ct.__webglColorRenderbuffer[gt]);let ht=i.get(R[gt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ht,0)}n.blitFramebuffer(0,0,q,pt,0,0,q,pt,at,n.NEAREST),a===!0&&(de.length=0,de.push(n.COLOR_ATTACHMENT0+gt),U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&de.push(At),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,de))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),st)for(let gt=0;gt<R.length;gt++){e.bindFramebuffer(n.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+gt,n.RENDERBUFFER,Ct.__webglColorRenderbuffer[gt]);let ht=i.get(R[gt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Ct.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+gt,n.TEXTURE_2D,ht,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&a){let R=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[R])}}}function Me(U){return Math.min(s.maxSamples,U.samples)}function dt(U){let R=i.get(U);return U.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function Te(U){let R=o.render.frame;f.get(U)!==R&&(f.set(U,R),U.update())}function Gt(U,R){let q=U.colorSpace,pt=U.format,at=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||q!==Do&&q!==Ji&&(Ae.getTransfer(q)===Re?(pt!==Hn||at!==vn)&&ce("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):se("WebGLTextures: Unsupported texture color space:",q)),R}function Xt(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(l.width=U.naturalWidth||U.width,l.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(l.width=U.displayWidth,l.height=U.displayHeight):(l.width=U.width,l.height=U.height),l}this.allocateTextureUnit=Z,this.resetTextureUnits=V,this.getTextureUnits=X,this.setTextureUnits=J,this.setTexture2D=Q,this.setTexture2DArray=ut,this.setTexture3D=ct,this.setTextureCube=$,this.rebindTextures=oe,this.setupRenderTarget=ae,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=jt,this.setupDepthRenderbuffer=ie,this.setupFrameBufferTexture=mt,this.useMultisampledRTT=dt,this.dispose=P}function $v(n,t){function e(i,s=Ji){let r,o=Ae.getTransfer(s);if(i===vn)return n.UNSIGNED_BYTE;if(i===sl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===rl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Bh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===zh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Fh)return n.BYTE;if(i===Oh)return n.SHORT;if(i===Zr)return n.UNSIGNED_SHORT;if(i===il)return n.INT;if(i===pi)return n.UNSIGNED_INT;if(i===Nn)return n.FLOAT;if(i===Vn)return n.HALF_FLOAT;if(i===kh)return n.ALPHA;if(i===Gh)return n.RGB;if(i===Hn)return n.RGBA;if(i===Ai)return n.DEPTH_COMPONENT;if(i===Ii)return n.DEPTH_STENCIL;if(i===Vh)return n.RED;if(i===ol)return n.RED_INTEGER;if(i===xs)return n.RG;if(i===al)return n.RG_INTEGER;if(i===cl)return n.RGBA_INTEGER;if(i===pa||i===ma||i===ga||i===xa)if(o===Re)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===pa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===pa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ma)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ga)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===xa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ll||i===fl||i===hl||i===ul)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===ll)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===fl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===hl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ul)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===dl||i===pl||i===ml||i===gl||i===xl||i===ya||i===yl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===dl||i===pl)return o===Re?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===ml)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===gl)return r.COMPRESSED_R11_EAC;if(i===xl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===ya)return r.COMPRESSED_RG11_EAC;if(i===yl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===_l||i===vl||i===Ml||i===bl||i===Sl||i===wl||i===Al||i===Tl||i===El||i===Cl||i===Rl||i===Il||i===Pl||i===Ll)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===_l)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===vl)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ml)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===bl)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Sl)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===wl)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Al)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Tl)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===El)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Cl)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Rl)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Il)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Pl)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ll)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Dl||i===Nl||i===Ul)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Dl)return o===Re?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Nl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ul)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Fl||i===Ol||i===_a||i===Bl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Fl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Ol)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===_a)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Bl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Hs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Qv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,tM=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,hu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Ho(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new _n({vertexShader:Qv,fragmentShader:tM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ge(new ti(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},uu=class extends Ti{constructor(t,e){super();let i=this,s=null,r=1,o=null,c="local-floor",a=1,l=null,f=null,u=null,d=null,g=null,x=null,M=typeof XRWebGLBinding<"u",h=new hu,m={},y=e.getContextAttributes(),v=null,_=null,S=[],b=[],p=new _t,w=null,T=null,A=new xn;A.viewport=new Ie;let E=new xn;E.viewport=new Ie;let C=[A,E],I=new el,L=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let Q=S[H];return Q===void 0&&(Q=new Ir,S[H]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(H){let Q=S[H];return Q===void 0&&(Q=new Ir,S[H]=Q),Q.getGripSpace()},this.getHand=function(H){let Q=S[H];return Q===void 0&&(Q=new Ir,S[H]=Q),Q.getHandSpace()};function z(H){let Q=b.indexOf(H.inputSource);if(Q===-1)return;let ut=S[Q];ut!==void 0&&(ut.update(H.inputSource,H.frame,l||o),ut.dispatchEvent({type:H.type,data:H.inputSource}))}function N(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",O);for(let H=0;H<S.length;H++){let Q=b[H];Q!==null&&(b[H]=null,S[H].disconnect(Q))}L=null,P=null,h.reset();for(let H in m)delete m[H];if(t.setRenderTarget(v),g=null,d=null,u=null,s=null,_=null,Z.stop(),i.isPresenting=!1,t.setPixelRatio(w),t.setSize(p.width,p.height,!1),T!==null){let H=T.camera;H.fov=T.fov,H.zoom=T.zoom,H.updateProjectionMatrix(),T=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){r=H,i.isPresenting===!0&&ce("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){c=H,i.isPresenting===!0&&ce("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(H){l=H},this.getBaseLayer=function(){return d!==null?d:g},this.getBinding=function(){return u===null&&M&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(H){if(s=H,s!==null){if(v=t.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",N),s.addEventListener("inputsourceschange",O),y.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(p),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let ut=null,ct=null,$=null;y.depth&&($=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ut=y.stencil?Ii:Ai,ct=y.stencil?Hs:pi);let lt={colorFormat:e.RGBA8,depthFormat:$,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(lt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),_=new Rn(d.textureWidth,d.textureHeight,{format:Hn,type:vn,depthTexture:new Xi(d.textureWidth,d.textureHeight,ct,void 0,void 0,void 0,void 0,void 0,void 0,ut),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let ut={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,e,ut),s.updateRenderState({baseLayer:g}),t.setPixelRatio(1),t.setSize(g.framebufferWidth,g.framebufferHeight,!1),_=new Rn(g.framebufferWidth,g.framebufferHeight,{format:Hn,type:vn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(a),l=null,o=await s.requestReferenceSpace(c),Z.setContext(s),Z.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function O(H){for(let Q=0;Q<H.removed.length;Q++){let ut=H.removed[Q],ct=b.indexOf(ut);ct>=0&&(b[ct]=null,S[ct].disconnect(ut))}for(let Q=0;Q<H.added.length;Q++){let ut=H.added[Q],ct=b.indexOf(ut);if(ct===-1){for(let lt=0;lt<S.length;lt++)if(lt>=b.length){b.push(ut),ct=lt;break}else if(b[lt]===null){b[lt]=ut,ct=lt;break}if(ct===-1)break}let $=S[ct];$&&$.connect(ut)}}function B(H,Q){Q===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(Q.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(s===null)return;let Q=H.near,ut=H.far;h.texture!==null&&(h.depthNear>0&&(Q=h.depthNear),h.depthFar>0&&(ut=h.depthFar)),I.near=E.near=A.near=Q,I.far=E.far=A.far=ut,(L!==I.near||P!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),L=I.near,P=I.far),I.layers.mask=H.layers.mask|6,A.layers.mask=I.layers.mask&-5,E.layers.mask=I.layers.mask&-3;let ct=H.parent,$=I.cameras;B(I,ct);for(let lt=0;lt<$.length;lt++)B($[lt],ct);I.projectionMatrix.copy(A.projectionMatrix),I.projectionMatrixInverse.copy(A.projectionMatrixInverse),T===null&&H.isPerspectiveCamera&&(T={camera:H,fov:H.fov,zoom:H.zoom}),V(H,I,ct)};function V(H,Q,ut){ut===null?H.matrix.copy(Q.matrixWorld):(H.matrix.copy(ut.matrixWorld),H.matrix.invert(),H.matrix.multiply(Q.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(Q.projectionMatrix),H.projectionMatrixInverse.copy(Q.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=Tr*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(d===null&&g===null))return a},this.setFoveation=function(H){a=H,d!==null&&(d.fixedFoveation=H),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=H)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(I)},this.getCameraTexture=function(H){return m[H]};let X=null;function J(H,Q){if(f=Q.getViewerPose(l||o),x=Q,f!==null){let ut=f.views;g!==null&&(t.setRenderTargetFramebuffer(_,g.framebuffer),t.setRenderTarget(_));let ct=!1;ut.length!==I.cameras.length&&(I.cameras.length=0,ct=!0);for(let wt=0;wt<ut.length;wt++){let Vt=ut[wt],qt=null;if(g!==null)qt=g.getViewport(Vt);else{let K=u.getViewSubImage(d,Vt);qt=K.viewport,wt===0&&(t.setRenderTargetTextures(_,K.colorTexture,K.depthStencilTexture),t.setRenderTarget(_))}let it=C[wt];it===void 0&&(it=new xn,it.layers.enable(wt),it.viewport=new Ie,C[wt]=it),it.matrix.fromArray(Vt.transform.matrix),it.matrix.decompose(it.position,it.quaternion,it.scale),it.projectionMatrix.fromArray(Vt.projectionMatrix),it.projectionMatrixInverse.copy(it.projectionMatrix).invert(),it.viewport.set(qt.x,qt.y,qt.width,qt.height),wt===0&&(I.matrix.copy(it.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),ct===!0&&I.cameras.push(it)}let $=s.enabledFeatures;if($&&$.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){u=i.getBinding();let wt=u.getDepthInformation(ut[0]);wt&&wt.isValid&&wt.texture&&h.init(wt,s.renderState)}if($&&$.includes("camera-access")&&M){t.state.unbindTexture(),u=i.getBinding();for(let wt=0;wt<ut.length;wt++){let Vt=ut[wt].camera;if(Vt){let qt=m[Vt];qt||(qt=new Ho,m[Vt]=qt);let it=u.getCameraImage(Vt);qt.sourceTexture=it}}}}for(let ut=0;ut<S.length;ut++){let ct=b[ut],$=S[ut];ct!==null&&$!==void 0&&$.update(ct,Q,l||o)}X&&X(H,Q),Q.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Q}),x=null}let Z=new zp;Z.setAnimationLoop(J),this.setAnimationLoop=function(H){X=H},this.dispose=function(){}}},eM=new me,Jp=new fe;Jp.set(-1,0,0,0,1,0,0,0,1);function nM(n,t){function e(h,m){h.matrixAutoUpdate===!0&&h.updateMatrix(),m.value.copy(h.matrix)}function i(h,m){m.color.getRGB(h.fogColor.value,$h(n)),m.isFog?(h.fogNear.value=m.near,h.fogFar.value=m.far):m.isFogExp2&&(h.fogDensity.value=m.density)}function s(h,m,y,v,_){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(h,m):m.isMeshLambertMaterial?(r(h,m),m.envMap&&(h.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(h,m),u(h,m)):m.isMeshPhongMaterial?(r(h,m),f(h,m),m.envMap&&(h.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(h,m),d(h,m),m.isMeshPhysicalMaterial&&g(h,m,_)):m.isMeshMatcapMaterial?(r(h,m),x(h,m)):m.isMeshDepthMaterial?r(h,m):m.isMeshDistanceMaterial?(r(h,m),M(h,m)):m.isMeshNormalMaterial?r(h,m):m.isLineBasicMaterial?(o(h,m),m.isLineDashedMaterial&&c(h,m)):m.isPointsMaterial?a(h,m,y,v):m.isSpriteMaterial?l(h,m):m.isShadowMaterial?(h.color.value.copy(m.color),h.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(h,m){h.opacity.value=m.opacity,m.color&&h.diffuse.value.copy(m.color),m.emissive&&h.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(h.map.value=m.map,e(m.map,h.mapTransform)),m.alphaMap&&(h.alphaMap.value=m.alphaMap,e(m.alphaMap,h.alphaMapTransform)),m.bumpMap&&(h.bumpMap.value=m.bumpMap,e(m.bumpMap,h.bumpMapTransform),h.bumpScale.value=m.bumpScale,m.side===In&&(h.bumpScale.value*=-1)),m.normalMap&&(h.normalMap.value=m.normalMap,e(m.normalMap,h.normalMapTransform),h.normalScale.value.copy(m.normalScale),m.side===In&&h.normalScale.value.negate()),m.displacementMap&&(h.displacementMap.value=m.displacementMap,e(m.displacementMap,h.displacementMapTransform),h.displacementScale.value=m.displacementScale,h.displacementBias.value=m.displacementBias),m.emissiveMap&&(h.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,h.emissiveMapTransform)),m.specularMap&&(h.specularMap.value=m.specularMap,e(m.specularMap,h.specularMapTransform)),m.alphaTest>0&&(h.alphaTest.value=m.alphaTest);let y=t.get(m),v=y.envMap,_=y.envMapRotation;v&&(h.envMap.value=v,h.envMapRotation.value.setFromMatrix4(eM.makeRotationFromEuler(_)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&h.envMapRotation.value.premultiply(Jp),h.reflectivity.value=m.reflectivity,h.ior.value=m.ior,h.refractionRatio.value=m.refractionRatio),m.lightMap&&(h.lightMap.value=m.lightMap,h.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,h.lightMapTransform)),m.aoMap&&(h.aoMap.value=m.aoMap,h.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,h.aoMapTransform))}function o(h,m){h.diffuse.value.copy(m.color),h.opacity.value=m.opacity,m.map&&(h.map.value=m.map,e(m.map,h.mapTransform))}function c(h,m){h.dashSize.value=m.dashSize,h.totalSize.value=m.dashSize+m.gapSize,h.scale.value=m.scale}function a(h,m,y,v){h.diffuse.value.copy(m.color),h.opacity.value=m.opacity,h.size.value=m.size*y,h.scale.value=v*.5,m.map&&(h.map.value=m.map,e(m.map,h.uvTransform)),m.alphaMap&&(h.alphaMap.value=m.alphaMap,e(m.alphaMap,h.alphaMapTransform)),m.alphaTest>0&&(h.alphaTest.value=m.alphaTest)}function l(h,m){h.diffuse.value.copy(m.color),h.opacity.value=m.opacity,h.rotation.value=m.rotation,m.map&&(h.map.value=m.map,e(m.map,h.mapTransform)),m.alphaMap&&(h.alphaMap.value=m.alphaMap,e(m.alphaMap,h.alphaMapTransform)),m.alphaTest>0&&(h.alphaTest.value=m.alphaTest)}function f(h,m){h.specular.value.copy(m.specular),h.shininess.value=Math.max(m.shininess,1e-4)}function u(h,m){m.gradientMap&&(h.gradientMap.value=m.gradientMap)}function d(h,m){h.metalness.value=m.metalness,m.metalnessMap&&(h.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,h.metalnessMapTransform)),h.roughness.value=m.roughness,m.roughnessMap&&(h.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,h.roughnessMapTransform)),m.envMap&&(h.envMapIntensity.value=m.envMapIntensity)}function g(h,m,y){h.ior.value=m.ior,m.diffuseRoughness>0&&(h.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(h.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,h.diffuseRoughnessMapTransform))),m.sheen>0&&(h.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),h.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(h.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,h.sheenColorMapTransform)),m.sheenRoughnessMap&&(h.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,h.sheenRoughnessMapTransform))),m.clearcoat>0&&(h.clearcoat.value=m.clearcoat,h.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(h.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,h.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(h.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,h.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(h.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,h.clearcoatNormalMapTransform),h.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===In&&h.clearcoatNormalScale.value.negate())),m.dispersion>0&&(h.dispersion.value=m.dispersion),m.retroreflectivity>0&&(h.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(h.iridescence.value=m.iridescence,h.iridescenceIOR.value=m.iridescenceIOR,h.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,h.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(h.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,h.iridescenceMapTransform)),m.iridescenceThicknessMap&&(h.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,h.iridescenceThicknessMapTransform))),m.transmission>0&&(h.transmission.value=m.transmission,h.transmissionSamplerMap.value=y.texture,h.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(h.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,h.transmissionMapTransform)),h.thickness.value=m.thickness,m.thicknessMap&&(h.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,h.thicknessMapTransform)),h.attenuationDistance.value=m.attenuationDistance,h.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(h.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(h.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,h.anisotropyMapTransform))),h.specularIntensity.value=m.specularIntensity,h.specularColor.value.copy(m.specularColor),m.specularColorMap&&(h.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,h.specularColorMapTransform)),m.specularIntensityMap&&(h.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,h.specularIntensityMapTransform))}function x(h,m){m.matcap&&(h.matcap.value=m.matcap)}function M(h,m){let y=t.get(m).light;h.referencePosition.value.setFromMatrixPosition(y.matrixWorld),h.nearDistance.value=y.shadow.camera.near,h.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function iM(n,t,e,i){let s={},r={};function o(y,v){let _=v.program;i.uniformBlockBinding(y,_,s[y.id])}function c(y,v){let _=s[y.id];_===void 0&&(x(y),_=a(y),s[y.id]=_,y.addEventListener("dispose",h));let S=v.program;i.updateUBOMapping(y,S);let b=t.render.frame;r[y.id]!==b&&(l(y),r[y.id]=b)}function a(y){let v=n.createBuffer(),_=y.__size,S=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,_,S),n.bindBuffer(n.UNIFORM_BUFFER,null),v}function l(y){let v=s[y.id],_=y.uniforms,S=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let b=0,p=_.length;b<p;b++){let w=_[b];if(Array.isArray(w))for(let T=0,A=w.length;T<A;T++)f(w[T],b,T,S);else f(w,b,0,S)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(y,v,_,S){if(d(y,v,_,S)===!0){let b=y.__offset,p=y.value;if(Array.isArray(p)){let w=0;for(let T=0;T<p.length;T++){let A=p[T],E=M(A,!0);u(A,y.__data,w),w+=E.storage/Float32Array.BYTES_PER_ELEMENT}}else u(p,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,b,y.__data)}}function u(y,v,_){typeof y=="number"||typeof y=="boolean"?v[_]=y:y.isMatrix3?(v[_]=y.elements[0],v[_+1]=y.elements[1],v[_+2]=y.elements[2],v[_+3]=0,v[_+4]=y.elements[3],v[_+5]=y.elements[4],v[_+6]=y.elements[5],v[_+7]=0,v[_+8]=y.elements[6],v[_+9]=y.elements[7],v[_+10]=y.elements[8],v[_+11]=0):ArrayBuffer.isView(y)?v.set(y.subarray(0,v.length-_),_):y.toArray(v,_)}function d(y,v,_,S){let b=y.value,p=v+"_"+_;if(Array.isArray(b)){S[p]===void 0&&(S[p]=[]);let w=S[p],T=!1;for(let A=0;A<b.length;A++)g(b[A],w,A)===!0&&(T=!0);return T}return g(b,S,p)}function g(y,v,_){if(v[_]===void 0)return typeof y=="number"||typeof y=="boolean"?v[_]=y:ArrayBuffer.isView(y)?v[_]=y.slice():v[_]=y.clone(),!0;{let S=v[_];if(typeof y=="number"||typeof y=="boolean"){if(S!==y)return v[_]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(S.equals(y)===!1)return S.copy(y),!0}}return!1}function x(y){let v=y.uniforms,_=0,S=16;for(let p=0,w=v.length;p<w;p++){let T=Array.isArray(v[p])?v[p]:[v[p]];for(let A=0,E=T.length;A<E;A++){let C=T[A],I=Array.isArray(C.value)?C.value:[C.value],L=Array.isArray(v[p])||Array.isArray(C.value),P=_;for(let N=0,O=I.length;N<O;N++){let B=I[N],V=M(B,L),X=_%S,J=X%V.boundary,Z=X+J;_+=J,Z!==0&&S-Z<V.storage&&(_+=S-Z),N===0&&(P=_),_+=V.storage}let z=C.type==="int"?Int32Array:C.type==="uint"?Uint32Array:Float32Array;C.__data=new z((_-P)/Float32Array.BYTES_PER_ELEMENT),C.__offset=P}}let b=_%S;return b>0&&(_+=S-b),y.__size=_,y.__cache={},this}function M(y,v){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=16,_.storage=48):y.isMatrix4?(_.boundary=16,_.storage=64):y.isTexture?ce("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(_.boundary=16,_.storage=y.byteLength):ce("WebGLRenderer: Unsupported uniform value type.",y),v===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function h(y){let v=y.target;v.removeEventListener("dispose",h),n.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function m(){for(let y in s)n.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:c,dispose:m}}var sM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Pi=null;function rM(){return Pi===null&&(Pi=new Br(sM,16,16,xs,Vn),Pi.name="DFG_LUT",Pi.minFilter=Qe,Pi.magFilter=Qe,Pi.wrapS=bi,Pi.wrapT=bi,Pi.generateMipmaps=!1,Pi.needsUpdate=!0),Pi}var Yl=class{constructor(t={}){let{canvas:e=op(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:c=!1,premultipliedAlpha:a=!0,preserveDrawingBuffer:l=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:g=vn}=t;this.isWebGLRenderer=!0;let x;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=i.getContextAttributes().alpha}else x=o;let M=g,h=new Set([cl,al,ol]),m=new Set([vn,pi,Zr,Hs,sl,rl]),y=new Uint32Array(4),v=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[],intensity:[]},S=null,b=null,p=[],w=[],T=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ri,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,E=!1,C=null,I=null,L=null,P=null;this._outputColorSpace=$e;let z=0,N=0,O=null,B=-1,V=null,X=new Ie,J=new Ie,Z=null,H=new St(0),Q=0,ut=e.width,ct=e.height,$=1,lt=null,Rt=null,wt=new Ie(0,0,ut,ct),Vt=new Ie(0,0,ut,ct),qt=!1,it=new $n,K=new Fc,ft=!1,vt=!1,mt=new me,Bt=new k,Dt=new Ie,ie={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},oe=!1;function ae(){return O===null?$:1}let G=i;function de(D,W){return e.getContext(D,W)}let jt,Me,dt,Te,Gt,Xt,U,R,q,pt,at,At,Ct,st,rt,gt,ht,F,nt,ot,yt,bt,Tt;try{let D={alpha:!0,depth:s,stencil:r,antialias:c,premultipliedAlpha:a,preserveDrawingBuffer:l,powerPreference:f,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",pe,!1),e.addEventListener("webglcontextrestored",Yt,!1),e.addEventListener("webglcontextcreationerror",Nt,!1),G===null){let W="webgl2";if(G=de(W,D),G===null)throw de(W)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}$t()}catch(D){throw e.removeEventListener("webglcontextlost",pe,!1),e.removeEventListener("webglcontextrestored",Yt,!1),e.removeEventListener("webglcontextcreationerror",Nt,!1),se("WebGLRenderer: "+D.message),D}function $t(){jt=new g_(G),jt.init(),yt=new $v(G,jt),Me=new r_(G,jt,t,yt),dt=new jv(G,jt),Me.reversedDepthBuffer&&d&&dt.buffers.depth.setReversed(!0),I=G.createFramebuffer(),L=G.createFramebuffer(),P=G.createFramebuffer(),Te=new __(G),Gt=new Fv,Xt=new Kv(G,jt,dt,Gt,Me,yt,Te),U=new m_(A),R=new yx(G),bt=new i_(G,R),q=new x_(G,R,Te,bt),pt=new M_(G,q,R,bt,Te),F=new v_(G,Me,Xt),rt=new o_(Gt),at=new Uv(A,U,jt,Me,bt,rt),At=new nM(A,Gt),Ct=new Bv,st=new Wv(jt),ht=new n_(A,U,dt,pt,x,a),gt=new Jv(A,pt,Me),Tt=new iM(G,Te,Me,dt),nt=new s_(G,jt,Te),ot=new y_(G,jt,Te),Te.programs=at.programs,A.capabilities=Me,A.extensions=jt,A.properties=Gt,A.renderLists=Ct,A.shadowMap=gt,A.state=dt,A.info=Te}M!==vn&&(T=new S_(M,e.width,e.height,c,s,r));let xt=new uu(A,G);this.xr=xt,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let D=jt.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){let D=jt.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return $},this.setPixelRatio=function(D){D===void 0||D===$||($=D,this.setSize(ut,ct,!1))},this.getSize=function(D){return D.set(ut,ct)},this.setSize=function(D,W,tt=!0){if(xt.isPresenting){ce("WebGLRenderer: Can't change size while VR device is presenting.");return}ut=D,ct=W,e.width=Math.floor(D*$),e.height=Math.floor(W*$),tt===!0&&(e.style.width=D+"px",e.style.height=W+"px"),T!==null&&T.setSize(e.width,e.height),this.setViewport(0,0,D,W)},this.getDrawingBufferSize=function(D){return D.set(ut*$,ct*$).floor()},this.setDrawingBufferSize=function(D,W,tt){ut=D,ct=W,$=tt,e.width=Math.floor(D*tt),e.height=Math.floor(W*tt),T!==null&&T.setSize(e.width,e.height),this.setViewport(0,0,D,W)},this.setEffects=function(D){if(M===vn){se("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(D){for(let W=0;W<D.length;W++)if(D[W].isOutputPass===!0){ce("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(D||[])},this.getCurrentViewport=function(D){return D.copy(X)},this.getViewport=function(D){return D.copy(wt)},this.setViewport=function(D,W,tt,Y){D.isVector4?wt.set(D.x,D.y,D.z,D.w):wt.set(D,W,tt,Y),dt.viewport(X.copy(wt).multiplyScalar(ae()).round())},this.getScissor=function(D){return D.copy(Vt)},this.setScissor=function(D,W,tt,Y){D.isVector4?Vt.set(D.x,D.y,D.z,D.w):Vt.set(D,W,tt,Y),dt.scissor(J.copy(Vt).multiplyScalar(ae()).round())},this.getScissorTest=function(){return qt},this.setScissorTest=function(D){dt.setScissorTest(qt=D)},this.setOpaqueSort=function(D){lt=D},this.setTransparentSort=function(D){Rt=D},this.getClearColor=function(D){return D.copy(ht.getClearColor())},this.setClearColor=function(){ht.setClearColor(...arguments)},this.getClearAlpha=function(){return ht.getClearAlpha()},this.setClearAlpha=function(){ht.setClearAlpha(...arguments)},this.clear=function(D=!0,W=!0,tt=!0){let Y=0;if(D){let j=!1;if(O!==null){let It=O.texture.format;j=h.has(It)}if(j){let It=O.texture.type,Ht=m.has(It),Pt=ht.getClearColor(),Ot=ht.getClearAlpha(),ee=Pt.r,le=Pt.g,we=Pt.b;Ht?(y[0]=ee,y[1]=le,y[2]=we,y[3]=Ot,G.clearBufferuiv(G.COLOR,0,y)):(v[0]=ee,v[1]=le,v[2]=we,v[3]=Ot,G.clearBufferiv(G.COLOR,0,v))}else Y|=G.COLOR_BUFFER_BIT}W&&(Y|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),tt&&(Y|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&G.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(D){D.setRenderer(this),C=D},this.dispose=function(){e.removeEventListener("webglcontextlost",pe,!1),e.removeEventListener("webglcontextrestored",Yt,!1),e.removeEventListener("webglcontextcreationerror",Nt,!1),T!==null&&T.dispose(),ht.dispose(),Ct.dispose(),st.dispose(),Xt.dispose(),Gt.dispose(),U.dispose(),pt.dispose(),q.dispose(),bt.dispose(),Tt.dispose(),at.dispose(),xt.dispose(),xt.removeEventListener("sessionstart",fd),xt.removeEventListener("sessionend",hd),Is.stop()};function pe(D){D.preventDefault(),Fo("WebGLRenderer: Context Lost."),E=!0}function Yt(){Fo("WebGLRenderer: Context Restored."),E=!1;let D=Te.autoReset,W=gt.enabled,tt=gt.autoUpdate,Y=gt.needsUpdate,j=gt.type;$t(),Te.autoReset=D,gt.enabled=W,gt.autoUpdate=tt,gt.needsUpdate=Y,gt.type=j}function Nt(D){se("WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function xe(D){let W=D.target;W.removeEventListener("dispose",xe),Ye(W)}function Ye(D){oi(D),Gt.remove(D)}function oi(D){let W=Gt.get(D).programs;W!==void 0&&(W.forEach(function(tt){at.releaseProgram(tt)}),(D.isShaderMaterial||D.isNodeMaterial)&&at.releaseShaderCache(D))}this.renderBufferDirect=function(D,W,tt,Y,j,It){W===null&&(W=ie);let Ht=j.isMesh&&j.matrixWorld.determinantAffine()<0,Pt=Ng(D,W,tt,Y,j);dt.setMaterial(Y,Ht);let Ot=tt.index,ee=1;if(Y.wireframe===!0){if(Ot=q.getWireframeAttribute(tt),Ot===void 0)return;ee=2}let le=tt.drawRange,we=tt.attributes.position,Jt=le.start*ee,ve=(le.start+le.count)*ee;It!==null&&(Jt=Math.max(Jt,It.start*ee),ve=Math.min(ve,(It.start+It.count)*ee)),Ot!==null?(Jt=Math.max(Jt,0),ve=Math.min(ve,Ot.count)):we!=null&&(Jt=Math.max(Jt,0),ve=Math.min(ve,we.count));let He=ve-Jt;if(He<0||He===1/0)return;bt.setup(j,Y,Pt,tt,Ot);let Ne,De=nt;if(Ot!==null&&(Ne=R.get(Ot),De=ot,De.setIndex(Ne)),j.isMesh)Y.wireframe===!0?(dt.setLineWidth(Y.wireframeLinewidth*ae()),De.setMode(G.LINES)):De.setMode(G.TRIANGLES);else if(j.isLine){let dn=Y.linewidth;dn===void 0&&(dn=1),dt.setLineWidth(dn*ae()),j.isLineSegments?De.setMode(G.LINES):j.isLineLoop?De.setMode(G.LINE_LOOP):De.setMode(G.LINE_STRIP)}else j.isPoints?De.setMode(G.POINTS):j.isSprite&&De.setMode(G.TRIANGLES);if(j.isBatchedMesh)if(jt.get("WEBGL_multi_draw"))De.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let dn=j._multiDrawStarts,Wt=j._multiDrawCounts,An=j._multiDrawCount,Ce=Ot?R.get(Ot).bytesPerElement:1,Ps=Gt.get(Y).currentProgram.getUniforms();for(let pn=0;pn<An;pn++)Ps.setValue(G,"_gl_DrawID",pn),De.render(dn[pn]/Ce,Wt[pn])}else if(j.isInstancedMesh)De.renderInstances(Jt,He,j.count);else if(tt.isInstancedBufferGeometry){let dn=tt._maxInstanceCount!==void 0?tt._maxInstanceCount:1/0,Wt=Math.min(tt.instanceCount,dn);De.renderInstances(Jt,He,Wt)}else De.render(Jt,He)};function ld(D,W,tt,Y){C!==null&&D.isNodeMaterial&&C.setObject(Y,D),ft===!0&&rt.setState(D,tt,!1),D.transparent===!0&&D.side===cn&&D.forceSinglePass===!1?(D.side=In,D.needsUpdate=!0,xo(D,W,Y),D.side=Ci,D.needsUpdate=!0,xo(D,W,Y),D.side=cn):xo(D,W,Y)}this.compile=function(D,W,tt=null){tt===null&&(tt=D),C!==null&&C.renderStart(D,W,tt),b=st.get(tt),b.init(W),w.push(b),tt.traverseVisible(function(j){j.isLight&&j.layers.test(W.layers)&&(b.pushLight(j),j.castShadow&&b.pushShadow(j))}),D!==tt&&D.traverseVisible(function(j){j.isLight&&j.layers.test(W.layers)&&(b.pushLight(j),j.castShadow&&b.pushShadow(j))}),b.setupLights(),C!==null&&C.updateLights(b.state.lightsArray),vt=this.localClippingEnabled,ft=rt.init(this.clippingPlanes,vt),ft===!0&&rt.setGlobalState(this.clippingPlanes,W),C!==null&&gt.render(b.state.shadowsArray,tt,W);let Y=new Set;return D.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let It=j.material;if(It)if(Array.isArray(It))for(let Ht=0;Ht<It.length;Ht++){let Pt=It[Ht];ld(Pt,tt,W,j),Y.add(Pt)}else ld(It,tt,W,j),Y.add(It)}),b=w.pop(),C!==null&&C.renderEnd(),Y},this.compileAsync=function(D,W,tt=null){let Y=this.compile(D,W,tt);return new Promise(j=>{function It(){if(Y.forEach(function(Ht){let Ot=Gt.get(Ht).currentProgram;(Ot===void 0||Ot.isReady())&&Y.delete(Ht)}),Y.size===0){j(D);return}setTimeout(It,10)}jt.get("KHR_parallel_shader_compile")!==null?It():setTimeout(It,10)})};let Lf=null;function Lg(D){Lf&&Lf(D)}function fd(){Is.stop()}function hd(){Is.start()}let Is=new zp;Is.setAnimationLoop(Lg),typeof self<"u"&&Is.setContext(self),this.setAnimationLoop=function(D){Lf=D,xt.setAnimationLoop(D),D===null?Is.stop():Is.start()},xt.addEventListener("sessionstart",fd),xt.addEventListener("sessionend",hd),this.render=function(D,W){if(W!==void 0&&W.isCamera!==!0){se("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;C!==null&&C.renderStart(D,W);let tt=xt.enabled===!0&&xt.isPresenting===!0,Y=T!==null&&(O===null||tt)&&T.begin(A,O);if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),xt.enabled===!0&&xt.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(xt.cameraAutoUpdate===!0&&xt.updateCamera(W),W=xt.getCamera()),D.isScene===!0&&D.onBeforeRender(A,D,W,O),b=st.get(D,w.length),b.init(W),b.state.textureUnits=Xt.getTextureUnits(),w.push(b),mt.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),W.isArrayCamera?K.setFromArrayCamera(W):it.setFromProjectionMatrix(mt,Kn,W.reversedDepth),vt=this.localClippingEnabled,ft=rt.init(this.clippingPlanes,vt),S=Ct.get(D,p.length),S.init(),p.push(S),this.info.render.frame++,xt.enabled===!0&&xt.isPresenting===!0){let Ht=A.xr.getDepthSensingMesh();Ht!==null&&Df(Ht,W,-1/0,A.sortObjects)}Df(D,W,0,A.sortObjects),S.finish(),C!==null&&C.updateLights(b.state.lightsArray),A.sortObjects===!0&&S.sort(lt,Rt),oe=xt.enabled===!1||xt.isPresenting===!1||xt.hasDepthSensing()===!1,oe&&ht.addToRenderList(S,D),this.info.autoReset===!0&&this.info.reset(),ft===!0&&rt.beginShadows();let j=b.state.shadowsArray;if(gt.render(j,D,W),ft===!0&&rt.endShadows(),(Y&&T.hasRenderPass())===!1){let Ht=S.opaque,Pt=S.transmissive;if(b.setupLights(),W.isArrayCamera){let Ot=W.cameras;if(Pt.length>0)for(let ee=0,le=Ot.length;ee<le;ee++){let we=Ot[ee];dd(Ht,Pt,D,we)}oe&&ht.render(D);for(let ee=0,le=Ot.length;ee<le;ee++){let we=Ot[ee];ud(S,D,we,we.viewport)}}else Pt.length>0&&dd(Ht,Pt,D,W),oe&&ht.render(D),ud(S,D,W)}O!==null&&N===0&&(Xt.updateMultisampleRenderTarget(O),Xt.updateRenderTargetMipmap(O)),Y&&T.end(A),D.isScene===!0&&D.onAfterRender(A,D,W),bt.resetDefaultState(),B=-1,V=null,w.pop(),w.length>0?(b=w[w.length-1],Xt.setTextureUnits(b.state.textureUnits),ft===!0&&rt.setGlobalState(A.clippingPlanes,b.state.camera)):b=null,p.pop(),p.length>0?S=p[p.length-1]:S=null,C!==null&&C.renderEnd()};function Df(D,W,tt,Y){if(D.visible===!1)return;if(D.layers.test(W.layers)){if(D.isGroup)tt=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(W);else if(D.isLight)b.pushLight(D),D.castShadow&&b.pushShadow(D);else if(D.isSprite){let Ht=W.isArrayCamera?K:it;if(!D.frustumCulled||D.intersectsFrustum(Ht)){Y&&Dt.setFromMatrixPosition(D.matrixWorld).applyMatrix4(mt);let Pt=pt.update(D),Ot=D.material;Ot.visible&&S.push(D,Pt,Ot,tt,Dt.z,null,W)}}else if(D.isMesh||D.isLine||D.isPoints){let Ht=W.isArrayCamera?K:it;if(!D.frustumCulled||D.intersectsFrustum(Ht)){let Pt=pt.update(D),Ot=D.material;if(Y&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),Dt.copy(D.boundingSphere.center)):(Pt.boundingSphere===null&&Pt.computeBoundingSphere(),Dt.copy(Pt.boundingSphere.center)),Dt.applyMatrix4(D.matrixWorld).applyMatrix4(mt)),Array.isArray(Ot)){let ee=Pt.groups;for(let le=0,we=ee.length;le<we;le++){let Jt=ee[le],ve=Ot[Jt.materialIndex];ve&&ve.visible&&S.push(D,Pt,ve,tt,Dt.z,Jt,W)}}else Ot.visible&&S.push(D,Pt,Ot,tt,Dt.z,null,W)}}}let It=D.children;for(let Ht=0,Pt=It.length;Ht<Pt;Ht++)Df(It[Ht],W,tt,Y)}function ud(D,W,tt,Y){let{opaque:j,transmissive:It,transparent:Ht}=D;b.setupLightsView(tt),ft===!0&&rt.setGlobalState(A.clippingPlanes,tt),Y&&dt.viewport(X.copy(Y)),j.length>0&&Ga(j,W,tt),It.length>0&&Ga(It,W,tt),Ht.length>0&&Ga(Ht,W,tt),dt.buffers.depth.setTest(!0),dt.buffers.depth.setMask(!0),dt.buffers.color.setMask(!0),dt.setPolygonOffset(!1)}function dd(D,W,tt,Y){if((tt.isScene===!0?tt.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[Y.id]===void 0){let Jt=jt.has("EXT_color_buffer_half_float")||jt.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[Y.id]=new Rn(1,1,{generateMipmaps:!0,type:Jt?Vn:vn,minFilter:Zi,samples:Math.max(4,Me.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ae.workingColorSpace})}let It=b.state.transmissionRenderTarget[Y.id],Ht=Y.viewport||X;It.setSize(Ht.z*A.transmissionResolutionScale,Ht.w*A.transmissionResolutionScale);let Pt=A.getRenderTarget(),Ot=A.getActiveCubeFace(),ee=A.getActiveMipmapLevel();A.setRenderTarget(It),A.getClearColor(H),Q=A.getClearAlpha(),Q<1&&A.setClearColor(16777215,.5),A.clear(),oe&&ht.render(tt);let le=A.toneMapping;A.toneMapping=Ri;let we=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),b.setupLightsView(Y),ft===!0&&rt.setGlobalState(A.clippingPlanes,Y),Ga(D,tt,Y),Xt.updateMultisampleRenderTarget(It),Xt.updateRenderTargetMipmap(It),jt.has("WEBGL_multisampled_render_to_texture")===!1){let Jt=!1;for(let ve=0,He=W.length;ve<He;ve++){let Ne=W[ve],{object:De,geometry:dn,material:Wt,group:An}=Ne;if(Wt.side===cn&&De.layers.test(Y.layers)){let Ce=Wt.side;Wt.side=In,Wt.needsUpdate=!0,pd(De,tt,Y,dn,Wt,An),Wt.side=Ce,Wt.needsUpdate=!0,Jt=!0}}Jt===!0&&(Xt.updateMultisampleRenderTarget(It),Xt.updateRenderTargetMipmap(It))}A.setRenderTarget(Pt,Ot,ee),A.setClearColor(H,Q),we!==void 0&&(Y.viewport=we),A.toneMapping=le}function Ga(D,W,tt){let Y=W.isScene===!0?W.overrideMaterial:null;for(let j=0,It=D.length;j<It;j++){let Ht=D[j],{object:Pt,geometry:Ot,group:ee}=Ht,le=Ht.material;le.allowOverride===!0&&Y!==null&&(le=Y),Pt.layers.test(tt.layers)&&pd(Pt,W,tt,Ot,le,ee)}}function pd(D,W,tt,Y,j,It){C!==null&&j.isNodeMaterial&&C.setObject(D,j),D.onBeforeRender(A,W,tt,Y,j,It),D.modelViewMatrix.multiplyMatrices(tt.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),j.onBeforeRender(A,W,tt,Y,D,It),j.transparent===!0&&j.side===cn&&j.forceSinglePass===!1?(j.side=In,j.needsUpdate=!0,A.renderBufferDirect(tt,W,Y,j,D,It),j.side=Ci,j.needsUpdate=!0,A.renderBufferDirect(tt,W,Y,j,D,It),j.side=cn):A.renderBufferDirect(tt,W,Y,j,D,It),D.onAfterRender(A,W,tt,Y,j,It)}function md(D){let W=0;for(let tt of D)tt.texture!==null&&W++;return W}function xo(D,W,tt){W.isScene!==!0&&(W=ie);let Y=Gt.get(D),j=b.state.lights,It=b.state.shadowsArray,Ht=j.state.version,Pt=at.getParameters(D,j.state,It,W,tt,b.state.lightProbeGridArray),Ot=at.getProgramCacheKey(Pt),ee=Y.programs;Y.environment=D.isMeshStandardMaterial||D.isMeshLambertMaterial||D.isMeshPhongMaterial?W.environment:null,Y.fog=W.fog;let le=D.isMeshStandardMaterial||D.isMeshLambertMaterial&&!D.envMap||D.isMeshPhongMaterial&&!D.envMap;Y.envMap=U.get(D.envMap||Y.environment,le),Y.envMapRotation=Y.environment!==null&&D.envMap===null?W.environmentRotation:D.envMapRotation,ee===void 0&&(D.addEventListener("dispose",xe),ee=new Map,Y.programs=ee,Y.programVariants=new Map);let we=ee.get(Ot);if(we!==void 0){if(Y.currentProgram===we&&Y.lightsStateVersion===Ht)return xd(D,Pt),we}else Pt.uniforms=at.getUniforms(D),C!==null&&D.isNodeMaterial&&C.build(D,tt,Pt),D.onBeforeCompile(Pt,A),we=at.acquireProgram(Pt,Ot),ee.set(Ot,we),Y.uniforms=Pt.uniforms;let Jt=Y.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(Jt.clippingPlanes=rt.uniform),xd(D,Pt),Y.needsLights=Fg(D),Y.lightsStateVersion=Ht,Y.needsLights&&(Jt.ambientLightColor.value=j.state.ambient,Jt.sunLights.value=j.state.sun,Jt.sunLightShadows.value=j.state.sunShadow,Jt.directionalLights.value=j.state.directional,Jt.directionalLightShadows.value=j.state.directionalShadow,Jt.spotLights.value=j.state.spot,Jt.spotLightShadows.value=j.state.spotShadow,Jt.rectAreaLights.value=j.state.rectArea,Jt.ltc_1.value=j.state.rectAreaLTC1,Jt.ltc_2.value=j.state.rectAreaLTC2,Jt.pointLights.value=j.state.point,Jt.pointLightShadows.value=j.state.pointShadow,Jt.hemisphereLights.value=j.state.hemi,Jt.sunShadowMatrix.value=j.state.sunShadowMatrix,Jt.sunShadowCascade.value=j.state.sunShadowCascade,Jt.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Jt.spotLightMatrix.value=j.state.spotLightMatrix,Jt.spotLightMap.value=j.state.spotLightMap,Jt.pointShadowMatrix.value=j.state.pointShadowMatrix),Y.numLightProbeGrids=md(b.state.lightProbeGridArray),Y.currentProgram=we,Y.uniformsList=null,we}function Dg(D,W,tt,Y,j){let It=Gt.get(D),Ht=It.currentProgram.id+","+Y+","+j,Pt=It.programVariants.get(Ht);return Pt===void 0?(Pt=xo(D,W,tt),It.programVariants.set(Ht,Pt)):(It.currentProgram=Pt,It.uniformsList=null,It.outputColorSpace=Y,It.toneMapping=j),Pt}function gd(D){if(D.uniformsList===null){let W=D.currentProgram.getUniforms();D.uniformsList=Jr.seqWithValue(W.seq,D.uniforms)}return D.uniformsList}function xd(D,W){let tt=Gt.get(D);tt.outputColorSpace=W.outputColorSpace,tt.batching=W.batching,tt.batchingColor=W.batchingColor,tt.instancing=W.instancing,tt.instancingColor=W.instancingColor,tt.instancingMorph=W.instancingMorph,tt.skinning=W.skinning,tt.morphTargets=W.morphTargets,tt.morphNormals=W.morphNormals,tt.morphColors=W.morphColors,tt.morphTargetsCount=W.morphTargetsCount,tt.numClippingPlanes=W.numClippingPlanes,tt.numIntersection=W.numClipIntersection,tt.vertexAlphas=W.vertexAlphas,tt.vertexTangents=W.vertexTangents,tt.toneMapping=W.toneMapping}function Ng(D,W,tt,Y,j){W.isScene!==!0&&(W=ie),Xt.resetTextureUnits();let It=W.fog,Ht=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?W.environment:null,Pt=O===null?A.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:Ae.workingColorSpace,Ot=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,ee=U.get(Y.envMap||Ht,Ot),le=Y.vertexColors===!0&&!!tt.attributes.color&&tt.attributes.color.itemSize===4,we=!!tt.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Jt=!!tt.morphAttributes.position,ve=!!tt.morphAttributes.normal,He=!!tt.morphAttributes.color,Ne=Ri;Y.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(Ne=A.toneMapping);let De=tt.morphAttributes.position||tt.morphAttributes.normal||tt.morphAttributes.color,dn=De!==void 0?De.length:0,Wt=Gt.get(Y),An=b.state.lights;if(ft===!0&&(vt===!0||D!==V)){let Ue=D===V&&Y.id===B;rt.setState(Y,D,Ue)}let Ce=!1,Ps=!1;Y.version===Wt.__version?Wt.needsLights&&Wt.lightsStateVersion!==An.state.version||j.isBatchedMesh&&Wt.batching===!1||!j.isBatchedMesh&&Wt.batching===!0||j.isBatchedMesh&&Wt.batchingColor===!0&&j._colorsTexture===null||j.isBatchedMesh&&Wt.batchingColor===!1&&j._colorsTexture!==null||j.isInstancedMesh&&Wt.instancing===!1||!j.isInstancedMesh&&Wt.instancing===!0||j.isSkinnedMesh&&Wt.skinning===!1||!j.isSkinnedMesh&&Wt.skinning===!0||j.isInstancedMesh&&Wt.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&Wt.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&Wt.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&Wt.instancingMorph===!1&&j.morphTexture!==null||Wt.envMap!==ee||Y.fog===!0&&Wt.fog!==It||Wt.numClippingPlanes!==void 0&&(Wt.numClippingPlanes!==rt.numPlanes||Wt.numIntersection!==rt.numIntersection)||Wt.vertexAlphas!==le||Wt.vertexTangents!==we||Wt.morphTargets!==Jt||Wt.morphNormals!==ve||Wt.morphColors!==He||Wt.morphTargetsCount!==dn||Wt.numLightProbeGrids!==md(b.state.lightProbeGridArray)?Ce=!0:(Wt.outputColorSpace!==Pt||Wt.toneMapping!==Ne)&&(Ps=!0):(Ce=!0,Wt.__version=Y.version);let pn=Wt.currentProgram;(Ce===!0||Ps===!0)&&(pn=Ps===!0?Dg(Y,W,j,Pt,Ne):xo(Y,W,j),C&&Y.isNodeMaterial&&C.onUpdateProgram(Y,pn,Wt));let Va=!1,is=!1,Ls=!1,Ee=pn.getUniforms(),rn=Wt.uniforms;if(dt.useProgram(pn.program)&&(Va=!0,is=!0,Ls=!0),Y.id!==B&&(B=Y.id,is=!0),Va||V!==D){dt.buffers.depth.getReversed()&&D.reversedDepth!==!0&&(D._reversedDepth=!0,D.updateProjectionMatrix()),Ee.setValue(G,"projectionMatrix",D.projectionMatrix),Ee.setValue(G,"viewMatrix",D.matrixWorldInverse);let Ke=Ee.map.cameraPosition;Ke!==void 0&&Ke.setValue(G,Bt.setFromMatrixPosition(D.matrixWorld)),Me.logarithmicDepthBuffer&&Ee.setValue(G,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&Ee.setValue(G,"isOrthographic",D.isOrthographicCamera===!0),V!==D&&(V=D,is=!0,Ls=!0)}if(Wt.needsLights&&(An.state.sunShadowMap.length>0&&Ee.setValue(G,"sunShadowMap",An.state.sunShadowMap,Xt),An.state.directionalShadowMap.length>0&&Ee.setValue(G,"directionalShadowMap",An.state.directionalShadowMap,Xt),An.state.spotShadowMap.length>0&&Ee.setValue(G,"spotShadowMap",An.state.spotShadowMap,Xt),An.state.pointShadowMap.length>0&&Ee.setValue(G,"pointShadowMap",An.state.pointShadowMap,Xt)),j.isSkinnedMesh){Ee.setOptional(G,j,"bindMatrix"),Ee.setOptional(G,j,"bindMatrixInverse");let Ue=j.skeleton;Ue&&(Ue.boneTexture===null&&Ue.computeBoneTexture(),Ee.setValue(G,"boneTexture",Ue.boneTexture,Xt))}j.isBatchedMesh&&(Ee.setOptional(G,j,"batchingTexture"),Ee.setValue(G,"batchingTexture",j._matricesTexture,Xt),Ee.setOptional(G,j,"batchingIdTexture"),Ee.setValue(G,"batchingIdTexture",j._indirectTexture,Xt),Ee.setOptional(G,j,"batchingColorTexture"),j._colorsTexture!==null&&Ee.setValue(G,"batchingColorTexture",j._colorsTexture,Xt));let ai=tt.morphAttributes;if((ai.position!==void 0||ai.normal!==void 0||ai.color!==void 0)&&F.update(j,tt,pn),(is||Wt.receiveShadow!==j.receiveShadow)&&(Wt.receiveShadow=j.receiveShadow,Ee.setValue(G,"receiveShadow",j.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&W.environment!==null&&(rn.envMapIntensity.value=W.environmentIntensity),rn.dfgLUT!==void 0&&(rn.dfgLUT.value=rM()),is){if(Ee.setValue(G,"toneMappingExposure",A.toneMappingExposure),Wt.needsLights&&Ug(rn,Ls),It&&Y.fog===!0&&At.refreshFogUniforms(rn,It),At.refreshMaterialUniforms(rn,Y,$,ct,b.state.transmissionRenderTarget[D.id]),Wt.needsLights&&Wt.numLightProbeGrids>0){let Ue=_,Ke=0;for(let yi of b.state.lightProbeGridArray)yi.texture!==null&&(Ue.textures[Ke]=yi.texture,Ue.min[Ke]=yi.boundingBox.min,Ue.max[Ke]=yi.boundingBox.max,Ue.resolution[Ke]=yi.resolution,Ue.intensity[Ke]=yi.intensity,Ke++);for(let yi in Ue)Ue[yi].length=Ke;rn.probesSH.value=Ue.textures,rn.probesMin.value=Ue.min,rn.probesMax.value=Ue.max,rn.probesResolution.value=Ue.resolution,rn.probesIntensity.value=Ue.intensity}Jr.upload(G,gd(Wt),rn,Xt)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Jr.upload(G,gd(Wt),rn,Xt),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&Ee.setValue(G,"center",j.center),Ee.setValue(G,"modelViewMatrix",j.modelViewMatrix),Ee.setValue(G,"normalMatrix",j.normalMatrix),Ee.setValue(G,"modelMatrix",j.matrixWorld),Y.uniformsGroups!==void 0){let Ue=Y.uniformsGroups;for(let Ke=0,yi=Ue.length;Ke<yi;Ke++){let _d=Ue[Ke];Tt.update(_d,pn),Tt.bind(_d,pn)}}return pn}function Ug(D,W){D.ambientLightColor.needsUpdate=W,D.sunLights.needsUpdate=W,D.sunLightShadows.needsUpdate=W,D.directionalLights.needsUpdate=W,D.directionalLightShadows.needsUpdate=W,D.pointLights.needsUpdate=W,D.pointLightShadows.needsUpdate=W,D.spotLights.needsUpdate=W,D.spotLightShadows.needsUpdate=W,D.rectAreaLights.needsUpdate=W,D.hemisphereLights.needsUpdate=W}function Fg(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(D,W,tt){let Y=Gt.get(D);Y.__autoAllocateDepthBuffer=D.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),Gt.get(D.texture).__webglTexture=W,Gt.get(D.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:tt,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(D,W){let tt=Gt.get(D);tt.__webglFramebuffer=W,tt.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(D,W=0,tt=0){O=D,z=W,N=tt;let Y=null,j=!1,It=!1;if(D){let Pt=Gt.get(D);if(Pt.__useDefaultFramebuffer!==void 0){dt.bindFramebuffer(G.FRAMEBUFFER,Pt.__webglFramebuffer),X.copy(D.viewport),J.copy(D.scissor),Z=D.scissorTest,dt.viewport(X),dt.scissor(J),dt.setScissorTest(Z),B=-1;return}else if(Pt.__webglFramebuffer===void 0)Xt.setupRenderTarget(D);else if(Pt.__hasExternalTextures)Xt.rebindTextures(D,Gt.get(D.texture).__webglTexture,Gt.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){let le=D.depthTexture;if(Pt.__boundDepthTexture!==le){if(le!==null&&Gt.has(le)&&(D.width!==le.image.width||D.height!==le.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Xt.setupDepthRenderbuffer(D)}}let Ot=D.texture;(Ot.isData3DTexture||Ot.isDataArrayTexture||Ot.isCompressedArrayTexture)&&(It=!0);let ee=Gt.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(ee[W])?Y=ee[W][tt]:Y=ee[W],j=!0):D.samples>0&&Xt.useMultisampledRTT(D)===!1?Y=Gt.get(D).__webglMultisampledFramebuffer:Array.isArray(ee)?Y=ee[tt]:Y=ee,X.copy(D.viewport),J.copy(D.scissor),Z=D.scissorTest}else X.copy(wt).multiplyScalar($).round(),J.copy(Vt).multiplyScalar($).round(),Z=qt;if(tt!==0&&(Y=I),dt.bindFramebuffer(G.FRAMEBUFFER,Y)&&dt.drawBuffers(D,Y),dt.viewport(X),dt.scissor(J),dt.setScissorTest(Z),j){let Pt=Gt.get(D.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+W,Pt.__webglTexture,tt)}else if(It){let Pt=W;for(let Ot=0;Ot<D.textures.length;Ot++){let ee=Gt.get(D.textures[Ot]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+Ot,ee.__webglTexture,tt,Pt)}}else if(D!==null&&tt!==0){let Pt=Gt.get(D.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Pt.__webglTexture,tt)}B=-1};function yd(D){let W=Gt.get(D);return(W.__readFormat!==D.format||W.__readType!==D.type)&&(W.__readFormat=D.format,W.__readType=D.type,W.__formatReadable=Me.textureFormatReadable(D.format),W.__typeReadable=Me.textureTypeReadable(D.type)),W}this.readRenderTargetPixels=function(D,W,tt,Y,j,It,Ht,Pt=0){if(!(D&&D.isWebGLRenderTarget)){se("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ot=Gt.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Ht!==void 0&&(Ot=Ot[Ht]),Array.isArray(Ot)&&(Ot=Ot[0]),Ot){let ee=dt.getBoundFramebuffer(G.READ_FRAMEBUFFER);dt.bindFramebuffer(G.READ_FRAMEBUFFER,Ot);try{let le=D.textures[Pt],we=le.format,Jt=le.type;D.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Pt);let ve=yd(le);if(ve.__formatReadable===!1){se("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ve.__typeReadable===!1){se("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=D.width-Y&&tt>=0&&tt<=D.height-j&&G.readPixels(W,tt,Y,j,yt.convert(we),yt.convert(Jt),It)}finally{dt.bindFramebuffer(G.READ_FRAMEBUFFER,ee)}}},this.readRenderTargetPixelsAsync=async function(D,W,tt,Y,j,It,Ht,Pt=0){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ot=Gt.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Ht!==void 0&&(Ot=Ot[Ht]),Array.isArray(Ot)&&(Ot=Ot[0]),Ot)if(W>=0&&W<=D.width-Y&&tt>=0&&tt<=D.height-j){let ee=dt.getBoundFramebuffer(G.READ_FRAMEBUFFER);dt.bindFramebuffer(G.READ_FRAMEBUFFER,Ot);let le=D.textures[Pt],we=le.format,Jt=le.type;D.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Pt);let ve=yd(le);if(ve.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ve.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let He=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,He),G.bufferData(G.PIXEL_PACK_BUFFER,It.byteLength,G.STREAM_READ),G.readPixels(W,tt,Y,j,yt.convert(we),yt.convert(Jt),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),dt.bindFramebuffer(G.READ_FRAMEBUFFER,ee);let Ne=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await cp(G,Ne,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,He),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,It),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(He),G.deleteSync(Ne),It}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(D,W=null,tt=0){let Y=Math.pow(2,-tt),j=Math.floor(D.image.width*Y),It=Math.floor(D.image.height*Y),Ht=W!==null?W.x:0,Pt=W!==null?W.y:0;Xt.setTexture2D(D,0),dt.activeTexture(G.TEXTURE0),G.copyTexSubImage2D(G.TEXTURE_2D,tt,0,0,Ht,Pt,j,It),dt.unbindTexture()},this.copyTextureToTexture=function(D,W,tt=null,Y=null,j=0,It=0){let Ht,Pt,Ot,ee,le,we,Jt,ve,He,Ne=D.isCompressedTexture?D.mipmaps[It]:D.image;if(tt!==null)Ht=tt.max.x-tt.min.x,Pt=tt.max.y-tt.min.y,Ot=tt.isBox3?tt.max.z-tt.min.z:1,ee=tt.min.x,le=tt.min.y,we=tt.isBox3?tt.min.z:0;else{let Ee=Math.pow(2,-j);Ht=Math.floor(D.width*Ee),Pt=Math.floor(D.height*Ee),D.isDataArrayTexture?Ot=Ne.depth:D.isData3DTexture?Ot=Math.floor(Ne.depth*Ee):Ot=1,ee=0,le=0,we=0}Y!==null?(Jt=Y.x,ve=Y.y,He=Y.z):(Jt=0,ve=0,He=0);let De=yt.convert(W.format),dn=yt.convert(W.type),Wt;W.isData3DTexture?(Xt.setTexture3D(W,0),Wt=G.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(Xt.setTexture2DArray(W,0),Wt=G.TEXTURE_2D_ARRAY):(Xt.setTexture2D(W,0),Wt=G.TEXTURE_2D),dt.activeTexture(G.TEXTURE0),dt.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,W.flipY),dt.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),dt.pixelStorei(G.UNPACK_ALIGNMENT,W.unpackAlignment);let An=dt.getParameter(G.UNPACK_ROW_LENGTH),Ce=dt.getParameter(G.UNPACK_IMAGE_HEIGHT),Ps=dt.getParameter(G.UNPACK_SKIP_PIXELS),pn=dt.getParameter(G.UNPACK_SKIP_ROWS),Va=dt.getParameter(G.UNPACK_SKIP_IMAGES);dt.pixelStorei(G.UNPACK_ROW_LENGTH,Ne.width),dt.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Ne.height),dt.pixelStorei(G.UNPACK_SKIP_PIXELS,ee),dt.pixelStorei(G.UNPACK_SKIP_ROWS,le),dt.pixelStorei(G.UNPACK_SKIP_IMAGES,we);let is=D.isDataArrayTexture||D.isData3DTexture,Ls=W.isDataArrayTexture||W.isData3DTexture;if(D.isDepthTexture){let Ee=Gt.get(D),rn=Gt.get(W),ai=Gt.get(Ee.__renderTarget),Ue=Gt.get(rn.__renderTarget);dt.bindFramebuffer(G.READ_FRAMEBUFFER,ai.__webglFramebuffer),dt.bindFramebuffer(G.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer);for(let Ke=0;Ke<Ot;Ke++)is&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Gt.get(D).__webglTexture,j,we+Ke),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Gt.get(W).__webglTexture,It,He+Ke)),G.blitFramebuffer(ee,le,ee+Ht,le+Pt,Jt,ve,Jt+Ht,ve+Pt,G.DEPTH_BUFFER_BIT,G.NEAREST);dt.bindFramebuffer(G.READ_FRAMEBUFFER,null),dt.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(j!==0||D.isRenderTargetTexture||Gt.has(D)){let Ee=Gt.get(D),rn=Gt.get(W);dt.bindFramebuffer(G.READ_FRAMEBUFFER,L),dt.bindFramebuffer(G.DRAW_FRAMEBUFFER,P);for(let ai=0;ai<Ot;ai++)is?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ee.__webglTexture,j,we+ai):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Ee.__webglTexture,j),Ls?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,rn.__webglTexture,It,He+ai):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,rn.__webglTexture,It),j!==0?G.blitFramebuffer(ee,le,ee+Ht,le+Pt,Jt,ve,Jt+Ht,ve+Pt,G.COLOR_BUFFER_BIT,G.NEAREST):Ls?G.copyTexSubImage3D(Wt,It,Jt,ve,He+ai,ee,le,Ht,Pt):G.copyTexSubImage2D(Wt,It,Jt,ve,ee,le,Ht,Pt);dt.bindFramebuffer(G.READ_FRAMEBUFFER,null),dt.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else Ls?D.isDataTexture||D.isData3DTexture?G.texSubImage3D(Wt,It,Jt,ve,He,Ht,Pt,Ot,De,dn,Ne.data):W.isCompressedArrayTexture?G.compressedTexSubImage3D(Wt,It,Jt,ve,He,Ne.width,Ne.height,Ot,De,Ne.data):G.texSubImage3D(Wt,It,Jt,ve,He,Ht,Pt,Ot,De,dn,Ne):D.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,It,Jt,ve,Ht,Pt,De,dn,Ne.data):D.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,It,Jt,ve,Ne.width,Ne.height,De,Ne.data):G.texSubImage2D(G.TEXTURE_2D,It,Jt,ve,Ht,Pt,De,dn,Ne);dt.pixelStorei(G.UNPACK_ROW_LENGTH,An),dt.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Ce),dt.pixelStorei(G.UNPACK_SKIP_PIXELS,Ps),dt.pixelStorei(G.UNPACK_SKIP_ROWS,pn),dt.pixelStorei(G.UNPACK_SKIP_IMAGES,Va),It===0&&W.generateMipmaps===!0&&W.mipmapsAutoUpdate===!0&&G.generateMipmap(Wt),dt.unbindTexture()},this.initRenderTarget=function(D){Gt.get(D).__webglFramebuffer===void 0&&Xt.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?Xt.setTextureCube(D,0):D.isData3DTexture?Xt.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?Xt.setTexture2DArray(D,0):Xt.setTexture2D(D,0),dt.unbindTexture()},this.resetState=function(){z=0,N=0,O=null,dt.reset(),bt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ae._getUnpackColorSpace()}};var du=new Map;function oM(n){let t=n.type==="SphereGeometry",e=t?n.parameters.widthSegments:n.userData.columns;if(!e||!n.index)return null;let i=t?n.parameters.heightSegments:n.attributes.position.count/e-1,s=!t&&n.index.array[1]===e,r=[t,e,i,s].join("/");if(du.has(r))return du.get(r);let o=n.index.array,c=new Int32Array(n.attributes.position.count);c.fill(-1);for(let d=0;d<o.length;d++)c[o[d]]=d;let a=t?e+1:e,l=[],f=e>=30?4:e>=12?2:1,u=i>=18?3:2;for(let d=0;d<i;d+=u){let g=Math.min(i,d+u);for(let x=0;x<e;x+=f){let M=Math.min(e,x+f)%(t?e+1:e),h=c[d*a+x],m=c[d*a+M],y=c[g*a+x],v=c[g*a+M];t?(d>0&&l.push(m,h,v),g<i&&l.push(h,y,v)):s?l.push(h,y,m,m,y,v):l.push(h,m,y,m,v,y)}}return du.set(r,l),l}function Kp(n,t){let e=[],i=0;for(let r of t){let o=r.index?.count??r.attributes.position.count,c=oM(r);if(c)for(let a of c)e.push(i+a);else for(let a=0;a<o;a++)e.push(i+a);i+=o}if(e.length>=i*.85)return;let s=new Pe;for(let r of["position","normal","color"]){let o=n.attributes[r].array,c=new Float32Array(e.length*3);for(let a=0;a<e.length;a++){let l=e[a]*3;c[a*3]=o[l],c[a*3+1]=o[l+1],c[a*3+2]=o[l+2]}s.setAttribute(r,new Je(c,3))}return s}function $p(n,t){let e=[];n.traverse(s=>{s.userData.coarse&&e.push({node:s,geometry:s.geometry,original:s.material})});let i=!1;return s=>{let o=n.scale.y*2.25*s.projectionMatrix.elements[5]/(2*Math.max(1,s.position.distanceTo(n.position)))<(i?.165:.13);if(o!==i){i=o;for(let{node:c,geometry:a,original:l}of e)c.geometry=i?c.userData.coarse:a,c.material=i?t:l}}}var $i=256,wa=new Uint8Array($i*$i*4),Ki=Math.sin;for(let n=0;n<$i;n++)for(let t=0;t<$i;t++){let e=t/$i,i=n/$i,s=1;if(n>=68){let o=(n-68)/187,c=2*Math.PI*(e+.011*Ki(7*o+e*12.566)+.007*Ki(o*12)),a=Math.exp(-((o-.34+.032*Ki(3*c))**2)*130);s=.778+.186*(.5+.26*Ki(23*c+2*o)+.16*Ki(33*c-3*o)+.08*Ki(49*c))+.166*a-.084*Math.exp(-o*11)-.06*o*o}else n>=8&&n<60&&(s=n>12&&n<16&&t%16<11?.53:.946-.07*Math.exp(-((n-18)**2)/8)+.025*Ki(1.57*t)*Ki(n*1.57)+.025*Ki(n*.17));let r=4*(n*$i+t);wa[r]=wa[r+1]=wa[r+2]=Math.min(255,Math.round(s*255)),wa[r+3]=255}var ys=new Br(wa,$i,$i);ys.magFilter=Qe;ys.minFilter=Zi;ys.generateMipmaps=!0;ys.needsUpdate=!0;function Un(n,t,e=!1){if(!n?.index)return;let i=n.attributes.position.count,s=i/t-1,r=n.index.array,o=new Float32Array(r.length*2);for(let c=0;c<r.length;c+=3){let a=r[c]%t===t-1||r[c+1]%t===t-1||r[c+2]%t===t-1;for(let l=c;l<c+3;l++){let f=r[l],u=f%t,d=Math.floor(f/t)/s;o[l*2]=a&&u===0?1:u/t,o[l*2+1]=e?(10+46*d)/256:(69+185*d)/256}}n.userData.detailUV=new Kt(o,2)}function Qp(n){return{...n,sweep(t,e,i,s=16){let r=n.sweep(t,e,i,s);return i.some(o=>o[3]>.036)&&Un(r?.geometry,s),r}}}function tm({world:n,group:t,ball:e,box:i,combinePet:s}){let r=new Map;function o(p){let w=t(n);return w.name=p+"Visit",w.visible=!1,r.set(p,[w]),w}let c=o("tea");e(c,16774103,0,0,0,.103,.077,.097),e(c,11360326,0,.055,0,.079,.016,.075),e(c,15579725,0,-.056,0,.084,.023,.083);let a=o("library");for(let p of[-1,1]){let w=t(a,p*.089,0,0);w.rotation.y=-p*.39,i(w,8605327,0,0,0,.183,.21,.036),i(w,16770492,0,.009,-.023,.17,.198,.021),i(w,16764531,0,.055,.02,.118,.009,.006)}let l=o("flowers");for(let p of[-1,0,1]){let w=t(l,p*.071,.038-.039*Math.abs(p),0);w.rotation.z=-p*.43,i(w,5411939,0,-.065,0,.014,.146,.012);for(let T=0;T<5;T++){let A=T*2*Math.PI/5;e(w,p===0?16751301:13079039,.037*Math.cos(A),.037*Math.sin(A),0,.031)}e(w,16764240,0,0,.023,.024)}let f=o("sled");i(f,14242146,0,0,0,.293,.212,.231),i(f,16765284,0,0,0,.058,.217,.235),i(f,16765284,0,.054,0,.296,.034,.234);let u=o("cafe");e(u,16770760,0,0,0,.191,.025,.142);for(let p of[-1,0,1])i(u,14191170,0,.045,.061*p,.255,.046,.048).rotation.z=p*.09;let d=o("chart");i(d,16772547,0,0,0,.32,.014,.227);for(let p of[-1,1])i(d,12551502,p*.159,0,0,.032,.037,.251);for(let p=0;p<7;p++)e(d,p===6?15356247:4752770,-.12+p*.038,.013,.05*Math.sin(p),.011);let g=o("ice");e(g,14653781,0,0,0,.055,.101,.055);for(let p of[-1,1])e(g,p===1?16752576:15466483,.034*p,.101+.036*p,0,.072);let x=o("market");i(x,6665410,0,0,0,.227,.18,.17),i(x,16768928,0,0,0,.041,.19,.181),i(x,16768928,0,.04,0,.232,.027,.181);for(let p of[-1,1])e(x,16757862,p*.047,.11,0,.058,.026,.035).rotation.z=p*.4;let M=o("scope");i(M,9458742,0,0,0,.197,.051,.081);for(let p of[-1,1])e(M,4669544,p*.091,0,0,.077,.077,.142),e(M,16173945,p*.091,0,.084,.079,.079,.052),e(M,7589353,p*.091,0,.118,.057,.057,.035);for(let[p]of r.values())s(p);let h=t(a);i(h,16773587,.078,0,-.016,.156,.197,.008),s(h);let m=t(c);for(let p=0;p<3;p++)e(m,16774118,(p-1)*.029,.091+p*.039,0,.011,.022,.011);s(m);let y=new k,v=new Map,_=new Dn;_.moveTo(0,-.1),_.bezierCurveTo(-.26,.053,-.07,.167,0,.066),_.bezierCurveTo(.07,.167,.26,.053,0,-.1);let S=new di(_,{depth:.025,bevelEnabled:!1,curveSegments:9}),b=[];return function(w,T,A,E){v.clear();for(let C of r.values())for(let I of C)I.visible=!1;for(let{state:C,actor:I,occupied:L}of w){let{at:P,age:z,effectWeight:N}=C,O=r.get(P);if(!O||N<=.01)continue;let B=v.get(P)??0;v.set(P,B+1),O[B]||(O[B]=O[0].clone(),n.add(O[B]));let V=O[B];V.visible=!0,I.palm(L?-L:1,V.position),L||V.position.lerp(I.palm(-1,y),.5),n.worldToLocal(V.position);let X=I.root.scale.y;V.scale.setScalar(X*N*(L?.83:1));let J=P==="chart"?.31:P==="scope"?-.22:P==="library"?-.35:0;if(V.rotation.set(J,C.yaw,.037*Math.sin(z*3),"YXZ"),V.position.y+=X*(P==="cafe"?.065:P==="flowers"?.087:P==="chart"?.052:.023),P==="sled"){let Z=Math.max(0,Math.min(1,(z/C.activity.duration-.66)/.19)),H=Z*Z*(3-2*Z),Q=C.position[0]<-1.8;y.set(Q?-1.47:-1.01,Q?1.45:1.36,Q?-17.62:-17.69),V.position.lerp(y,H),V.position.y+=1.5*Z*(1-Z),V.rotation.y+=(.14-C.yaw)*H}if(P==="tea"&&(V.rotation.x-=.21*Math.max(0,Math.cos(z*3.18)),V.children.at(-1).position.y=.022*Math.sin(z*3)),P==="library"){let Z=z/2.45%1;V.children.at(-1).rotation.y=.38+2.38*(Z*Z*(3-2*Z))}}for(let C of b)C&&(C.visible=!1);for(let[C,I]of T.entries()){let L=(I.social.age-1.32)/2.36;if(L<=0||L>=1)continue;b[C]||(b[C]=new Ge(S,new an({toneMapped:!1})),n.add(b[C]));let P=b[C],z=I.position,N=I.social.other;P.visible=!0,P.material.color.set(I.social.tint??"#ff90b5"),P.position.set((z[0]+N[0])/2,(z[1]+N[1])/2+1.7+.76*L,(z[2]+N[2])/2),P.scale.setScalar(1.22*Math.sin(Math.PI*L)**.55),P.quaternion.copy(E.quaternion),P.rotateZ(.14*Math.sin(A*6))}}}var $r=Object.freeze({jaw:.188,cheekWidth:.326,temple:.411,browWidth:.444,headWidth:1,contour:"dragon"});function Kl({jaw:n=.181,cheekWidth:t=.318,temple:e=.408,browWidth:i=.444,depth:s=.452,chinZ:r=.042,contour:o}={}){return o==="oval"?[[-.331,0,.278,.278],[-.325,.061,.315,.114],[-.313,n*.69,.344,-.043],[-.292,n,.372,-.157],[-.245,t,.407,-.261],[-.19,e*.849,.423,-.346],[-.153,e*.951,.427,-.384],[-.097,e,.419,-.419],[-.025,i*.975,s-.009,-.45],[.068,i,.448,-.466],[.22,i*.912,.396,-.448],[.374,i*.578,.256,-.306],[.44,0,-.02,-.02]].map(([c,a,l,f])=>[c,a,(l-f)/2,(l+f)/2]):[[-.356,0,0,r],[-.346,n*.69,.192,r],[-.323,n,.268,r],[-.27,t,.344,.032],[-.18,e,.41,.016],[-.036,i,s],[.13,i*.978,.448,-.006],[.279,i*.828,.369,-.016],[.402,.19,.223,-.019],[.44,0,0,-.02]]}function em({lock:n},t,e,i=0){if(i){let s=n(t,e,[[.695,.19,.141],[.754,.195,.15],[.8,.158,.133],[.835,.127,.119],[.86,.113,.108],[.902+i,.111,.108],[.956+i,.124,.12],[.989+i,.058,.065]],24);if(!s)return;s.name="neck";let r=s.geometry,o=r.attributes.position,c=[],a=new St(16769492),l=new St(13535366),f=new St;for(let u=0;u<o.count;u++){let d=Math.max(0,Math.min(1,(o.getY(u)-.836)/(.085+i)));f.copy(a).lerp(l,.78*d*d*(3-2*d)).toArray(c,3*u)}r.setAttribute("color",new Kt(c,3));return}n(t,e,[[.695,.19,.141],[.755,.185,.146],[.801,.132,.121],[.844,.105,.102],[.902,.106,.107],[.956,.128,.128],[.989,.058,.065]],24)}function nm(n,t,e){let i=n.group(t);i.name="hairRoot";let s=(e.hairWidth??e.browWidth??.444)/.483;return e.contour==="oval"&&(i.position.y=.024),i.scale.set(s,e.contour==="oval"?.967:1,1.013),i}var im=[2,2,2,4,5,6,6,4,4,3,3,3],jl=(n,t)=>Math.exp(-(n*n)/(t*t));function pu(n,{fullness:t=0,contour:e,eyeY:i=.09,noseDepth:s=.019}){if(!t&&e!=="oval")return;let r=n.attributes.position;for(let o=0;o<r.count;o++){let c=r.getX(o),a=r.getY(o),l=r.getZ(o);if(e==="oval"&&a<-.14){let u=Math.min(1,Math.max(0,(.313-l)/.37)),d=Math.min(1,(-a-.14)/.19);r.setY(o,a+.083*u*u*(3-2*u)*d)}if(l<=0)continue;let f=t*jl(Math.abs(c)-.228,.108)*jl(a+.178,.084);if(e==="oval"){let u=a+i+.068;f+=s*jl(c,.066)*jl(u,u>0?.02:.036)}r.setZ(o,l+f*Math.min(1,l/.28))}n.computeVertexNormals()}var sm={home:"camp",yaw:.12,choices:{camp:["stage"],stage:["ice","piano","fountain","camp"],ice:["piano","stage"],piano:["ice","stage"],fountain:["stage"]},activities:{camp:{label:"\uC190 \uB179\uC774\uAE30",duration:7.3,angle:-1.83},stage:{label:"\uACF5\uB8E1 \uB304\uC2A4",duration:6.4},piano:{label:"\uAC74\uBC18 \uB450\uB4DC\uB9AC\uAE30",duration:5.8,angle:1.1},ice:{label:"\uC544\uC774\uC2A4\uD06C\uB9BC \uACE0\uB974\uAE30",duration:5.1,angle:1.72},fountain:{label:"\uBB3C\uC7A5\uAD6C",duration:5.6,angle:-1.18}}};function rm(n,t){let{at:e,weight:i,age:s}=t,r=Math.sin(s*7);n.reach=n.playKeys=n.scoop=n.point=0,e==="stage"?(n.claw=n.grin=n.raise=i,n.pounce=i*r,n.roll+=.13*i*r,n.tilt-=.18*i*r,n.lift+=.095*i*Math.max(0,Math.cos(s*7))**2,n.crouch+=.045*i*(1-Math.cos(s*7)),n.spread=.07*i,n.legYaw=.33*i,n.smile+=.5*i):e==="camp"?(n.reach=i,n.nod+=i*(.18+.05*r),n.crouch+=.06*i,n.blink*=1-.91*i,n.smile+=.28*i):e==="piano"?(n.playKeys=i,n.roll+=.07*i*r,n.nod+=i*(.13+.065*r),n.smile+=.38*i):e==="ice"?(n.point=i,n.surprise=i*Math.max(0,Math.sin(s*2)),n.tilt+=.24*i*Math.sin(s*2),n.nod-=.14*i):e==="fountain"&&(n.scoop=i,n.crouch+=i*(.11+.066*r),n.nod+=i*(.14+.12*r),n.laugh+=.45*i*Math.max(0,-r)),n.beat=r}function om(n,t,e){n.claw=t("roar"),n.pounce=n.claw*Math.sin(e*6.2),n.crouch+=.074*n.claw+.021*n.pounce,n.spread=.058*n.claw*(1-n.walk),n.legYaw=.39*n.claw,n.tilt+=.16*n.claw+.079*n.pounce,n.roll+=.052*n.pounce,n.nod+=.05*n.pounce,n.brow+=.34*n.claw,n.smile+=.52*n.claw,n.raise=n.grin=n.claw}function am({arm:n,elbow:t,wrist:e,fingers:i,sign:s},{claw:r,pounce:o,reach:c=0,playKeys:a=0,scoop:l=0,point:f=0,beat:u=0}){let d=o*(s===1?1:-.58);n.position.z+=.058*r,n.scale.set(.72+.19*r,.88+.11*r,.75+.16*r),e.scale.setScalar(1+.37*r),n.rotation.y+=s*.07*r,n.rotation.z+=s*.13*r,n.rotation.x-=1.26*r+.16*d,t.rotation.x+=-.92*r+.12*d,t.rotation.z-=s*.42*r,e.rotation.x+=-.61*r+.2*d,e.rotation.z+=s*.21*r;let g=a*s*u,x=s===1?f:0;n.rotation.z-=s*(c*.32+a*.22+l*.19),n.rotation.x-=c*1.05+a*1.29+.19*g+l*(1.01-.48*u)+x*1.63,t.rotation.x-=c*(.68+.13*u)+a*.48+l*.16+x*.63,e.rotation.x+=.58*a+.35*l,i.rotation.x+=.44*x+.23*c,i.rotation.x+=.55*r+.22*d}var aM;function cM(){let n=document.createElement("canvas"),t=512;n.width=n.height=t;let e=n.getContext("2d");e.scale(1,4);let i=e.createLinearGradient(0,0,0,128);for(let[a,l]of[[0,"#d09b43"],[.18,"#ffe7a1"],[.5,"#ffefb9"],[1,"#edb758"]])i.addColorStop(a,l);e.fillStyle=i,e.fillRect(0,0,512,128);for(let a=0;a<128;a+=4)e.fillStyle="#b1652410",e.fillRect(0,a,512,1);for(let a of[3,118]){e.fillStyle="#386048",e.fillRect(0,a,512,7);for(let l=0;l<512;l+=14)e.fillStyle="#b0753b",e.fillRect(l,a===3?15:111,8,2)}function s(a,l,f){e.save(),e.translate(a,l),e.rotate(-.63),e.fillStyle=f,e.fill(new Path2D("M-39 7 Q-58 4 -60 -14 Q-63 -42 -40 -40 L-34 -51 L-21 -40 L-10 -48 L-6 -34 Q1 -24 -6 -12 L-3 -1 Q19 -10 32 8 Q44 19 56 4 Q54 27 30 27 L27 41 L13 41 L11 30 L-9 30 L-12 41 L-26 41 Z")),e.fillStyle="#253342",e.beginPath(),e.arc(-43,-24,5,0,Math.PI*2),e.fill(),e.fillStyle="#fffae6",e.fillRect(-29,-18,8,7),e.restore()}s(130,64,"#4389a2"),s(330,66,"#579759"),e.fillStyle="#d68b39",e.fill(new Path2D("M223 28 L232 53 L253 62 L232 70 L223 95 L214 70 L192 62 L214 53 Z")),e.fillStyle="#ea7863",e.fill(new Path2D("M438 90 C366 55 421 21 435 50 C461 12 493 51 438 90"));let r=new Qn(n);r.colorSpace=$e;let o=new an({map:r,side:cn,toneMapped:!1}),c;return o.userData.portrait={size:t,read:()=>c??=new Uint32Array(e.getImageData(0,0,t,t).data.buffer)},o}function cm(n,{body:t}){if(typeof document>"u")return;let e=new ti(1,1,24,4),{position:i,uv:s}=e.attributes;for(let o=0;o<i.count;o++){let c=s.getX(o),a=s.getY(o)-.5,l=-.234+.445*c+.084*a,f=.826-.383*c+.106*a,u=.309-.084*(2*c-1)**2+.016*Math.sin(c*5)-.015*a*a;i.setXYZ(o,l,f,u)}e.computeVertexNormals();let r=new Ge(e,aM??=cM());r.name="ddddragon-scout-sash",t.add(r)}function $l(n,t=56){n.userData.deforming=!0;let e;return(i,s,r=0,o=0)=>{e||(e=n.children.map(({geometry:c})=>{let{position:a,normal:l}=c.attributes;c.computeBoundingSphere(),c.boundingSphere.center.set(0,0,0),c.boundingSphere.radius=1.42;let f=Array.from({length:64},()=>[]);for(let u=0;u<a.count;u++)f[Math.min(63,Math.max(0,Math.round(-a.getZ(u)*t)))].push(u);return{position:a,normal:l,bins:f,base:a.clone(),norm:l.clone()}}));for(let{position:c,normal:a,bins:l,base:f,norm:u}of e){let d=0,g=0;for(let x=0;x<64;x++){let M=x/63,h=Math.min(1,x/7)*(r+o*M+s*Math.sin(i-M*1.19)*(.32+1.05*M)),m=Math.cos(h),y=Math.sin(h);for(let v of l[x]){let _=f.getX(v),S=f.getZ(v)+x/t;c.setXYZ(v,d+m*_+y*S,f.getY(v),g-y*_+m*S),a.setXYZ(v,m*u.getX(v)+y*u.getZ(v),u.getY(v),-y*u.getX(v)+m*u.getZ(v))}d-=y/t,g-=m/t}c.needsUpdate=a.needsUpdate=!0}}}function lm({group:n,oval:t,sweep:e},i,s){let r=[];t(i,15239520,0,.064,-.139,.523,.475,.423),t(i,s,0,.24,-.019,.515,.345,.455);for(let o=-3;o<=3;o++){let c=o*.455,a=Math.cos(c),l=Math.sin(c);e(i,o%2?16160876:16425845,[[.17*l,.463,-.17*a,.068],[.406*l,.248,-.423*a,.147],[.445*l,-.062,-.486*a,.15],[.451*l,-.319,-.429*a,.113],[.394*l,-.429+.025*Math.sin(o*2),-.342*a,.058],[.314*l,-.474+.038*Math.sin(o*2),-.274*a,0]])}for(let o of[-1,1]){let c=n(i,.426*o,.135,-.116);r.push({side:o,tuft:c});let a=(l,f,u)=>e(l,f,u.map(([d,...g])=>[o*d,...g]),20);a(c,16761244,[[.009,.037,.021,.013],[.152,.02,.065,.032],[.218,-.096,.103,.024],[.221,-.185,.109,.011],[.202,-.222,.093,0]]),a(c,16754813,[[0,0,0,.049],[.092,.001,.011,.096],[.174,-.132,.034,.103,.129],[.17,-.245,.036,.072],[.128,-.33,.03,0]]),a(c,16159591,[[.023,.015,-.005,.048],[.073,-.153,.009,.112],[.111,-.309,.013,.085],[.17,-.4,.032,.044],[.254,-.379,.045,0]]),a(c,16759699,[[.05,.033,.049,0],[.125,-.023,.099,.034,.026],[.176,-.124,.148,.028,.017],[.17,-.22,.123,0]]),a(c,16755846,[[.036,-.116,.022,.035],[.093,-.275,.051,.061],[.091,-.386,.078,.036],[.154,-.48,.102,0]]),a(i,16095082,[[.31,.346,.062,.035],[.441,.202,.118,.091,.137],[.473,-.042,.127,.082,.144],[.447,-.241,.119,.074,.111],[.373,-.376,.107,0]]),a(i,16754295,[[.071,.449,.156,.061],[.284,.317,.243,.139,.124],[.422,.087,.258,.129,.143],[.447,-.129,.231,.112,.135],[.399,-.285,.22,.073,.095],[.292,-.364,.25,0]]),a(i,s,[[.075,.448,.212,.043],[.256,.315,.328,.091,.068],[.367,.113,.365,.086,.067],[.399,-.081,.352,.076,.064],[.362,-.208,.347,.046,.042],[.278,-.256,.344,0]]),a(i,16758154,[[.004,.441,.232,.038],[.15,.289,.384,.113,.079],[.227,.13,.423,.101,.063],[.283,.021,.41,.056,.04],[.355,-.051,.378,0]])}return e(i,s,[[-.055,.458,.245,.06],[-.069,.32,.392,.135,.084],[-.038,.155,.461,.14,.084],[.006,.012,.472,.091,.051],[.056,-.099,.46,0]],24),e(i,16773081,[[-.053,.378,.415,0],[-.092,.265,.488,.033,.02],[-.08,.137,.536,.04,.02],[-.028,.065,.537,.029,.015],[.055,.029,.513,0]],18),(o,c)=>{for(let{tuft:a,side:l}of r)a.rotation.y=-.53*c.trail,a.rotation.z=-.38*c.swayLag+l*(.028*Math.sin(2.25*o)+.08*Math.abs(c.swing)+.045*c.raise)-.32*c.tilt,a.rotation.x=.055*Math.sin(2*o+l)+.28*c.step}}function fm({group:n,sweep:t},e,{leaf:i,gold:s}){let r=n(e);t(r,i,[[0,0,0,.078],[0,-.097,-.145,.137],[0,-.295,-.301,.155],[0,-.494,-.488,.131],[0,-.574,-.704,.094],[0,-.556,-.913,.054],[0,-.45,-1.114,0]],24);for(let[c,a,l,f]of[[0,-.114,-.235,.085],[0,-.295,-.413,.088],[0,-.414,-.565,.078],[0,-.49,-.736,.068],[0,-.511,-.913,.052]])t(r,s,[[c,a,l,f],[c,a+f*.64,l-f*.77,f*.73],[c,a+f*1.42,l-f*1.26,0]],14);let o=$l(r);return(c,a)=>{let l=c*2.65+.55*Math.sin(1.8*c)+.64*a.step,f=(.84+.18*a.raise+.14*a.laugh)*(1-.48*a.facing);r.rotation.x=.042*Math.sin(l*2)+.11*a.claw+.04*Math.abs(a.swing),o(l,f)}}var Qr=n=>Math.min(1,Math.max(0,n)),nn=n=>{let t=Qr(n);return t*t*(3-2*t)};function hm({pace:n=1,range:t=.5,phase:e=0,reactions:i=[],idle:s=[],gesture:r}={}){return(o,c,a)=>{let l=o*n+e,f=l%18,u=f%9,d=f<9?1:-1,g=Qr((u-4.45)/1.65)*3,x=Qr(g),M=Qr(g-1),h=Qr(g-2),m=nn(x)+nn(h),y=2*nn(M),v=.5*x*x+M+h-.5*h*h;a.swayLag=a.trail=0,a.walk=nn((u-4.45)*4)*nn((6.1-u)*4),a.offset=d*t*(v-1),a.forward=t*(m-v),a.other=t*(y-v),a.step=.105*(y-m),a.swing=Math.sin(Math.PI*g)**2*(M>0&&M<1?-1:1),a.facing=nn((u-3.68)/.77)*nn((6.95-u)/.85),a.turn=d*Math.PI/2*a.facing;let _=c.travel?.social,S=_?.mode==="duet"?.48:_?.role?1.72:.36,b=_?_.age-S:o-c.touched,p=nn(b*6)*nn(((_?_.mode==="duet"?3.4:1.62:2.85)-b)*3),w=_?_.action??"wave":i[c.reaction],T=_&&i.includes("laugh")?nn((_.age-3.04)*4)*nn((4.18-_.age)*3):0,A=nn((u-.47)*2.6)*nn((3.1-u)*2.5)*(1-p),E=c.travel?null:s[d>0?0:1],C=c.travel?.showcase,I=c.travel?.ensemble,L=N=>(C===N?1-p:N===I?.intro?(I.solo??0)*(1-p):0)+(w===N?p:0)+(E===N?A:0),P=p>0||_?b:u-.47,z=L("wave");if(a.wave=z*(1.72+.24*Math.sin(13*P)),a.laugh=L("laugh")+T,a.giggle=a.laugh*Math.sin(P*10),a.surprise=L("surprise"),a.startle=a.surprise*nn((.73-P)*3),a.crouch=.026*a.laugh+.019*a.giggle,a.spread=a.legYaw=a.raise=a.grin=0,a.lift=.115*a.startle*Math.max(0,Math.sin(P*5)),a.tilt=.055*Math.sin(l*2)+z*.22-.17*a.laugh+.036*a.giggle-.14*a.surprise,a.roll=-.035*a.giggle,a.nod=.06*a.giggle-.08*a.surprise,a.blink=1-.95*Math.max(0,1-Math.abs(l%3.7-3.5)/.105),a.brow=.14-.23*z-.31*a.surprise,a.smile=.48+.52*(a.laugh+a.surprise+z),r?.(a,L,P),_?.mode==="duet"){let N=Math.sin(6.1*_.age),O=nn((_.age-.36)*3)*nn((4.2-_.age)*3);a.roll+=.14*O*N*(_.role?-1:1),a.lift+=.085*O*Math.max(0,N),a.tilt-=.11*O*N}}}function um({arm:n,elbow:t,wrist:e,fingers:i,sign:s},r,o){let{laugh:c,surprise:a,giggle:l,step:f}=r,u=s===1?r.wave:0;n.rotation.order="YXZ",n.position.z=.039*c,n.scale.set(.72,.88,.75),e.scale.setScalar(1),n.rotation.y=-s*.25*c,n.rotation.z=s*(.29+.85*u+.7*a-.18*c),n.rotation.x=-.09-s*f-.29*u-.91*c-.58*a,t.rotation.x=-.18-.26*u-1.61*c-.37*a,t.rotation.z=.32*u-s*.16*c,e.rotation.x=-.25*c+.14*l,e.rotation.z=s*.1+u*.24*Math.sin(13*o),i.rotation.x=.84*c}function dm(n,t,e={}){let{stride:i,stepLength:s=.31,steps:r}=t,o=t.social?.strideWeight??t.amount,c=Math.floor(i),a=i-c,l=c%2?-1:1,f=r&&c===0,u=r&&c===r,d=Qr(f?2*a-1:u?2*a:a),g=Math.sin(Math.PI*d)**2,x=(.5-a)*s,M=x+s*(f?nn(d):u?nn(d)-1:2*nn(a)-1),h=r?1-(t.social?.blend??(t.social?1:0)):o;n.forward=h*(l>0?M:x),n.other=h*(l>0?x:M),n.swing=l*g*o,n.walk=n.facing=o,n.offset=n.turn=0;let m=Math.PI*i,y=Math.cos(m-.17)*o;n.step=(e.arm??.21)*y,n.sway=-(e.sway??.025)*Math.sin(m)*o,n.twist=-.084*y,n.clearance=(e.height??.071)*(1+.19*Math.cos(Math.PI*d)),n.toe=(.22-.39*d)*g*o,n.nod+=.018*o*Math.sin(m*2-.52),n.tilt-=.35*n.sway,n.sideStep=(n.sideStep??0)*(1-o),n.legYaw*=1-o,n.spread*=1-o,n.lift*=1-o}var Aa=Object.freeze({heads:2.19,headScale:1,legFraction:.5,crown:.7,hemFraction:.29,projectionAllowance:.024});function Ql(n={}){let{heads:t,headScale:e,legFraction:i,crown:s,hemFraction:r,projectionAllowance:o}={...Aa,...n};if(![t,e,i,s,o].every(Number.isFinite)||t<=1||e<=0||s<=0||i<=0||i>=1||r!=null&&(!Number.isFinite(r)||r<=0||r>=1))throw new RangeError("Invalid SD proportions");let c=(s+.356)*e,a=c*(t-1),l=a+c,f=a+.019*e,u=r==null?(f-a*i)/(.855-.354):(f-l*(r+o))/(.855-.263),d=f-(.855-.354)*u,g=d-.354*u;if(u<=0||d<=.15)throw new RangeError("Invalid neck or leg reach");return{headScale:e,hip:d,knee:(d-.15)*.53,neck:f,torsoScale:u,torsoOffset:g,shoulder:g+.742*u,height:l,chin:a,headHeight:c,footOffset:d-.361}}var pm=["hair","outfit","shoes","headwear","ears","wings","tail","props"];function _s({id:n,name:t,palette:e,fit:i={},face:s={},parts:r,textures:o=[],motion:c={},routine:a}){if(!n||!t||e?.skin==null||!r?.outfit)throw new Error("Missing character identity, skin or outfit");for(let[y,v]of Object.entries(r))if(!pm.includes(y)||typeof v!="function")throw new Error("Invalid part: "+y);let{reactions:l=["wave","laugh","surprise"],intro:f,poseArms:u,outingPose:d,...g}=c;if(!Array.isArray(l)||new Set(l).size!==l.length||l.some(y=>typeof y!="string"||!y))throw new Error("Invalid reactions: "+n);let x=Object.freeze([...l]);if(f&&!x.includes(f))throw new Error("Unknown intro for "+n);for(let y of[s.paint,u,d,g.gesture,...o])if(y!==void 0&&typeof y!="function")throw new TypeError("Invalid model hook: "+n);let M=pm.filter(y=>r[y]),h=[...o],m=Object.freeze({...Aa,...i});return Ql(m),{id:n,name:t,palette:Object.freeze({...e}),proportions:m,face:Object.freeze({...s}),portrait:s.paint,intro:f,reactions:x,poseArms:u,outingPose:d,routine:a,behavior:hm({...g,reactions:x}),dress(y,v){let _=[];for(let S of M){let b=S==="hair"?{...v,head:nm(y,v.head,s),skull:v.head}:v,p=r[S](S==="hair"?Qp(y):y,b);if(p!=null&&typeof p!="function")throw new TypeError("Invalid part update: "+n);p&&_.push(p)}return(S,b)=>{for(let p of _)p(S,b)}},texture(y,v){for(let _ of h)_(y,v)}}}function vs(n,t,e){let i=n(t,0,e,0),s=n(i,0,-e,0);return i.name="waistPivot",{cloth:s,move(r,o){i.rotation.y=-.38*o.trail+.044*o.swing,i.rotation.z=-.29*o.roll-.026*o.swing-.14*o.swayLag,i.rotation.x=-.02*o.walk+.13*o.step-.008*Math.sin(r*2.2)}}}function Wn({lock:n},t,e,i,s,r,o,c){let a=e-i,l=o?o*6:40,f=[[i,s,.86*s],[i+a*.28,s-.039,.86*(s-.039)],[e-a*.23,.25,.212],[e,.221,.186]];function u(d,g){let x=n(t,d,g,l).geometry,M=x.attributes.position,h=new St(d),m=new Float32Array(3*M.count);for(let y=0;y<M.count;y++){let v=y%l*Math.PI*2*o/l,_=Math.max(0,(e-M.getY(y))/a),S=o?.5+.5*Math.cos(v):0,b=1+.078*_*S+.012*Math.sin(_*9)*_,p=(.76+.24*_)*(o?.72+.31*S+.04*Math.cos(2*v):.87+.12*Math.cos(y*4*Math.PI/l));h.clone().multiplyScalar(p).toArray(m,y*3),M.setXYZ(y,M.getX(y)*b,M.getY(y)-.013*S*_,M.getZ(y)*b)}x.setAttribute("color",new Kt(m,3)),x.computeVertexNormals(),g===f&&Un(x,l,!0)}u(r,f),c&&u(c,[[i+.009,s+.003,.86*s+.003],[i+.023,s-.003,.86*s-.002]])}function mm({group:n,oval:t,cone:e,lock:i},{body:s,sides:r,palette:{leaf:o,gold:c,cream:a}}){for(let{sign:d,arm:g,elbow:x}of r){t(g,a,0,-.092,0,.132,.183,.142),t(x,a,0,-.055,0,.141,.149,.146),e(x,c,0,-.168,0,.106,.078,.127,16),e(x,16773062,0,-.14,0,.125,.017,.131,16);let M=t(s,a,d*.2,.601,.079,.153,.234,.178);M.rotation.z=-d*.19,t(s,c,d*.208,.397,.088,.13,.041,.154),i(s,c,[[.382,.024,.021,.21,d*.157],[.519,.024,.021,.253,d*.116],[.67,.024,.022,.246,d*.094],[.781,.026,.019,.196,d*.106]],8),t(s,16775138,d*.082,.779,.209,.115,.066,.064).rotation.z=d*.37,t(s,c,d*.054,.742,.261,.07,.049,.033).rotation.z=d*.43,t(s,a,d*.199,.805,.016,.149,.111,.178).rotation.z=d*.25,t(s,16773830,d*.257,.506,.238,.065,.046,.016).rotation.z=-d*.22}t(s,a,0,.602,-.089,.323,.249,.191),t(s,c,0,.411,-.088,.293,.054,.18),t(s,16165939,0,.785,-.092,.36,.155,.235),t(s,16774870,0,.82,.084,.21,.085,.154),t(s,16764755,0,.742,.295,.033);for(let d of[-1,1])t(s,o,d*.199,.574,.257,.029,.032,.016),i(s,o,[[.425,.007,.008,.225,d*.235],[.49,.009,.008,.26,d*.222],[.571,.009,.008,.268,d*.199]],10);e(s,16773582,0,.628,0,.246,.396,.201,10);let{cloth:l,move:f}=vs(n,s,.51),u=i(l,o,[[.263,.365,.365],[.407,.293,.293],[.567,.188,.188]],48);Un(u.geometry,48,!0),e(l,16763736,0,.279,0,.381,.016,.377,40);for(let d=-3;d<=3;d++){let g=d*.39;i(l,5607787,[[.263,.057,.019,.351*Math.cos(g),.351*Math.sin(g)],[.38,.048,.018,.29*Math.cos(g),.29*Math.sin(g)],[.495,.026,.012,.225*Math.cos(g),.225*Math.sin(g)]],8)}return f}function gm({oval:n,cone:t},{sides:e,fit:i}){for(let{sign:s,knee:r,foot:o}of e){let c=s>0?4405572:16773068,a=s>0?i.hip-.333:i.hip-.23,l=i.hip-.123;t(r,c,0,i.knee-(a+l)/2,0,.083,l-a,.089,16),t(r,c,0,i.knee-a,0,.093,.038,.094,16),t(r,5324089,0,i.knee-a,0,.095,.031,.095,20),n(o,15178544,0,-.256,.037,.13,.113,.17),n(o,16772548,0,-.309,.04,.136,.052,.178);for(let f of[-.212,-.254])n(o,16770722,0,f,.194,.082,.013,.017)}}function xm(n,{mount:t,palette:{leaf:e,hair:i,gold:s}}){let{group:r,oval:o,lock:c}=n,a=t("crown",[0,-.002,-.01]);a.rotation.z=-.21,o(a,e,0,0,0,.478,.204,.448),o(a,e,.23,-.032,.315,.216,.12,.155);for(let l of[-1,1])o(a,"#28222b",.23+l*.078,-.026,.46,.019,.021,.012),o(a,e,.23+l*.142,-.117,.355,.037,.061,.044);for(let l=-1;l<=1;l++){let f=r(a,.18*l+.171,.163-.052*(l+1)*.5,.198);f.rotation.z=-(l+1)*.37,c(f,s,[[-.04,.092,.071],[.036,.088,.067],[.123,.049,.041],[.143,0,0]],18)}n.sweep(a,i,[[-.055,-.117,.396,.023],[-.172,-.055,.428,.071],[-.21,.068,.418,.072],[-.173,.183,.362,.055],[-.083,.242,.343,.032],[.009,.239,.345,0]],20)}var tf=_s({id:"ddddragon",name:"\uB514\uB514\uB514\uC6A9",palette:{skin:16767674,hair:16756612,leaf:5604706,gold:16759073,cream:16769711},face:{...$r,eyeGap:.166,eyeAngle:-.15,fringeShade:"#bc745637",fang:!0,ink:"#482536",iris:"#476ec3",irisLight:"#8df2ef",browColor:"#9b5344"},parts:{hair:(n,{head:t,palette:e})=>lm(n,t,e.hair),outfit:mm,shoes:gm,headwear:xm,tail:(n,{mount:t,palette:e})=>fm(n,t("tail"),e)},textures:[cm],motion:{range:.22,reactions:["wave","roar","laugh","surprise"],intro:"roar",idle:["roar","laugh"],gesture:om,poseArms:am,outingPose:rm},routine:sm});function ym({oval:n,sweep:t,group:e},i,s,r){let o=new St(16752037),c=new St(13588588),a=new St;function l(d,g,x=0,M=14){let h=s(d,r,g,M),{position:m,color:y}=h.geometry.attributes;for(let v=0;v<y.count;v++){let _=m.getY(v)+x,S=Math.max(0,Math.min(1,(-_+.06)/(x?1.03:.47))),b=Math.cos(2*Math.PI*v/M)**4;a.fromBufferAttribute(y,v).lerp(o,S*S*(3-2*S)*.77).lerp(c,S*(.24*b+.075*(1+Math.cos(v*8*Math.PI/M)))).toArray(y.array,v*3)}}n(i,r,0,.128,-.074,.506,.473,.456),n(i,r,0,.25,.01,.49,.341,.426);for(let d=-5;d<=5;d++){let g=Math.sin(d*.312),x=-Math.cos(d*.312);s(i,r,[[.01,.568,-.16,.059],[.239*g,.504,.232*x-.097,.109],[.416*g,.297,.402*x-.065,.137,.09],[.438*g,.012,.439*x-.06,.117,.098],[.365*g,-.22,.37*x-.071,.096,.075],[.252*g,-.316,.28*x-.038,0]],12)}for(let d of[-1,1])l(i,[[.019,.568,.12,.044],[.261*d,.391,.316,.125],[.424*d,.166,.271,.132,.102],[.453*d,-.073,.253,.104,.081],[.411*d,-.243,.271,.069],[.29*d,-.295,.308,0]]),l(i,[[.255*d,.35,.324,.047],[.352*d,.137,.363,.092,.052],[.378*d,-.061,.36,.066,.047],[.337*d,-.186,.383,.047,.032],[.238*d,-.223,.367,0]],0,18),l(i,[[.413*d,.115,.306,.031],[.46*d,-.069,.285,.042],[.461*d,-.22,.227,.027],[.513*d,-.279,.194,0]],0,10),s(i,r,[[.014,.576,.135,.043],[d*.153,.438,.354,.139,.085],[d*.261,.224,.414,.132,.071],[d*.296,.071,.407,.082,.048],[d*.355,-.048,.354,0]],20);let f=[[[.018,.572,.145,.05],[-.094,.39,.411,.131,.069],[-.15,.193,.464,.128,.057],[-.183,.075,.457,.09,.041],[-.259,-.029,.418,0]],[[.02,.563,.171,.05],[.131,.38,.407,.127,.074],[.193,.177,.455,.111,.048],[.204,.089,.461,.072,.036],[.146,-.018,.463,0]],[[.017,.563,.163,.041],[.003,.389,.422,.102,.079],[.021,.213,.487,.116,.057],[.04,.069,.492,.081,.043],[.014,-.064,.458,0]],[[-.089,.393,.462,.013],[-.112,.213,.517,.032],[-.093,.069,.511,.021],[-.049,-.031,.474,0]],[[.102,.375,.449,.013],[.124,.207,.508,.031],[.108,.073,.509,.019],[.067,.008,.483,0]]];for(let d of f)s(i,r,d,20);for(let d of[.185,.247])t(i,9724999,[[.274,d,.471,.012],[.342,d+.006,.417,.015],[.422,d+.009,.356,.012]],9),n(i,16770212,.277,d,.482,.016);for(let d of[-1,1])s(i,16774642,[[0,.554,.056,.038],[d*.124,.64,.053,.094,.066],[d*.221,.715,.017,.053],[d*.258,.792,-.034,0]]),t(i,16764113,[[0,.58,.123,.009],[d*.123,.647,.12,.013],[d*.199,.701,.085,0]],8);n(i,16772838,0,.593,.105,.062,.056,.056);let u=e(i,-.102,.448,-.303);u.name="peachPonytail";for(let d=-3;d<=3;d++){let g=d*.865,x=.173*Math.sin(g),M=.143*Math.cos(g),h=.098*Math.sin(d*2.1),m=d%2===0?1:-1;l(u,[[0,0,0,.069],[-.215+x*.47,.045,-.206+M*.46,.117],[-.417+x,-.255,-.249+M,.136],[-.34+x,-.727,-.178+M,.122],[-.481+x,-1.068+h,-.115+M,.119],[-.456+x,-1.32+h,-.037+M,.087],[-.445+x+.11*m,-1.466+h,.052+M,.044],[-.445+x+.218*m,-1.422+h,.112+M,0]],.448,12)}return l(u,[[0,0,0,.025],[-.495,-.16,-.191,.046],[-.648,-.608,-.124,.053],[-.701,-.938,-.051,.028],[-.793,-1.195,.049,.024],[-.677,-1.27,.099,0]],.448,9),(d,g)=>u.rotation.set(.082*g.walk+.16*g.step,-.79*g.trail+.063*Math.sin(2.7*d),-.49*g.swayLag-.28*g.tilt+.038*Math.sin(2.3*d))}function to({sweep:n},{shade:t,light:e}){let i=new St(t),s=new St(e);return(r,o,c,a=16)=>{let l=n(r,o,c,a),f=l.geometry,u=f.attributes.position.count,d=new Float32Array(3*u),g=new St(o),x=new St,M=u/a-1;for(let h=0;h<u;h++){let m=Math.floor(h/a)/M,y=h%a*2*Math.PI/a,v=m-.337+.034*Math.cos(3*y)+.012*Math.sin(7*y),_=Math.exp(-v*v*133),S=Math.cos(y)**6;x.copy(g).lerp(i,.13+.21*S+.32*Math.exp(-m*9)+.17*m**4).lerp(s,(.31*_+.056*(1+Math.cos(6*y+m)))*(1-S)),x.toArray(d,h*3)}return f.setAttribute("color",new Kt(d,3)),l}}function _m(n,t,e,{hair:i,shade:s,light:r}){let o=e==="ohwayo",c=e==="churros",a=e==="yui";for(let f of[-1,1]){let u=(d,g)=>n(t,d,g.map(([x,...M])=>[f*x,...M]),18);u(i,[[.24,.393,.055,.026],[.454,.217,.084,.093,.145],[.493,-.076,.11,.091,.146],[.458,-.26,.135,.069,.102],[o?.564:.362,-.364,.162,0]]),u(i,[[.086,.509,.123,.047],[.291,.354,.238,.124,.141],[.421,.09,.248,.128,.155],[.451,-.096,o?.116:.239,.106,o?.101:.139],[.393,-.271,o?.112:.249,.071,.089],[o?.287:.331,o?-.315:-.387,o?.177:.26,0]]),u(i,[[.066,.498,.215,.024],[.245,.341,.325,.096,.085],[.35,.137,.376,.089,.074],[.387,-.06,.342,.057,.061],[.358,-.18,.355,.035,.034],[.286,-.246,.327,0]]),u(i,[[.259,.32,.306,.018],[.386,.122,.323,.038,.029],[.424,-.063,.315,.026,.022],[.404,-.144,.312,.019,.015],[o?.361:.46,o?-.191:-.224,.317,0]]),u(r,[[.196,.399,.345,0],[.303,.261,.424,.016,.008],[.354,.125,.444,.011,.007],[.38,.048,.425,0]]),c||u(i,[[.295,.405,.065,0],[.48,.223,.173,.042],[.546,-.021,.177,.033],[.568,-.172,.182,.018],[.524,-.237,.211,0]]),o&&u(i,[[.448,.022,.11,.036],[.469,-.174,.121,.061],[.395,-.285,.156,.04],[.284,-.263,.209,0]])}if(c){for(let f of[-1,1]){for(let u=2;u>=0;u--){let d=.051+.097*u,g=.006+.016*u*u+.011*f;n(t,i,[[f*.014,.551,.133,.018],[f*d*.66,.391,.354-.013*u*u,.103,.075],[f*d,.187,.451-.014*u*u,.083,.064],[f*(d+.014),g+.037,.478-.021*u*u,.067,.038],[f*(d-.013),g,.461-.017*u*u,.032,.022],[f*(d-.046),g+.013,.444-.02*u*u,0]],20)}n(t,r,[[f*.028,.493,.286,0],[f*.103,.326,.46,.014,.009],[f*.13,.213,.503,.009],[f*.134,.129,.504,0]])}return}for(let f of[-1,1]){let u=o&&f===1?.096:0;n(t,i,[[f*.014,.554,.105,.028],[f*.133,.408,.337,.123,.091],[f*.211,.197+u,.404-u,.11,.079],[f*.279,.071+u,.419-u*.5,.071,.049],[f*.365,-.012+u,.363,0]],20)}let l=o?-1:1;n(t,i,[[-.008,.556,.119,.041],[-.077*l,.373,.39,.139,.091],[-.038*l,.187,.457,.137,.079],[.046*l,.062,.48,.092,.054],[(a?.194:.126)*l,o?-.081:a?.007:-.044,.454,0]],24),n(t,o?s:r,[[-.036*l,.48,.309,0],[-.093*l,.311,.485,.034,.015],[-.056*l,.17,.53,.038,.018],[.038*l,.081,.535,.022,.013],[.106*l,.058,.506,0]],16),n(t,i,[[.053*l,.455,.279,0],[.091*l,.306,.433,.051,.035],[.134*l,.177,.485,.041,.03],[.213*l,.089,.453,0]],16)}var lM={popo:[[[-.018,.561,.145,.041],[-.159,.41,.369,.132],[-.206,.238,.456,.124],[-.234,.104,.453,.088],[-.298,-.015,.414,.039],[-.362,-.066,.349,0]],[[.011,.56,.157,.038],[.136,.421,.362,.121],[.225,.239,.433,.118],[.267,.091,.418,.088],[.328,.002,.395,.042],[.398,-.041,.327,0]]],hasiyo:[[[-.036,.56,.149,.038],[-.167,.394,.383,.114],[-.256,.2,.432,.109],[-.293,.073,.424,.067],[-.329,-.034,.37,0]],[[-.039,.562,.146,.042],[-.059,.413,.401,.105],[-.061,.206,.48,.123],[-.037,.069,.488,.085],[-.006,-.036,.478,.043],[.04,-.101,.448,0]],[[.013,.554,.169,.048],[.155,.378,.403,.136],[.228,.191,.437,.108],[.269,.07,.423,.068],[.31,-.009,.388,.031],[.364,-.044,.35,0]]],mone:[[[-.022,.558,.162,.034],[-.15,.426,.35,.117],[-.212,.237,.443,.134],[-.257,.099,.434,.098],[-.319,-.012,.404,.048],[-.419,-.112,.332,0]],[[.012,.561,.156,.032],[.144,.422,.35,.104],[.211,.246,.446,.122],[.259,.112,.438,.092],[.321,.003,.411,.047],[.407,-.084,.353,0]]],rose:[[[-.021,.543,.176,.04],[-.184,.38,.379,.135],[-.257,.19,.431,.11],[-.293,.038,.421,.069],[-.331,-.083,.387,.034],[-.301,-.15,.391,0]],[[-.031,.558,.16,.044],[-.128,.381,.419,.094],[-.179,.189,.463,.073],[-.181,.045,.459,.055],[-.142,-.019,.452,.027],[-.108,-.037,.457,0]],[[.023,.552,.174,.036],[.181,.394,.39,.139],[.293,.222,.394,.108],[.341,.064,.35,.053],[.339,-.063,.35,0]]],siho:[[[.104,.555,.151,.035],[.23,.387,.373,.105],[.29,.19,.405,.088],[.308,.074,.396,.068],[.294,-.012,.388,.035],[.249,-.039,.396,0]],[[.098,.558,.16,.04],[-.116,.398,.388,.146],[-.21,.209,.452,.117],[-.262,.073,.421,.08],[-.349,-.033,.353,0]]]};function ef(n,t,e,{hair:i,shade:s,light:r}){let o=new St(s),c=new St(r),a=new St,l=n==="hasiyo",f=n==="mone",u=n==="rose",d=n==="siho",g=l?new St(16745114):null;function x(h,m=1,y=.57,v){let _=h.map(([C,I,L,P,z=P*y])=>{let N=f&&C>.29&&I<.19?Math.min(1,(.19-I)/.19)*.097:0;return[m*C,I,L-N,P,z]}),S=v==="underlay",b=v==="bang",p=S?64:b?48:24,w=e(t,i,_,p),T=w.geometry,A=T.attributes.color,E=T.attributes.position;if(S){for(let C=0;C<E.count;C++){let I=E.getX(C),L=Math.floor(C/p)/(E.count/p-1),P=.109*Math.exp(-(((Math.abs(I)-.124)/.1)**2));E.setXYZ(C,I,E.getY(C)+L**3*(P-.33*I*I),E.getZ(C)-.92*I*I)}T.computeVertexNormals()}if(b){for(let C=0;C<E.count;C++){let I=Math.floor(C/p)/(E.count/p-1),L=Math.cos(C%p*2*Math.PI/p),P=.02*Math.max(0,1-Math.abs(L)/.127)+.008*Math.max(0,1-Math.abs(L+.383)/.122),z=(d?.009:.018)*L**6+(f?P:P*.36)+.003*L;if(d){let O=h.at(-1)[1]+.035*(1-I)*5,B=Math.max(0,(I-.8)*5)**2;E.setY(C,E.getY(C)*(1-B)+O*B)}E.setXYZ(C,E.getX(C),E.getY(C)+I**10*z,E.getZ(C)-.012*L*L*I**3)}T.computeVertexNormals()}delete T.userData.detailUV;for(let C=0;C<A.count;C++){let I=C%p*Math.PI*2/p,L=Math.floor(C/p)/(A.count/p-1),P=Math.abs(Math.cos(I)),z=E.getX(C),N=E.getY(C),O=N-.232+.34*z*z+.012*Math.sin(25*z+1.4),B=S?.26*Math.exp(-O*O*90):.48*Math.exp(-O*O*168)+.17*Math.exp(-O*O*1250),V=l?.1*Math.exp(-((N-.066)**2)/.012):0;a.set(i).lerp(o,.09+.34*P**4+.24*L**4+.21*Math.exp(-9*L)).lerp(c,B*(1-P**2)*(.91+.09*Math.cos(45*z))*(u?.24:1)),l&&a.lerp(g,V),a.toArray(A.array,C*3)}}for(let h of[-1,1]){let m=u&&h<0,y=d?-.329:l?-.261:f?-.284:-.247;if(x([[0,.568,.095,.032],[.313,.42,.196,.136],[.462,.175,.187,.14],[.477,-.053,.199,.103],[.442,y+.064,.227,.072],[.327,y,.26,0]],h,.94),f){let _=h<0?-.246:-.294;x([[.052,.54,.169,.029],[.273,.35,.322,.109],[.379,.107,.368,.083],[.41,-.084,.36,.062],[.365,_+.049,.38,.035],[.266,_,.327,0]],h,.72),x([[.275,.34,.278,.015],[.449,.118,.263,.052],[.5,-.117,.226,.045],[.458,-.254,.256,.031],[.393,-.312,.25,.014],[.314,-.318,.229,0]],h),x([[.333,.157,.352,.018],[.38,-.027,.399,.034],[.37,-.151,.401,.024],[.325,_+.043,.39,.016],[.273,_+.035,.346,0]],h);continue}let v=u?.009:0;x([[.056,.534,.159,.049],[.261,.342,.334,.116],[.36,.093,.355,.091],[.391-v,-.079,.326,.071],[.352-v,y+.066,.34,.044],[m?.194:.249,y+.022,.324,0]],h,.7),x([[.273,.344,.245,.012],[.442,.132,.274,.043],[.452,-.036,.273,.038],[.42,y+.092,.302,.027],[.355,y+.015,.305,.014],[.293,y-.004,.289,0]],h,.64),(d||m||n==="popo")&&x([[.293,.23,.346,.016],[.366,.056,.359,.051],[.374,-.094,.357,.046],[.337,-.179,.371,.027],[m?.212:d?.294:.242,d?-.289:-.217,.354,0]],h),l&&x([[.275,.34,.278,.015],[.451,.131,.242,.052],[.518,-.104,.21,.042],[.486,-.214,.241,.023],[.417,-.265,.252,0]],h)}if(n==="popo"){for(let h of[-1,1])x([[.306,.285,.284,.015],[.47,.123,.237,.069],[.555,.012,.242,.061],[.632,-.008,.255,.032],[.711,.054,.264,0]],h);x([[0,.56,.163,.045],[.013,.421,.39,.093],[.026,.223,.467,.122],[.021,.084,.478,.119],[.015,-.012,.468,.103,.016],[.009,-.074,.456,.063,0]],1,.31,"bang"),x([[.092,.463,.323,.01],[.076,.289,.492,.039],[.031,.148,.515,.024],[-.047,.042,.497,.012],[-.1,-.012,.467,0]],1,.43);for(let h of[-1,1])x([[.39,.079,.305,.026],[.4,-.126,.328,.055],[.369,-.26,.323,.045],[.273,-.354,.313,0]],h)}else if(f){x([[0,.535,.191,.088],[0,.395,.326,.239],[0,.223,.414,.34],[0,.089,.448,.366],[0,.039,.444,.353],[0,.018,.409,.334]],1,.105,"underlay"),x([[0,.565,.151,.042],[-.008,.436,.372,.099],[-.006,.26,.467,.127],[0,.109,.488,.126],[0,.009,.478,.112,.023],[0,-.044,.469,.096,.012],[0,-.064,.463,.088,0]],1,.24,"bang");for(let h of[-1,1])x([[.103,.322,.43,.018],[.121,.17,.462,.019],[.138,.077,.452,.013],[.177,.014,.43,0]],h,.54)}else if(d){x([[.108,.556,.166,.038],[.034,.395,.407,.154],[-.061,.195,.462,.182],[-.11,.069,.462,.161],[-.133,.003,.451,.129,.016],[-.138,-.04,.442,.119,0]],1,.26,"bang"),x([[.117,.538,.191,.026],[.155,.374,.412,.092],[.152,.188,.457,.101],[.112,.066,.477,.096],[.059,-.002,.473,.096,.017],[.05,-.043,.458,.092,0]],1,.36,"bang"),x([[.063,.418,.39,.014],[.047,.241,.502,.039],[-.005,.099,.514,.034],[-.086,-.036,.474,0]],1,.44);for(let h of[-1,1])x([[.157,.471,.296,.016],[.342,.236,.388,.039],[.433,-.033,.309,.033],[.442,-.234,.281,.018],[.387,-.326,.268,0]],h)}else l?(x([[-.045,.477,.33,.017],[-.119,.256,.467,.042],[-.137,.108,.474,.029],[-.106,-.03,.459,0]],1,.45),x([[.049,.456,.345,.022],[.082,.258,.469,.057],[.087,.102,.481,.036],[.115,-.036,.46,0]],1,.41),x([[-.014,.349,.457,.022],[-.003,.171,.518,.033],[.032,.025,.515,.023],[.077,-.085,.471,0]],1,.48)):u&&(x([[-.015,.56,.15,.039],[-.023,.383,.412,.132],[-.016,.195,.471,.146],[-.01,.049,.482,.134],[-.003,-.016,.473,.107,.019],[.001,-.058,.464,.09,0]],1,.31,"bang"),x([[.064,.385,.413,.024],[.146,.21,.466,.041],[.153,.064,.461,.02],[.111,-.04,.461,0]],1,.52),x([[-.234,.266,.406,.012],[-.248,.146,.442,.025],[-.235,.019,.427,.018],[-.194,-.049,.423,0]],1,.43));for(let h of lM[n])x(h,1,f?.36:.42);let M=d?.102:l?-.042:0;for(let h of[-1,1])x([[M,.555,-.029,.016],[M+.117*h,.567,.117,.048],[M+.263*h,.466,.236,.044],[M+.382*h,.31,.271,0]],1,.65)}var nf=16761937;function je({oval:n},t,e,i,s,r,o){for(let c=0;c<5;c++){let a=c*2*Math.PI/5;n(t,o,e+Math.sin(a)*r*.56,i+Math.cos(a)*r*.56,s,.32*r,.53*r,.23*r).rotation.z=-a}n(t,nf,e,i,s+r*.2,r*.25)}function Xn(n,t,e,i,s,r,o){let{oval:c,group:a}=n,l=a(t,e,i,s);l.scale.setScalar(r);let f=o===4533563?7950433:o===11631321?14987518:8432123;for(let u of[-1,1]){let d=a(l,u*.56,.058,0);d.rotation.z=u*1.36,n.lock(d,o,[[-.55,.142,.082],[-.43,.43,.183],[-.26,.506,.25],[.18,.304,.17],[.51,.12,.09]],12),n.sweep(l,f,[[u*.143,0,.17,0],[u*.481,.135,.207,.036],[u*.826,.244,.238,.02],[u*.939,.34,.201,0]],8),c(l,o,u*.41,-.43,-.05,.22,.5,.14).rotation.z=u*.64}return c(l,o,0,0,.22,.252,.246,.21),c(l,f,-.039,.125,.381,.119,.031,.031),l}function vm(n){return(t,{head:e,palette:{hair:i,shade:s,light:r}})=>{let{group:o,oval:c}=t,a={hair:i,shade:s,light:r},l=to(t,a),f=n==="churros",u=n==="ohwayo",d=n==="yui",g=[],x=[],M=[];c(e,i,0,.044,-.124,.521,.496,.441);for(let m=-4;m<=4;m++){let y=m*.405,v=Math.sin(y),_=-Math.cos(y),S=.02*Math.sin(m*3);l(e,i,[[.019*v,.549,.014*_,.025],[.231*v,.509,.238*_-.02,.099,.091],[.429*v,.333,.423*_-.038,.126,.108],[.454*v,.093,.46*_-.056,.128,.107],[.446*v,-.154,.43*_-.069,.116,.102],[.424*v,-.282+S,.399*_-.055,.081,.069],[.375*v+(f?.052:0)*Math.sign(m),-.396+S,.342*_-.04,0]],12)}c(e,i,0,.23,-.036,.523,.371,.476);let h=o(e,0,.15,-.31);for(let m=-3;m<=3;m++){let y=m*.122,v=Math.abs(m),_=Math.sin(2.4*m+.7),S=(f?.534:u?.995:d?1.27:1.415)-.043*v+.055*_,b=f?.014:d?.028:u?.065:.095,p=-.151+.016*m*m;if(l(h,m%2?i:s,[[y*.57,.314,.112,.049],[y,.054,p+.061,.151,.13],[y*1.17+b*_,-S*.38,p,.147,.128],[y*1.18-b*_,-S*.68,p+.056,.128,.111],[y*1.25+b*_,-S*.91,p+.086,.072],[y*1.13+b*1.54*_,-S,p+.046,0]],14),!f&&v>0){let w=Math.sign(m);l(h,m>0?r:i,[[y,.041,p-.051,0],[y*1.17+b*_+w*.063,-S*.38,p-.099,.031,.016],[y*1.18-b*_+w*.074,-S*.68,p-.022,.038,.018],[y*1.25+b*_+w*.057,-S*.91,p+.036,.021,.014],[y*1.13+b*_+w*.093,-S-.056,p+.033,0]],9)}f||l(h,r,[[y,.051,p-.07,0],[y*1.17+b*_,-S*.38,p-.127,.019,.009],[y*1.18-b*_,-S*.68,p-.052,.022,.011],[y*1.25+b*_,-S*.91,p+.014,0]],9)}for(let m of[-1,1]){let y=(S,b,p)=>l(S,b,p.map(([w,...T])=>[m*w,...T]),14),v=f?o(e,m*.471,.365,.174):e;f&&(v.name="ponytailTie"+m);let _=f?o(v):o(e,m*.39,.18,-.176);if(g.push({s:m,lock:_}),y(e,i,[[.18,.447,.051,.048],[.369,.331,.101,.097],[.478,.121,.066,.094,.121],[.482,-.094,.058,.082,.136],[.445,-.255,.093,.064,.084],[u?.535:.394,-.353,.113,0]]),f){for(let b=0;b<3;b++){let p=.058*b;y(_,[i,i,r][b],[[0,0,0,.052],[.061+p,.024,-.091,.109],[.082+p,-.26,-.168-.044*b,.115],[.023+p,-.64,-.119-.056*b,.103],[.141+p,-1.036,-.111-.073*b,.096],[.086+p,-1.283+.057*b,-.082-.04*b,.068],[.019+p,-1.343+.068*b,.083,.039],[.002+p,-1.221+.073*b,.128,0]])}c(v,4335155,0,0,0,.089,.121,.131);let S=Xn(t,v,.012*m,.013,.124,.239,4533563);M.push({ribbon:S,s:m}),S.name="twinBow"+m,S.rotation.set(-.12,m*.55,-m*.95,"YXZ")}else{let S=u?.986:d?1.31:1.46;for(let b=0;b<3;b++){let p=.065*b;y(_,[i,i,r][b],[[0,.116,0,.043],[.044+p,-.175,-b*.036,.098],[.015+p,-S*.4,-.04,.086],[d?.059+p:.13+p,-S*.66,.05-b*.067,.098],[.059+p,-S*.86,.09-b*.058,.064],[.021+p,-S*.936,.12,.035],[.019+p+(u?.136:-.087),-S+.041*b,.167,0]])}}if(f)y(_,r,[[.039,.018,.036,0],[.134,-.29,.011,.018],[.093,-.617,.018,.014],[.186,-.859,.046,.012],[.243,-1.021,.071,0]]),y(_,i,[[.06,0,0,.036],[.151,-.29,-.038,.052],[.104,-.64,-.03,.05],[.249,-1.018,.018,.053],[.237,-1.304,.143,.071],[.334,-1.384,.151,.051],[.404,-1.299,.148,0]]);else{if(u||d){let b=u?.75:1.237;y(_,i,[[.033,-.04,.04,.032],[.115,-b*.34,.117,.043],[.217,-b*.66,.153,.035],[.209,-b*.84,.172,.021],[u?.285:.124,-b*.92,.216,0]])}n==="aya"&&(y(_,i,[[.045,-.148,.073,.019],[.118,-.473,.18,.06],[.062,-.704,.257,.049],[.223,-.94,.225,.074],[.199,-1.195,.213,.047],[.097,-1.303,.206,.032],[.031,-1.209,.207,0]]),y(_,r,[[.08,-.658,.28,0],[.224,-.949,.297,.015],[.199,-1.184,.261,.008],[.144,-1.251,.241,0]]));let S=u?.765:d?1.2:1.36;y(_,i,[[.044,.053,.028,.034],[.064,-.238,.209,.083],[.007,-S*.46,.238,.079],[.136,-S*.743,.242,.094],[.098,-S*.929,.247,.055],[u?.21:-.054,-S,.233,0]]),y(_,r,[[.082,-.229,.253,0],[.038,-S*.463,.314,.016],[.155,-S*.739,.336,.014],[.123,-S*.86,.297,0]])}}if(_m(l,e,n,a),n==="aya"){l(e,nf,[[-.037,.54,.14,.012],[-.099,.665,.12,.019],[-.043,.759,.089,.021],[.057,.76,.076,.013],[.094,.704,.093,0]]);for(let[m,y,v,_]of[[.323,.419,.292,.093],[.416,.356,.264,.076],[.394,.451,.238,.061]])je(t,e,m,y,v+.121,_,m<.39?16773119:13468668);for(let m of[-1,1])je(t,e,m*.425,-.29,.392,.052,14127343),c(e,nf,m*.425,-.231,.358,.012,.043,.011);for(let m=0;m<3;m++)c(e,nf,.465+m*.033,.31-m*.06,.345,.016,.03,.017)}if(u){l(e,i,[[0,.548,0,.021],[.068,.63,.023,.015],[.166,.61,.024,0]]);for(let m of[-1,1]){let y=o(e,m*.419,-.144,.241);y.name="ear"+m,y.rotation.y=m*.48,c(y,16766398,0,0,0,.066,.093,.055),c(y,15706777,.007*m,.009,.039,.037,.057,.021);let v=o(y,m*.007,-.055,.052);v.name="stud"+m,c(v,16773329,0,0,0,.021);let _=o(v);_.name="pendant"+m,x.push({s:m,drop:_}),c(_,16769453,0,-.029,0,.008,.028,.009),t.lock(_,16773851,[[-.156,.001,.001],[-.099,.042,.019],[-.042,.001,.001]],6),t.lock(_,12916553,[[-.143,.001,.001,.016],[-.099,.029,.013,.016],[-.055,.001,.001,.016]],6),c(_,16762329,-.006,-.084,.029,.005,.011,.004)}}if(d){let m=o(e,0,.26,-.135);m.rotation.z=-.15,c(m,16775935,0,.012,0,.619,.459,.488),c(m,4425691,0,-.036,.05,.588,.43,.484),Xn(t,e,-.473,.366,.32,.142,3630018).rotation.z=.38;for(let y=0;y<2;y++){let v=o(e,-.489,.402,.319);v.rotation.z=.27+y*.69,c(v,5144783,0,.115,0,.062,.159,.031),c(v,16251647,0,.115,.014,.052,.148,.027)}for(let y=0;y<10;y++){let v=y/9,_=-.257-.19*Math.sin(v*1.76),S=.373-v*.542,b=.453-.06*v,p=y%2?-1:1;l(e,y%2?r:i,[[_-.051*p,S+.067,b-.037,.009],[_-.021*p,S+.024,b,.039,.032],[_+.026*p,S-.011,b,.035,.031],[_+.054*p,S-.051,b-.031,0]],12)}Xn(t,e,-.437,-.183,.399,.056,3630018);for(let y=0;y<3;y++)c(e,2381501,.384,.197-y*.061,.426,.081,.014,.023).rotation.z=y===1?.74:.21}return(m,y)=>{for(let{ribbon:v,s:_}of M)v.rotation.z=-_*.95-.36*y.swayLag+.031*y.swing,v.rotation.y=_*.55-.21*y.trail;h.rotation.y=-.7*y.trail,h.rotation.x=.047+.026*Math.sin(m*2.2)+.091*y.walk+.024*y.swing,h.rotation.z=-.41*y.swayLag-.6*y.tilt+.018*Math.sin(m*2.7);for(let{s:v,drop:_}of x)_.rotation.z=-1.35*y.swayLag-.67*y.tilt+.046*Math.sin(m*3.5+v)+.125*y.swing,_.rotation.x=-.15-.48*y.nod+.32*y.step;for(let{s:v,lock:_}of g)_.rotation.y=-(f?.97:.65)*y.trail,_.rotation.x=.034+.032*Math.sin(m*2.7+v)+.08*y.walk+v*(f?.32:.163)*y.step,_.rotation.z=-.58*y.swayLag-y.tilt*.63+v*(.034*Math.cos(m*2.5+v)+(f?.082:.031)*Math.abs(y.swing)+.035*y.wave)}}}var kt=15906128,Qt=16775150,Ve=3286580;function Ms(n,t,e,i,s,r,o){let c=n.group(t,e,i,s);for(let a=0;a<11;a++){let l=a*2.4,f=1-a/14,u=r*f*.61,d=new St(o).lerp(new St(16774399),f*.58).getHex(),g=Math.sin(l)*u,x=Math.cos(l)*u,M=a*r*.05;n.oval(c,d,g,x,M,r*f*.69,r*f*.47,r*.21).rotation.z=-l+.29;let h=n.sweep(c,16771567,[[-.55*r*f,0,.115*r,.001],[0,.34*r*f,.164*r,.045*r],[.55*r*f,0,.114*r,.001]],7);h.position.set(g,x,M),h.rotation.z=-l+.29}n.oval(c,o,0,0,r*.554,r*.221)}function bs(n,t,e,i,s,r,o){for(let c=0;c<5;c++){let a=c*1.257;n.oval(t,o,e+Math.sin(a)*r*.39,i+Math.cos(a)*r*.39,s,r*.245,r*.68,r*.23).rotation.z=-a}n.oval(t,Qt,e,i,s+.22*r,r*.21)}function Mm(n){return(t,{head:e,palette:i})=>{let{oval:s,group:r,sweep:o}=t,{hair:c,shade:a,light:l,end:f}=i,u=to(t,i),d=n==="hasiyo",g=n==="siho",x=n==="rose",M=n==="popo",h=n==="mone",m=new St(f),y=new St;function v(p,w,T,A=14){let C=u(p,w,T,A).geometry.attributes.color;for(let I=0;I<C.count;I++){let L=Math.max(0,(I/C.count-(M?.21:.3))/(M?.66:.7));y.fromBufferAttribute(C,I).lerp(m,Math.min(1,1.45*L*L)).toArray(C.array,3*I)}}s(e,c,0,.106,-.091,.53,.49,.466),s(e,c,0,.228,.008,.51,.356,.44);let _=r(e,0,.144,-.27),S=[],b=[];for(let p=-4;p<=4;p++){let w=.406*p,T=Math.sin(w),A=-Math.cos(w);if(u(e,h||p%2?c:l,[[0,.575,0,.024],[.23*T,.523,.235*A,.113,.086],[.431*T,.336,.43*A-.012,.143,.1],[.463*T,.091,.463*A-.043,.129,.104],[.453*T,-.179,.425*A-.075,.119,.093],[.394*T,-.323,.352*A-.049,.076,.054],[.322*T,-.392+.042*Math.sin(p),.28*A,0]]),g||x||Math.abs(p)===4)continue;let E=p*.117,C=(d?1.15:h?1.16:1.35)-.027*Math.abs(p)+.081*Math.sin(2*p),I=-.164+.013*p*p-(h?.074:0),L=.069*Math.cos(p);v(_,h?new St(c).lerp(new St(a),.12+.1*(p%2)**2).getHex():p%2?c:new St(c).lerp(new St(a),.51).getHex(),[[E*.62,.288,.079,.06],[E,.041,I,.143,.113],[E*1.14+L,-.38*C,I-.042,.152,.105],[E*1.3-L,-.63*C,I+.011,.127,.095],[E*1.35+L,-.89*C,I+.075,.094,.072],[E*1.1+L,-C,I+(h?.021:.086),.041],[E*.99-L,-C+(h?.103:.026),I+(h?-.035:.054),0]])}ef(n,e,u,i);for(let p of[-1,1])(M||d)&&v(e,c,eo(p,[[.36,.046,.311,.021],[.38,-.117,.343,.039],[.307,-.254,.351,.026],[.264,-.356,.301,.017],[.306,-.424,.244,0]]),12),x&&v(e,c,eo(p,[[.45,.346,.12,.02],[.599,.348,.117,.044],[.693,.163,.102,.032],[.636,-.083,.094,.024],[.727,-.267,.103,.019],[.764,-.334,.073,0]]),12),g&&u(e,c,eo(p,[[.384,.221,.302,.018],[.471,.081,.259,.029],[.484,-.101,.265,.018],[.423,-.271,.32,0]]),12);for(let p of[-1,1]){let w=A=>A.map(([E,...C])=>[p*E,...C]),T=r(e,p*(x?.494:.387),x?.279:.158,x?-.146:M||d?-.184:-.128);if(S.push([p,T]),g)for(let A=0;A<3;A++)u(T,A===2?l:c,w([[0,.17,.082,.066],[.087,-.026,.154-A*.097,.093],[.107,-.264,.187-A*.092,.081],[.066,-.446,.199-A*.071,.066],[-.049,-.494+.024*A,.246-A*.067,0]]));else if(x){for(let A=0;A<3;A++){let E=.033*A,C=.125-.09*A;v(T,A===1?10491189:c,w([[0,0,.09,.055],[.124+E,.041,C,.112],[.176+E,-.16,C,.112],[.071+E,-.425,C-.022,.075],[.209+E,-.666,C+.01,.083],[.263+E,-.796,C+.051,.076],[.213+E,-.903,C+.078,.056],[.102+E,-.919,C+.1,.032],[.061+E,-.853,C+.071,0]]))}v(T,c,w([[.096,-.255,.09,.026],[.115,-.576,.063,.051],[.203,-.878,.118,.058],[.288,-1.032,.161,.042],[.216,-1.139,.167,.027],[.111,-1.086,.164,0]]))}else{for(let A=0;A<3;A++){let E=(M?.046:.062)*A,C=.076*A,I=(d?1.04:h?1.24:1.44)-.055*A;if(d||h){let P=h?.115:.069,z=d?.02:.103,N=Array.from({length:12},(O,B)=>{let V=B/11,X=V*(h?9.6:6.8)+A*.49,J=B===11?0:(.071+.042*Math.sin(V*3.14))*(V>.76?(1-V)*3.7:1);return[(E+z+P*Math.sin(X)+.068*V)*Math.min(1,V*4),-V*I,.022-C+.097*V+P*Math.cos(X),J,J*.88]});v(T,A===2?l:c,w(N),12);continue}let L=.058;v(T,[c,c,l][A],w([[0,.036,.032,.056],[.083+E,.034,L-C,.111],[.132+E,-.247*I,L-C,.101],[.037+E,-.456*I,L-C+.063,.09],[.156+E,-.653*I,L-C+.083,.096],[.143+E,-.8*I,L-C+.142,.063],[.013+E,-.918*I,L-C+.116,.052],[.079+E,-I,L-C+.093,.027],[.146+E,-.968*I,L-C+.074,0]]))}v(T,c,w([[.03,-.019,.159,.044],[.087,-.245,.219,.087],[.018,-.518,.248,.06],[.124,-.719,.252,.041],[.134,-.839,.257,.017],[.095,-.887,.28,0]])),(h||M)&&v(T,c,w([[.1,-.31,.119,.019],[.18,-.578,.135,.041],[.325,-.822,.151,.033],[.289,-.973,.144,.044],[.178,-1.059,.214,.021],[.151,-1.009,.192,0]]))}if(h||d){let A=d?.132:.238;v(T,c,w([[.006,-.054,.153,.014],[.041,-.31,.148,.056],[A,-.52,.182,.042],[A+.024,-.655,.222,.026],[A-.072,-.706,.24,.015],[A-.112,-.652,.23,0]])),h&&v(T,c,w([[.077,-.378,.1,.015],[.24,-.708,.123,.058],[.316,-.84,.134,.033],[.287,-.971,.091,.019],[.191,-.978,.104,.009],[.184,-.933,.111,0]]))}if(g||d){let A=r(e,p*(d?.371:.34),.42,-.015);A.name="ear"+p,b.push([p,A]);let E=g?.544:.49;t.lock(A,c,[[-.114,.127,.105],[.06,.201,.141],[E*.58,.12,.085,0,p*.059],[E,.009,.008,0,p*.092]],20),t.lock(A,16163996,[[.035,.116,.042,.122],[E*.42,.096,.033,.101,p*.041],[E*.881,.004,.012,.031,p*.084]],16);for(let C=-1;C<=1;C++)s(A,Qt,C*.052,.075+.021*C,.139,.038,.092,.039).rotation.z=-p*.69}x&&(s(e,kt,p*.357,-.204,.357,.021),s(e,kt,p*.357,-.258,.357,.009,.046,.01),bs(t,e,p*.357,-.315,.36,.051,kt))}if(d){for(let p of[-1,1])v(e,c,eo(p,[[.432,.119,.189,.038],[.42,-.147,.221,.068],[.367,-.301,.242,.048],[.314,-.418,.265,.027],[.315,-.512,.216,.022],[.379,-.561,.183,0]]));for(let p=0;p<3;p++){let w=.071+p*.046;o(e,Ve,[[-.469,w-.021,.325,.012],[-.384,w,.405,.016],[-.303,w+.021,.456,.012]],10)}o(e,kt,[[-.44,.241,.36,.012],[-.36,.26,.417,.013],[-.279,.279,.461,.011]],10),s(e,kt,-.299,.277,.457,.041,.019,.017).rotation.z=.45;for(let p of[-1,1])s(e,kt,-.422,.25+p*.015,.384,.025,.01,.013).rotation.z=-p*.57}if(M){s(e,7642347,-.365,.36,.375,.081,.068,.106).rotation.y=-.45,bs(t,e,-.374,.377,.454,.184,5806319);for(let p=0;p<8;p++)s(e,Qt,-.442+.017*Math.sin(p*.69),.351-p*.046,.421,.017+.01*(p%2));s(e,11396863,-.445,-.026,.421,.021,.038,.02);for(let p=0;p<5;p++){let w=p*2*Math.PI/5;s(e,11594751,-.374+.077*Math.sin(w),.377+.077*Math.cos(w),.491,.012)}s(e,9276394,-.52,.225,.402,.052,.077,.04);for(let p of[-1,1])u(e,c,eo(p,[[.313,.27,.129,.029],[.485,.087,.206,.074],[.551,.015,.2,.05],[.661,.069,.173,0]]))}if(h){for(let p of[-1,1])v(e,c,eo(p,[[.32,.21,.323,.04],[.403,.036,.258,.063],[.382,-.155,.256,.048],[.302,-.226,.31,.03],[.231,-.212,.338,0]]),12);for(let p=0;p<6;p++)s(e,Qt,.455+.023*Math.sin(p*.8),.21-p*.036,.383,.013);o(e,14976207,[[.446,.054,.383,.005],[.444,.01,.392,.024],[.446,-.027,.389,0]],8);for(let p=0;p<3;p++)o(e,p===1?Qt:15193343,[[.37,.32,.289,.022],[.303+p*.049,.567,.212,.052],[.115+p*.123,.779-p*.052,.125,0]],10);Ms(t,e,.409,.354,.422,.164,15951022),Ms(t,e,.483,.219,.331,.081,13855401)}if(g){for(let p=0;p<5;p++)je(t,e,-.452+.012*p*p,.117+p*.071,.393+.04*Math.sin(p*.71),[.039,.06,.085,.048,.066][p],p%2?Qt:16772044);for(let p=0;p<5;p++)s(e,Qt,-.447,.072-p*.031,.38,.013);s(e,kt,-.447,-.085,.38,.016,.037,.014);for(let p of[-1,1]){let w=s(e,kt,.347,.245,.438,.014,.087,.018);w.rotation.z=p*.53}je(t,e,.347,.245,.457,.038,Qt)}if(x){for(let w of[-1,1]){let T=r(e,w*.481,.281,.021);s(T,7933484,0,0,0,.086,.13,.129),je(t,T,0,.058,.126,.062,kt)}let p=r(e,-.025,.407,.421);p.rotation.z=.123,p.rotation.x=-.49;for(let w of[-1,1])s(p,kt,w*.18,0,0,.176,.132,.043).rotation.z=w*.18,s(p,6366774,w*.18,0,.018,.157,.115,.04).rotation.z=w*.18,s(p,13605279,w*.18-.057,.03,.056,.059,.011,.006).rotation.z=.7,o(p,Ve,[[w*.328,.03,0,.014],[w*.418,.039,-.117,.016],[w*.491,.093,-.29,.013]]);o(p,kt,[[-.041,.016,.024,.009],[0,.044,.022,.01],[.041,.016,.024,.009]],10),je(t,e,-.434,.333,.304,.066,kt)}return(p,w)=>{_.rotation.set(.035+.073*w.walk,-w.trail*.62,-.57*w.tilt-.47*w.swayLag);for(let[T,A]of S)A.rotation.set(.03+.086*w.walk+T*.22*w.step,-.86*w.trail,-.46*w.tilt-.63*w.swayLag+T*(.027*Math.sin(p*2.8+T)+.037*Math.abs(w.swing))+(h?.035*Math.sin(3*p+T)*w.walk:0));for(let[T,A]of b)A.rotation.z=T*(.066*Math.sin(p*3.6+T)+.16*w.surprise-.07*w.special)}}}function eo(n,t){return t.map(([e,...i])=>[n*e,...i])}function bm(n){let t=n==="youngyoung",e=n==="kaya",i=n==="ziyu",s=n==="chaerin";return(r,{head:o,palette:c})=>{let{oval:a,group:l,sweep:f}=r,{hair:u,trim:d}=c,g=to(r,c);if(s)return ym(r,o,g,u);a(o,u,0,.111,-.084,.525,.49,.473),a(o,u,0,.233,.012,.5,.35,.435);let x=l(o,0,.15,-.28);for(let h=-5;h<=5;h++){let m=h*.317,y=Math.sin(m),v=-Math.cos(m);if(g(o,u,[[0,.575,0,.022],[.239*y,.522,.237*v,.105,.078],[.423*y,.349,.408*v-.012,.135,.101],[.465*y,.076,.46*v-.04,.129,.102],[.448*y,-.164,.436*v-.06,.12,.098],[.43*y,-.311,.39*v-.039,.085,.067],[.345*y,-.376+.036*Math.cos(h),.332*v,0]]),e&&Math.abs(h)<5){let _=-1.39+.153*Math.sin(h*4);g(x,u,[[y*.28,.192,.28*v,.074],[y*.428,-.253,.274*v,.168],[y*.495,-.731,.268*v,.167],[y*.634,-1.072,.317*v,.136],[y*.621,_,.251*v,.074],[y*.447,_-.11,.198*v,0]],12)}}ef(t?"rose":e?"hasiyo":"mone",o,g,c);for(let h of[-1,1]){if(t){a(o,u,h*.532,.352,.025,.195,.209,.212);for(let m=0;m<10;m++){let y=m*.628;a(o,m%2?kt:16765035,h*.528,.35+.201*Math.cos(y),.045+.215*Math.sin(y),.043,.072,.058).rotation.x=y}for(let m=0;m<2;m++)g(x,u,[[h*.436,.128,.25,.076],[h*.458,-.342,.225,.064],[h*(.62+m*.071),-.84,.243,.041],[h*(.704+m*.07),-1.22,.29,.031],[h*.58,-1.435+m*.183,.357,.019],[h*.46,-1.399+m*.181,.368,0]],10)}if(i||e){let m=i?.116:.076;a(o,kt,h*.391,-.172,.337,.023),f(o,kt,[[h*.391,-.17,.337,.008],[h*.4,-.24,.35,.007]],7),f(o,d,[[h*.4,-.221,.35,.012],[h*.4,-.263,.35,.03],[h*.4,-.269-m,.35,i?.043:0]],10)}i&&g(o,u,[[h*.457,.146,.138,.072],[h*.515,-.1,.158,.071],[h*.508,-.289,.224,.058],[h*.378,-.373,.275,.027],[h*.301,-.364,.294,0]])}let M=t?3349535:15457214;for(let h of[-1,1]){let m=t?h:1,y=.218+(t?0:h*.046);if(f(o,M,[[.238,y+.052*m,.499,.014],[.327,y,.452,.016],[.411,y-.052*m,.378,.011]],9),e||i)for(let v of[-1,1])f(o,M,[[.333,y,.474,.009],[.34+v*.088,y+.042,.466-v*.043,.012],[.341+v*.127,y+.087,.412-v*.055,0]],7)}return e&&(a(o,kt,.339,.205,.472,.06,.08,.024),a(o,3361744,.339,.205,.492,.046,.062,.022),a(o,Qt,.325,.232,.513,.012)),(h,m)=>x.rotation.set(.038*m.walk+.135*m.step,-.76*m.trail+.054*Math.sin(h*2.6),-.43*m.swayLag-.32*m.tilt)}}function Ta(n,t,e,i,s,r){let o=n.group(t,e,i,s);for(let c of[-1,1])n.sweep(o,r,[[0,0,0,.012],[c*.052,.028,0,.012],[c*.069,-.012,0,.011],[c*.029,-.019,.006,.012],[0,0,.01,.012]],7),n.sweep(o,r,[[c*.012,0,0,.007],[c*.022,-.069,.014,.008],[c*.03,-.15,.027,.017]],8),n.oval(o,kt,c*.023,-.075,.015,.011);return n.oval(o,r,0,.031,0,.019,.035,.017),n.oval(o,Qt,0,0,.018,.013),o}function Sm(n){let t=n==="youngyoung",e=n==="kaya",i=n==="ziyu",s=n==="chaerin";return(r,{body:o,sides:c,fit:a,palette:{trim:l,cloth:f}})=>{let{cone:u,oval:d,sweep:g,lock:x,group:M}=r,{cloth:h,move:m}=vs(M,o,.523),y=t?15315832:s?l:e?Ve:15326944,v=e?Qt:f;x(o,v,[[.412,.224,.19],[.55,.212,.176],[.708,.263,.201],[.793,.189,.148],[.853,.104,.093]],28);for(let b of[-1,1])if(g(o,y,[[b*.112,.853,.05,.028],[b*.143,.788,.106,.035],[b*.089,.738,.193,.033],[-b*.019,.675,.208,.029],[-b*.148,.604,.153,b<0?.022:0]],12),t)for(let p=0;p<5;p++)d(o,Qt,.222*b,.798-p*.029,.05,.05,.038,.091);i&&u(o,f,0,.828,0,.131,.074,.109,20);let _=t?11694917:e?3422323:s?l:5464890;for(let[b,p,w]of[[.5,_,.089],[.542,t?kt:l,.009],[.458,t?kt:l,.011]])u(o,p,0,b,0,.245,w,.239,32).scale.z=.853;if(Ta(r,o,-.152,.638,.185,l),d(h,e?Ve:f,0,.381,0,.249,.112,.205),e||Wn(r,h,.48,.218,.397,f,14,s?l:i?8891449:3809574),t){x(h,Qt,[[.226,.102,.001,.366],[.231,.111,.021,.369],[.258,.208,.047,.329],[.367,.217,.046,.255],[.461,.178,.024,.211]],24);for(let b=-7;b<=7;b++){let p=b*.217;d(h,16771037,.22*Math.sin(p),.428-.189*Math.cos(p),.236+.118*Math.cos(p),.039,.033,.026)}}if(e){x(h,Ve,[[.29,.22,.001],[.301,.27,.228],[.416,.257,.209],[.484,.237,.19]],26),g(h,_,[[-.105,.505,.207,.054,.015],[-.139,.323,.237,.052,.012],[-.168,.133,.263,.044,.01]],10);for(let b=0;b<9;b++)d(h,12104155,.048+.021*b,.49-.071*Math.sin(b*.36),.217-.009*b,.014)}if(s||i){let b=i?.173:-.131;if(je(r,o,b,.497,.19,.078,s?16756933:15125392),g(h,l,[[b,.481,.197,.021],[b*1.19,.365,.272,.023],[b*1.32,.266,.318,.023]],9),s)for(let p=0;p<4;p++)je(r,o,.092+.031*p,.711-.044*p,.194-p*.015,.029,l)}let S=e?M(o,0,.798,-.102):null;S&&x(S,f,[[-.72,.53,.002,-.205],[-.714,.532,.139,-.205],[-.472,.464,.164,-.169],[-.104,.352,.139,-.067],[.029,.217,.082],[.035,.203,.002]],24);for(let{arm:b,elbow:p,leg:w,knee:T,foot:A,gripping:E,sign:C}of c){d(b,e?f:v,0,0,0,.111,.109,.11),x(b,e?Qt:f,[[-.24,.099,.094],[-.087,.114,.107],[.045,.099,.092]],16),d(p,v,0,0,0,.106,.105,.103);let I=E&&(i||s)?-.139:-.197;if(d(p,v,0,I,0,.091,.055,.09),x(p,v,[[I,.138,.133],[I+.083,.144,.141],[0,.098,.095],[.045,.088,.081]],16),u(p,s?l:i?7759209:t?y:14076634,0,I+.024,0,.147,.074,.147,20),s&&u(b,l,0,-.104,0,.122,.085,.12,16),t)for(let N of[-.041,.041])d(p,kt,N,-.176,.143,.014);e&&u(w,Ve,0,-.051,0,.107,.178,.111,18);let L=s?16772333:t?7753287:5323072;u(w,L,0,-.203,0,.084,.245,.093,18),u(w,s?Qt:f,0,-.102,0,.095,.036,.094,18),d(T,L,0,0,0,.085,.096,.087);let P=a.hip-a.knee-.15;if(u(T,L,0,-.51*P,0,.071,P*1.18,.086,18),(i||e)&&C>0)for(let N=0;N<4;N++){let O=-.142-.041*N;g(w,Ve,[[-.068,O,.06,.004],[0,O-.028,.09,.005],[.069,O,.061,.004]],6)}let z=s?Qt:t?4991786:2105131;d(A,t?3612967:s?15519186:Ve,0,-.316,.048,.128,.045,.185),d(A,z,0,-.251,.05,.122,.098,.17),u(A,z,0,-.128,0,.106,t?.038:.192,.116,18),u(A,s?16771304:z,0,t?-.126:-.061,0,.124,.041,.125,16),d(A,t?kt:s?l:11969194,C*.08,-.112,.084,.023)}return(b,p)=>{m(b,p),S&&S.rotation.set(.087*p.walk,-p.trail,.053*p.swing)}}}var mu=new k(0,-1,0),Ss=new k,sf=new k,Ea=new k,wm=new k,Am=new En,gu=new En,xu=new En,Tm=new En;function ln(n,t,e,i,s,r,o,c,a=0,l=-1,f=0){if(t<=0)return;let{arm:u,elbow:d,wrist:g,fingers:x}=n,M=Ss.set(a,l,f).normalize();Tm.setFromUnitVectors(mu,M),Ea.copy(M).multiplyScalar(-.052),Ss.set(e,i,s).add(Ea).sub(u.position);let h=Math.max(.012,Ss.length());Ss.divideScalar(h);let m=Math.max(.924,Math.min(1.19,h/.414)),y=.214*m,v=.204*m,_=Math.min(y+v-1e-5,h),S=(_*_+y*y-v*v)/(2*_);sf.set(r,o,c),sf.addScaledVector(Ss,-sf.dot(Ss)).normalize(),Ea.copy(Ss).multiplyScalar(S).addScaledVector(sf,Math.sqrt(Math.max(0,y*y-S*S))),wm.copy(Ss).multiplyScalar(_).sub(Ea).normalize(),gu.setFromUnitVectors(mu,Ea.normalize()),xu.setFromUnitVectors(mu,wm),g.quaternion.slerp(Tm.premultiply(Am.copy(xu).invert()),t),d.quaternion.slerp(xu.premultiply(Am.copy(gu).invert()),t),u.quaternion.slerp(gu,t),u.scale.set(.72+.14*t,.88+(m-.88)*t,.75+.11*t),d.scale.set(1+(m/u.scale.x-1)*t,1,1+(m/u.scale.z-1)*t),x.rotation.x+=(.94-x.rotation.x)*t}function fM(n,t){let e=new Dn;e.moveTo(-.163,.515),e.quadraticCurveTo(-.116,.628,.023,.638),e.quadraticCurveTo(.152,.653,.219,.735),e.bezierCurveTo(.371,.574,.36,.369,.241,.25),e.quadraticCurveTo(.206,.544,.026,.553),e.quadraticCurveTo(-.056,.587,-.163,.515),n.mesh(t,new di(e,{depth:.024,bevelSegments:1,bevelSize:.007,bevelThickness:.009}),8419716,0,0,-.012),n.sweep(t,14472909,[[.219,.735,0,.009],[.302,.592,0,.015],[.317,.43,0,.014],[.241,.25,0,.006]],9),n.cone(t,8551298,0,.705,0,.033,.211,0,8);for(let i of[-.844,.51,.645])n.cone(t,kt,0,i,0,.045,.068,.044,12);Ta(n,t,0,-.907,0,12070464).scale.setScalar(.69)}function hM(n,t){n.cone(t,7829167,0,-.126,0,.035,1.07,.035,14);for(let e of[-.947,-.65,.403,.508])n.cone(t,kt,0,e,0,.038,.037,.038,12);n.lock(t,11184323,[[.499,.016,.012],[.509,.031,.023],[.614,.086,.041],[.718,.041,.036],[.973,0,0]],6),n.oval(t,3300827,0,.618,.044,.03,.055,.016),Ta(n,t,-.04,.323,.02,3618683)}function uM(n,t){let e=n.group(t,0,-.15,0);return n.lock(e,11919236,[[-.634,0,0],[-.498,.046,.024],[-.018,.063,.033],[0,.012,.01]],6),n.sweep(e,16187327,[[0,-.627,0,.001],[0,-.494,.024,.006],[0,-.013,.033,.009]],6),Em(n,t),i=>{e.scale.y=i}}function Em(n,t){n.cone(t,Ve,0,-.006,0,.024,.294,.027,12),n.sweep(t,kt,[[-.135,-.168,0,.009],[-.081,-.133,0,.031],[0,-.153,0,.043],[.081,-.133,0,.031],[.135,-.168,0,.009]],8),n.oval(t,8371762,0,-.15,.041,.032,.051,.016);for(let e of[-.102,.095])n.cone(t,kt,0,e,0,.032,.023,.032,10);n.oval(t,kt,0,.139,0,.043,.046,.036),je(n,t,0,.139,.031,.048,10602803)}function dM(n,t){let e=n.group(t,-.229,.486,-.028);e.scale.set(1/t.scale.x,1/t.scale.y,1/t.scale.z),n.sweep(e,5661490,[[0,.022,0,.035],[-.05,-.025,0,.031],[-.075,-.041,0,.027]],8);let i=n.group(e,-.075,-.041,0);i.name="ziyuScabbard",i.rotation.set(1.04,0,-.34),n.lock(i,2569522,[[-.656,.022,.02],[-.588,.051,.035],[0,.067,.041]],10);for(let r of[0,-.065,-.599]){let o=r<-.5?.053:.069;n.cone(i,kt,0,r,0,o,.025,o,10).scale.z=.69}n.oval(i,kt,0,-.65,0,.031,.037,.026);let s=n.group(i,0,.153,0);return s.name="ziyuBeltHilt",Em(n,s),s}function pM(){let n=new Dn;return n.moveTo(-.019,.125),n.lineTo(-.06,.4),n.quadraticCurveTo(0,.415,.06,.4),n.lineTo(.019,.125),n.closePath(),n}function mM(n,t){let e=[],i=n.group(t,0,.105,0);i.name="fanHinge",n.cone(t,Ve,0,0,0,.022,.215,.019,10),n.oval(i,kt,0,0,0,.034,.034,.026),n.oval(i,Qt,0,0,.024,.015);let s=new di(pM(),{depth:.004,bevelEnabled:!1});for(let r=-4;r<=4;r++){let o=n.group(i,0,0,.0015*r);if(n.cone(o,Math.abs(r)===4?Ve:kt,0,.202,0,.011,.404,.006,7),n.oval(o,kt,0,.402,0,.012,.021,.01),r===4){e.push({rib:o,i:r});break}let c=n.group(i,0,0,.0015*r);n.mesh(c,s,r%2?16767193:16762829,0,0,-.005),je(n,c,0,.315,.013,r%2?.037:.054,r%2?Qt:16747427),e.push({rib:o,leaf:c,i:r})}return Ta(n,t,0,-.111,0,16746398).scale.setScalar(.65),r=>{let o=.045+.245*r;for(let{rib:c,leaf:a,i:l}of e)c.rotation.z=l*o,a&&(a.rotation.z=(l+.5)*o,a.scale.x=Math.tan(o/2)/.15)}}function gM(n,t,e,i,s){n.oval(t,i,e*.011,0,-.029,.069,.079,.047);for(let r=0;r<4;r++){let o=.045-.031*r,c=r===3?.77:1;n.oval(t,i,e*(s+.012),o,.009,.026,.021,.041),n.oval(t,i,e*.012,o,s+.012,.043*c,.019,.02).rotation.z=-e*.09}n.oval(t,i,-e*(s+.012),.031,.021,.024,.048,.027).rotation.z=e*.52,n.oval(t,i,-e*.019,.019,s+.027,.033,.022,.019).rotation.z=e*.36}function Cm(n){let t=n==="youngyoung",e=n==="kaya",i=n==="ziyu",s=n==="chaerin";return(r,{sides:o,root:c,palette:a,body:l})=>{let f=r.group(c),u=o.find(_=>_.gripping),d=u.arm.parent,g=new k;f.name=n+"Prop";let x=r.group(f),M=i&&dM(r,l),h=new k;if(t||e){let _=t?-.87:-.96,S=t?.659:.545;r.cone(x,Ve,0,(_+S)/2,0,.024,S-_,.027,12)}let y=(t?fM:e?hM:i?uM:mM)(r,x);gM(r,f,u.sign,a.glove??a.skin,e?.035:s?.02:.026);let v=i&&r.group(o[1].wrist,-.052,-.042,.059);return v&&r.oval(v,a.skin,0,0,.036,.03,.033,.074),(_,S)=>{let b=S.special,p=S.flourish*b,w=S.step;v&&v.scale.setScalar(.01+.99*b);let T=Math.min(1,S.propPose/.52),A=Math.max(0,(S.propPose-.52)/.48);if(f.visible=A>0,u.openPalm.visible=u.fingers.visible=!f.visible,M&&(M.visible=!f.visible),!T)return;y?y(A):x.scale.y=A;let E,C,I,L,P,z;t?(E=.432+.043*p,C=1.087+.036*b-.027*p,I=.311+.043*p,L=.096+.14*S.walk,P=-.115-.061*p,z=-.22+.21*p):e?(E=-.442-.042*b,C=1.039+.126*b-.056*p,I=.266+.077*p,L=.12+.21*S.walk-.083*b,P=.198-.117*b+.049*p,z=.14-.25*p):i?(E=-.421-.037*b,C=.868+.035*b+.024*p,I=.299+.031*b,L=-.12-.13*S.walk,P=-.14-.05*S.walk+.054*p,z=-.14+.11*p):(E=.435+.093*b,C=.976+.172*b+.041*p,I=.302+.034*b,L=.14+.12*p,P=-.67+.095*b-.09*p,z=-.17+.19*p);let N=i||s;if(E+=.48*(S.sway??0),C+=.022*Math.abs(S.swing)-d.position.y,I+=(N?.09:.21)*w,M&&A<1){h.setScalar(0);for(let O=M;O!==d;O=O.parent)O.updateMatrix(),h.applyMatrix4(O.matrix);E+=(h.x-E)*(1-A),C+=(h.y-C)*(1-A)+.105*Math.sin(Math.PI*A),I+=(h.z-I)*(1-A)+.12*Math.sin(Math.PI*A),L+=(1.04-L)*(1-A)}if(ln(u,T,E,C,I,u.sign,-1,-.34,u.sign*(N?.41:.28),s?.38:i?-.07:-.27,.92),!!f.visible){g.set(0,-.053,.02);for(let O=u.wrist;O!==c;O=O.parent)O.updateMatrix(),g.applyMatrix4(O.matrix);f.position.copy(g),N?f.rotation.set(L+.09*w,z-.14*S.trail,P+.023*S.swing):f.rotation.set(L+.25*w,z-.35*S.trail,P+.044*S.swing)}}}}var xM=[["youngyoung","\uC601\uC601","tea","host","\uCC28\uBD84\uD558\uAC8C \uC18C\uAC1C\uD558\uAE30","#fada81",.98,[9000521,4530985,13341057,16759619,5452084],["#bc6030","#773028","#ffcf70",.91,-.1]],["kaya","\uCE74\uC57C","scope","spear","\uCC3D \uC790\uB791\uD558\uAE30","#679aff",.92,[3157840,1119016,7566231,6524387,2434109],["#539af6","#283f83","#97f1ff",.82,-.21]],["ziyu","\uC9C0\uC720","bamboo","cheer","\uC9C0\uC720 \uC138\uB9AC\uBA38\uB2C8","#74cd53",1.08,[3746864,1445658,8740697,10800706,2958636],["#99c829","#43520b","#f0fc70",.98,-.16]],["chaerin","\uCC44\uB9B0","dance","fan","\uAF43\uBD80\uCC44 \uC778\uC0AC","#fea5bf",1.05,[16768428,13861238,16774618,16745373,16775923],["#e95887","#922556","#ffb5cb",1.1,-.07]]],Rm=xM.map(([n,t,e,i,s,r,o,c,a],l)=>{let[f,u,d,g,x]=c,[M,h,m,y,v]=a,_=l===0,S=l===1,b=l===2,p=l===3;function w(C,I){let L=C.special=I(i);C.sideStep=C.wink=C.soft=C.pout=0,C.tilt+=L*[.05,-.082,.129,.17][l],_&&(C.soft=L),S&&(C.smile=Math.max(C.smile,.75+.25*L),C.brow-=.09*L),b&&(C.spread=.036*L,C.smile+=.73*L,C.nod-=.064*L),p&&(C.smile+=.64*L,C.roll+=.08*L)}function T(C,{at:I,weight:L,age:P,social:z}){let N=Math.sin(P*5.5);(I===e||I==="stage")&&(C.special=Math.max(C.special,L*(.73+.25*N)),(p||I==="stage")&&(C.roll+=.12*L*N,C.lift+=.046*L*Math.abs(N)),b&&I===e&&(C.twist+=.21*L*N),S&&I===e&&(C.nod-=.19*L,C.look=.5*L),_&&I===e&&(C.nod+=.11*L))}function A(C,I,L){let P=C.sign,z=I.special,N=I.flourish;b&&P<0&&(C.arm.rotation.z-=.38,C.elbow.rotation.x-=.43),z&&(_&&P<0?(ln(C,z,-.25-.251*N,.935+.185*N,.19+.09*N,-1,-1,.2,-1,.27,.08),C.fingers.rotation.x*=1-z*N):S&&P>0?ln(C,z,.228+.072*N,.906+.256*N,.175+.124*N,1,-.44,-.24,-1,.2,.2):b&&P>0?(ln(C,z,.328+.066*N,1.14+.112*N,.299+.095*N,1,-1,0,0,.2,1),C.fingers.rotation.x=1.47):p&&P<0&&(ln(C,z,-.392-.119*N,.956+.129*N,.326,-1,-1,0,-1,-.32,1),C.fingers.rotation.x*=1-z))}let E=_s({id:n,name:t,fit:{fittedSleeves:!0,gripSide:_||p?1:-1,grounded:p,heads:2.4,crown:.58,neckExtension:.012},face:{...$r,hairWidth:.456,eyeGap:.164,eyeY:.085,eyeHeight:y,eyeAngle:v,iris:M,irisMid:h,irisLight:m,mouthY:.222,mouthWidth:b?1.13:.93,blushOpacity:.77,fang:b,paintedShade:!0,browColor:p?"#a96558":"#4c2c3b",fringeShade:"#99445136",skinLight:"#fff7ef",skinMid:"#ffe1cf"},palette:{skin:16767674,glove:S?2630455:16767674,hair:f,shade:u,light:d,trim:g,cloth:x},parts:{hair:bm(n),outfit:Sm(n),props:Cm(n)},motion:{pace:o,intro:i,reactions:[i,"wave","laugh","surprise"],gesture:w,outingPose:T,poseArms:A},routine:{home:e,yaw:0,speed:1.13*o,gait:{length:.32*o,height:.069,arm:.19,sway:.023},choices:{[e]:["stage"],stage:[e]},activities:{[e]:{label:s,angle:0,duration:7},stage:{label:"\uACF5\uC5F0",duration:10}}}});return E.profile={group:"lymslt",order:l,color:r,lead:_,hello:i,reply:i,verb:s,favorites:["stage",e,...[["cafe","chart"],["library","pond"],["piano","camp"],["flowers","sled"]][l]]},E});var yM={hasiyo:["#261a20","#522c19","#e69128","#fff38a","#321c14"],mone:["#37203f","#693cab","#cb65ef","#ffc0eb","#a137a7"],popo:["#2f2445","#364bba","#4ad6f7","#e1ffa4","#355db5"],siho:["#312234","#15548c","#40c4ff","#ceffff","#173b69"],rose:["#280e22","#772037","#df354f","#ffb097","#540f2a"]};function Im(n,t,e,i,s,r,o){let[c,a,l,f,u]=yM[i],d=i==="hasiyo",g=i==="rose",x=i==="mone",M=i==="siho";n.scale(1,s);let h=d?"M-.101 -.012 C-.075 -.09 .05 -.102 .113 -.01":x?"M-.1 .001 C-.06 -.082 .033 -.075 .104 -.031":g?"M-.1 .002 Q-.018 -.069 .107 -.019":M?"M-.099 -.009 Q-.022 -.065 .11 -.042":"M-.102 .006 C-.079 -.081 .035 -.101 .106 -.032",m=d?"Q.096 .079 -.074 .061 L-.101 -.012":g?"Q.078 .048 -.074 .038 L-.1 .002":"Q.087 .087 -.071 .06 Q-.102 .04 -.1 0",y=new Path2D(h+m);n.save(),n.clip(y);let v=n.createLinearGradient(0,-.07,0,.037);v.addColorStop(0,"#c49cb8"),v.addColorStop(.77,"#fffafc"),n.fillStyle=v,n.fillRect(-.13,-.12,.26,.23),n.translate(r-.006,g?-.009:0);let _=d?.074:x?.069:.073,S=n.createLinearGradient(0,-.062,0,.068);S.addColorStop(0,c),S.addColorStop(.3,a),S.addColorStop(.68,l),S.addColorStop(1,f),e(0,0,_+.004,.091,a),e(0,0,_,.086,S);let b=o?.016:d?.036:x?.029:g?.022:.027;e(0,-.009,b,b*1.12,u),e(0,.05,.026,.009,f);for(let w of[-1,1])e(w*.046,.026,.005,.008,"#fff6dfad");e(-.018,-.032,.016,.014,"#fffefa"),e(.03,-.019,.007,.007,"#fff4f8"),x||(t("M-.054 .021 Q-.024 .066 .044 .03 Q.007 .073 -.054 .021",g?"#ffc0a866":"#fff7d98a"),e(-.027,-.023,.012,.011,"#fffefa"),e(.026,.017,.005,.005,"#fff9ed")),x&&t("M-.023 -.009 Q-.015 -.024 0 -.013 Q.021 -.025 .022 -.01 Q.021 0 0 .013 Q-.023 0 -.023 -.009","#ffc1e2bd"),n.restore(),t(h,c,d?.016:.014);let p=d?-.01:g?-.019:M?-.042:-.031;n.save(),n.translate(.104,p),t("M-.048 -.021 Q-.012 -.01 .036 -.029 L.009 .012 L-.012 .035 Q.002 .007 -.048 -.021",c),t("M-.013 -.006 L.008 -.038 L.004 .002",c),n.restore(),(M||x)&&t("M-.066 .055 Q.001 .076 .065 .043","#99577690",.004),g||t(d?"M-.071 .061 Q-.011 .071 .055 .05":"M-.064 .063 Q.007 .082 .054 .057","#a5667780",.004)}function yu({group:n,sweep:t},e,i){let s=i?15972981:11639514,r=i?16768934:14141439,o=i?16774876:16314111,c=(i?[-1,1]:[0]).map(a=>{let l=n(e,a*.046,0,0);l.scale.setScalar(i?.86:1),t(l,s,[[0,0,0,.064],[0,-.116,-.19,.092],[0,-.323,-.395,.15],[0,-.414,-.58,.18],[0,-.398,-.75,.144],[0,-.31,-.91,.02]],14),t(l,r,[[0,-.2,-.31,.04],[0,-.283,-.49,.105],[0,-.301,-.66,.101],[0,-.248,-.818,.057],[0,-.163,-.89,0]],12);for(let f of[-1,1])t(l,r,[[f*.064,-.31,-.43,.025],[f*.12,-.381,-.607,.074],[f*.122,-.348,-.779,.059],[f*.158,-.25,-.878,0]],9);return t(l,o,[[0,-.422,-.64,.06],[0,-.374,-.785,.135],[0,-.29,-.917,.102],[0,-.179,-.994,.052],[0,-.079,-1.018,0]],12),{joint:l,side:a,bend:$l(l,60)}});return(a,l)=>{let f=a*(i?2.05:2.65)+.38*Math.sin(1.7*a)+.43*l.step,u=.045*Math.abs(l.swing)+.11*l.special+.12*l.surprise;for(let{joint:d,side:g,bend:x}of c){let M=f+g*.32;d.rotation.x=u+.048*Math.sin(M*2);let h=(i?.32:.89)*(1+.12*l.walk+.16*l.special);x(M,h,-g*(.59+.065*Math.cos(f)),.65*l.trail)}}}function no({lock:n},t,e,i,s,r,o,c,a=0){let l=r*7,f=n(t,o,[[e,.97*i,.84*i],[e+.013,i,.86*i],[e+s*.54,i-.027,.86*(i-.027)],[e+s,i-.057,.86*(i-.057)]],l).geometry,u=f.attributes.position,d=new Float32Array(u.count*3),g=new St(o),x=new St(c),M=new St;for(let h=0;h<u.count;h++){let m=(u.getY(h)-e)/s,y=h%l*2*Math.PI/l,v=.5+.5*Math.cos(y*r+a-m*.72),_=1+.085*v*(1-m);u.setXYZ(h,_*u.getX(h),u.getY(h)-(.019*v+.01*Math.sin(3*y))*(1-m),_*u.getZ(h)),M.copy(g).lerp(x,.61*m+.28*(1-v)).toArray(d,h*3)}f.setAttribute("color",new Kt(d,3)),f.computeVertexNormals(),Un(f,l,!0)}function Pm({lock:n},t,e){let s=n(t,16777215,[[0,.46,.38],[.033,.47,.39],[.4,.4,.34],[.72,.295,.26],[1,.219,.18]],96,[1,4,4,3]);s.name=e?"petalSkirt":"roseSkirt";let r=s.geometry,o=r.attributes.position,c=new Float32Array(o.count*3),a=new St(e?16776191:16756966),l=new St(e?13014234:11811742),f=new St;for(let u=0;u<o.count;u++){let d=u%96*Math.PI*2/96,g=Math.sin(d),x=1-o.getY(u),M=.5+.5*Math.cos((e?8:12)*d+.48*x),h=(1-g)*.17+.19*Math.exp(-((g+.16)**2)/.075),m=e?.316-h-.031*M:.165-.049*M,v=(e?1+.23*(1-g*g)*x:.91)*(1+.068*M*x)*(e?1+.22*Math.max(0,-g)*x:1+.15*Math.min(0,g));o.setXYZ(u,v*o.getX(u),.549*(1-x)+m*x,v*o.getZ(u)),f.copy(a).lerp(l,.08+.31*(1-M)+.19*(1-x)),u<96&&f.multiplyScalar(.78),f.toArray(c,u*3)}r.setAttribute("color",new Kt(c,3)),r.computeVertexNormals(),Un(r,96,!0)}function Lm(n,t){let{group:e,lock:i,sweep:s}=n,r=e(t,0,.46,0),o=e(r,0,-.46,0);r.name="moneLining",Pm(n,o,!1),Pm(n,t,!0);for(let a=0;a<14;a++){let l=a*Math.PI/7;if(Math.cos(l)<.15)continue;let f=i(o,a%2?15960024:16756967,[[.128,.012,.009,.364,.016],[.16,.092,.032,.363,.018],[.217,.118,.041,.352,0],[.302,.087,.024,.301,-.034],[.36,.014,.01,.268,-.04]],12,[2,2,2,2]);f.scale.x=1.12,f.rotation.y=l}i(t,15845103,[[.485,.253,.216],[.51,.237,.204],[.544,.23,.192]],24);let c=e(t,0,.5,-.11);for(let a of[-1,1])s(c,16772607,[[a*.19,0,0,.02],[a*.438,-.247,-.059,.093,.026],[a*.549,-.477,-.098,.076,.018],[a*.495,-.737,-.094,0]],10);return(a,l)=>{r.rotation.x=.055*l.step+.012*l.walk*Math.sin(4*a),r.rotation.z=.026*l.swing-.09*l.swayLag,c.rotation.x=.05*Math.sin(a*2.2)+.12*l.walk}}function _u(n,t,e,i){let s=n.geometry,r=s.attributes.position.count,o=new Float32Array(r*3),c=new St(e),a=new St(i),l=new St;for(let f=0;f<r;f++){let u=f/(r-1),d=f%t*Math.PI*2/t,g=Math.pow(Math.abs(Math.sin(d+.45)),14);l.copy(c).lerp(a,u).multiplyScalar(.8+.17*Math.sin(3.14*u)+g*.28),l.toArray(o,f*3)}s.setAttribute("color",new Kt(o,3))}function Dm({group:n,lock:t,sweep:e,oval:i},s){let r=n(s,-.112,.894,-.703);r.name="squidMantle";let o=16121855;e(r,9878510,[[0,.09,.06,.112],[.023,.143,.32,.101],[.09,.117,.61,.064]],12);let c=t(r,o,[[-.062,.14,.086],[.084,.248,.158,0,-.038],[.366,.302,.174,-.024,-.159],[.664,.245,.135,-.026,-.317],[.94,.122,.086,.002,-.491],[1.141,.009,.009,.01,-.626]],28);_u(c,28,8953594,16772351);for(let l of[-1,1]){let f=t(r,o,[[.241,.006,.01,0,-.127+l*.516],[.421,.153,.044,0,-.201+l*.367],[.695,.187,.059,0,-.347+l*.276],[.916,.094,.039,0,-.492+l*.142],[1.104,.007,.006,0,-.61+l*.041]],20);_u(f,20,9561343,16310015);for(let u of[-1,1])e(r,o,[[-.127+l*.516,.238,0,.007],[-.201+l*.52,.423,.015*u,.014],[-.347+l*.452,.674,.022*u,.011],[-.501+l*.223,.941,.019*u,.008],[-.626,1.14,.01,.004]],9);for(let u=0;u<4;u++)i(r,o,-.102+l*.199-u*.039,.216+u*.079,-.135,.018-u*.002)}e(r,o,[[-.186,.12,-.136,.009],[-.334,.34,-.156,.018],[-.498,.703,-.122,.017],[-.603,1.072,-.033,0]],10);for(let l=0;l<3;l++){let f=-.158-l*.009;i(r,l===1?o:10219263,-.175-l*.039,.298+l*.091,f,.017,.027,.012)}let a=[];for(let l=0;l<8;l++){let f=(l-3.5)/3.5,u=f*.15,d=n(r,u,.052,.057*Math.cos(l*2)),g=f*.62+.103,x=.736-.072*Math.sin(l*2.3),M=e(d,o,[[0,.025,0,.04],[g*.31,-.19,.013,.053],[g*.74+.034*Math.cos(l),-.43,.112,.05],[g,-x+.126,.167,.035],[g-.034*f,-x+.022,.205,.024],[g-.121*f,-x,.251,0]],12);_u(M,12,9690623,13015801),a.push(d)}return(l,f)=>{r.position.y=.894+.017*Math.sin(l*2.31)+.041*f.walk,r.rotation.y=-.14*f.trail,r.rotation.z=.03*Math.sin(l*1.8)+.086*f.roll;for(let u=0;u<8;u++){let d=a[u],g=l*2.8+u*.84;d.rotation.z=.088*Math.sin(g)+.064*f.swing,d.rotation.x=.103*Math.cos(g)-.117*f.walk}}}var vu=16379391,Xs=12065846,rf=12094173,Nm=7909119,bn=[-1,1];function _M({cone:n},t,e,i,s,r){n(t,e,0,i,0,s,r,s*.985,28).scale.z=.863}function Um(n){let t=n==="popo",e=n==="hasiyo",i=n==="rose",s=n==="siho",r=n==="mone";return(o,{body:c,sides:a,palette:{skin:l,trim:f}})=>{let{group:u,oval:d,lock:g,cone:x,sweep:M}=o,{cloth:h,move:m}=vs(u,c,.538),y,v=t?13361919:r?16772604:Qt,_=g(c,v,[[.442,.236,.187],[.536,.213,.172],[.711,.262,.197],[.8,.177,.147],[.85,.108,.094]],28);if(r||Un(_.geometry,28,!0),i||e){Wn(o,h,.512,.246,i?.294:.341,Qt,0,e?Ve:14269131);let S=u(c,0,.487,0);S.rotation.z=e?-.22:0,_M(o,S,e?6504758:Ve,0,.272,.071);for(let b of bn)d(S,kt,.045+b*.053,0,.236,.009,.04,.013),d(S,kt,.045,b*.034,.236,.061,.009,.016);if(e){for(let b=0;b<2;b++){let p=u(h,-.229,.363+b*.069,.212-b*.024);p.rotation.y=-.55,d(p,5322036,0,0,0,.105,.032,.02);for(let w of bn)d(p,kt,w*.031,0,.021,.008,.029,.01),d(p,kt,0,w*.022,.021,.036,.007,.01)}M(h,kt,[[-.258,.324,.211,.012],[-.288,.256,.222,.024],[-.29,.198,.218,.016]]);for(let b of bn){g(c,Ve,[[.463,.068,.087,.106,.168*b],[.631,.064,.078,.115,.163*b],[.745,.097,.101,.077,.171*b],[.84,.053,.054,.061,.093*b]]);for(let p=0;p<3;p++)d(c,kt,.143*b,.551+p*.073,.19,.013),M(c,Ve,[[b*.125,.531+p*.066,.2,.009],[-b*.124,.599+p*.066,.201,.009]],8);for(let p=0;p<2;p++)d(h,Ve,b*(.166+p*.04),.301,.258-p*.021,.018,.024,.009).rotation.z=b*.39}Xn(o,c,0,.771,.232,.176,kt),d(c,12154921,0,.771,.28,.042,.044,.018),d(c,16768901,0,.775,.294,.033,.033,.014);for(let b of bn){M(c,16767622,[[b*.061,.82,.137,.006],[b*.123,.75,.214,.008],[b*.15,.657,.203,.006],[b*.145,.51,.198,.005]],8);for(let p=0;p<3;p++)d(S,kt,b*(.108+p*.044),0,.208-p*.027,.009)}for(let b of bn)M(c,16760643,[[b*.016,.775,.246,.029],[b*.059,.706,.243,.042],[b*.083,.673,.251,.024]]),M(c,kt,[[b*.103,.727,.194,.006],[b*.104,.593,.195,.007],[b*.109,.492,.166,.006]])}else{g(c,Xs,[[.662,.247,.172],[.759,.271,.191],[.829,.145,.126]],24),d(c,Qt,0,.631,.151,.199,.117,.051);for(let b of bn)d(c,Qt,b*.092,.79,.18,.111,.049,.043).rotation.z=b*.39,d(c,kt,b*.091,.598,.211,.021),d(c,kt,b*.091,.68,.211,.021);for(let b of[.598,.68])d(c,kt,0,b,.207,.09,.008,.008);d(c,kt,0,.765,.208,.049),d(c,Xs,0,.765,.23,.035),d(c,Qt,-.011,.776,.262,.008);for(let b of bn){M(c,Xs,[[b*.182,.706,.141,.009],[b*.199,.614,.129,.008],[b*.174,.516,.139,.006]],8);for(let p=0;p<5;p++)d(c,Qt,b*(.043+.026*p),.747+.009*p,.217,.014)}d(h,kt,.168,.417,.205,.009,.093,.009),Ms(o,h,.169,.34,.245,.059,Xs);for(let b=0;b<4;b++)d(h,kt,.163,.394+b*.023,.231,.01,.014,.011)}}else{r?y=Lm(o,h):(Wn(o,h,.49,.211,.399,s?14997247:Qt,16),Wn(o,h,.548,.295,.417,v,12,s?kt:Qt)),s&&(Wn(o,h,.586,.387,.351,Qt,9,kt),no(o,h,.198,.428,.083,18,16775420,12230619),no(o,h,.313,.407,.093,13,Qt,15058622,1.7),no(o,h,.409,.338,.114,10,Qt,13613030,.5)),t&&(no(o,h,.295,.44,.067,21,16515071,9867208),no(o,h,.537,.28,.066,16,Qt,10331359,.8));for(let S of bn)if(d(c,l,S*.193,.739,.029,.089,.081,.083),M(c,s?kt:vu,[[S*.094,.867,.044,.015],[S*.175,.774,.126,.018],[0,.673,.21,.015]],9),r){for(let b=-1;b<=1;b++)d(c,b?12879835:Qt,S*(.314+.062*b),.742,.142,.055,.109,.044).rotation.z=-S*(.37+b*.53);Ms(o,c,S*.323,.733,.225,.119,f),M(c,15840220,[[S*.21,.738,.12,.013],[S*.108,.687,.196,.014],[0,.618,.21,.009]],8);for(let b=0;b<3;b++)d(c,Qt,S*.058,.641-b*.046,.201,.012);M(c,vu,[[S*.302,.715,.071,.045],[S*.34,.56,.104,.073,.028],[S*.452,.334,.165,.067,.022],[S*.55,.138,.173,0]],10)}else if(t){bs(o,c,S*.294,.758,.184,.106,Nm);for(let b=0;b<4;b++)d(c,Qt,S*(.098+b*.047),.708+.018*b,.192,.016)}else je(o,h,S*.237,.331,.297,.042,kt),d(c,Qt,S*.15,.753,.095,.181,.106,.119).rotation.z=-S*.61;if(r){Ms(o,c,0,.792,.185,.078,f),Ms(o,h,.19,.447,.255,.126,14189032),Ms(o,h,0,.211,.387,.099,15095483);for(let S of bn){let b=u(h,S*.193,.195,.333);b.rotation.y=S*.42,d(b,15296711,0,0,0,.083,.077,.04);for(let p=0;p<7;p++){let w=p*2.4,T=.055-.006*p,A=g(b,p<4?16755679:16091341,[[-.027,.009,.006],[0,.039,.017],[.023,.027,.012],[.027,.005,.003]],9,[2,2,1]);A.position.set(T*Math.sin(w),T*Math.cos(w),.025+.005*p),A.rotation.z=.35-w}}}else if(Xn(o,c,0,.791,.202,.113,s?kt:6654671),t){bs(o,c,0,.666,.224,.094,5474011),bs(o,c,0,.668,.248,.059,12382207);for(let S of bn)M(c,6984673,[[0,.638,.219,.008],[S*.121,.64,.192,.009],[S*.226,.683,.112,.005]],8),M(h,8567546,[[S*.095,.523,.214,.005],[S*.143,.423,.267,.009],[S*.2,.33,.316,.004]],8)}else{je(o,c,0,.695,.222,.065,Qt);for(let S of bn)M(c,kt,[[0,.716,.209,.009],[S*.084,.644,.191,.008],[S*.138,.587,.165,.006]],8),je(o,h,S*.185,.244,.344,.045,Qt)}}for(let{arm:S,elbow:b,wrist:p}of a){d(S,s?Qt:l,0,-.091,0,.083,.154,.087),d(b,s?Qt:l,0,0,0,.078,.077,.078),e&&d(S,l,0,-.164,0,.076,.102,.076),(i||e)&&(d(S,i?Xs:Ve,0,-.048,0,.124,.101,.117),x(S,i?Xs:kt,0,-.124,0,.108,.03,.119,18),x(S,kt,0,-.106,0,.119,.012,.122,18));let T=s?.119:.076,A=g(b,i||s?Qt:l,[[-.214,T,.91*T],[-.112,T,.93*T],[0,.078,.071],[.058,.036,.041]],16);if(s&&Un(A.geometry,16,!0),!e){x(b,f,0,-.174,0,T+.016,.027,T+.015,16);let E=s?.112:.074;for(let C=0;C<8;C++)d(b,Qt,E*Math.sin(C*.785),-.201,E*Math.cos(C*.785),.026,.03,.027);i&&Xn(o,b,0,-.176,.093,.043,Xs)}}return y?(S,b)=>{m(S,b),y(S,b)}:m}}function Fm(n){return(t,{sides:e,fit:i,palette:{skin:s}})=>{let{oval:r,cone:o}=t,c=n==="hasiyo",a=n==="rose",l=n==="siho",f=n==="popo";for(let{leg:u,knee:d,foot:g,sign:x}of e){if(f){r(g,s,0,-.267,.045,.11,.091,.159);for(let y=-2;y<=2;y++)r(g,s,y*.038,-.305,.156-y*y*.005,.024,.038,.046);let m=x<0?u:g;o(m,Nm,0,-.143,0,.099,.045,.096,20);for(let y=0;y<9;y++)r(m,Qt,.086*Math.sin(y*.698),-.116,.086*Math.cos(y*.698),.032);x<0&&bs(t,m,0,-.15,.103,.05,7826380);continue}let M=c||a,h=M?Ve:14864633;if(!l){let m=c?3746882:a?6375259:vu,y=i.hip-i.knee-.15,v=n==="mone";if(v){if(o(u,m,0,-.226,0,.082,.178,.093,18),o(u,Qt,0,-.14,0,.096,.025,.097,18),x<0){for(let _ of bn)o(d,rf,0,-.043,0,.094,.018,.094,16).rotation.z=_*.25;Xn(t,d,-.062,-.043,.079,.068,14066926)}}else o(u,m,0,-.19,0,.082,.25,.093,18);r(d,m,0,0,0,.086,.098,.091),o(d,m,0,-y*.53,0,.07,y*1.19,.087,20),v||o(u,c&&x<0?kt:M?Ve:Qt,0,-.094,0,.094,.029,.093,18)}if(r(g,M?kt:rf,0,-.314,.049,.134,.046,.184),r(g,h,0,-.252,.048,.124,.099,.172),o(g,M?kt:rf,0,-.139,0,.096,.034,.094,18),a||Xn(t,g,0,-.185,.189,.099,c?kt:rf),(a||c)&&(r(g,8872057,-.048,-.228,.197,.029,.012,.008).rotation.z=.36,c))for(let m of bn)r(g,kt,m*.042,-.159,.102,.011,.073,.011).rotation.z=-m*.44;l&&je(t,g,0,-.246,.213,.048,Qt)}}}function Om(n){return(t,{mount:e,root:i,head:s,body:r,sides:o,fit:c,palette:a})=>{let{group:l,oval:f,sweep:u,lock:d}=t;if(n==="mone"){let g=Array.from({length:6},(x,M)=>{let h=l(r),m=.021+.012*(M%3);return f(h,M%2?15577581:10018047,0,0,0,m),f(h,Qt,-m*.25,m*.34,m*.81,m*.24),h});return(x,M)=>{let h=M.visit?.mode==="warm"?M.visit.w:.44*M.special;g.forEach((m,y)=>{let v=(x*.55+y/6)%1;m.visible=h>.05,m.position.set((y%2?1:-1)*(.313+.32*v+.059*Math.sin(y+x*3)),.533+v*.489,.337),m.scale.setScalar(h*Math.sin(v*Math.PI))})}}if(n==="siho"){let g=l(i);g.name="sunStaff";let x=l(g,0,1.16,0);d(g,Qt,[[-.873,.015,.015],[.829,.021,.021],[1.09,.014,.014]],12),f(g,kt,0,-.862,0,.032,.059,.032);let M=Array.from({length:16},(_,S)=>{let b=S*.38,p=.183-.009*S;return[p*Math.sin(b),-p*Math.cos(b),.01,.024]});u(x,kt,M,10);for(let _ of[-.785,.188,.895,.943])t.cone(g,kt,0,_,0,.027,.032,.027,16);for(let _ of bn)u(x,Qt,[[0,.172,.024,.017],[_*.053,.216,.006,.024],[_*.079,.242,.014,.001]],10);bs(t,x,0,.205,0,.08,kt),f(x,Qt,0,.205,.024,.032),u(x,Qt,M.map(([_,S,b])=>[_-.006,S,b+.021,.009]),8);for(let _=0;_<3;_++)f(x,kt,.065+_*.04,-.161+_*.037,.01,.016,.056,.016);let h=g.position.clone();g.rotation.set(.087,0,-.382),g.scale.y=1.094;let m=o[1].arm.parent,y=yu(t,e("tail",[0,-.085,.075]),!0),v=e("wingL");v.position.x=0,d(v,Qt,[[-.453,.461,.061,-.164],[-.37,.393,.081,-.15],[.029,.241,.085,-.01],[.093,.136,.041]],24);for(let _ of bn)u(v,kt,[[_*.164,.038,.013,.024],[_*.333,-.197,-.013,.021],[_*.451,-.586,-.139,.025]]),u(v,Qt,[[_*.102,.026,.039,.061],[_*.275,-.106,.067,.095],[_*.413,-.429,-.053,.066],[_*.451,-.571,-.139,.015]]);return(_,S)=>{v.rotation.y=-.51*S.trail+.07*S.swing;let b=S.propPose;if(g.visible=b>.6,g.scale.y=1.094*Math.max(.001,(b-.6)/.4),y(_,S),!!b){g.position.set(.135+.022*S.walk,1.002+.048*S.walk+.012*Math.abs(S.swing),.376);for(let p of o){let w=p.sign>0;h.set(0,w?.09:-.021,0).multiplyScalar(1.094).applyQuaternion(g.quaternion).add(g.position).sub(m.position),ln(p,b,h.x,h.y,h.z,p.sign,-1,.07,-p.sign,.11,.25),w&&(p.fingers.rotation.x+=(1.36-p.fingers.rotation.x)*b)}}}}if(n==="popo"){let g=Dm(t,i),x=o[0].wrist,M=l(x);return M.position.z=.033,f(M,a.skin,-.035,-.139,0,.025,.09,.026),(h,m)=>{M.scale.setScalar(.001+.999*m.special),M.rotation.x=-.18*m.special,g(h,m)}}if(n==="hasiyo"){let g=l(s,.275,-.168,.38);d(g,9883640,[[-.037,.005,.006],[-.014,.022,.019],[.04,.001,.001]],10),f(g,Qt,-.007,-.006,.016,.006,.008,.005);let x=yu(t,e("tail"),!1);return(M,h)=>{g.visible=h.surprise>.33,g.position.y=-.164-.017*Math.sin(M*3.1),x(M,h)}}if(n==="rose"){let g=e("wingL");g.position.x=0,d(g,Qt,[[-.826,.49,.107,-.215],[-.675,.469,.114,-.197],[-.381,.391,.127,-.137],[-.064,.337,.142,-.073],[.071,.174,.079]],30);for(let x of bn){u(g,kt,[[x*.207,.008,.042,.01],[x*.32,-.27,-.024,.01],[x*.431,-.681,-.12,.009],[x*.478,-.812,-.181,.009]],9);let M=l(g,x*.24,0,.023);M.rotation.z=x*.479,u(g,14403796,[[x*.143,.04,.021,.009],[x*.309,-.201,-.038,.013],[x*.389,-.581,-.12,.014],[x*.453,-.799,-.179,.009]]),u(g,16773606,[[x*.066,.041,-.166,.021],[x*.116,-.341,-.268,.049],[x*.176,-.813,-.311,.058]]),d(M,15919351,[[-.783,.116,.119],[-.297,.079,.092],[-.03,.094,.093],[.092,.019,.05]],18);for(let h of[-.738,-.659])t.cone(M,kt,0,h,0,.117,.029,.116,20)}return(x,M)=>{g.rotation.set(.08+.14*M.walk,.08*M.swing-.38*M.trail,-.062*M.swing)}}}}var Bm=n=>Math.min(1,Math.max(0,n));function zm(n,t,e,i,s,r,o){let c=n==="popo",a=n==="hasiyo",l=n==="mone",f=n==="rose",u=n==="siho";function d(h,m,y){h.special=m;let v=Math.sin(y*5.4);c?(h.wink=m,h.grin=0,h.tilt+=.326*m,h.brow+=.204*m,h.smile+=.85*m,h.lift+=.043*m*Math.max(0,v),h.spread+=.054*m,h.sideStep=.15*m,h.nod-=.07*m):a?(h.brow-=.21*m,h.tilt+=m*(.113+.025*v),h.smile+=.36*m,h.nod-=.048*m,h.roll-=.056*m,h.spread=.038*m,h.sideStep=.133*m,h.legYaw=.115*m):l?(h.soft=m,h.smile+=.27*m,h.tilt+=.201*m,h.nod-=.029*m,h.sideStep=-.074*m,h.spread=.023*m,h.brow-=.22*m,h.legYaw=.18*m):f?(h.soft=m,h.brow+=.14*m,h.tilt+=.229*m,h.nod-=.067*m,h.sideStep=-.138*m,h.spread=.035*m,h.legYaw=.18*m):(h.soft=m,h.brow-=.42*m,h.nod-=.06*m,h.tilt+=.235*m,h.sideStep=-.078*m,h.spread=.025*m)}function g(h,m,y){h.sideStep=h.soft=h.wink=h.tempo=0,d(h,m(s),y)}function x(h,m){let{at:y,age:v,weight:_,social:S,showcase:b}=m,p=!(h.wave||h.special||h.surprise||h.laugh||b||S||m.moving||m.steps||m.amount);if(h.tempo=Math.sin((S?.age??v)*5.4),y==="stage"&&_?(d(h,_,v),h.roll+=.083*h.tempo*_,h.lift+=.048*_*Math.max(0,h.tempo)):p&&d(h,(1-_)*(.51+.17*Math.sin(v*2)),v),S){let w=Bm((S.age-1.9)*3)*Bm((3.98-S.age)*4);a&&S.peerId==="popo"&&(h.surprise+=w,h.tilt+=w*.21),u&&S.peerId==="hasiyo"&&(h.nod+=.175*w*Math.sin(S.age*8),h.soft=w),l&&(h.tilt+=.12*w,h.soft=w),f&&S.peerId==="ohwayo"&&(h.roll+=.12*h.tempo*w),c&&(h.lift+=.079*w*Math.max(0,h.tempo))}}function M(h,m,y){let{sign:v,elbow:_}=h,S=m.special;_.scale.setScalar(1),h.arm.position.z-=.039*m.laugh*S,_.rotation.y=h.wrist.rotation.y=0;let b=()=>ln(h,S,v*.205,.889,.145,v,-.1,-.16,-v,-.65,.01);a&&v<0?ln(h,S,-.466,1.408+.019*Math.sin(y*7),.243,-1,-.86,.12,.18,.93,.22):l?(ln(h,S,v*.052,1.117+.009*Math.sin(2.8*y),.343,v*.8,-1,.15,-v*.54,1,.15),h.wrist.rotateY(-v*.65*S),h.wrist.scale.x-=.15*S,h.fingers.rotation.x*=1-.74*S):f&&v>0?(ln(h,S,.574,1.325+.023*Math.sin(y*3),.326,-.19,-1,.06,1,.19+.12*Math.cos(3*y),.05),h.wrist.rotateY(-1.57*S),h.wrist.scale.y+=.32*S,h.fingers.rotation.x*=1-S):c&&v<0?ln(h,S,-.243,1.254+.018*Math.sin(y*5),.424,-1,-.87,.18,-.25,.64,1):u||b()}return{motion:{pace:o,range:.24,intro:s,reactions:[s,"wave","laugh","surprise"],gesture:g,outingPose:x,poseArms:M},routine:{home:t,yaw:0,speed:1.12*o,gait:{length:.321*o,height:c?.087:.068,arm:u?.105:.203,sway:c?.033:.022},choices:{[t]:["stage"],stage:[t]},activities:{[t]:{label:i,motion:e,angle:0,duration:7},stage:{label:r,duration:9}}}}}var vM=[["popo","\uD3EC\uD3EC\uD3EC\uD3EC","fountain","splash","\uBB3C\uC7A5\uAD6C\uCE58\uAE30","point","\uC7A5\uB09C\uC2A4\uB7EC\uC6B4 \uC190\uC9D3",1.11,[11395071,4220620,14088191,12478719,6329579],{eyeGap:.166,mouthY:.228,eyeY:.08,eyeHeight:1.13,eyeAngle:-.14,iris:"#259bfa",irisMid:"#3952b2",irisLight:"#93fff1",fang:!0,browColor:"#5387bf"}],["hasiyo","\uD558\uC2DC\uC694","chart","choose","\uC791\uC804 \uC9C0\uB3C4 \uC9DA\uAE30","scratch","\uBA4B\uCA4D\uAC8C \uBA38\uB9AC \uAE01\uAE30",1.02,[14999039,7888536,16776447,10848971,16758067],{eyeGap:.166,mouthY:.224,eyeHeight:1.035,eyeWidth:1.055,eyeAngle:.062,eyeY:.08,mouthWidth:.89,cheek:"#ff84969e",iris:"#e38726",irisMid:"#7a3e23",irisLight:"#fff775",fang:!0,browColor:"#857196"}],["mone","\uBE44\uC62C\uB808\uD0C0 \uBAA8\uB124","spa","warm","\uD5A5\uAE30\uB85C\uC6B4 \uAC70\uD488 \uB744\uC6B0\uAE30","bloom","\uB450 \uC190 \uBAA8\uC544 \uAF43\uC778\uC0AC",.91,[16036858,9451703,16772607,12539084,15830986],{eyeGap:.166,mouthY:.231,eyeY:.081,eyeWidth:1.055,mouthWidth:.96,cheek:"#ff87aaa9",eyeHeight:1.09,eyeAngle:-.042,iris:"#bc58ea",irisMid:"#7441bb",irisLight:"#ff99df",browColor:"#a361ae"}],["rose","\uBE14\uB808\uC5B4 \uB85C\uC988","library","read","\uB9C8\uBC95\uCC45 \uC77D\uAE30","salon","\uC544\uAC00\uC528\uC758 \uCD08\uB300",1,[15476287,6753839,16742770,11275569,12391211],{hairWidth:.452,eyeGap:.166,mouthY:.215,eyeY:.073,eyeHeight:1.11,eyeAngle:-.085,iris:"#ee353f",irisMid:"#822537",irisLight:"#ffae69",browColor:"#98263b",mouthWidth:.93}],["siho","\uB958\uC2DC\uD638","chapel","wish","\uB450 \uC190 \uBAA8\uC544 \uAE30\uB3C4","bless","\uC218\uC90D\uAC8C \uCD95\uBCF5\uD558\uAE30",.94,[16768944,11954755,16774617,16772549,15908193],{eyeGap:.164,mouthY:.224,eyeY:.079,eyeHeight:1.19,eyeAngle:.053,iris:"#398bf4",irisMid:"#234793",irisLight:"#a1faff",browColor:"#b97c52",mouthWidth:1.05}]],km=vM.map(([n,t,e,i,s,r,o,c,[a,l,f,u,d],g],x)=>{let M={skin:16767674,hair:a,shade:l,light:f,end:u,trim:d};n==="rose"&&(M.glove=16774382);let h=_s({id:n,name:t,palette:M,fit:{heads:2.4,crown:.58,neckExtension:.012},face:{style:n,paintEye:Im,blushOpacity:.72,...$r,hairWidth:.46,paintedShade:!0,skinLight:"#fff8ee",skinMid:"#ffe2dc",skinShade:"#d5838a",ink:"#412033",fringeShade:"#9f485443",...g},parts:{hair:Mm(n),outfit:Um(n),shoes:Fm(n),props:Om(n)},...zm(n,e,i,s,r,o,c)});return h.profile={group:"acaxia",color:["#80dbff","#ffbd42","#f7a4f1","#ff526c","#ffe0a1"][x],hello:r,reply:r,verb:o,lead:n==="hasiyo",order:x,favorites:[e,"stage",["pond","library","flowers","piano","chart"][x],"tea"]},h});var af={tea:[.065,-.14,.345,"\uCC3B\uC794 \uBC1B\uAE30","\uCC28 \uD55C \uBAA8\uAE08 \uB9C8\uC2DC\uAE30","\uCC3B\uC794 \uB0B4\uB824\uB193\uAE30"],cafe:[.133,-.19,.306,"\uC811\uC2DC \uB4E4\uAE30","\uB514\uC800\uD2B8 \uAC74\uB124\uAE30","\uC811\uC2DC \uC815\uB9AC\uD558\uAE30"],library:[.113,-.12,.355,"\uCC45 \uD3BC\uCE58\uAE30","\uCC45\uC7A5 \uB118\uAE30\uAE30","\uCC45 \uB36E\uAE30"],flowers:[.054,-.15,.347,"\uAF43\uB2E4\uBC1C \uBAA8\uC73C\uAE30","\uAF43\uD5A5\uAE30 \uB9E1\uAE30","\uAF43\uB2E4\uBC1C \uB0B4\uB824\uB193\uAE30"],ice:[.131,-.19,.325,"\uB9DB \uACE0\uB974\uAE30","\uC544\uC774\uC2A4\uD06C\uB9BC \uB9DB\uBCF4\uAE30","\uB9C8\uC9C0\uB9C9 \uD55C \uC785"],market:[.121,-.19,.334,"\uC120\uBB3C \uACE0\uB974\uAE30","\uB9AC\uBCF8 \uC0B4\uD3B4\uBCF4\uAE30","\uC120\uBB3C \uD3EC\uC7A5\uD558\uAE30"],sled:[.151,-.19,.303,"\uC120\uBB3C \uB4E4\uC5B4 \uC62C\uB9AC\uAE30","\uC120\uBB3C \uC62E\uAE30\uAE30","\uC370\uB9E4\uC5D0 \uC2E3\uAE30"],chart:[.139,-.127,.343,"\uC9C0\uB3C4 \uD3BC\uCE58\uAE30","\uAE38 \uCC3E\uC544\uBCF4\uAE30","\uC9C0\uB3C4 \uC811\uAE30"],scope:[.129,-.125,.336,"\uBCC4\uC790\uB9AC \uCC3E\uAE30","\uBCC4\uBE5B \uC0B4\uD3B4\uBCF4\uAE30","\uB9DD\uC6D0\uACBD \uB0B4\uB9AC\uAE30"]},W6=Object.keys(af),of=n=>{let t=Math.max(0,Math.min(1,n));return t*t*(3-2*t)};function Gm(n){let t=af[n.at];return t?t[n.age<1.6?3:n.age>n.activity.duration-1.15?5:4]:n.activity.label}var Di=n=>n.proportions.gripSide??(n.id==="siho"?1:0);function Vm(n,t){let{at:e,age:i,weight:s}=t;if(!af[e]||!s||t.social)return;let r=Di(n),o=i/Math.max(1,t.activity?.duration??7),c=of((o-.13)*5)*of((.92-o)*5),a=.5-.5*Math.cos(i*3.18);return{at:e,w:s,occupied:r,lift:c,pulse:a,phase:o}}function Hm(n,{at:t,w:e,occupied:i,lift:s,pulse:r,phase:o}){let c=n.sign;if(c===i)return;let[a,l,f]=af[t],u=c*(i?.178:a),d=n.arm.position.y+l,g=f;if(t==="tea"||t==="ice"||t==="flowers"){let x=s*(.67+.33*r);d+=.19*x,g+=.06*x,t==="ice"&&!i&&(u=c*.083+.037*Math.sin(o*6))}else t==="scope"?(d+=.266*s,g+=.105*s):t==="cafe"?(g+=.119*s,d+=.043*s):t==="sled"?(d+=.08*r-.133*of((o-.68)*4),g+=.112*of((o-.55)*3)):t==="market"?d+=.107*s:(t==="chart"||t==="library")&&(d+=.041*s+.014*r*c);ln(n,e,u,d,g,c,-1,-.37,-c*.7,.23,.65),n.fingers.rotation.x+=(.59-n.fingers.rotation.x)*e}var Mu=[["honeyz","\uD5C8\uB2C8\uC988","\uB208\uAF43 \uB304\uC2A4","\uC6B0\uB9AC \uBC15\uC790 \uB9DE\uCDB0 \uBCFC\uAE4C?","\uD558\uB098, \uB458, \uC14B!","\uB9C8\uC9C0\uB9C9\uC740 \uAC19\uC774 \uC719\uD06C!"],["acaxia","\uC544\uCE74\uC2DC\uC544","\uBCC4\uBE5B \uC18C\uC6D0","\uC800 \uBCC4 \uBCF4\uC5EC?","\uB2E4 \uAC19\uC774 \uC18C\uC6D0\uC744 \uBE4C\uC790!","\uC6B0\uB9AC \uC18C\uC6D0, \uAF2D \uC774\uB904\uC9C0\uAE38!"],["lymslt","\uB77C\uC784\uC194\uD2B8","\uACA8\uC6B8 \uC5F0\uBB34","\uC67C\uCABD\uBD80\uD130 \uCC28\uB840\uB85C!","\uC790, \uC774\uBC88\uC5D4 \uBC18\uB300\uB85C!","\uB2E4 \uAC19\uC774 \uB9C8\uBB34\uB9AC!"]];function Wm(n,t,e){let i=4,s=0,r;function o(a){if(!r){if(a<i)return;let[f,u,d,...g]=Mu[s],x=n.filter(h=>(h.design.profile?.group??"honeyz")===f),M=x.find(h=>h.design.profile?.lead);if(!M||x.length<3){i=a+5,s=(s+1)%Mu.length;return}if(!t.frontFree()){i=a+2;return}x.splice(x.indexOf(M),1),x.splice(Math.floor((x.length+1)/2),0,M),r={group:f,title:u+" \xB7 "+d,cast:x,leader:M,lines:g,called:a,age:0},x.forEach((h,m)=>{h.invited=!0,h.plan.invite(m+Math.floor((7-x.length)/2))}),s=(s+1)%Mu.length}let l=r;if(l.count=l.cast.filter(f=>f.plan.onStage()).length,!l.start&&l.count===l.cast.length&&(l.start=a+1),l.age=l.start?Math.max(0,a-l.start):0,l.age>=27.5&&!l.snapped&&(l.snapped=!0,e?.(l.cast,a)),l.age>=33||!l.start&&a-l.called>220){for(let f of l.cast)f.invited=!1,f.plan.dismiss(),f.ready=Math.max(f.ready,a+4);r=null,i=a+60}}function c(){if(!r)return;let a=r,l=a.age;if(l>0)for(let u of n)u.invited||u.meeting||u.state.at!=="stage"||(u.state.weight=0,u.state.pause={age:l,motion:l<15?"dance":"stretch"},u.label=a.title+" \uC751\uC6D0 \uC911");a.solo=wd(a,l),a.extra=Bd(l,a.cast.length);let f=a.extra?.label??(l<3?"\uC778\uC0AC":l<15?"\uACF5\uC5F0 \uC911":"\uB9C8\uBB34\uB9AC \uC778\uC0AC");if(a.label=a.title+" \xB7 "+(l?f:"\uBAA8\uC774\uB294 \uC911 "+a.count+"/"+a.cast.length),a.speaker=l>0&&l<2.8||l>=15&&l<18?a.leader:l>=6&&l<9?a.cast.at(-1):null,a.line=a.lines[l<3?0:l<15?1:2],a.solo&&(a.label=a.solo.title+" \xB7 "+a.solo.member.design.name,a.speaker=a.solo.member,a.line=a.solo.line),a.extra){let{kind:u,age:d}=a.extra;a.speaker=u==="snow"?a.cast[a.extra.from]:a.leader,a.line=u==="snow"?["\uAC04\uB2E4!","\uB098\uB3C4 \uBC1B\uC544\uB77C!","\uC774\uBC88\uC5D4 \uB098\uC57C!","\uB9C8\uC9C0\uB9C9 \uD55C \uBC1C!"][Math.floor((l-19)/1.5)]:u==="photo"?d<2?"\uD558\uB098, \uB458, \uC14B!":"\uCC30\uCE75!":"\uC6B0\uB9AC \uB9C8\uC744\uC5D0\uC11C \uB610 \uB9CC\uB098!"}a.cast.forEach((u,d)=>{if(!u.plan.onStage()){u.base.target==="stage"&&(u.label=a.title+" \uD569\uB958 \uC911");return}if(!l){let M=u.base.age%8,h=M<4?"look":u===a.leader?"stars":"stretch";u.state.pause={age:M,motion:h},u.state.weight=0,u.label=a.label;return}let g=Math.min(1,l*2,(33-l)*2);Object.assign(u.state,{age:l,weight:g,ensemble:{intro:u.design.intro,solo:a.solo?.index===d?a.solo.weight:0,extra:a.extra,group:a.group,index:d,count:a.count,lead:u===a.leader}}),u.label=a.label})}return{step:o,render:c,get current(){return r}}}function Xm(n,t,e,i){if(t.ensemble.extra)return zd(n,t,e,i,Di(e));let{group:s,index:r,count:o,lead:c,solo:a=0}=t.ensemble,{age:l,weight:f}=t,u=s==="honeyz",d=s==="acaxia",g=(l<9?r:o-1-r)*.35,x=l-(u?0:g),M=Math.sin(x*(u?Math.PI*2:Math.PI)),h=Math.sin(Math.PI*Math.max(0,Math.min(1,(l-16)/2.5)))**2,m=Math.max(0,M),y;l<3?y=c?"stars":"offer":l>=15?y=d?"wish":"offer":u?y="dance":d?y=x<5||x>10?"stars":"wish":y=M>0?"stars":"stretch";let v=Math.min(1,Math.abs(l-3)*3,Math.abs(l-15)*3),_=l<3||l>=15||u?1:d?Math.min(1,Math.abs(x-5)*3,Math.abs(x-10)*3):Math.abs(M),S=(1-a)*f*(1-h*.64)*_*v;a||e.outingPose?.(n,{...t,age:x,weight:S*.44}),i(n,{activity:{motion:y},age:x,weight:S},{lead:c}),n.visit.grip=Di(e),n.visit.beat=M,n.nod+=f*h*.53,n.smile+=.34*f,l>=3&&l<15&&(n.roll+=f*M*(d?.055:.12),n.tilt-=f*M*.1,d||(n.lift+=f*m*.069)),u&&l>=15&&l<16.5&&(n.wink=f)}var qm=(n,t)=>Math.hypot(...n.map((e,i)=>e-t[i])),io=new Map(Object.keys(ci).map(n=>[n,[]]));for(let n of _o){let{from:t,to:e}=n,i=Math.ceil(qm(ci[t],ci[e])/.35),s=Array.from({length:i+1},(c,a)=>ss(n,a/i)),r=s.slice(1).reduce((c,a,l)=>c+qm(a,s[l]),0),o=Od(n);io.get(t).push({to:e,points:s,length:r,dual:o}),io.get(e).push({to:t,dual:o,points:s.slice().reverse(),length:r})}function ws(n,t,e=!1){if(!io.has(n)||!io.has(t))throw new RangeError("Unknown waypoint");let i=new Set(io.keys()),s=new Map([[n,0]]),r=new Map;for(;i.size;){let a=1/0,l;for(let f of i)s.get(f)<a&&(l=f,a=s.get(f));if(!l)throw new Error("Unreachable destination");if(l===t)break;i.delete(l);for(let f of io.get(l)){let u=a+f.length;u<(s.get(f.to)??1/0)&&(s.set(f.to,u),r.set(f.to,{id:l,step:f}))}}let o=[t],c=[];for(;o[0]!==n;){let{id:a,step:l}=r.get(o[0]);o.unshift(a);let f=l.points,u=f[0],d=f.at(-1),g=d[0]-u[0],x=d[2]-u[2],M=Math.hypot(g,x);e&&l.dual?c.unshift(f.slice(1).map(([h,m,y],v)=>{let _=(v+1)/(f.length-1),S=Math.min(1,Math.min(_,1-_)*M/1.55),b=.64*S*S*(3-2*S)/M;return[h+x*b,m,y-g*b]})):c.unshift(f.slice(1))}return{ids:o,points:[ci[n],...c.flat()],length:s.get(t)}}function Ym(n=!1){let t=new Map,e=new Map;function i(r){for(let o of e.values())o.delete(r)}let s=new Map(on.flatMap(r=>r.slots.map(o=>[o,r.id])));return{frontFree(){let r=on.find(o=>o.id==="stage").slots.slice(7);return![...t.values()].some(o=>r.includes(o))},cancelQueue:i,occupancy(r){let o=0;for(let c of t.values())s.get(c)===r&&o++;return o},claim(r,o,c){if(!r)throw new Error("Missing actor");let a=on.find(x=>x.id===o);if(!a)throw new RangeError("Unknown stop");let l=t.get(r);if(c==null&&a.slots.includes(l))return l;let f=new Set(t.values()),d=(n&&o==="stage"?c==null?a.slots.slice(0,7):[a.slots[7+c]]:a.slots).filter(x=>!f.has(x));o==="stage"&&d.sort((x,M)=>Math.abs(x.position[0])-Math.abs(M.position[0]));let g=d[0];return g&&t.set(r,g),g??null},pairSlots(r,o,c){if(r===o||c==="stage"||e.get(c)?.size)return;let a=new Set(t.values()),l=on.find(f=>f.id===c)?.slots.filter(f=>!a.has(f));if(!(!l||l.length<2))return t.set(r,l[0]),t.set(o,l[1]),i(r),i(o),l},depart(r,o,c,a=!0,l){let f=e.get(c)??new Set;if(e.set(c,f),a&&l==null&&f.add(r),l==null&&f.size&&f.values().next().value!==r)return null;let u=this.claim(r,c,l);return u&&i(r),u},release(r){return i(r),t.delete(r)}}}var MM={ddddragon:["play","camp","fountain"],aya:["rest","flowers","tea"],churros:["show","cafe","stage"],ohwayo:["study","piano","library"],yui:["play","ice","pond"],popo:["play","fountain","pond"],hasiyo:["study","chart","library"],mone:["rest","spa","flowers"],rose:["show","library","piano"],siho:["study","chapel","chart"],youngyoung:["rest","tea","cafe"],kaya:["study","scope","library"],ziyu:["play","bamboo","camp"],chaerin:["show","dance","stage"]},bM={rest:["camp","tea","spa","chapel","flowers"],study:["chart","scope","library","pond"],show:["piano","dance","stage"],play:["bamboo","fountain","sled","market","cafe","ice"]},SM={sit:"\uC7A0\uAE50 \uC549\uC544 \uC26C\uAE30",nap:"\uC549\uC544\uC11C \uAFB8\uBC85\uAFB8\uBC85 \uC878\uAE30",scan:"\uC8FC\uBCC0 \uD48D\uACBD \uAD6C\uACBD\uD558\uAE30",stretch:"\uB450 \uD314 \uCB49 \uD3B4\uAE30"},cf=new Map(Object.entries(bM).flatMap(([n,t])=>t.map(e=>[e,n]))),wM={camp:"\uC190 \uB179\uC774\uB7EC",tea:"\uCC28 \uB9C8\uC2DC\uB7EC",spa:"\uC26C\uB7EC",chapel:"\uC18C\uC6D0 \uBE4C\uB7EC",flowers:"\uAF43 \uBCF4\uB7EC",chart:"\uC9C0\uB3C4 \uBCF4\uB7EC",scope:"\uBCC4 \uBCF4\uB7EC",library:"\uCC45 \uC77D\uC73C\uB7EC",pond:"\uC5BC\uC74C \uAD6C\uACBD\uD558\uB7EC",piano:"\uD53C\uC544\uB178 \uCE58\uB7EC",dance:"\uCDA4\uCD94\uB7EC",stage:"\uACF5\uC5F0\uD558\uB7EC",bamboo:"\uBAB8 \uD480\uB7EC",fountain:"\uBB3C\uC7A5\uAD6C\uCE58\uB7EC",sled:"\uC120\uBB3C \uC2E4\uC73C\uB7EC",market:"\uC120\uBB3C \uACE0\uB974\uB7EC",cafe:"\uB514\uC800\uD2B8 \uB098\uB204\uB7EC",ice:"\uAC04\uC2DD \uACE0\uB974\uB7EC"},Su=4,bu=new Map;function Zm(n,t){let e=n+"/"+t;return bu.has(e)||bu.set(e,ws(n,t).length),bu.get(e)}var lf=n=>Math.max(0,Math.min(1,n));function Jm(n,t,e,i){let[s,r,o]=MM[n]??["play",e,t.favorites[0]],c=[e],a=new Map([[e,0]]),l=.14,f=.2,u=0,d;function g(m,y,v,_,S){if(S&&y!=="stage"&&u%2){if(S.cold)return{motion:"warm",label:"\uCD94\uC704\uC5D0 \uC190 \uB179\uC774\uAE30",life:!0};if(S.period==="\uBC24"&&["camp","spa","tea","chapel"].includes(y))return{motion:"nap",label:"\uC7A0\uC2DC \uB208 \uBD99\uC774\uAE30",life:!0};if(S.period==="\uC0C8\uBCBD")return{motion:"stretch",label:"\uC544\uCE68 \uAE30\uC9C0\uAC1C \uCF1C\uAE30",life:!0};if(S.period==="\uB178\uC744")return{motion:"scan",label:"\uB178\uC744 \uAD6C\uACBD\uD558\uAE30",life:!0}}if(y!=="stage"&&(u>1||_>3)){let w=cf.get(y)==="rest",T=w&&m>.72?"nap":w&&(m>.38||s==="rest")?"sit":m>.76&&u%2===0?"stretch":u%3===1?v>.5||s==="play"?"stretch":"scan":null;if(T)return{motion:T,label:SM[T],life:!0}}if(y==="stage"||u<2)return;if(m>.76)return{motion:"warm",label:"\uC7A0\uAE50 \uC26C\uBA70 \uC190 \uB179\uC774\uAE30"};if(u%3!==2)return;let[b,p]={rest:["wish","\uB208\uC744 \uAC10\uACE0 \uC18C\uC6D0 \uBE4C\uAE30"],study:["stars","\uBC18\uC9DD\uC774\uB294 \uBCC4 \uCC3E\uAE30"],play:["stretch","\uB208\uBC2D\uC5D0\uC11C \uAE30\uC9C0\uAC1C \uCF1C\uAE30"],show:["dance","\uBC29\uAE08 \uB5A0\uC624\uB978 \uCDA4 \uC5F0\uC2B5\uD558\uAE30"]}[s];return{motion:b,label:p}}function x(m,y,v,_=0,S){let b=cf.get(m);d=null,u++,c.unshift(m),c.length=Math.min(4,c.length),a.set(m,u);let p=lf(l+y/112),w=b==="play"||b==="show",T=b==="rest"?p:b===s?.7:0,A=v.duration*(m==="stage"?1:2.52)*(.89+.19*i()+.29*T);l=lf(p+A*(b==="rest"?-.102:w?.032:-.016)),f=lf(f+A*(w?-.09:.037));let E=g(p,m,_,y,S);return(E?.motion==="warm"||E?.motion==="nap")&&(l=lf(l-.18)),{...v,duration:A+(E?4:0),moment:E}}function M(m,y,v,_=0,S){if(d)return d;let b=[];for(let p of on){let w=p.id;if(w===m)continue;let T=cf.get(w)??"play",A=t.favorites.indexOf(w),E=v.occupancy(w),C=E/(w==="stage"?Su:p.slots.length),I=u-(a.get(w)??0),L=T==="rest"?l**2*40:T==="play"||T==="show"?f*19-l*12:l*4,P=(T===s?13:0)+(A<0?0:15-2*A),z=m===r&&w===o?28:0,N=y.has(w)?Math.min(110,I*2.3):65+Math.min(120,u*10),O=Zm(m,w)*(2.25+l*.6)+C*38+(c.includes(w)?45:0)+(T===cf.get(m)?8:0),B=w==="stage"&&!y.has(w)?Math.max(0,u-6)*12:0,V=E>0&&E===p.slots.length-1&&Zm(m,w)>18?38:0,X=_*(1-l)*(T==="show"||T==="play"?15:0),J=Rd(S,w)+X+B-V+N+P+L+z-O+i()*18;b.push({id:w,score:J})}return d=b.sort((p,w)=>w.score-p.score).map(p=>p.id),d}function h(m){let v=l>.58||s==="rest"?"warm":s==="show"?"dance":s==="play"?"stretch":"stars",_=Math.floor(m/4)%2?"look":v,S={warm:"\uC7A0\uC2DC \uC190 \uB179\uC774\uAE30",stretch:"\uAC00\uBCCD\uAC8C \uAE30\uC9C0\uAC1C \uCF1C\uAE30",dance:"\uBC15\uC790 \uB9DE\uCDB0 \uBCF4\uAE30",stars:"\uBC24\uD558\uB298 \uC62C\uB824\uB2E4\uBCF4\uAE30",look:"\uC8FC\uBCC0 \uB458\uB7EC\uBCF4\uAE30"}[_];return{motion:_,label:S,age:m}}return{arrive:x,rank:M,pause:h,get wish(){return l>.7?"\uC870\uC6A9\uD55C \uACF3\uC5D0\uC11C \uC26C\uACE0 \uC2F6\uC5B4\uC694":f>.72?"\uC0C8\uB85C\uC6B4 \uB180\uC774\uB97C \uCC3E\uACE0 \uC788\uC5B4\uC694":{rest:"\uB290\uAE0B\uD558\uAC8C \uC26C\uACE0 \uC2F6\uC5B4\uC694",study:"\uC0C8\uB85C\uC6B4 \uAC78 \uAD6C\uACBD\uD558\uACE0 \uC2F6\uC5B4\uC694",play:"\uCE5C\uAD6C\uC640 \uB180\uACE0 \uC2F6\uC5B4\uC694",show:"\uBB34\uB300\uC5D0 \uC11C\uACE0 \uC2F6\uC5B4\uC694"}[s]},get fatigue(){return l},reason:m=>wM[m]??"\uB458\uB7EC\uBCF4\uB7EC"}}var AM={ddddragon:{color:"#ffb26c",hello:"roar",reply:"surprise",verb:"\uACF5\uB8E1 \uD749\uB0B4",favorites:["stage","camp","fountain","bamboo"]},aya:{color:"#daafff",hello:"fold",reply:"fold",verb:"\uB450 \uC190 \uBAA8\uC544 \uC778\uC0AC",favorites:["market","flowers","tea","chapel"]},churros:{color:"#ff92b7",hello:"wink",reply:"wink",verb:"\uC719\uD06C \uC778\uC0AC",favorites:["stage","cafe","dance","sled"],lead:!0},ohwayo:{color:"#d2ccd9",hello:"present",reply:"present",verb:"\uC190 \uB0B4\uBC00\uBA70 \uC6C3\uAE30",favorites:["stage","piano","library","chart"]},yui:{color:"#95dcff",hello:"cheek",reply:"hug",verb:"\uBCFC \uCF55",favorites:["stage","ice","pond","scope"]}},TM={camp:["\uC190 \uB179\uC774\uAE30","warm"],cafe:["\uB514\uC800\uD2B8 \uAC74\uB124\uAE30","offer"],ice:["\uC544\uC774\uC2A4\uD06C\uB9BC \uACE0\uB974\uAE30","choose"],flowers:["\uAF43\uD5A5\uAE30 \uB9E1\uAE30","smell"],piano:["\uAC74\uBC18 \uB450\uB4DC\uB9AC\uAE30","keys"],chart:["\uC9C0\uB3C4 \uC9DA\uC5B4 \uBCF4\uAE30","choose"],chapel:["\uB208 \uAC10\uACE0 \uC18C\uC6D0 \uBE4C\uAE30","wish"],spa:["\uB530\uB73B\uD55C \uAE40 \uC42C\uAE30","warm"],library:["\uCC45\uC7A5 \uB118\uAE30\uAE30","read"],fountain:["\uBB3C\uC7A5\uAD6C\uCE58\uAE30","splash"],bamboo:["\uD314 \uBED7\uC5B4 \uAE30\uC9C0\uAC1C","stretch"],dance:["\uBC15\uC790 \uB9DE\uCDB0 \uCDA4\uCD94\uAE30","dance"],scope:["\uBCC4\uC790\uB9AC \uAC00\uB9AC\uD0A4\uAE30","stars"],tea:["\uCC28 \uD5A5\uAE30 \uB9E1\uAE30","drink"],stage:["\uACF5\uC5F0","dance"],market:["\uC120\uBB3C \uACE0\uB974\uAE30","choose"],pond:["\uC5BC\uC74C \uB4E4\uC5EC\uB2E4\uBCF4\uAE30","peek"],sled:["\uC120\uBB3C \uC2E3\uB294 \uC2DC\uB289","parcel"]};function jm(n){let t=n.profile??AM[n.id];if(!t)return n;let e=n.routine,i=Object.fromEntries(on.map(({id:s,slots:r})=>{let[o,c]=TM[s],a=t.favorites.includes(s);return[s,{label:o,motion:c,duration:a?8.2:5.6,angle:r[0].yaw+1.04}]}));for(let s of[e.home,"stage"])Object.assign(i[s],e.activities[s]);return i[e.home].duration=5.5+(t.order??EM(n.id))*.86,i.stage.duration=t.lead?12:10,{...n,profile:t,routine:{...e,activities:i,createMind:s=>Jm(n.id,t,e.home,s)},outingPose(s,r){s.visit=null,s.rehearsing=!!r.pause&&r.at==="stage",s.held=Vm(n,r);let o=r.at==="stage"||r.at===e.home&&!e.activities[r.at]?.motion||n.id==="ddddragon"&&e.activities[r.at];if(r.ensemble){Xm(s,r,n,ff);return}if(r.pause?.life&&!r.social&&!r.showcase){let{age:c,motion:a,fade:l=1}=r.pause,f=Math.min(1,c/.75,(4-c)/.75)*l;s.life={motion:a,age:c,w:f*f*(3-2*f)},s.held=null;return}if(n.outingPose?.(s,r),r.pet&&!s.wave&&!s.special&&!s.laugh&&!s.surprise){let{age:c,w:a,kind:l}=r.pet;ff(s,{activity:{motion:l==="rabbit"?"offer":"choose"},age:c,weight:.84*a},t),s.visit.grip=Di(n)}else if(r.pause&&!r.social&&!s.wave&&!s.laugh&&!s.surprise&&!s.special){let{age:c,fade:a=1}=r.pause,l=.76*a*Math.sin(Math.PI*(c%4)/4)**2;r.pause.motion==="look"?s.tilt+=.17*l*Math.sin(2*c):(ff(s,{activity:r.pause,age:c,weight:l},t),s.visit.grip=Di(n))}else!o&&r.activity&&r.weight>0&&ff(s,r,t)},poseArms(s,r,o){n.poseArms?.(s,r,o),r.visit&&s.sign!==(r.visit.grip??(r.rehearsing?Di(n):0))&&CM(s,r),r.held&&Hm(s,r.held)}}}function EM(n){return["churros","yui","ddddragon","aya","ohwayo"].indexOf(n)}function ff(n,{activity:t,age:e,weight:i},s){let r=t.motion,o=Math.sin(e*(s.lead?6:4.8)),c=Math.sin(e*2.45);if(n.visit={mode:r,w:i,beat:o,slow:c},r==="dance")n.roll+=.16*i*o,n.tilt-=.21*i*o,n.lift+=.077*i*Math.max(0,o),n.smile+=.46*i;else if(r==="stars"||r==="stretch")n.nod-=.29*i,n.tilt+=.09*i*c,n.smile+=.37*i;else if(["warm","wish","smell","drink"].includes(r))n.nod+=i*(.13+.055*c),n.blink*=1-.97*i,n.smile+=.2*i;else{let a=r==="peek"||r==="splash";n.nod+=i*((a?.25:.107)+.051*o),n.crouch+=a?i*(.1+.047*o):0,n.roll+=.065*i*c,r==="splash"&&(n.laugh+=i*Math.max(0,-o))}}function CM({arm:n,elbow:t,wrist:e,sign:i},{visit:{mode:s,w:r,beat:o,slow:c,throwArm:a,release:l}}){let f=(u,d,g,x=0,M=0)=>{n.rotation.x+=(u-n.rotation.x)*r,n.rotation.z+=(i*d-n.rotation.z)*r,t.rotation.x+=(g-t.rotation.x)*r,t.rotation.z+=(i*x-t.rotation.z)*r,e.rotation.x+=(M-e.rotation.x)*r};switch(s){case"throw":return i===a?f(-2.4+l*1.24,.56,-1.2+l*1.06):f(-.41,.62,-.65);case"keys":return f(-1.4-.23*i*o,.09,-.45,0,.52);case"splash":return f(-.91+.65*o,.23,-.55,0,.25);case"dance":return f(-.4,1.22+i*.83*o,-.56,.14);case"stars":return i>0?f(-2.14,.64,-.32):f(-.33,.53,-1.25,-1.2);case"stretch":return f(.55,2.22+.16*c,-.41,.2);case"warm":return f(-.89,.19,-.49+.19*o,-.38);case"choose":return i>0?f(-1.25,.33+.28*c,-.49):f(-.36,.37,-.68);case"read":return f(-.86,.12,-.94,-.48+(i>0?.41*c:0));case"offer":return f(-1.08-.21*c,.04,-.36,-.51);case"parcel":return f(-.83-.43*c,.15,-.84,-.27);case"peek":return f(-.19,.72,-.86,-1.43);default:return f(-.91,.12,-1.38+.12*c,-.91)}}var Xe=16775412,Qi=16760402,ni=3550269,so=16745123,qs=4749523,uf=11631321,Ni=[-1,1];function hf({cone:n},t,e,i,s,r){n(t,r,0,e,0,i,s,i,32).scale.z=.86}function $m(n){return(t,{body:e,sides:i,palette:{skin:s}})=>{let{oval:r,cone:o,lock:c,group:a,sweep:l}=t,f=n==="churros",u=n==="ohwayo",d=n==="yui",{cloth:g,move:x}=vs(a,e,f?.46:.55),M=f?16769004:u?5261400:Xe,h=f?so:u?10920111:d?qs:Qi;if(c(e,f?s:M,[[.43,.21,.145],[.555,.197,.154],[.741,.257,.185],[.807,.197,.144],[.848,.118,.113]],24),f){c(e,ni,[[.603,.218,.177],[.73,.26,.19],[.825,.15,.153]],24),hf(t,e,.599,.222,.035,Xe),hf(t,e,.879,.141,.048,ni),r(e,M,0,.745,-.156,.321,.148,.189);for(let m of Ni)l(e,M,[[m*.18,.785,-.227,.104],[m*.288,.786,.015,.084],[m*.216,.763,.165,.061],[0,.741,.19,.042]]),l(e,so,[[m*.283,.827,.037,.016],[m*.188,.806,.18,.013],[0,.769,.225,.011]]);hf(t,e,.483,.232,.068,M);for(let m of Ni)l(e,16757960,[[m*.115,.772,.194,.009],[m*.098,.7,.209,.008],[m*.09,.57,.194,.007]]),r(e,Qi,m*.09,.558,.194,.012,.022,.012),r(e,so,m*.052,.851,.146,.027,.028,.019);r(e,Qi,0,.843,.17,.027,.029,.014),Wn(t,g,.46,.261,.392,16770799,16,16760267)}else if(u){Wn(t,g,.541,.234,.363,10064807,0),Wn(t,g,.566,.283,.391,3617860,0),l(e,3617860,[[.067,.837,.14,.028],[.208,.785,.122,.064],[.327,.715,.081,.078],[.366,.691,.03,0]]),l(e,11183800,[[.086,.834,.202,.011],[.217,.767,.191,.016],[.337,.702,.15,.008]]),r(e,14208739,0,.602,.216,.014,.043,.011),c(g,11906749,[[.269,.136,.028,.32],[.418,.105,.031,.246],[.555,.091,.023,.174],[.734,.123,.036,.158],[.821,.074,.021,.144]]),l(g,ni,[[0,.271,.349,.006],[0,.45,.266,.007],[0,.585,.196,.007],[0,.757,.202,.008]]);for(let m of Ni){l(e,7234169,[[m*.183,.808,.047,.016],[m*.207,.752,.089,.042],[m*.133,.606,.16,.028],[m*.097,.545,.18,.006]]),l(g,12957643,[[m*.093,.552,.191,.006],[m*.116,.404,.256,.009],[m*.15,.29,.326,.006]]),l(e,h,[[m*.16,.873,-.02,.041],[m*.12,.808,.126,.042],[0,.763,.209,.034]]);for(let y of[.455,.574]){let v=y<.5?.267:.216;r(g,4273490,m*.124,y,v,.046,.029,.016).rotation.z=m*.41,r(g,uf,m*.124,y,v+.012,.034,.02,.014).rotation.z=m*.41}}}else{if(Wn(t,g,.504,.235,.37,d?Xe:16763746,18),Wn(t,g,.553,.297,.403,d?12838143:Xe,14,h),!d){hf(t,e,.53,.239,.065,Qi);for(let v of Ni)r(e,16765809,v*.102,.542,.195,.139,.046,.036).rotation.z=v*.21,l(e,Qi,[[0,.848,-.163,.02],[v*.214,.819,-.033,.04],[v*.167,.811,.149,.039],[0,.716,.252,.022]]);for(let v of Ni){l(e,uf,[[0,.718,.253,.023],[v*.06,.641,.242,.041],[v*.075,.542,.222,0]]);for(let _=0;_<3;_++)r(e,Xe,v*(.135+_*.064),.748-_*.014,.222-_*.035,.067,.063,.049)}}for(let v of Ni){let _=a(e,v*.147,.748,.108);_.rotation.z=v*.46,r(_,Xe,0,0,0,.185,.098,.116),l(e,h,[[v*.248,.81,.028,.021],[v*.126,.776,.183,.019],[0,.691,.22,.016]])}let m=Xn(t,e,0,.721,.204,.148,d?qs:uf);if(d){for(let _ of Ni){let S=a(g,_*.218,.492,.282);if(S.rotation.z=_*.25,S.rotation.x=-.34,r(S,_>0?Xe:9226989,0,0,0,.138,.218,.06),r(S,qs,0,-.177,.046,.126,.017,.014),_<0)for(let b=0;b<6;b++){let p=b*Math.PI/3;r(S,Xe,.043*Math.sin(p),-.054+.043*Math.cos(p),.061,.012,.032,.006).rotation.z=-p}else Xn(t,S,.024,-.073,.062,.057,qs).rotation.z=-.44;l(e,Xe,[[_*.315,.756,.046,.039],[_*.276,.738,.183,.082],[_*.097,.64,.247,.044],[0,.673,.265,.019]]),l(e,qs,[[_*.315,.714,.064,.011],[_*.252,.671,.218,.016],[_*.106,.602,.264,.013],[0,.655,.271,.01]])}l(e,qs,[[.011,.686,.244,.017],[.032,.511,.263,.015],[.061,.321,.356,.014]]);for(let _=0;_<3;_++)r(e,Xe,.027+.013*_,.551-.079*_,.273+.04*_,.013);let v=a(e,-.398,.799,.284);v.scale.setScalar(1.36),r(v,Xe,0,0,0,.078,.066,.062);for(let _ of Ni)o(v,Xe,_*.048,.054,0,.037,.06,0),r(v,ni,_*.028,0,.061,.009);r(v,so,0,-.018,.064,.009,.006,.005);for(let _ of Ni)r(v,16757191,_*.048,-.018,.047,.014,.009,.007),r(v,Xe,_*.041,-.048,.041,.022)}let y=Km(t,i,s,M,h,n,m);return(v,_)=>{x(v,_),y(v,_)}}return Km(t,i,s,M,h,n),x}}function Km(n,t,e,i,s,r,o){let{oval:c,cone:a}=n;for(let{arm:l,elbow:f,sign:u}of t){let d=r==="ohwayo"&&u<0,g=d?e:i,x=r==="ohwayo"?.075:.124;c(l,g,0,-.104,0,x,.161,x);let M=n.lock(f,g,[[-.195,.74*x,.74*x],[-.153,1.08*x,1.09*x],[-.113,1.14*x,1.13*x],[-.027,1.015*x,x],[.042,.863*x,.85*x],[.074,.22*x,.22*x]],16);if(d||Un(M.geometry,16,!0),(r==="yui"||r==="churros")&&a(f,s,0,-.112,0,x*1.164,.014,x*1.15,18),d)for(let h of[-.054,-.099])a(l,ni,0,h,0,.079,.021,.08,14);else a(f,s,0,-.176,0,x*.88,.068,x*.96,18),r==="churros"&&a(f,ni,0,-.204,0,.11,.024,.109,16);r==="aya"&&(a(l,Xe,0,-.048,0,.17,.123,.107,16),a(l,Qi,0,-.106,0,.173,.017,.17,16))}if(o)return(l,f)=>{o.rotation.z=.054*Math.sin(l*3.1)+f.roll*.4-.35*f.swayLag}}function Qm(n){return(t,{sides:e,fit:i})=>{let{oval:s,cone:r}=t;for(let{sign:o,leg:c,knee:a,foot:l}of e){let f=n==="aya",u=n==="churros",d=n==="ohwayo",g=n==="yui",x=f?Qi:u?so:ni,M=i.hip-i.knee-.15;if((d||g)&&(r(a,g?Xe:ni,0,-M*.57,0,.085,M*1.21,.097,20),g?(r(c,Xe,0,-.17,0,.091,.231,.097,16),s(a,Xe,0,0,0,.098,.104,.099),s(c,Xe,0,-.086,0,.107,.046,.106),Xn(t,c,0,-.101,.102,.061,qs)):(s(a,4799315,0,-.075,0,.104,.077,.105),s(a,ni,0,-M,0,.099,.096,.093))),u&&o===-1&&r(c,ni,0,-.141,0,.092,.048,.093,18),s(l,d||g?ni:f?Qi:Xe,0,-.307,.037,.137,.054,.177),s(l,f?16768666:u?16758219:d?4207689:Xe,0,-.252,.04,.126,.104,.165),s(l,x,0,-.248,.114,.13,.075,.112),d||r(l,x,0,-.167,0,.108,.032,.11,20),u){s(l,so,0,-.146,.121,.093,.08,.052);for(let h of Ni)s(l,Xe,h*.016,-.135,.174,.018,.029,.008).rotation.z=-h*.62}if(d&&(r(a,5523545,0,-.026,0,.108,.034,.115,20),s(l,2630451,0,-.321,.042,.14,.043,.184),s(l,7102578,0,-.23,.206,.062,.012,.008)),f)for(let h of[-1,0,1])je(t,l,h*.075,-.212,.197,.049,h?uf:15772667);if(u)for(let h of[-.181,-.212,-.241])s(l,Xe,0,h,.217,.092,.014,.025);g&&s(l,ni,0,-.178,.104,.117,.02,.032)}}}function t1(n){let t;return({oval:e},{body:i})=>{let[s,r,o]={aya:["#a66ae6",.535,.236],churros:["#f74282",.755,.236],ohwayo:["#655886",.765,.253],yui:["#2e64d7",.704,.255]}[n];if(e(i,n==="ohwayo"?15196142:Qi,0,r,o,.062,.058,.023),typeof document>"u")return;if(!t){let a=document.createElement("canvas"),l=96;a.width=a.height=l;let f=a.getContext("2d");if(f.fillStyle=s,f.fillRect(0,0,l,l),f.fillStyle="#fffbdc",n==="churros")f.fill(new Path2D("M48 78C-26 32 37 4 48 34C59 4 122 32 48 78"));else{let g=n==="aya"?5:n==="yui"?6:4;f.translate(48,48);for(let x=0;x<g;x++)f.rotate(Math.PI*2/g),f.beginPath(),f.ellipse(0,17,n==="yui"?3:8,17,0,0,2*Math.PI),f.fill()}let u=new Qn(a);u.colorSpace=$e,t=new an({map:u,toneMapped:!1});let d=new Uint32Array(f.getImageData(0,0,l,l).data.buffer);t.userData.portrait={size:l,read:()=>d}}let c=new Ge(new ti(.068,.066),t);c.position.set(0,r,o+.024),c.rotation.z=Math.PI*.25,c.name=n+"-brooch",i.add(c)}}var Ys=(n,t,e)=>n+(t-n)*e,RM={aya:{length:.306,height:.059,arm:.156,sway:.018},churros:{length:.342,height:.084,arm:.274,sway:.032},ohwayo:{length:.354,height:.063,arm:.18,sway:.022},yui:{length:.296,height:.076,arm:.212,sway:.027}};function e1(n,t,e,i,s){function r(l,f,u){l.signature=f;let d=Math.sin(u*3.1);l.beat=Math.sin(u*7),n==="aya"?(l.tilt+=f*(-.15+.038*d),l.nod+=f*(.042+.059*Math.cos(u*3.1)),l.soft=f,l.brow-=.21*f):n==="churros"?(l.wink=f,l.smile+=.94*f,l.tilt+=.16*f,l.roll-=.076*f,l.sideStep=.39*f,l.legYaw+=.21*f,l.lift+=f*.046*Math.max(0,d)):n==="ohwayo"?(l.sideStep=-.236*f,l.laugh+=.92*f,l.smile+=.94*f,l.nod-=f*(.143+.046*d),l.roll+=f*.09,l.tilt-=.125*f):(l.smile=Math.max(l.smile,.82+.32*f),l.brow-=.09*f,l.tilt+=f*(.126+.034*d),l.nod+=.046*f)}function o(l,f,u){l.sideStep=l.soft=l.wink=l.pout=l.keys=l.select=l.offer=l.hug=0,r(l,f(i),u),n==="yui"&&(l.hug=f("hug"),l.lift+=l.hug*.093*Math.max(0,Math.sin(u*7)),l.smile+=l.hug*.85)}function c({arm:l,elbow:f,wrist:u,fingers:d,sign:g},x,M){let h=x.signature;function m(y,v,_,S,b,p=0,w=0){y&&(l.rotation.x=Ys(l.rotation.x,v,y),l.rotation.y*=1-y,l.rotation.z=Ys(l.rotation.z,g*_,y),f.rotation.x=Ys(f.rotation.x,S,y),f.rotation.z=Ys(f.rotation.z,g*b,y),u.rotation.x=Ys(u.rotation.x,p,y),u.rotation.z=Ys(u.rotation.z,g*w,y),d.rotation.x=Ys(d.rotation.x,.23,y))}n==="aya"?m(h,-.62,.052,-.13,-1.29,-.17,.24):g<0?m(Math.max(h,x.hipHand??0),-.31,.89,-.86,-1.91,-.03,-.22):n==="churros"?(m(h,.39,2.05,-.38,.77,-.12,.37*Math.sin(M*10)),l.position.z+=.122*h,l.scale.y+=.39*h):n==="ohwayo"?(m(h,-.49,.91,-.62,1.22+.12*x.beat,-.64,-.42),l.position.z+=.115*h,l.scale.y+=.14*h):(m(h,-1.39,.46,-1.35,-.36,-.25,.19),l.position.z+=.054*h,l.scale.y+=.41*h,d.rotation.x+=.48*h),m(x.hug,.56,2.17,-.4,.32,-.16,.13),l.scale.y+=.22*x.hug,m(x.keys,-1.42-.18*g*x.beat,.07,-.52,.05,.54),g>0&&m(x.select,-1.58-.16*x.beat,.29,-.64,.05,-.27),m(x.offer,-.92,.12,-.78,-.63,.21)}function a(l,{at:f,weight:u,age:d,social:g,showcase:x}){if(!g&&!x&&!l.signature&&!l.wave&&!l.laugh&&!l.surprise&&!l.hug){let M=(1-u)*(1-l.walk);n==="aya"?(l.signature=.81*M,l.soft=1,l.brow-=.23,l.tilt-=.065):n==="ohwayo"?(l.brow+=.085,l.smile=.18,l.roll+=.044*M,l.nod-=.045):n==="churros"?(l.smile=.88,l.tilt+=.08*M,l.roll-=.053*M):(l.brow-=.06*M,l.smile=Math.max(l.smile,.82+.08*M),l.tilt+=.074*M),l.hipHand=n==="aya"?0:M*(n==="ohwayo"?1:.92)}else l.hipHand=0;l.beat=Math.sin(d*7),f==="stage"?(u>0&&r(l,u,d),l.roll+=u*.07*Math.sin(4*d)):f===t&&(n==="ohwayo"?l.keys=u:n==="yui"?l.select=u:l.offer=u,l.nod+=u*(.12+.047*l.beat),l.tilt+=u*.077*Math.sin(d*3))}return{motion:{pace:s,range:.21,gesture:o,poseArms:c,outingPose:a,intro:i,reactions:[i,...n==="yui"?["hug"]:[],"wave","laugh","surprise"]},routine:{home:t,gait:RM[n],yaw:0,speed:1.12*s,choices:{[t]:["stage"],stage:[t]},activities:{[t]:{label:e,duration:8.5+s*3+(n==="aya"?4:n==="ohwayo"?7:n==="yui"?2:0),angle:n==="ohwayo"?1.12:1.85},stage:{label:{aya:"\uB450 \uC190 \uBAA8\uC544 \uC778\uC0AC",churros:"\uC719\uD06C \uC778\uC0AC",ohwayo:"\uD65C\uC9DD \uC6C3\uAE30",yui:"\uBCFC \uCF55"}[n],duration:6.5}}}}}function df(n,t,e,i,...s){return _s({id:n,name:t,palette:{skin:16767674,...e},face:i,parts:{hair:vm(n),outfit:$m(n),shoes:Qm(n)},textures:[t1(n)],...e1(n,...s)})}var n1=df("aya","\uC544\uC57C",{hair:13014510,shade:9265340,light:14268159},{jaw:.162,cheekWidth:.294,temple:.389,browWidth:.432,chinZ:.046,eyeGap:.163,eyeY:.084,fringeShade:"#ad649751",irisMid:"#853da8",ink:"#482346",iris:"#c163e9",irisLight:"#ffceef",browColor:"#955caa",eyeAngle:-.04,eyeHeight:.89,mouthWidth:.86},"flowers","\uAF43\uB2E4\uBC1C \uB2E4\uB4EC\uAE30","fold",.91),i1=df("churros","\uD5C8\uB2C8\uCE04\uB7EC\uC2A4",{hair:16748978,shade:15098770,light:16759246},{jaw:.19,cheekWidth:.328,temple:.415,browWidth:.449,depth:.458,eyeGap:.166,fringeShade:"#ea688559",irisMid:"#af2a65",ink:"#5c2435",iris:"#ef3187",irisLight:"#ffbcdb",browColor:"#d26282",eyeAngle:-.13,eyeHeight:1.14,mouthWidth:1.19},"cafe","\uCE04\uB7EC\uC2A4 \uB0B4\uBC00\uAE30","wink",1.07),s1=df("ohwayo","\uC624\uD654\uC694",{hair:13223633,shade:5788773,light:14999018},{jaw:.145,cheekWidth:.28,temple:.378,browWidth:.425,chinZ:.052,eyeGap:.157,eyeWidth:1.02,eyeY:.081,fringeShade:"#86567948",irisMid:"#9b2440",ink:"#482436",iris:"#ed3556",irisLight:"#ffb19c",browColor:"#786879",eyeAngle:-.24,eyeHeight:.86,mouthWidth:1.28},"piano","\uAC74\uBC18 \uB450\uB4DC\uB9AC\uAE30","present",.98),r1=df("yui","\uB2F4\uC720\uC774",{hair:10868991,shade:6921949,light:13889023},{jaw:.199,cheekWidth:.332,temple:.412,browWidth:.446,depth:.459,eyeY:.087,eyeGap:.166,fringeShade:"#8a8ad54a",ink:"#283257",iris:"#2088e7",irisLight:"#96fdff",irisMid:"#354599",browColor:"#5797d2",eyeAngle:-.21,eyeWidth:1.02,mouthWidth:.89},"ice","\uC544\uC774\uC2A4\uD06C\uB9BC \uACE0\uB974\uAE30","cheek",1.04);function wu(n){let t=new Map;for(let e of n){let{id:i,name:s,dress:r,behavior:o,reactions:c,intro:a}=e;if(!i||t.has(i))throw new Error("Missing or duplicate character ID: "+i);if(!s||typeof r!="function"||typeof o!="function"||!Array.isArray(c))throw new Error("Incomplete character: "+i);if(a&&!c.includes(a))throw new Error("Unknown intro for "+i);t.set(i,e)}return t}var o1=wu([tf,n1,i1,s1,r1,...km,...Rm].map(jm));function a1(){let n=tf,t=["ddddragon","guest"].map((s,r)=>({...n,id:s,name:r?"\uB514\uB514\uB514\uC6A9 B":"\uB514\uB514\uB514\uC6A9 A",routine:{...n.routine,home:"stage",choices:{stage:[r?"piano":"ice"],ice:["stage"],piano:["stage"]}}}));return{actors:t.map(({id:s},r)=>({id:s,x:r?.29:-.29,y:.844,z:r?15.78:13.88,scale:.85})),view:{id:"duo",name:"\uB458\uC774\uC11C \uC0B0\uCC45",camera:[0,1.86,14.83,1.61,.23,3.34]},registry:wu(t)}}function c1({world:n,group:t,box:e,ball:i,pool:s,combinePet:r}){let o={honeyz:[16750276,16766848],acaxia:[10852607,8842495],lymslt:[11861895,16759460]},c=[-1,1].map(m=>s(m*1.44,.86,14.45,2.47,m>0?16742318:9436927,0,!0)),a=[-1,1].map(m=>e(n,16774880,-27.35+m*.18,1.93,5.19,.115,.075,.37)),l=Array.from({length:4},(m,y)=>{let v=t(n),_=y%2?"#ffca5b":"#76edff";return i(v,_,0,0,0,.096,.068,.055),e(v,_,.078,.134,0,.035,.3,.04),e(v,_,.145,.24,0,.148,.069,.04).rotation.z=-.4,r(v),v}),f=Array.from({length:9},()=>i(n,"#a8f5ff",0,0,0,.048,.068,.048)),u=s(-24,1.99,.61,.52,16770179,0,!0),d=[];function g(m,y,v,_,S,b,p){for(let w=0;w<y;w++){let T=i(n,v,_,S,b,.03);d.push({id:m,node:T,i:w,n:y,x:_,y:S,z:b,drift:p})}}g("camp",6,"#ffb659",-2.45,.77,5.5,"spark"),g("spa",7,"#f9dafa",27.17,.94,-.39,"bubble"),g("chapel",5,"#fff2ac",25.8,1.4,-2.82,"wish"),g("dance",7,"#ffabbf",0,.89,-21.46,"petal"),g("bamboo",5,"#a9de72",-5.54,.86,-23.64,"leaf");let x=s(14.13,.86,-1.78,.91,8977151,0,!0),M=i(n,"#f45d67",21.36,1.703,1.65,.064),h=s(-5.36,.623,-26.34,1.24,9221887,0,!0);return function(y){let v=p=>y.get(p)?.effectWeight??0,_=p=>y.get(p)?.age??0;for(let{id:p,node:w,i:T,n:A,x:E,y:C,z:I,drift:L}of d){let P=v(p);if(w.visible=P>.01,!w.visible)continue;let z=_(p),N=(z*(L==="spark"?.91:.43)+T/A)%1,O=T*2.4+N*3.7,B=L==="leaf"||L==="petal",V=B?.7+.42*N:L==="spark"?.19:.56,X=P*Math.sin(N*Math.PI)*(L==="bubble"?.081:B?.054:.033);w.position.set(E+Math.sin(O)*V,C+N*(B?1.83:1.16),I+Math.cos(O)*V),w.scale.set(X,B?X*.39:X,B?X*1.47:X),w.rotation.set(O,O*2,T+N*5)}let S=_("pond")%2/2;x.scale.setScalar(.47+S),x.material.opacity=.68*v("pond")*Math.sin(Math.PI*S),M.visible=v("chart")>.05,M.position.x=21.36+.51*Math.sin(_("chart")*1.67),M.position.z=1.65+.18*Math.cos(_("chart")*3.34),h.material.opacity=v("scope")*(.41+.29*Math.sin(_("scope")*3)),c.forEach((p,w)=>{let T=y.get("stage")?.ensemble?.group;p.material.color.setHex((o[T]??[9436927,16742318])[w]);let A=_("stage")*(T==="acaxia"?Math.PI:2*Math.PI)+w*Math.PI;p.position.x=(w?1:-1)*(T?2+.85*Math.cos(A*.25):1.44),p.material.opacity=v("stage")*(.65+.33*Math.cos(A)),p.position.z=14.6+.87*Math.sin(A*.5)});let b=_("piano");a.forEach((p,w)=>{let T=v("piano")*Math.max(0,(w?-1:1)*Math.sin(b*7));p.position.y=1.93-.026*T,p.rotation.x=-.096*T}),l.forEach((p,w)=>{if(p.visible=v("piano")>0,!p.visible)return;let T=(b*7/(4*Math.PI)+w/4)%1;p.scale.setScalar(v("piano")*Math.sin(T*Math.PI)),p.position.set(-27.35+(w%2?1:-1)*(.43+T*.52),2.27+T*1.83,5.15),p.rotation.z=.3*Math.cos(5*T+w)}),u.position.x=-24+.47*Math.round(2*Math.sin(_("ice")*2)),u.material.opacity=v("ice"),f.forEach((p,w)=>{if(p.visible=v("fountain")>0,!p.visible)return;let T=((_("fountain")*7+4.6)/(2*Math.PI)+w*.024)%1;p.position.set(24.23+Math.sin(w*2.4)*(.08+.48*T),.98+(2.9+w*.33)*T*(1-T),2.05+T*.6),p.scale.setScalar(.064*Math.sin(Math.PI*T)*v("fountain"))})}}function l1(n,t,e,i){let s=n("planner"),r=n("trace"),o=n("walk"),c=n("origin"),a=n("destination"),l=[],f=!0,u;for(let w of[c,a]){for(let{name:T,member:A,id:E}of on)w.add(new Option(A?A+" \xB7 "+T:T,E));w.onchange=()=>{c.value===a.value&&((w===c?a:c).value=w.dataset.previous),d()}}a.value="cafe";function d(){for(let T of[c,a])T.dataset.previous=T.value;let w=on.find(T=>T.id===a.value);n("activity").textContent=w.action+" \xB7 "+w.slots.length+"\uC790\uB9AC",l=ws(c.value,a.value).points,f=!0}let g=n("liveFriends"),x=matchMedia("(max-width: 760px), (max-height: 540px)"),M=i.views.filter(w=>w.color).map(w=>{let T=document.createElement("button");T.textContent=w.name,T.style.setProperty("--member",w.color),T.onclick=()=>{h(!1),e.focus(w.id)},g.append(T);let A=document.createElementNS(r.namespaceURI,"line");A.setAttribute("stroke",w.color);let E=document.createElementNS(r.namespaceURI,"circle");return E.setAttribute("r","5"),E.setAttribute("fill",w.color),E.setAttribute("stroke-width","1"),r.append(A,E),T.onfocus=()=>E.setAttribute("r","9"),T.onblur=()=>E.setAttribute("r","5"),{view:w,button:T,line:A,dot:E}});function h(w){w&&(f=!0),g.hidden=!w,s.hidden=!w,r.toggleAttribute("hidden",!w),o.setAttribute("aria-expanded",String(w))}o.onclick=()=>{if(!s.hidden){h(!1),e.focus(u);return}u=e.current,e.focus("island"),d(),h(!0)},document.addEventListener("keydown",w=>{w.key==="Escape"&&!s.hidden&&(h(!1),e.focus(u),o.focus())}),n("visit").onclick=()=>{h(!1),e.focus(on.find(w=>w.id===a.value).view)};let m=new me,y=new me,v=new k,_=[...r.querySelectorAll("circle")].slice(0,2),S,b,p=0;return function(T){if(s.hidden)return;if(e.current!=="island"){h(!1);return}if(!f&&T<p&&innerWidth===S&&innerHeight===b)return;p=T+1/24,t.updateMatrixWorld(),m.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse);let A=x.matches,E=[],C=A?null:s.getBoundingClientRect();for(let{view:z,button:N,line:O,dot:B}of M){v.copy(z.root.position).applyMatrix4(m);let V=(1+v.x)*innerWidth/2,X=(1-v.y)*innerHeight/2,J=z.root.visible&&v.z>-1&&v.z<1&&V>=0&&V<=innerWidth&&X>=0&&X<=innerHeight;N.style.display=A||J?"flex":"none",O.style.display=!A&&J?"":"none",B.style.display=A&&J?"":"none";let Z=i.label(z.id);if(N.title!==Z&&(N.title=Z),A){J&&(B.setAttribute("cx",V),B.setAttribute("cy",X));continue}if(!J)continue;let H=Math.max(54,Math.min(innerWidth-54,V)),Q=X-22;t:for(let ut of[0,108,-108,216,-216]){let ct=H+ut;if(!(ct<54||ct>innerWidth-54))for(let $=0;$<Math.ceil(innerHeight/15)+2;$++){let lt=Q+Math.ceil($/2)*31*($%2?1:-1);if(!(lt<83||lt>innerHeight-94||ct-53<C.right&&lt<C.bottom+17)&&E.every(([Rt,wt])=>Math.abs(ct-Rt)>105||Math.abs(lt-wt)>29)){H=ct,Q=lt;break t}}}E.push([H,Q]),N.style.left=H+"px",N.style.top=Q+"px",O.setAttribute("x1",V),O.setAttribute("y1",X),O.setAttribute("x2",H),O.setAttribute("y2",Q)}if(!f&&y.equals(m)&&S===innerWidth&&b===innerHeight)return;S=innerWidth,b=innerHeight,f=!1,y.copy(m);let I=l.map(([z,N,O])=>(v.set(z,N+.13,O).applyMatrix4(m),[(1+v.x)*S/2,(1-v.y)*b/2,v.z])),L=I.every(z=>z[2]>-1&&z[2]<1);for(let z of[...r.querySelectorAll("path"),..._])z.style.display=L?"":"none";if(!L)return;let P=I.map(([z,N],O)=>(O?"L":"M")+z.toFixed(1)+" "+N.toFixed(1)).join("");for(let z of r.querySelectorAll("path"))z.setAttribute("d",P);_.forEach((z,N)=>{let[O,B]=N?I.at(-1):I[0];z.setAttribute("cx",O),z.setAttribute("cy",B)})}}var pf=new Map(on.map(n=>[n.id,n])),Ca={relay:["\uC11C\uB85C \uBC30\uC6B4 \uD3EC\uC988","\uC800\uBC88\uC5D0 \uBC30\uC6B4 \uD3EC\uC988 \uAE30\uC5B5\uB098?","\uC751, \uAC70\uC6B8 \uBCF4\uACE0 \uC5F0\uC2B5\uD588\uC5B4!"],outing:["\uB458\uC774 \uB2E4\uB140\uC628 \uB098\uB4E4\uC774","\uC6B0\uB9AC \uAC19\uC774 \uAC14\uB358 \uACF3 \uAE30\uC5B5\uB098?","\uC751! \uB2E4\uC74C\uC5D4 \uB0B4\uAC00 \uAE38\uC744 \uC548\uB0B4\uD560\uAC8C."],photo:["\uB2E8\uCCB4 \uC0AC\uC9C4","\uC6B0\uB9AC \uC0AC\uC9C4 \uBD24\uC5B4?","\uC751, \uB2E4\uB4E4 \uD65C\uC9DD \uC6C3\uB354\uB77C!"],greet:["\uCCAB\uC778\uC0AC","\uCC98\uC74C \uB9CC\uB0AC\uB358 \uB0A0 \uAE30\uC5B5\uB098?","\uC751, \uBA3C\uC800 \uC778\uC0AC\uD574 \uC92C\uC796\uC544!"],chat:["\uC774\uC57C\uAE30","\uC6B0\uB9AC \uC5B4\uB514\uAE4C\uC9C0 \uC598\uAE30\uD588\uB354\uB77C?","\uB2E4\uC74C\uC5D0 \uAC19\uC774 \uAC08 \uACF3!"],prank:["\uB208\uBC2D \uC7A5\uB09C","\uC774\uBC88\uC5D0\uB3C4 \uC18D\uC744 \uC904 \uC54C\uC558\uC9C0?","\uC544\uC9C1 \uC2DC\uC791\uB3C4 \uC548 \uD588\uB294\uB370!"],duet:["\uB458\uC774 \uCD98 \uCDA4","\uC9C0\uB09C\uBC88\uC5D0 \uCD98 \uCDA4 \uAE30\uC5B5\uB098?","\uADF8\uB7FC! \uC774\uBC88\uC5D4 \uB0B4\uAC00 \uBA3C\uC800 \uD560\uAC8C."],walk:["\uD568\uAED8\uD55C \uC0B0\uCC45","\uC6B0\uB9AC \uAC77\uB358 \uAE38 \uB610 \uAC08\uAE4C?","\uC88B\uC544, \uC774\uBC88\uC5D4 \uBA40\uB9AC \uAC00 \uBCF4\uC790!"]};function mf(n){if(!n)return[];let t=Array.isArray(n.past)?n.past.filter(e=>e&&Object.hasOwn(Ca,e.mode)&&Number.isSafeInteger(e.order)&&e.order>0&&e.order<n.order).slice(0,2):[];return[{mode:n.mode,place:n.place,order:n.order},...t]}var f1="jellyxmas.bonds.v1",h1=(n,t)=>[n.id,t.id].sort().join("/"),u1=n=>n.design.profile?.group??"honeyz",d1=n=>Math.max(0,Math.min(1,n)),Au=new Set(["ddddragon","popo","ziyu","chaerin","churros"]),IM=new Set(["aya","mone","siho","youngyoung"]),Tu=new Map;function p1(n,t){let e=n+"/"+t;return Tu.has(e)||Tu.set(e,ws(n,t).length),Tu.get(e)}function m1(n,t,e){let i=new Map,s=0;try{for(let[h,m]of JSON.parse(e?.getItem(f1)??"[]"))typeof h!="string"||!Object.hasOwn(Ca,m?.mode)||!Number.isSafeInteger(m.count)||m.count<1||!Number.isSafeInteger(m.order)||m.order<1||!(m.score>0&&m.score<=100)||!Number.isInteger(m.score)||(i.set(h,{...m,last:-100}),s=Math.max(s,m.order))}catch{}let r=(h,m)=>i.get(h1(h,m));function o(h,m,y,v,_=!0){let S=r(h,m),b=h.base.at===m.base.at?h.base.at:null,p={relay:18,outing:17,photo:6,walk:12,greet:10,prank:16,chat:14,duet:18}[y];i.set(h1(h,m),{score:Math.min(100,(S?.score??0)+p),count:(S?.count??0)+1,mode:y,place:b,last:v,order:++s,past:mf(S).slice(0,2)});for(let w of[h,m])w.cheerUntil=v+(Au.has(w.id)?48:34);_&&a()}function c(h,m){for(let y=0;y<h.length;y++)for(let v=y+1;v<h.length;v++)o(h[y],h[v],"photo",m,!1);a()}function a(){try{e?.setItem(f1,JSON.stringify([...i]))}catch{}}function l(h,m){let y=1-(h.plan.fatigue??0),v=d1(((h.cheerUntil??0)-m)/18),_=d1((.37-y)*4);return{energy:y,joy:v,tired:_,label:_>.5?"\uC26C\uACE0 \uC2F6\uC5B4\uC694":v>.55?"\uC2E0\uB098\uC694":y>.72?"\uAC00\uBFD0\uD574\uC694":"\uD3B8\uC548\uD574\uC694"}}function f(h,m,y){let v=r(h,m);if(!v)return;if(l(h,y).tired>.5||l(m,y).tired>.5)return{mode:"chat",lines:["\uC870\uAE08 \uC26C\uC5C8\uB2E4 \uAC08\uAE4C?","\uC751, \uC7A0\uAE50 \uC228 \uC880 \uB3CC\uB9AC\uC790."]};let _=mf(v).find(S=>S.mode==="outing"&&pf.has(S.place));if(_&&v.count%2)return{mode:"chat",lines:[pf.get(_.place).name+"\uC5D0 \uB610 \uAC08\uAE4C?","\uC88B\uC544! \uC774\uBC88\uC5D4 \uB0B4\uAC00 \uC55E\uC7A5\uC124\uAC8C."]};if(v.score>=55&&v.count%2===0)return{mode:"chat",lines:["\uC5B4\uB51C \uAC00\uB3C4 \uB531 \uC54C\uC544\uBCF4\uACA0\uC5B4!","\uB610 \uB0B4 \uBC1C\uC790\uAD6D \uB530\uB77C\uC654\uC9C0?","\uB4E4\uCF30\uB2E4! \uAC19\uC774 \uAC00\uC790."]};if(v.mode==="photo")return{mode:"chat",lines:Ca.photo.slice(1)};if(v.count%2&&(!Au.has(h.id)||v.score>=30))return{mode:"chat",lines:Ca[v.mode].slice(1)}}function u(h){if(!h.date)return;let m=h.date.peer;h.date=m.date=null}function d(h,m,y){if(h.invited||h.date||y<(h.nextVisit??0)||y<20)return;let{joy:v,tired:_}=l(h,y);if(_>.6)return;let S;for(let b of n){let p=b.base.target;if(b===h||b.invited||b.meeting||b.walk||b.date||b.base.waiting||p===m||p==="stage"||t.occupancy(p)>=pf.get(p).slots.length)continue;let w=r(h,b);if(w&&y-w.last<36)continue;let T=u1(h)!==u1(b);if(!w&&!T)continue;let A=p1(m,p)/(h.design.routine.speed??1.14),E=b.plan.eta;if(A>26||Math.abs(A-E)>10||Math.max(h.ready,b.ready)>y+Math.max(A,E)+3)continue;let I=y>225&&!w&&T&&Math.floor(y/75)%3===1?29:w?.score>=55?12:0,L=h.design.profile.favorites.filter(N=>b.design.profile.favorites.includes(N)).length,z=(w?Math.min(8,L*2+Math.log2(w.count+1)):0)+I+(w?25+w.score*.55:14)+(T?8:0)+v*8+(h.design.profile.favorites.includes(p)?9:0)-Math.abs(A-E)-_*12;z>(IM.has(h.id)?17:10)&&(!S||z>S.score)&&(S={to:p,peer:b,score:z})}return S}function g(h,m,y){let v=y+42;h.date={peer:m,until:v},m.date={peer:h,until:v},h.nextVisit=m.nextVisit=y+(Au.has(h.id)?64:92),h.near.delete(m),m.near.delete(h)}function x(h,m,y){if(!h.base.at||h.base.at!==m.base.at||h.base.at==="stage"||y<25||[h,m].some(p=>p.invited||p.base.waiting||y<(p.nextOuting??0)))return;let v=r(h,m);if(!v||v.score<20)return;let _=mf(v),S=Math.max(l(h,y).tired,l(m,y).tired),b=[];for(let{id:p,name:w,slots:T}of on){if(p===h.base.at||p==="stage"||t.occupancy(p)+2>T.length)continue;let A=p1(h.base.at,p);if(A>17||A<2)continue;let E=["tea","camp","spa","pond","flowers"].includes(p);if(S>.6&&!E)continue;let C=[h,m].filter(L=>L.design.profile.favorites.includes(p)).length,I=_.some(L=>L.mode==="outing"&&L.place===p);b.push({id:p,name:w,score:C*6+(E?S*13:0)-A-(I?15:0)})}for(let p of b.sort((w,T)=>T.score-w.score)){let w=t.pairSlots(h.id,m.id,p.id);if(w)return h.plan.startTrip(p.id,w[0]),m.plan.startTrip(p.id,w[1]),h.nextOuting=m.nextOuting=y+85,p}}function M(h,m){let y=n.filter(A=>A!==h&&r(h,A)).map(A=>({name:A.design.name,...r(h,A)})),v=y.sort((A,E)=>E.order-A.order)[0],_=y.sort((A,E)=>E.score-A.score||E.order-A.order)[0],S=y.flatMap(A=>mf(A).map(E=>({...E,name:A.name}))).filter(A=>A.order!==v.order).sort((A,E)=>E.order-A.order),b=S.find(A=>A.mode!=="photo")??S[0],p=A=>[A.name,pf.get(A.place)?.name,Ca[A.mode][0]].filter(Boolean).join(" \xB7 "),w=_?.score>=55?"\uB2E8\uC9DD":_?.score>=25?"\uCE5C\uD55C \uCE5C\uAD6C":"\uC54C\uC544\uAC00\uB294 \uC911",T=y.slice(1,3).map(A=>A.name+" "+A.score).join(" \xB7 ");return{...l(h,m),wish:h.plan.wish,previous:b&&p(b),count:_?.count,level:w,others:T,friend:_?.name,score:_?.score,memory:v?p(v):"\uC544\uC9C1 \uD568\uAED8\uD55C \uCD94\uC5B5\uC774 \uC5C6\uC5B4\uC694"}}return{get:r,remember:o,outing:x,photo:c,mood:l,recall:f,release:u,suggest:d,book:g,describe:M}}var PM={ddddragon:["\uD06C\uC559! \uB180\uB790\uC9C0?","\uAE5C\uC9DD\uC774\uC57C! \uB610 \uD574 \uBD10!"],aya:["\uC5EC\uAE30 \uAF43 \uB0C4\uC0C8 \uB098\uC9C0 \uC54A\uC544?","\uC751, \uBD04\uC774 \uC628 \uAC83 \uAC19\uC544."],churros:["\uC624\uB298\uB3C4 \uC2E0\uB098\uAC8C \uAC00\uC790!","\uC88B\uC544, \uC900\uBE44\uB410\uC5B4!"],ohwayo:["\uB0B4\uAC00 \uCC3E\uC740 \uAE38 \uBCF4\uC5EC \uC904\uAE4C?","\uC751, \uC5B4\uB514\uB85C \uAC00\uBA74 \uB3FC?"],yui:["\uB0B4 \uBCFC \uC880 \uBD10. \uBE68\uAC1C\uC84C\uC5B4?","\uC751, \uB208\uC0AC\uB78C\uBCF4\uB2E4 \uADC0\uC5EC\uC6CC!"],popo:["\uC800\uAE30 \uBC18\uC9DD\uC774\uB294 \uAC70 \uBCF4\uC5EC?","\uC6B0\uC640, \uB208 \uC704\uC5D0\uB3C4 \uBE44\uCCD0!"],hasiyo:["\uC5B4\uB77C, \uC774\uCABD \uAE38 \uB9DE\uB098?","\uB9DE\uC544, \uC800 \uBD88\uBE5B \uB530\uB77C\uAC00\uBA74 \uB3FC."],mone:["\uC624\uB298 \uB208\uAF43 \uCC38 \uC608\uC058\uB2E4.","\uB124 \uC7A5\uBBF8\uB791 \uC798 \uC5B4\uC6B8\uB824!"],rose:["\uC5EC\uAE30\uC11C \uB9CC\uB098\uB2C8 \uBC18\uAC11\uB124.","\uB098\uB3C4! \uC7A0\uAE50 \uC26C\uC5C8\uB2E4 \uAC08\uAE4C?"],siho:["\uC18C\uC6D0\uC740 \uBE4C\uC5C8\uC5B4?","\uC751, \uC544\uC9C1\uC740 \uBE44\uBC00\uC774\uC57C."],youngyoung:["\uB530\uB73B\uD55C \uCC28 \uD55C \uC794 \uC5B4\uB54C?","\uC88B\uC544, \uC190\uC774 \uAF41\uAF41 \uC5BC\uC5C8\uC5B4."],kaya:["\uC624\uB298 \uBCC4\uC774 \uC798 \uBCF4\uC774\uB124.","\uC800\uAE30 \uBD81\uB450\uCE60\uC131\uB3C4 \uBCF4\uC5EC!"],ziyu:["\uC624\uB298 \uCEE8\uB514\uC158 \uCD5C\uACE0\uC57C!","\uADF8 \uAE30\uC6B4 \uC880 \uB098\uB220 \uC918!"],chaerin:["\uBD80\uCC44\uB85C \uB208\uAF43 \uB0A0\uB824 \uC904\uAE4C?","\uC88B\uC544! \uD55C \uBC88\uB9CC \uB354!"]},LM={ice:["\uD55C \uC785 \uBA39\uC744\uB798?","\uCD94\uC6B4\uB370\uB3C4 \uB9DB\uC788\uB2E4!"],spa:["\uC5EC\uAE30 \uAE40 \uB098\uB294 \uAC70 \uBD10!","\uC548\uACBD\uC774 \uB2E4 \uBFCC\uC608\uC84C\uC5B4."],chapel:["\uC5B4\uB5A4 \uC18C\uC6D0 \uBE4C\uC5C8\uC5B4?","\uC774 \uB9C8\uC744\uC5D0 \uB610 \uB208\uC774 \uC624\uAC8C \uD574 \uB2EC\uB77C\uACE0!"],market:["\uC774 \uB9AC\uBCF8 \uC5B4\uB54C?","\uAE08\uC0C9\uC73C\uB85C \uBB36\uC5B4 \uBCF4\uC790!"],chart:["\uC5EC\uAE30\uAC00 \uC6B0\uB9AC \uB9C8\uC744\uC774\uC57C?","\uC5EC\uAE30\uC11C \uBCF4\uB2C8 \uC791\uC9C0?"],scope:["\uC800 \uBCC4\uC5D0 \uC774\uB984 \uBD99\uC774\uC790.","\uB208\uC1A1\uC774\uBCC4 \uC5B4\uB54C?"],fountain:["\uBB3C\uC5D0 \uB2EC\uC774 \uB450 \uAC1C\uC57C!","\uD558\uB098\uB294 \uB124\uAC00 \uB9CC\uB4E0 \uBB3C\uACB0\uC774\uC57C."],dance:["\uBC1C\uBD80\uD130 \uB9DE\uCDB0 \uBCFC\uAE4C?","\uC67C\uBC1C\uBD80\uD130, \uD558\uB098 \uB458!"],bamboo:["\uBC14\uB78C \uC18C\uB9AC \uB4E4\uB824?","\uB300\uB098\uBB34\uAC00 \uB178\uB798\uD558\uB124."],sled:["\uC774 \uC120\uBB3C \uB204\uAC00 \uC62E\uAE30\uC9C0?","\uAC19\uC774 \uB4E4\uC790. \uD558\uB098, \uB458!"],camp:["\uC190 \uC880 \uB179\uC774\uACE0 \uAC08\uB798?","\uC751, \uBD88 \uC606\uC774 \uB530\uB73B\uD574."],cafe:["\uB514\uC800\uD2B8 \uD558\uB098 \uB098\uB220 \uBA39\uC790!","\uB531 \uBC18\uC529\uC774\uC57C!"],library:["\uC5B4\uB514\uAE4C\uC9C0 \uC77D\uC5C8\uC5B4?","\uACB0\uB9D0\uC740 \uB9D0\uD558\uBA74 \uC548 \uB3FC!"],pond:["\uC5BC\uC74C \uBC11\uC5D0 \uBB50\uAC00 \uC6C0\uC9C1\uC5EC!","\uC791\uC740 \uBB3C\uACE0\uAE30\uB2E4!"],piano:["\uC544\uAE4C \uADF8 \uACE1 \uB4E4\uC5C8\uC5B4?","\uC751, \uACC4\uC18D \uD765\uC5BC\uAC70\uB9AC\uAC8C \uB3FC."],flowers:["\uC5B4\uB5A4 \uAF43\uC774 \uC81C\uC77C \uC88B\uC544?","\uC624\uB298\uC740 \uBCF4\uB77C\uC0C9 \uAF43!"],tea:["\uD5A5\uC774 \uC815\uB9D0 \uC88B\uB2E4.","\uD55C \uC794 \uB354 \uB530\uB97C\uAE4C?"]},Eu=[["\uC544\uAE4C\uB3C4 \uC5EC\uAE30\uC11C \uB9CC\uB0AC\uC9C0?","\uC6B0\uB9AC \uC790\uAFB8 \uB9C8\uC8FC\uCE58\uB124!"],["\uB2E4\uC74C\uC5D4 \uC5B4\uB514 \uAC08\uAE4C?","\uBD88\uBE5B \uB530\uB77C \uD55C \uBC14\uD034 \uB3CC\uC790!"],["\uB208\uC774 \uB354 \uB9CE\uC774 \uC628\uB2E4!","\uBC1C\uC790\uAD6D\uC774 \uBC8C\uC368 \uC0AC\uB77C\uC84C\uC5B4."]],g1=[["\uC27F, \uC5B4\uAE68\uC5D0 \uB208\uC0AC\uB78C\uC774!","\uC5B4\uB514? \uC544, \uC18D\uC558\uB2E4!"],["\uB4A4\uC5D0 \uCEE4\uB2E4\uB780 \uBC1C\uC790\uAD6D \uBD10!","\uB124 \uBC1C\uC790\uAD6D\uC774\uC796\uC544!"],["\uB208\uC2F8\uC6C0 \uC900\uBE44\uB410\uC5B4?","\uC7A0\uAE50! \uC7A5\uAC11\uBD80\uD130 \uB07C\uACE0!"]];function x1(n,t,e){let i=n.base.at??t.base.at;if(n.base.at==="stage"&&t.base.at==="stage")return{mode:"duet",lines:["\uC900\uBE44\uB410\uC5B4? \uD558\uB098, \uB458!","\uAC19\uC774 \uB9DE\uCDB0 \uBCF4\uC790!"]};if((n.design.profile?.group??"honeyz")!==(t.design.profile?.group??"honeyz")&&(e%4===3||e>0&&i==="dance"))return{mode:"relay",lines:["\uC6B0\uB9AC \uD300 \uD3EC\uC988 \uBC30\uC6CC \uBCFC\uB798?","\uC774\uB807\uAC8C? \uADF8\uB7FC \uB0B4 \uB3D9\uC791\uB3C4 \uBD10!","\uC88B\uC544, \uC774\uBC88\uC5D4 \uAC19\uC774!"]};if(!e)return{mode:"greet",lines:PM[n.id]??Eu[0]};let r=["ddddragon","popo","ziyu","chaerin","churros"].includes(n.id);return e%3===(r?1:2)?{mode:"prank",lines:g1[(e+n.id.length)%g1.length]}:{mode:"chat",lines:LM[i]??Eu[(e+t.id.length)%Eu.length]}}function y1(n,t,e){let i=n.pair[t],s=n.pair[1-t],r=e<2.03?0:e>=3.95&&n.lines.length>2?2:1,o=r%2,c=t===o&&e>.27&&(e<3.85||r===2&&e<5.67),a=i.design.profile,l=t?a?.reply:a?.hello;(n.mode==="duet"||n.mode==="relay")&&(l=a?.hello),n.mode==="chat"&&!t&&(l="wave"),t&&(n.mode==="prank"||n.mode==="greet"&&s.design.profile?.hello==="roar")&&(l="surprise"),i.design.reactions.includes(l)||(l="wave");let f=n.duration??4.3,u=Math.min(1,e/.32,Math.max(0,f-e)/.32);return{age:e,role:t,turn:r,duration:f,blend:u*u*(3-2*u),mode:n.mode,action:l,speaking:c,line:c?n.lines[r]:"",peerId:s.id,peer:s.design.name,other:s.position,tint:s.design.profile?.color}}function gf(n,t){return n.base.moving&&t.base.moving&&n.base.amount>.52&&t.base.amount>.52&&Math.cos(n.base.yaw-t.base.yaw)>.94}function Cu(n,t){let e=o=>o.design.routine.speed??1.14,i=Math.min(e(n),e(t)),s=(t.position[0]-n.position[0])*Math.sin(n.base.yaw)+(t.position[2]-n.position[2])*Math.cos(n.base.yaw),r=Math.min(.22,Math.max(0,Math.abs(s)-1.54)*.45);n.limit=Math.min(n.limit,(i-(s<0?r:0))/e(n)),t.limit=Math.min(t.limit,(i-(s>0?r:0))/e(t))}var xf=(n,t)=>Math.hypot(n[0]-t[0],n[2]-t[2]),Ru=n=>Math.min(1,Math.max(0,n)),DM=(n,t)=>Math.atan2(Math.sin(t-n),Math.cos(t-n)),NM=new Set(["cafe/piano","cafe/ice","flowers/ice","chart/fountain","bamboo/scope","library/pond"]);function _1(n,t){let e=[],i=new Set,s=new Set,r=n&&m1(e,n,t),o=n&&Wm(e,n,(m,y)=>r.photo(m,y)),c=0,a;function l(m,y,v,_){let S={id:m,plan:y,design:v,actor:_,base:y.state,position:y.state.position.slice(),yaw:y.state.yaw,ready:v.profile?3.05:1.15,meeting:null,pace:1,offset:[0,0],near:new Set};return e.push(S),r&&v.profile&&y.connect({climate:()=>a,joy:()=>r.mood(S,c).joy,suggest:b=>r.suggest(S,b,c),book:b=>r.book(S,b,c),wait:()=>!!S.date}),S}function f(m,y){r?.release(m),m.ready=c+5,m.meeting&&u(m.meeting),m.walk&&x(m.walk),m.actor.touch(y)}function u(m){if(r&&c-m.start>=m.duration){let[y,v]=m.pair;r.remember(y,v,m.mode,c);let _=r.outing(y,v,c);if(_){let S={pair:m.pair,start:c,target:_};s.add(S),y.walk=v.walk=S}}for(let y of m.pair)y.meeting=null,y.ready=c+18;i.delete(m)}let d=new Map;function g(m,y){let v=[m.id,y.id].sort().join("/"),_=r?r.get(m,y)?.count??0:d.get(v)??0;r||d.set(v,_+1),(y.design.profile?.lead||!m.design.profile?.lead&&_%2)&&([m,y]=[y,m]),r?.release(m);let S=x1(m,y,_),b={pair:[m,y],start:c,...S.mode==="duet"||S.mode==="relay"?S:r?.recall(m,y,c)??S};b.duration=b.lines.length>2?6:4.3,m.near.add(y),y.near.add(m),i.add(b),m.meeting=y.meeting=b}function x(m){m.target?m.pair.every(y=>y.base.at===m.target.id)&&r.remember(...m.pair,"outing",c):c-m.start>=2.5&&r?.remember(...m.pair,"walk",c);for(let y of m.pair)y.walk=null,y.ready=Math.max(c+3,y.ready);s.delete(m)}function M(m){c+=m,o?.step(c);for(let _ of i)c-_.start>=_.duration&&u(_);for(let _ of e)_.limit=1,_.date&&(_.invited||c>=_.date.until)&&r.release(_);for(let _ of s){let[S,b]=_.pair;if(_.target){if(S.invited||b.invited||c-_.start>36||xf(S.position,b.position)>4.8||_.pair.every(p=>p.base.at===_.target.id))x(_);else if(gf(S,b)){Cu(S,b);let p=xf(S.position,b.position);if(p>2){let w=S.plan.eta<b.plan.eta?S:b;w.limit*=1-.72*Ru((p-2)/1.2)}}continue}c-_.start>=7||xf(S.position,b.position)>3.2||!gf(S,b)?x(_):Cu(S,b)}for(let _=0;_<e.length;_++)for(let S=_+1;S<e.length;S++){let b=e[_],p=e[S],w=b.position,T=p.position,A=T[0]-w[0],E=T[2]-w[2],C=A*A+E*E;if(C>3.8*3.8||Math.abs(w[1]-T[1])>.65){b.near.size&&b.near.delete(p),p.near.size&&p.near.delete(b);continue}let I=Math.sqrt(C),L=Math.max(I,.001),P=(A*Math.sin(b.base.yaw)+E*Math.cos(b.base.yaw))/L,z=-(A*Math.sin(p.base.yaw)+E*Math.cos(p.base.yaw))/L,N=b.base.at&&b.base.at===p.base.at,O=b.design.profile&&p.design.profile&&b.base.at&&p.base.at&&NM.has([b.base.at,p.base.at].sort().join("/")),B=b.base.moving&&p.base.at&&b.base.target!==p.base.at&&P>.53||p.base.moving&&b.base.at&&p.base.target!==b.base.at&&z>.53,V=b.base.moving&&p.base.moving&&P>.45&&z>.45,X=b.date?.peer===p,J=!b.base.pause?.life&&!p.base.pause?.life&&(!b.date&&!p.date||X)&&!b.invited&&!p.invited&&!b.near.has(p)&&!b.meeting&&!p.meeting&&!b.walk&&!p.walk&&c>=Math.max(b.ready,p.ready);if(J&&b.design.profile&&p.design.profile&&I<2.85&&gf(b,p)){r?.release(b);let Z={pair:[b,p],start:c};s.add(Z),b.walk=p.walk=Z,b.near.add(p),p.near.add(b)}else J&&I>=1.12&&I<(O||X?3.55:2.22)&&(O||N||V||B)&&b.design.reactions.includes("wave")&&p.design.reactions.includes("wave")&&g(b,p);if(b.base.moving&&p.base.moving&&Math.cos(b.base.yaw-p.base.yaw)>.55){let Z=P>.74?b:z>.74?p:null;Z&&(Z.limit=Math.min(Z.limit,Ru((I-1.16)/.63)))}}let y=Math.exp(-m*3),v=Ru(m*10);for(let _ of e){_.pace+=v*(_.limit-_.pace),!_.meeting&&!(_.walk?.target&&_.base.at)&&_.plan.update(m*_.pace);let[S,b,p]=_.base.position;_.position=[S+_.offset[0]*y,b,p+_.offset[1]*y]}UM(e,m);for(let _ of e){_.offset[0]=_.position[0]-_.base.position[0],_.offset[1]=_.position[2]-_.base.position[2];let S=_.base.yaw;if(_.meeting){let[p,w]=_.meeting.pair,T=p===_?w:p,[A,,E]=T.position;S=Math.atan2(A-_.position[0],E-_.position[2])}let b=DM(_.yaw,S);_.yaw+=Math.sign(b)*Math.min(Math.abs(b),m*5.6)}}function h(m,y){a=y;let v=Math.min(1,Math.max(0,m)),_=Math.max(1,Math.ceil(v*60));for(let S=0;S<_;S++)M(v/_);for(let S of e){let b=S.base,p=S.meeting,w=p?c-p.start:0,T=p?.pair[0]===S?0:1,A=p?y1(p,T,w):null;A&&(A.strideWeight=b.amount*S.pace*(1-A.blend));let E=S.walk?.pair.find(L=>L!==S),C=E&&{peer:E.design.name,other:E.position,age:c-S.walk.start,side:Math.sign((E.position[0]-S.position[0])*Math.cos(S.yaw)-(E.position[2]-S.position[2])*Math.sin(S.yaw))};if(C&&S.walk.target){let{age:L}=C,P=S.walk.pair[0]===S;P&&L<1.8&&(C.line=S.walk.target.name+"\uAE4C\uC9C0 \uAC19\uC774 \uAC08\uAE4C?"),!P&&L>1.95&&L<3.65&&(C.line="\uC88B\uC544! \uAC19\uC774 \uAC00\uC790."),C.leading=P}S.state={...b,position:S.position,yaw:S.yaw,amount:p?0:b.amount*S.pace,pause:p?null:b.pause,weight:p?0:b.weight,social:A,companion:C,mood:r?.mood(S,c)};let I={relay:"\uC11C\uB85C \uD3EC\uC988 \uBC30\uC6B0\uAE30",duet:"\uD568\uAED8 \uCDA4\uCD94\uAE30",prank:w<2?"\uC7A5\uB09C\uCE58\uAE30":"\uB180\uB77C\uC11C \uC6C3\uAE30",chat:"\uC774\uC57C\uAE30 \uB098\uB204\uAE30",greet:"\uC778\uC0AC \uB098\uB204\uAE30"};S.label=p?A.peer+" \xB7 "+(w>p.duration-.8?"\uB9C8\uC8FC \uBCF4\uACE0 \uC6C3\uAE30":I[p.mode]):C?C.peer+" \xB7 "+(S.walk.target?S.walk.target.name+"\uAE4C\uC9C0 \uD568\uAED8 \uAC77\uAE30":"\uD568\uAED8 \uAC77\uB294 \uC911"):S.pace<.5?"\uC55E\uC0AC\uB78C\uC744 \uAE30\uB2E4\uB9AC\uB294 \uC911":S.plan.label}for(let S of e)S.date&&(S.label=S.date.peer.design.name+(S.base.moving?" \uB9CC\uB098\uB7EC \uAC00\uB294 \uC911":" \uAE30\uB2E4\uB9AC\uB294 \uC911"));o?.render()}return{add:l,touch:f,update:h,people:e,describe:m=>r?.describe(m,c),get event(){return o?.current}}}function UM(n,t){let i=n.length>2?5:1;for(let s=0;s<i;s++){let r=!1;for(let o=0;o<n.length;o++)for(let c=o+1;c<n.length;c++){let a=n[o],l=n[c],f=a.position,u=l.position,d=u[0]-f[0],g=u[2]-f[2],x=d*d+g*g;if(x>2.1*2.1||Math.abs(f[1]-u[1])>.65||s&&x>=1.08*1.08)continue;if(!s&&!a.meeting&&!l.meeting&&(a.base.moving||l.base.moving)){let h=a.base.moving?a:l,m=h===a?1:-1,y=Math.sin(h.base.yaw)*m,v=Math.cos(h.base.yaw)*m,_=d*v-g*y;if(d*y+g*v>0&&Math.abs(_)<1.08&&(!a.base.moving||!l.base.moving||Math.cos(a.base.yaw-l.base.yaw)<-.35)){let S=(_>0?-1:1)*Math.min(t*1.85,(1.08-Math.abs(_))*.5);r=!0,f[0]+=v*S,f[2]-=y*S,u[0]-=v*S,u[2]+=y*S}}let M=xf(f,u);if(M<1.08-1e-8){r=!0;let h=(1.08-M)*.5,m=M?(u[0]-f[0])/M:1,y=M?(u[2]-f[2])/M:0;f[0]-=m*h,f[2]-=y*h,u[0]+=m*h,u[2]+=y*h}}if(!r)break}}var ro=new Map(on.map(n=>[n.id,n])),Iu=(n,t)=>Math.hypot(...n.map((e,i)=>e-t[i])),v1=(n,t)=>Math.atan2(Math.sin(t-n),Math.cos(t-n)),Ra=n=>(n=Math.max(0,Math.min(1,n)),n*n*(3-2*n));function FM(n,t,e,i){let s=[],{points:r}=ws(n,t,!0);n===t&&(r.length=0);let o=([a,,l])=>Math.abs(a)<4.95&&l>12.26;if(n==="stage")for(;r.length&&o(r[0]);)r.shift();if(t==="stage")for(;r.length&&o(r.at(-1));)r.pop();r.unshift(e),r.push(i);let c=0;for(let a=1;a<r.length;a++){let l=r[a-1],f=r[a],u=Iu(l,f);u<1e-7||(s.push({a:l,b:f,size:u,start:c,yaw:Math.atan2(f[0]-l[0],f[2]-l[2])}),c+=u)}return{path:s,length:c}}function M1(n,t,e,i=Math.random){let{home:s,choices:r,activities:o,speed:c=1.14}=t,a=s,l=e.claim(n,s),f,u,d=0,g=0,x=0,M=0;if(!l)throw new Error("Occupied home: "+s);let h={position:l.position,yaw:t.yaw??l.yaw,at:s,target:s,age:0,weight:0,moving:!1,stride:0,amount:0,slope:0,activity:o[s]},m=t.createMind?.(i),y=new Map([[s,1]]),v=()=>_!=null&&h.at==="stage"&&l===ro.get("stage").slots[7+_],_,S;function b(A,E){h.waiting=!1,h.pause&&(h.pause.fade=1),m&&(h.purpose=m.reason(A)),f=FM(a,A,l.position,E.position),h.steps=Math.max(1,Math.round(f.length/(t.gait?.length??.31))),h.stepLength=f.length/h.steps,l=E,u=a,a=A,g=x=d=0,Object.assign(h,{moving:!0,target:A,at:null,activity:null,weight:0,age:0,stride:.5})}function p(){let A=_!=null?["stage"]:m?.rank(a,y,e,S?.joy(),S?.climate())??r[a],E=A.filter(P=>P!==u),C=E.length?E:A;if(m&&y.size===ro.size-1&&!y.has(C[0])){let P=ro.get(C[0]).position;C.sort((z,N)=>Iu(ro.get(z).position,P)-Iu(ro.get(N).position,P))}let I=S?.suggest(a),L=m?0:Math.floor(i()*C.length);for(let P=I?-1:0;P<C.length;P++){if(P>0&&m&&!y.has(C[0])&&y.has(C[P])&&d<h.activity.duration+1.4)continue;let z=P<0?I.to:C[(L+P)%C.length];if(_==null&&m&&z==="stage"&&e.occupancy(z)>=Su)continue;let N=e.depart(n,a,z,!m||P===0,_);if(N){I&&z===I.to&&S.book(I.peer),b(z,N);return}}h.waiting=!0,M=.35}function w(A){d+=A;let E;if(!f){let I=_!=null?v()?1/0:Math.min(3,h.activity.duration):h.activity.duration;h.age=d;let L=_==null&&h.activity.moment;L&&d<4?h.pause={...L,age:d,impulse:!0}:h.pause?.impulse&&(h.pause=null);let P=L?3.4:u===void 0?2.7:0;h.weight=Ra((d-P-.66)/.48)*Ra((I-d)/.52),E=h.at===s&&u===void 0&&d<2.7?h.yaw:l.yaw,M-=A,d>=I&&M<=0&&(S?.wait()?d=I:p()),m&&h.waiting&&(h.pause=m.pause(d-I))}if(f){h.pause&&(h.pause.fade-=A/.32,h.pause.fade<=0&&(h.pause=null));let I=f.path[g],L=v1(h.yaw,I.yaw),P=Ra((d-.24)/.4)*Math.min(1,Math.sqrt((f.length-x)/.22)),z=Math.min(f.length-x,A*c*(_!=null?1.22:1)*P*Math.max(0,Math.cos(L)));for(x+=z;g<f.path.length-1&&x>=I.start+I.size;)I=f.path[++g];E=I.yaw;let N=(x-I.start)/I.size;h.position=I.a.map((B,V)=>B+N*(I.b[V]-B));let O=(I.b[1]-I.a[1])/I.size;if(h.slope+=(Math.asin(O)-h.slope)*(1-Math.exp(-20*A)),h.stride=.5+x/h.stepLength,h.amount=Ra(x/.19)*Ra((f.length-x)/.19),x>=f.length-1e-6){y.set(a,(y.get(a)??0)+1);let B=m?.arrive(a,f.length,o[a],S?.joy(),S?.climate())??o[a];f=null,d=0,Object.assign(h,{moving:!1,at:a,activity:B,position:l.position,slope:0,amount:0,age:0,stride:0,steps:0})}}let C=v1(h.yaw,E);return h.yaw+=Math.sign(C)*Math.min(Math.abs(C),A*5.6),h}function T(A){let E=Math.max(0,Math.min(1,A)),C=Math.max(1,Math.ceil(E*60));for(let I=0;I<C;I++)w(E/C);return h}return{update:T,state:h,onStage:v,startTrip:b,get wish(){return m?.wish},connect(A){S=A},get fatigue(){return m?.fatigue},get eta(){return f?(f.length-x)/c:0},invite(A){_=A,M=0,e.cancelQueue(n)},dismiss(){e.cancelQueue(n),_=void 0,h.at==="stage"&&(d=h.activity.duration)},get label(){let A=ro.get(a).name;return h.pause?.impulse?h.pause.label:h.waiting?h.pause?.label??"\uAE38\uC774 \uC5F4\uB9AC\uAE38 \uAE30\uB2E4\uB9AC\uB294 \uC911":h.moving?A+(h.purpose?" \xB7 "+h.purpose:"")+" \uAC00\uB294 \uC911":A+" \xB7 "+(m?Gm(h):h.activity.label)}}}function b1(n,t,e){let i=n.group(t,0,0,-.056);i.name="winterSeat";let s=e.hip-e.knee-.066;n.cone(i,6766649,0,s-.056,0,.237,.065,.237,16),n.cone(i,14262103,0,s-.032,0,.24,.013,.24,16),n.oval(i,11483213,0,s-.016,0,.246,.042,.246);for(let r of[-.14,.14])for(let o of[-.12,.12])n.cone(i,7357240,r,(s-.08)/2,o,.028,s-.08,.044,8);return i.visible=!1,i}function S1(n,t,e){let{motion:i,age:s,w:r}=t.life??{},o=i==="nap"||i==="sit";if(n&&(n.visible=o&&r>0),t.seatOffset=t.scan=0,!r)return;let c=Math.sin(s*2.4);if(t.accent*=1-r,t.special*=1-r,t.lift*=1-r,o)if(n.scale.setScalar(Math.min(1,3*r)),t.seatOffset=e.knee*r,t.crouch+=t.seatOffset,t.spread+=.018*r,i==="nap"){let a=.5-.5*Math.cos((s-.5)*4.1);t.nod+=r*(.16+.29*a),t.tilt+=.15*r,t.blink*=1-r,t.smile*=1-.73*r}else t.nod-=.14*r,t.scan=.28*c*r;else i==="warm"?(t.nod+=.24*r,t.roll+=.027*r*Math.sin(s*19),t.blink*=1-.53*r):i==="scan"?(t.scan=.74*r*Math.sin((s-.44)*1.93),t.look=t.scan,t.nod-=.17*r):i==="stretch"&&(t.nod-=.22*r,t.roll+=.09*c*r,t.blink*=1-r,t.smile+=.32*r)}function w1({arm:n,elbow:t,wrist:e,sign:i},{life:s}){if(!s)return;let{motion:r,w:o,age:c}=s;if(r==="warm"){n.rotation.x+=o*(-.92-n.rotation.x),n.rotation.z+=o*(i*.19-n.rotation.z),t.rotation.x+=o*(-1.36+.18*i*Math.sin(c*13)-t.rotation.x),t.rotation.z+=o*(-i*.93-t.rotation.z);return}let a=r==="stretch",l=r==="scan"&&i===1,f=a?-.3:l?-1.37:r==="scan"?-.22:-.67,u=a?2.1+.11*Math.sin(c*2.4):l?.83:.32;n.rotation.x+=o*(f-n.rotation.x),n.rotation.z+=o*(i*u-n.rotation.z),t.rotation.x+=o*((a?-.29:l?-1.5:-.68)-t.rotation.x),t.rotation.z+=o*((a?.22:-.55)*i-t.rotation.z),e.rotation.x+=o*((l?.69:.12)-e.rotation.x)}var Ia=n=>Math.max(0,Math.min(1,n)),fn=(n,t,e)=>Ia((n-t)*4)*Ia((e-n)*4),OM={youngyoung:[.82,3.85,.93],kaya:[2.53,4.23,.86],ziyu:[4.16,3.55,1.12],chaerin:[6.2,3.72,1.18],popo:[1.12,3.31,1.18],hasiyo:[2.16,3.88,1.09],mone:[3.58,4.24,.83],rose:[5.21,3.89,1],siho:[6.1,4.11,.89],ddddragon:[.44,3.4,1.27],aya:[1.78,4.5,.86],churros:[3.9,3.13,1.23],ohwayo:[5.44,4.04,.95],yui:[6.89,3.66,1.14]};function A1(n,t,e,i){let s=OM[n];if(!s)return;let[r,o,c]=s,a=i.travel,l=a?.social,f=e*c+r,u=f%8.8,d=a?.age??0,g=a?.showcase?0:Ia((e-i.touched-2.85)*4),x=a?.at==="stage"?a.effectWeight*fn(d,1.55,8.9):0,M=t.life||a?.moving||a?.steps&&!a.at?0:(1-t.walk)*(1-(a?.effectWeight??0))*g,h=l?fn(l.age,.02,.76):M*fn(u,1.1,3.17),m=l?fn(l.age,1.78,3.28):0,y=Math.sin(2.35*f);t.breath=.009*y*(1-t.walk),t.nod+=.012*y,t.look=l?Ia(l.openAngle??0)*.6:g*(fn(u,.69,2.52)-fn(u,5.7,6.6)),l||(t.look*=n==="aya"||n==="yui"?-1:1);let v=(e+r)%(o*3),_=p=>Ia((Math.abs(p)-.032)/.105);t.blink*=Math.min(_(v-o*2-.31),_(v-o));let S=Math.sin((l?.age??(x?d:e))*6.1),b=l?.peerId;if(t.relay=t.accent=t.beckon=t.tease=0,t.sing=0,n==="youngyoung"||n==="kaya"||n==="ziyu"||n==="chaerin"){t.special=Math.max(t.special,.8*h);let p=t.special,w=.5-.5*Math.cos(f*(n==="youngyoung"?1.85:n==="kaya"?2.3:n==="ziyu"?4.7:3.4)),T=t.flourish=w*w*(3-2*w);n==="youngyoung"?(t.nod+=.16*T*p,t.roll+=.053*p*T,t.soft=Math.max(t.soft,p)):n==="kaya"?(t.look-=.7*h,t.brow-=.13*h,t.smile+=.18*m,t.nod-=.094*p*T,t.tilt-=.065*p*T):n==="ziyu"?(t.sing=x,t.crouch+=.041*p*(1-T),t.nod+=.12*p*(1-T),t.roll-=.075*p*T):(t.tilt+=.14*S*x+.077*p*T,t.wink=Math.max(t.wink,m),t.roll-=.086*p*T)}else if(n==="popo")t.tilt-=.117*h,t.wink=Math.max(t.wink,.84*h);else if(n==="hasiyo")t.nod+=.045*h,t.look-=.67*t.special;else if(n==="mone")t.tilt+=.042*y,t.soft=Math.max(t.soft,h);else if(n==="rose")t.nod-=.067*h,t.brow+=.13*h;else if(n==="siho")t.nod+=.103*h,t.look-=.65*h;else if(n==="ddddragon"){let p=h*(1-t.raise);t.nod+=.17*p,t.tilt-=.21*p,t.crouch+=.043*p,t.accent=p,t.grin+=m*.92,b==="aya"&&(t.roll+=.12*S*m)}else if(n==="churros")t.accent=Math.max(h,x*(.63+.34*S)),t.lift+=.042*t.accent,t.tilt+=.09*S*x,t.wink=Math.max(t.wink,m*fn(l?.age??0,1.96,2.79));else if(n==="aya")t.sing=Math.max(x,b==="ddddragon"?m:0),t.smile+=.53*t.sing,t.soft*=1-t.sing,t.nod-=.115*t.sing,t.tilt+=.094*Math.sin(f*2.3)*(h+t.sing),t.accent=Math.max(t.sing,.63*h);else if(n==="ohwayo")t.smile+=.76*x,t.sing=x,t.laugh*=1-x,t.nod-=.123*x,t.roll+=.076*x*S,t.accent=Math.max(x,m*.8,h*.42),t.brow-=.13*h;else{let p=Math.max(.55*h,x,m*(b==="churros"?1:.55));t.pout*=1-p,t.roll+=.146*S*p,t.tilt-=.16*S*p+.13*h,t.lift+=.063*Math.abs(S)*p,t.accent=p}if(t.vowel=Math.round(3*t.sing*(.7+.3*Math.sin(8*d))),l){let{age:p,role:w,mode:T,speaking:A}=l;if(T==="relay"&&(t.relay=fn(p,4.05,5.84),t.roll+=.16*t.relay*S,t.tilt-=.17*t.relay*S,t.accent=Math.max(t.accent,t.relay)),l.turn===2&&(t.smile+=.36*fn(p,3.96,5.91),w?t.nod+=.13*fn(p,4.45,5.48):t.wink=Math.max(t.wink??0,fn(p,4.32,5.04))),A?(t.vowel=Math.round(1.4+1.35*Math.sin(19*p)),t.tilt+=.055*Math.sin(p*6)):p<3.75&&(t.nod+=.12*Math.sin(p*7)**2),T==="prank"){w||(t.tease=fn(p,.78,1.7));let E=fn(p,1.67,2.51);w?(t.nod-=.21*E,t.brow-=.28*E):t.wink=Math.max(t.wink??0,fn(p,1.12,1.76))}}else if(a?.companion){let{age:p,side:w}=a.companion,T=fn(p,.24,1.64)+fn(p,4.7,6.05);a.companion.leading&&g&&(t.beckon=w*fn(p,.1,1.85)*g),a.companion.line&&(t.vowel=Math.round(1.5+1.4*Math.sin(p*16)),t.nod+=.14*Math.sin(p*6)**2),t.look=w*T,t.tilt-=w*.11*T,t.smile+=.34*T}if(a?.pet){let{w:p,age:w,kind:T,line:A}=a.pet,E=p*g,C=Math.sin(w*6.54)**2;t.nod+=E*(.27+.08*C),t.smile+=.48*E,t.tilt+=E*.14*Math.sin(w*3.1),T==="jelly"&&(t.crouch+=E*.078*(1-C)),A&&g>.5&&(t.vowel=Math.round(1.3+1.2*Math.sin(16*w)))}if(a?.mood&&!l&&!a.ensemble){let{joy:p,tired:w}=a.mood,T=g*(1-(a.effectWeight??0)*.8);t.nod+=T*w*(.095+.03*y),t.blink*=1-T*w*.23,t.smile+=T*p*.32,t.tilt+=T*p*.047*y}t.pulse=S}function T1(n,{sign:t,arm:e,elbow:i,wrist:s},r){let o=r.beckon*t>0,c=t<0&&r.tease,a=o?Math.abs(r.beckon):c||r.accent;if(!a)return;function l(f,u,d,g,x){e.rotation.x+=a*(f-e.rotation.x),e.rotation.z+=a*(t*u-e.rotation.z),i.rotation.x+=a*(d-i.rotation.x),i.rotation.z+=a*(t*g-i.rotation.z),s.rotation.z+=a*(t*x-s.rotation.z)}if(r.relay)return l(-.41,1.45+t*.71*r.pulse,-.56,.35,.24);if(o)return l(-1.07,1.02,-.82+.34*r.pulse,.22,.41*r.pulse);if(c)return l(-1.37,.32,-.32,-.14,.18);n==="ddddragon"&&l(-.8,.32,-1.15,-.61,-.22),n==="churros"&&t>0&&l(-.71,1.2,-.7,.68,.44*r.pulse),n==="aya"&&l(-.85,.17,-1.04,-.85,.1),n==="ohwayo"&&l(-.62,1.29+.15*r.pulse,-.38,.37,.21),n==="yui"&&l(-.46,1.33+t*.68*r.pulse,-.52,.35,-.28*r.pulse)}function E1(){let n,t,e,i=0,s=0;return(r,o,c)=>{let a=r-n;if(a>0&&a<.32){let l=o-t,f=Math.exp(-a*8);i=f*i+(1-f)*Math.max(-.22,Math.min(.22,Math.atan2(Math.sin(l),Math.cos(l))*.085/a)),s=f*s+(1-f)*Math.max(-.12,Math.min(.12,(c.tilt-e)*.094/a))}else a!==0&&(i=s=0);n=r,t=o,e=c.tilt,c.trail=i,c.swayLag=s}}var C1={crown:["head",0,.49,0],earL:["head",.34,.37,-.04],earR:["head",-.34,.37,-.04],wingL:["body",.19,.72,-.16],wingR:["body",-.19,.72,-.16],tail:["body",0,.413,-.19],handL:["left",0,-.076,.02],handR:["right",0,-.076,.02]};function R1({group:n},{head:t,body:e,sides:i}){let s={head:t,body:e,left:i[1].wrist,right:i[0].wrist},r=new Map;function o(c,a=[0,0,0]){if(!Object.hasOwn(C1,c)||r.has(c))throw new Error("Unknown or occupied socket: "+c);let[l,f,u,d]=C1[c],g=s[l],x=n(g,f+a[0],u+a[1],d+a[2]);return x.name=c,l==="body"&&x.scale.set(1/g.scale.x,1/g.scale.y,1/g.scale.z),r.set(c,x),x}return{mount:o,joints:r}}function I1({lock:n},t,{skin:e},i={}){let{ink:s="#422938",iris:r="#875fce",irisLight:o="#edcdff",irisMid:c="#614587",browColor:a="#6c4754",fang:l=!1,eyeGap:f=.17,eyeY:u=.093,eyeWidth:d=1.015,eyeHeight:g=1.02,eyeAngle:x=-.1,mouthY:M=.234,mouthWidth:h=1,cheek:m="#ff8585aa",skinLight:y="#fff1df",skinMid:v="#ffddc9",skinShade:_="#ecab93"}=i,S=Kl(i),b=i.paintedShade??i.contour==="oval",p=i.style==="hasiyo",w=i.style==="rose",T=i.style==="siho",A=i.style==="popo",E=i.style==="mone";function C(Q){return n(t,Q,S,64,i.contour==="oval"?im:void 0)?.geometry}if(typeof document>"u"){let Q=C(e);Q&&pu(Q,i);return}let I=document.createElement("canvas"),L=512;I.width=I.height=L;let P=I.getContext("2d",{willReadFrequently:!0}),z=new Qn(I);z.colorSpace=$e;let N=new an({map:z,toneMapped:!1}),O=C(N),B=O.attributes.position,V=[];for(let Q=0;Q<B.count;Q++){let ut=B.getY(Q),ct=B.getZ(Q),$=ct<0?1:.5+ut;if(i.contour==="oval"&&ut<-.19){let lt=Math.max(0,Math.min(1,(.31-ct)/.24))*Math.min(1,(-ut-.19)/.11);$=.5+ut-.093*lt}V.push(.5+B.getX(Q),$)}pu(O,i),O.setAttribute("uv",new Kt(V,2));let X=N.userData.portrait={size:L,paintedShade:b&&!E};P.translate(L/2,L/2),P.scale(L,L),P.lineCap="round";function J(Q,ut,ct,$,lt){P.fillStyle=lt,P.beginPath(),P.ellipse(Q,ut,ct,$,0,0,2*Math.PI),P.fill()}function Z(Q,ut,ct){ct?(P.strokeStyle=ut,P.lineWidth=ct,P.stroke(new Path2D(Q))):(P.fillStyle=ut,P.fill(new Path2D(Q)))}let H;return({look:Q=0,vowel:ut=0,blink:ct,wave:$,brow:lt,smile:Rt,grin:wt,laugh:Vt,surprise:qt,wink:it=0,soft:K=0,pout:ft=0})=>{let vt=Math.round(ct*6)/6,mt=$>.7,Bt=Math.round(lt*8)/8,Dt=Math.round(Rt*8)/8,ie=wt>.39,oe=Vt>.35,ae=qt>.4,G=Math.round(Q*3)*.005,de=[ut,G,vt,mt,Bt,Dt,ie,oe,ae,it>.5,K>.5,ft>.5].join("/");if(de===H)return;H=de;let jt=P.createRadialGradient(0,.13,.12,0,.13,.51);jt.addColorStop(0,y),jt.addColorStop(.65,v),jt.addColorStop(1,_),P.fillStyle=jt,P.fillRect(-.5,-.5,1,1);let Me=P.createLinearGradient(-.43,0,.43,0);for(let dt of[0,1])Me.addColorStop(dt,"#ac535850");if(Me.addColorStop(.25,"#ffa09100"),Me.addColorStop(.75,"#ffa09100"),P.fillStyle=Me,P.fillRect(-.5,-.5,1,1),i.fringeShade){let dt=P.createLinearGradient(0,-.08,0,E?.043:b?.078:.154);if(dt.addColorStop(0,i.fringeShade),dt.addColorStop(1,"#e59a9900"),P.fillStyle=dt,P.fillRect(-.5,-.5,1,.66),b){let Te=p?-.022:T?-.12:A?.012:w?-.015:0;for(let Xt of[Te,-.315,.315]){let U=(Xt===Te?-.038:.013)-(E?.035:0),R=P.createRadialGradient(Xt,U,.008,Xt,U,.133);R.addColorStop(0,E?"#ad647927":"#95537729"),R.addColorStop(1,"#914a6900"),J(Xt,U,.135,.134,R)}let Gt=P.createLinearGradient(0,.277,0,.402);Gt.addColorStop(0,"#e89a9000"),Gt.addColorStop(.41,"#c97d782c"),Gt.addColorStop(1,"#a45253a1"),P.fillStyle=Gt,P.fillRect(-.5,.277,1,.223)}else J(-.008,.198,.009,.005,"#fff9eb")}for(let dt of[-1,1]){P.save(),P.scale(dt,1),P.translate(.006,i.contour==="oval"?.014:.036);let Te=i.paintEye?.224:.234,Gt=i.paintEye?.17:.176,Xt=P.createRadialGradient(Te,Gt,0,Te,Gt,.091);if(Xt.addColorStop(0,m),Xt.addColorStop(1,"#ff868600"),P.save(),P.globalAlpha*=i.blushOpacity??1,J(Te,Gt,.114,.087,Xt),P.restore(),i.paintEye||Z("M.211 .192l.009 -.021 M.232 .192l.009 -.021 M.253 .192l.009 -.021","#ed9089",.005),P.translate(f,u),P.scale(d,g),b){P.save(),P.scale(1,.68);let R=P.createRadialGradient(.011,-.051,.024,.011,-.051,.153);R.addColorStop(0,E?"#d882881d":"#994b6936"),R.addColorStop(.64,E?"#e7939309":"#bc637e18"),R.addColorStop(1,"#c5788800"),J(.011,-.051,.157,.156,R),P.restore()}P.save(),P.translate(0,E?-.097:-.111),P.rotate(T||p?-.64*Bt-.025:-Bt-.12),p||E?Z("M-.068 .004 Q-.019 -.025 .068 .003",a,.009):T?Z("M-.071 -.02 Q-.029 .022 .074 .007",a,.011):Z("M-.065 .004Q0 -.021 .066 .002",a,.012),P.restore();let U=oe||mt&&dt<0||it>.5&&(A?dt<0:dt>0)?0:vt*(ae?1.23:ie?.83:1);if(U<.3)E?(Z("M-.09 .02 Q.007 -.084 .113 .009 L.145 -.009",s,.021),Z("M.066 -.014L.092 -.055L.089 -.002L.128 -.041L.113 .018",s)):A?Z("M-.085 .023Q-.025 -.022 .105 -.021L.135 -.038",s,.021):Z("M-.093 .018Q0 -.056 .106 .021L.131 .004",s,.024);else if(i.paintEye)P.rotate(x),i.paintEye(P,Z,J,i.style,U,dt*G,ae);else{P.rotate(ie?x-.12:x),P.scale(1,U);let R="M-.096 .021C-.085 -.092 .046 -.085 .107 -.042Q.106 .076 .01 .073Q-.091 .079 -.096 .021";Z(R,"#fffafa"),P.save(),P.clip(new Path2D(R)),P.translate(dt*G,0);let q=P.createLinearGradient(0,-.054,0,.07);q.addColorStop(0,"#282041"),q.addColorStop(.39,c),q.addColorStop(.65,r),q.addColorStop(1,o),J(-.002,0,.078,.082,q),J(-.004,-.008,ae?.023:.037,ae?.03:.051,"#292540"),i.fringeShade&&(Z("M-.061 .023 Q-.045 .061 .005 .062 Q.05 .057 .063 .021 Q.027 .053 0 .035 Q-.036 .054 -.061 .023",o),Z("M-.054 -.014 L-.049 -.001 L-.035 .004 L-.048 .01 L-.052 .024 L-.058 .01 L-.071 .004 L-.059 -.001","#ffffffbd"));for(let pt=-3;pt<=3;pt++){let at=.061*Math.sin(pt*.36),At=.064*Math.cos(pt*.36);J(at,At,.0025,.0045,"#fffcec9c")}J(-dt*.032,-.027,.02,.018,"white"),J(dt*.04,.033,.01,.009,"white"),J(0,.057,.022,.007,"#f2ffff"),P.restore(),Z("M-.098 .025C-.106 -.057 -.01 -.114 .102 -.061L.15 -.075L.107 -.03Q.10 .031 .077 .043Q.09 .011 .084 -.035C.026 -.066 -.074 -.072 -.098 .025",s),Z("M-.068 .062Q.005 .094 .069 .056","#9c5a6b85",.004),Z("M-.071 -.058 Q.009 -.113 .089 -.077",a,.004),Z("M.092 -.047 L.132 -.091 L.114 -.047",s),Z("M.064 -.055L.091 -.095L.087 -.052",s)}P.restore()}if(P.save(),P.translate(0,M),P.scale(h,ft>.5||K>.5?.91:p||E?Math.max(.8,Dt):Dt),ut>0)J(0,.012,.041+.008*ut,.018+.009*ut,"#88334b"),J(0,.021+.006*ut,.029,.006+.002*ut,"#ff98a0");else if(ft>.5)Z("M-.045 -.005 Q-.012 -.026 0 .01 Q.016 -.018 .044 .004","#a9525b",.011);else if((p||E)&&!ae&&!oe&&!mt)p?(P.scale(1.29,1.62),Z("M-.049 -.006 Q-.019 .002 -.003 -.004 Q.023 .003 .047 -.005 Q.004 .052 -.049 -.006","#7c3739"),Z("M-.027 .011 Q0 .006 .025 .011 Q.004 .034 -.027 .011","#ff867e"),Z("M-.041 -.004 L-.021 .01 L-.015 -.002","#fffdf2")):(K>.5?(Z("M-.055 -.008 Q0 .009 .055 -.008 C.044 .046 -.039 .052 -.055 -.008","#a14564"),Z("M-.035 .02 Q0 .005 .035 .02 Q0 .05 -.035 .02","#ff99aa")):Z("M-.057 -.003 Q-.003 .032 .058 -.004","#ac5d71",.009),J(.002,.026,.016,.004,"#ffe2e4"));else if(K>.5&&!(E&&ae))w?Z("M-.06 .006 Q.016 .04 .076 -.022 Q.081 -.017 .079 -.011","#983843",.011):T?(Z("M-.056 0 Q.002 .019 .053 -.004 Q.018 .065 -.056 0","#af5257"),J(.005,.02,.022,.007,"#ff9e98")):Z("M-.058 0 Q0 .048 .061 -.005","#ab5e64",.011);else if(ae)J(0,.019,.032,.041,"#87373f"),J(0,.039,.021,.013,"#ff998b");else if(ie){let dt="M-.083 -.008Q0 .017 .084 -.024Q.075 .045 0 .049Q-.065 .047 -.083 -.008";Z(dt,"#fff9ec"),Z(dt,"#89383d",.009),Z("M-.074 .006Q0 .035 .076 -.005"+(l?"M.043 .005L.056 .02L.063 -.005":""),"#db948e",.005)}else{oe&&P.scale(1.25,1.22);let dt=p?"M-.071 -.004 Q0 .01 .066 -.017 C.05 .064 -.054 .067 -.071 -.004":"M-.06 0Q0 .013 .06 0C.053 .072 -.045 .072 -.06 0";Z(dt,"#9d4145"),Z(dt,"#89383d",.008),P.clip(new Path2D(dt)),J(0,.052,.049,.022,"#ff9587"),l&&Z("M.018 0L.033 .025L.048 0","white")}P.restore(),z.needsUpdate=!0,X.read=()=>X.data??=new Uint32Array(P.getImageData(0,0,L,L).data.buffer),X.data=null}}function P1(n,t,e){let{group:i,oval:s,combinePet:r,world:o,pool:c}=n,{x:a,y:l,z:f,yaw:u,scale:d}=e,g=i(o,a,l,f),x=i(g),M=Ql(t.proportions),h=i(x,0,M.torsoOffset,0);h.scale.set(.77,M.torsoScale,.79);let m=t.proportions?.neckExtension??0,y=m*M.torsoScale,v=i(x,0,M.neck+y,0),_=i(v,0,.337,.014),S=t.proportions?.headMultiplier??1,b=Kl(t.face)[0][0],p=(S-1)*M.headScale*((t.proportions?.crown??Aa.crown)-b);_.position.y=(.337+b)/S-b,_.position.z=.014/S,v.scale.setScalar(M.headScale*S),_.scale.x=t.face?.headWidth??1,g.name=t.id,g.scale.setScalar(d),g.rotation.y=u;let w=c(a,l+.014,f,.64*d,2693185,.82),T=[-1,1].map(Z=>{let H=i(x,.207*Z,M.shoulder,0),Q=i(H,0,-.214,0),ut=i(Q,0,-.204,0);H.scale.set(.72,.88,.75);let ct=i(x,.1*Z,M.hip,0),$=i(ct,0,-M.knee,0),lt=i($,0,M.knee-M.hip+.15,0),Rt=i(lt,0,.361*.91-.15,0);return Rt.scale.set(.75,.91,.79),{sign:Z,arm:H,elbow:Q,wrist:ut,leg:ct,knee:$,ankle:lt,foot:Rt}}),{skin:A,glove:E=A}=t.palette;em(n,h,A,m);for(let Z of T){let{sign:H,wrist:Q,leg:ut,knee:ct}=Z;n.lock(ut,A,[[-M.knee,.073,.073],[-.12,.085,.086],[.033,.085,.085]],16),s(ct,A,0,0,0,.074),n.lock(ct,A,[[M.knee-M.hip+.12,.062,.062],[-.08,.07,.072],[0,.073,.073]],16);let $=i(Q,0,-.076,0);Z.fingers=$,Z.gripping=t.proportions?.gripSide===H;let lt=Z.gripping?i(Q):Q;Z.gripping&&(Z.openPalm=lt,s(Q,E,0,-.022,.008,.054,.06,.052)),s(lt,E,0,-.045,.016,.085,.066,.056);for(let Rt=0;Rt<4;Rt++){let wt=H*(Rt-1.5)*.039;s($,E,wt,-.028+.006*Math.abs(Rt-1),0,.019,.044-.004*Math.abs(Rt-1),.02).rotation.z=wt*2,s($,E,wt*1.12,-.053+.006*Math.abs(Rt-1),-.014,.019,.022,.021)}s(lt,E,-H*.065,-.036,.06,.045)}let C=t.routine?.createMind?b1(n,g,M):null,I={root:g,body:h,head:_,sides:T,shadow:w,fit:M,palette:t.palette};Object.assign(I,R1(n,I));let L=t.dress(n,I);r(g,!0),g.traverse(Z=>{Z.isMesh&&Z.material===n.coatMat&&(Z.material=Z.geometry.attributes.uv&&n.texturedActorMat?n.texturedActorMat:n.actorMat)}),t.texture?.(n,I);let P=(t.portrait??I1)(n,_,t.palette,t.face),z={touched:-100,reaction:0},N={},O=E1(),B=g.updateMatrixWorld;g.updateMatrixWorld=function(Z){this.visible&&B.call(this,Z)};function V(Z,H,Q=!0){let ut=Z-z.touched,ct=Math.min(1,Math.max(0,(ut-2.85)*4));if(H&&(g.position.fromArray(H.position),g.rotation.y=H.yaw,w.position.copy(g.position),w.position.y+=.014,H.effectWeight=H.weight*ct,!Q&&ut>3.1))return;if(z.travel=H,N.life=N.held=N.visit=null,N.reach=N.playKeys=N.scoop=N.point=0,t.behavior(Z,z,N),N.propPose=N.special??0,H){dm(N,H,t.routine?.gait);let G=H.effectWeight;H.at==="stage"&&!H.ensemble&&!H.pause&&(N.propPose=Math.max(N.propPose,G)),t.outingPose?.(N,{...H,weight:G})}N.propPose=Math.min(1,Math.max(0,N.propPose*(1-N.walk))),A1(t.id,N,Z,z),N.life&&(N.life.w*=ct),S1(C,N,M),t.proportions?.grounded&&(N.crouch+=.42*Math.max(0,N.lift),N.lift=0);let{lift:$,turn:lt,tilt:Rt,raise:wt,wave:Vt,offset:qt}=N;H||(g.position.set(a+qt,l,f),g.rotation.y=u*(1-N.facing)+lt,w.position.copy(g.position),w.position.y+=.014);let it=M.knee,K=M.hip-.15,ft=K-it,vt=(N.swing>0?N.other:N.forward)/d,mt=Math.sqrt(Math.max(0,K*K-vt*vt)),Bt=H?.slope??0,Dt=mt-.009*N.walk-N.crouch+vt*Math.sin(Bt);w.rotation.x=-Math.PI/2-Bt,x.position.y=$+Dt-K;let ie=H?N.sway:0,oe=H?N.twist:0;h.position.x=ie,h.position.y=M.torsoOffset+(N.breath??0),h.rotation.y=oe,h.rotation.z=.021*N.swing+N.roll+.5*ie,v.rotation.set(.036*Math.sin(2*Z)+N.nod,N.scan+.27*oe-(.31+.42*wt+.32*Vt)*lt,.78*Rt+.023*N.swing);let ae=H?.social?.openAngle??0;h.rotation.y+=.22*ae,v.rotation.y+=.61*ae,v.position.set(0,.855*M.torsoScale+y,0).applyQuaternion(h.quaternion).add(h.position),O(Z,g.rotation.y+v.rotation.y,N),P?.(N);for(let G of T){let{sign:de,leg:jt,knee:Me,ankle:dt}=G,Te=Math.max(0,de*N.swing),Gt=(de>0?N.forward:N.other)/d+N.seatOffset,Xt=Gt*Math.cos(Bt),U=Dt-(H?N.clearance:.056)*Te-Gt*Math.sin(Bt),R=Math.acos(Math.min(1,Math.max(-1,(U*U+Xt*Xt-it*it-ft*ft)/(2*it*ft))));if(jt.position.x=de*(.1+N.spread),jt.rotation.order="YXZ",jt.rotation.z=de<0?-(N.sideStep??0):0,dt.rotation.z=-jt.rotation.z,jt.rotation.y=de*N.legYaw,jt.rotation.x=-Math.atan2(Xt,U)-Math.atan2(ft*Math.sin(R),it+ft*Math.cos(R)),Me.rotation.x=R,dt.rotation.x=-jt.rotation.x-R+(H&&Te?N.toe:.12*Te)-Bt,dt.rotation.y=.09*de,G.arm.position.x=.207*de+ie,G.elbow.scale.setScalar(1),G.elbow.rotation.y=G.wrist.rotation.y=0,um(G,N,Z),t.proportions?.fittedSleeves){let q=G.arm.position,pt=q.z;q.set(de*.183,.742*M.torsoScale,0).applyQuaternion(h.quaternion).add(h.position),q.z+=pt}else G.arm.position.z-=de*.207*Math.sin(h.rotation.y);t.poseArms?.(G,N,Z),T1(t.id,G,N),w1(G,N)}L?.(Z,N)}function X(Z,H){if(!t.reactions.length)return;let Q=t.reactions.indexOf(H);z.reaction=Q>=0?Q:Z-z.touched<.25?z.reaction:(z.reaction+1)%t.reactions.length,z.touched=Z}V(0);function J(Z,H){return T[Z>0?1:0].wrist.localToWorld(H.set(0,-.055,.026))}return{root:g,shadow:w,update:V,touch:X,palm:J,adjustDetail:$p(g,n.actorMat),height:M.height+y+p,joints:I.joints}}var BM=[new Wr(1,18,12),new Wr(1,40,28)];function L1(n){function t(s,r,o,c,a,l,f=l,u=l){let d=n(s,BM[+(l>.25)],r,o,c,a);return d.scale.set(l,f,u),d}function e(s,r,o,c=18,a){let l=new qi(o.map(([h,,,m=0,y=0])=>new k(y,h,m))),f=new qi(o.map(([,h,m],y)=>new k(h,m,y))),u=a?.flatMap((h,m)=>Array.from({length:h},(y,v)=>(m+v/h)/(o.length-1))),d=[],g=[],x=u?.length??(o.length-1)*4;for(let h=0;h<=x;h++){let m=u?.[h]??h/x,y=l.getPoint(m),v=f.getPoint(m);for(let _=0;_<c;_++){let S=_*2*Math.PI/c;if(d.push(y.x+Math.max(1e-4,v.x)*Math.cos(S),y.y,y.z+Math.max(1e-4,v.y)*Math.sin(S)),h===x)continue;let b=h*c+_,p=h*c+(_+1)%c;g.push(b,b+c,p,p,b+c,p+c)}}let M=new Pe;return M.setAttribute("position",new Kt(d,3)),M.userData.columns=c,M.setIndex(g),M.computeVertexNormals(),n(s,M,r,0,0,0)}function i(s,r,o,c=16){let a=new qi(o.map(([m,y,v])=>new k(m,y,v))),l=new qi(o.map(([,,,m,y=m],v)=>new k(m,y,v))),f=[],u=[],d=(o.length-1)*5,g=new k(1,0,0),x=new k,M=new k;for(let m=0;m<=d;m++){let y=m/d,v=a.getPoint(y),_=a.getTangent(y),S=l.getPoint(y);g.addScaledVector(_,-_.dot(g)).normalize(),x.crossVectors(_,g);for(let b=0;b<c;b++){let p=b*Math.PI*2/c;if(M.copy(v).addScaledVector(g,Math.max(1e-4,S.x)*Math.cos(p)).addScaledVector(x,Math.max(1e-4,S.y)*Math.sin(p)),f.push(M.x,M.y,M.z),m===d)continue;let w=m*c+b,T=m*c+(b+1)%c;u.push(w,T,w+c,T,T+c,w+c)}}let h=new Pe;return h.setAttribute("position",new Kt(f,3)),h.userData.columns=c,h.setIndex(u),h.computeVertexNormals(),n(s,h,r,0,0,0)}return{oval:t,lock:e,sweep:i}}function D1(n,t,e,i=o1){let s=new Map,r=[],o;try{o=globalThis.localStorage}catch{}let c=t.length>=14,a=Ym(c),l=_1(c?a:null,o),f=new Map,u=new Map,d=[],g=[],x=new $n,M=new me,h=new Wi,m;function y(_,S,b=!0){let{actor:p,person:w}=_,{state:T,id:A}=w;if(p.update(S,T,b),T.at&&T.effectWeight>.01&&g.push({id:A,state:T,actor:p,occupied:Di(w.design)}),T.at){let E=u.get(T.at);(!E||!E.ensemble&&T.ensemble||!!E.ensemble==!!T.ensemble&&T.effectWeight>E.effectWeight)&&u.set(T.at,T)}}let v={...n,...L1(n.mesh)};for(let{id:_,x:S,y:b,z:p,yaw:w=0,scale:T=1,pitch:A=.075,zoom:E=4.85,radius:C=1.04}of t){let I=i.get(_);if(!I||s.has(_))throw new Error("Unknown or repeated resident: "+_);if(![S,b,p,w,T,A,E,C].every(Number.isFinite)||Math.min(T,E,C)<=0)throw new Error("Invalid placement: "+_);let L=P1(v,I,{x:S,y:b,z:p,yaw:w,scale:T});s.set(_,L);let P={id:_,name:I.name,color:I.profile?.color,root:L.root,close:!0,camera:[S,b+L.height*T*.54,p,w,A,E]};r.push(P);let z;I.routine&&(z=l.add(_,M1(_,I.routine,a),I,L),f.set(_,{actor:L,person:z,view:P,yaw:w,zoom:E,phase:f.size*.618%1,offset:L.height*T*.54})),e.add({type:"friend",node:L.root,local:new k(0,L.height*.55,0),radius:C,onTap:N=>z?l.touch(z,N):L.touch(N)})}return{views:r,greet(_,S){let b=i.get(_)?.intro;b&&s.get(_)?.touch(S-.36,b)},active:u,meetings:d,visitors:g,people:l.people,get event(){return l.event},describe(_){let S=f.get(_);return S&&l.describe(S.person)},speaker(_){let S=f.get(_)?.person;if(S?.state?.pet?.line){let{view:E,offset:C}=f.get(_);return{id:_,name:E.name,position:S.position,height:C*2,line:S.state.pet.line}}let b=l.event;if(b?.speaker&&(_==="stage"||S?.state?.ensemble)){let{view:E,offset:C}=f.get(b.speaker.id);return{id:b.speaker.id,name:E.name,position:b.speaker.position,height:C*2,line:b.line}}let p=S?.walk?.pair.find(E=>E.state?.companion?.line);if(p){let{view:E,offset:C}=f.get(p.id);return{id:p.id,name:E.name,position:p.position,height:C*2,line:p.state.companion.line}}let w=S?.meeting?.pair.find(E=>E.state?.social?.speaking);if(!w)return;let{view:T,offset:A}=f.get(w.id);return{id:w.id,name:T.name,position:w.position,height:A*2,line:w.state.social.line}},adjustDetail(_){_.updateMatrixWorld(),x.setFromProjectionMatrix(M.multiplyMatrices(_.projectionMatrix,_.matrixWorldInverse));for(let[S,b]of s){let p=f.get(S);if(p?.pending){if(p.pending=!1,h.center.fromArray(p.person.state.position),h.center.y+=p.offset,h.radius=p.offset+1.15,b.root.visible=b.shadow.visible=x.intersectsSphere(h),!b.root.visible){p.rate=null;continue}let w=p.offset*_.projectionMatrix.elements[5]/Math.max(1,_.position.distanceTo(h.center)),T=Nd(p.person.state,w);y(p,m,Ud(p,m,T))}b.root.visible&&b.adjustDetail(_)}},label(_){return _==="stage"?l.event?.label??"":f.get(_)?.person.label??""},update(_,S=!1,b=!1,p,w){let T=m==null?0:_-m;m=_,u.clear(),d.length=g.length=0,S||l.update(T,w),p?.(l.people,_,S);let A=0;for(let[E,C]of s){let I=i.get(E).profile?.group??"honeyz",L=!S||I===S;C.root.visible=C.shadow.visible=L;let P=f.get(E);if(P&&(P.pending=!1,(S||!b)&&(P.rate=null)),!L)continue;if(S){let Q=A++-(S==="lymslt"?1.5:2);C.update(_,{showcase:i.get(E).intro,position:[Q*(S==="lymslt"?1.68:S==="acaxia"?1.41:1.34),.85,14.94-Math.abs(Q)*.07],yaw:-Q*.041,amount:0,weight:0,stride:0,slope:0,age:0});continue}if(!P){C.update(_);continue}let{person:z,view:N,offset:O,yaw:B,zoom:V}=P,X=z.state,[J,Z,H]=X.position;if(N.camera[0]=J,N.camera[1]=Z+O,N.camera[2]=H,N.camera[3]=B+((X.activity?.angle??B)-B)*X.weight,N.camera[4]=X.at==="piano"?.58:X.moving?.34:.16,N.camera[5]=V,X.moving&&i.get(E).profile&&(N.camera[3]=X.yaw+.67,N.camera[4]=.27),N.observed=!1,N.paired=!!(X.social&&i.get(E).profile),X.social?.role===0&&d.push(X),X.pet){N.paired=!0;let{px:Q,pz:ut,w:ct}=X.pet;N.camera[0]+=(Q-J)*.45*ct,N.camera[1]-=.17*ct,N.camera[2]+=(ut-H)*.45*ct,N.camera[4]+=.27*ct,N.camera[5]+=(3.55-V)*ct}if(X.companion){let[Q,,ut]=X.companion.other,ct=Math.min(1,X.companion.age*1.8);N.camera[0]+=(Q-J)*.5*ct,N.camera[2]+=(ut-H)*.5*ct,N.camera[5]=V+(Math.min(3.55,V)-V)*ct}if(N.paired&&X.social){let[Q,ut,ct]=X.social.other,$=Math.atan2(Q-J,ct-H),lt=X.social.blend;N.camera[0]+=(Q-J)*.5*lt,N.camera[1]+=(ut-Z)*.5*lt,N.camera[2]+=(ct-H)*.5*lt;let Rt=$-Math.round($/Math.PI-.5)*Math.PI-Math.PI/2;N.camera[3]=J<-25&&Math.sin(Rt)<-.8?Rt+Math.PI:Rt;let wt=Math.min(1,X.social.age*2,(X.social.duration-X.social.age)*2);X.social.openAngle=Math.sin(N.camera[3]-$)*wt,N.camera[4]+=(.36-N.camera[4])*lt,N.camera[5]+=(Math.min(4.1,14/(Math.hypot(Q-J,ct-H)+1.7))-V)*lt}X.ensemble&&N.camera.splice(0,6,.29,1.91,15.78,0,.15,2.03),b?P.pending=!0:y(P,_)}}}}var N1={x:[-31,31],y:[-1,11],z:[-30,21],zoom:[.2,5]},Pu=[{id:"overview",name:"\uB9C8\uC744 \uC804\uACBD",camera:[0,3.87,0,0,.218,1.01]},{id:"lineup",lineup:"honeyz",name:"\uD5C8\uB2C8\uC988 \uB2E8\uCCB4",camera:[0,1.91,14.9,0,.12,2.22]},{id:"acaxia-lineup",lineup:"acaxia",name:"\uC544\uCE74\uC2DC\uC544 \uB2E8\uCCB4",camera:[0,1.94,14.9,0,.12,2.14]},{id:"lymslt-lineup",lineup:"lymslt",name:"\uB77C\uC784\uC194\uD2B8 \uB2E8\uCCB4",camera:[0,1.94,14.9,0,.12,2.21]},{id:"plaza",name:"\uD2B8\uB9AC \uAD11\uC7A5",camera:[-4.6,6,-4,-.24,.25,1.87]},{id:"mill",name:"\uD48D\uCC28 \uC5B8\uB355",camera:[4.4,7.2,-6,.22,.26,2.1]},{id:"lake",name:"\uD638\uC22B\uAC00",camera:[2.92,.82,3.4,.13,.35,3.16]},{id:"campfire",name:"\uBAA8\uB2E5\uBD88",camera:[-2.4,1,5.4,-.05,.427,2.89]},{id:"market",name:"\uD06C\uB9AC\uC2A4\uB9C8\uC2A4 \uC2DC\uC7A5",camera:[-13.48,2.22,3.22,-.218,.569,1.78]},{id:"cabins",name:"\uC624\uB450\uB9C9 \uAE38",camera:[-13.51,4.79,-3.29,-.47,.426,1.93]},{id:"pond",name:"\uC5BC\uC74C \uC5F0\uBABB",camera:[14.23,1.34,-1.53,-.98,.751,1.69]},{id:"lookout",name:"\uBCC4\uBE5B \uC804\uB9DD\uB300",camera:[13.68,3.69,-8.32,.59,.38,1.82]},{id:"forest",name:"\uB208\uAF43 \uC232",camera:[-1.84,1.65,-14.52,3.11,.55,1.24]},{id:"sled",name:"\uC370\uB9E4 \uC815\uB958\uC7A5",camera:[-1.1,1.68,-16.64,3.23,.425,2.34]},{id:"back",name:"\uB9C8\uC744 \uB4A4\uD3B8",camera:[0,1.5,-6.2,3.36,.51,.655]},{id:"honeyz",name:"\uD5C8\uB2C8\uC988 \uC0C1\uC810\uAC00",camera:[-24,2.16,3,-.13,.48,1.33]},{id:"acaxia",name:"\uC544\uCE74\uC2DC\uC544 \uB9C8\uBC95 \uC9C0\uAD6C",camera:[24,2.21,-1,.15,.5,1.16]},{id:"lymslt",name:"\uB77C\uC784\uC194\uD2B8 \uC124\uD654\uC815",camera:[0,2.16,-23.5,3.14,.45,1.09]},{id:"stage",name:"\uBCC4\uBE5B \uACF5\uC5F0 \uAD11\uC7A5",camera:[0,1.83,14.95,0,.29,1.54]},{id:"island",name:"\uB9C8\uC744 \uC804\uCCB4",camera:[0,-1,-3,0,1.07,.226]}],U1=[{id:"ddddragon",x:-2.33,y:.141,z:7.18,yaw:.12,scale:.85},{id:"aya",x:-20.6,y:1.06,z:2.21,scale:.86},{id:"churros",x:-27.4,y:1.06,z:2.21,scale:.85},{id:"ohwayo",x:-27.35,y:1.06,z:4.61,scale:.89},{id:"yui",x:-24,y:1.06,z:2.21,scale:.81},{id:"popo",x:23.86,y:.61,z:.91,scale:.808},{id:"hasiyo",x:20.73,y:.61,z:.43,scale:.81},{id:"mone",x:25.56,y:.61,z:-.31,scale:.874},{id:"rose",x:21.7,y:.61,z:-1.77,scale:.884},{id:"siho",x:25.8,y:.61,z:-1.77,scale:.795},{id:"youngyoung",x:5.39,y:.58,z:-24.86,scale:.842},{id:"kaya",x:-5.36,y:.58,z:-25.21,scale:.874},{id:"ziyu",x:-5.54,y:.58,z:-23.86,scale:.847},{id:"chaerin",x:0,y:.58,z:-21.46,scale:.83}];function F1(n,t){let e=new Set;function i(r){return e.add(r),()=>e.delete(r)}function s(r,o,c,a){let l=new fa;l.near=t.near,l.setFromCamera(new _t(2*(r-c.left)/c.width-1,1-2*(o-c.top)/c.height),t);let f=new k,u=[];for(let g of e){let x=g.node;for(;x?.visible;)x=x.parent;if(x)continue;g.node.localToWorld(f.copy(g.local));let M=l.ray.direction.dot(f.clone().sub(l.ray.origin));if(M<=0||M>t.far)continue;let h=g.radius*g.node.getWorldScale(new k).x,m=2*M*Math.tan(t.fov*Math.PI/360)/c.height,y=l.ray.distanceToPoint(f);y<h+Math.min(.31,10*m)&&u.push({target:g,center:f.clone(),depth:M,radius:h,score:y/h})}if(!u.length)return;u.sort((g,x)=>+(g.score>1)-+(x.score>1)||g.depth-x.depth||g.score-x.score);let d=n.children.filter(g=>g.userData.fixed);for(let g of u)if(l.far=g.depth-g.radius-.14,!l.intersectObjects(d,!1).length)return g.target.onTap?.(a,g.center),g}return{add:i,tap:s}}var{sin:Zs,cos:Js,PI:Lu}=Math;function zM(n,t){let e=[n[0],...t,...n.slice(1)];if(!n.length||new Set(e.map(i=>i.id)).size!==e.length)throw new Error("A home and unique view IDs are required");return e}function kM(n,t,e=0){let[i,s,r,o,c]=n,a=[];for(let[u,d,g,x]of t){let M=u-i,h=g-r,m=M*M+h*h;if(m>25||m<.09)continue;let y=Math.sqrt(m),v=s+Math.tan(c)*y-d;if(v<-.56||v>x+.42)continue;let _=.54+x*.24*(1-Math.min(1,Math.max(0,v/x))*.78);a.push({dx:M,dz:h,r:_})}if(!a.length)return 0;let l=1/0,f=0;for(let u=-6;u<=6;u++){let d=.17*u,g=o+d,x=Zs(g),M=Js(g),h=d*d+.23*(e-d)**2;for(let{dx:m,dz:y,r:v}of a)m*x+y*M<=0||(h+=6*Math.max(0,v-Math.abs(m*M-y*x))**2);h<l&&(f=d,l=h)}return f}function O1({$:n,cam:t,tap:e,landmarks:i,residents:s,bounds:r,treeBases:o=[]}){let c=0,a=zM(i,s),l=0,f=a[0].camera.slice(),u=f.slice(),d=u.slice(),g=!1,x=n("places");a.forEach(({name:L},P)=>x.add(new Option(L,P))),x.onchange=()=>M(x.selectedIndex);function M(L){l=(L+a.length)%a.length,x.selectedIndex=l,u=a[l].camera.slice(),d=u.slice(),g=!1,c=0,u[3]+=Math.round((f[3]-u[3])/(2*Lu))*2*Lu,n("jump").querySelector("span").textContent=a[l].name}n("prev").onclick=()=>M(l-1),n("next").onclick=()=>M(l+1),n("reset").onclick=()=>M(0),n("full").onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen(),document.fullscreenEnabled||n("full").remove();let h=n("scene"),m=new Map,y=ei.clamp,v=null;function _(L,P){let z=1-ei.smoothstep(L,.4,.81);return Math.max(16.4,(15.9+2.9*z)/P)/L}function S(){let[L,P]=m.values();return P?{x:(L.x+P.x)/2,y:(L.y+P.y)/2,span:Math.max(8,Math.hypot(L.x-P.x,L.y-P.y))}:{x:L.x,y:L.y,span:0}}function b(L=!1){if(!m.size){v=null;return}let P=m.values().next().value;v={...S(),origin:u.slice(),pan:m.size===2||P.pan,canTap:L,at:P.at}}function p(L,P,z,N){let[O,B,V,X,J]=L,Z=_(N,innerWidth/innerHeight)/innerHeight;u[0]=y(O-Z*(P*Js(X)+z*Zs(X)*Zs(J)),...r.x),u[1]=y(B+Z*z*Js(J),...r.y),u[2]=y(V+Z*(P*Zs(X)-z*Js(X)*Zs(J)),...r.z)}function w(){!g&&c&&(u[3]+=c,v&&(v.origin[3]+=c)),g=!0,c=0}h.oncontextmenu=L=>L.preventDefault(),h.onpointerdown=L=>{if(m.size>=2)return;let P=L.button===2||L.button===1||L.shiftKey;h.setPointerCapture(L.pointerId),m.set(L.pointerId,{x:L.clientX,y:L.clientY,pan:P,at:L.timeStamp}),b(m.size===1&&!P&&L.button===0)},h.onpointermove=L=>{let P=m.get(L.pointerId);if(!P)return;P.x=L.clientX,P.y=L.clientY;let{x:z,y:N,span:O}=S(),B=v,V=z-B.x,X=N-B.y;if(!(B.canTap&&Math.hypot(V,X)<=7))if(B.canTap=!1,w(),B.pan){let J=B.span?y(B.origin[5]*O/B.span,...r.zoom):B.origin[5];u[5]=J;let Z=innerWidth/innerHeight,H=_(B.origin[5],Z)/_(J,Z)-1;p(B.origin,V-(B.x-innerWidth/2)*H,X-(B.y-innerHeight/2)*H,J)}else u[3]=B.origin[3]-V*.006,u[4]=y(B.origin[4]+X*.004,Math.min(.12,B.origin[4]),1.19)};function T(L){if(!m.delete(L.pointerId))return;let P=v;b(),L.type==="pointerup"&&P.canTap&&L.timeStamp-P.at<550&&Math.hypot(L.clientX-P.x,L.clientY-P.y)<=7&&e(L.clientX,L.clientY)}h.onpointerup=h.onpointercancel=h.onlostpointercapture=T,h.onwheel=L=>{L.preventDefault(),w(),u[5]=y(u[5]*Math.exp(-L.deltaY*.001),...r.zoom),b()};let A=a.findIndex(L=>location.hash==="#"+L.id);A>=0&&(M(A),f=u.slice());let E=a[l].close?1:0;function C(L){if(a[l].id==="duo")for(let $ of[0,1,2,3,4,5]){if(g&&$>=3)continue;let lt=a[l].camera[$],Rt=lt-d[$];d[$]=lt,$<3&&(f[$]+=Rt),u[$]+=Rt,v&&(v.origin[$]+=Rt)}let P=a[l].paired&&!g;if(a[l].close){let $=a[l].camera;for(let lt of[0,1,2,3,4,5]){if(g&&lt>=3)continue;let Rt=$[lt]-d[lt];d[lt]=$[lt],u[lt]+=Rt,lt<3&&Math.abs(Rt)<.44&&(f[lt]+=Rt),v&&(v.origin[lt]+=Rt)}u[4]=y(u[4],.075,1.19)}v||(c=a[l].close&&!g&&!P?kM(u,o,c):0);for(let $=0;$<f.length;$++){let lt=u[$]+($===3?c:0),Rt=lt-f[$],wt=$===3&&a[l].close?Math.atan2(Math.sin(Rt),Math.cos(Rt)):Rt,Vt=P?1-(1-L)**1.65:$===3&&a[l].close?1-(1-L)**.31:L;f[$]=Math.abs(wt)<12e-5?lt:f[$]+wt*Vt}let[z,N,O,B,V,X]=f,J=innerWidth/innerHeight,Z=a[l].id==="stage",H=a[l].id==="island"&&!n("planner").hidden&&innerHeight<=460&&J>=1.55,Q=Z?Math.max(5.3,11.5/J)*1.54/X:a[l].lineup?Math.max(3.53,7.32/J)*2.22/X:_(X,J)*(H?1.28:1),ut=1-ei.smoothstep(X,.4,.91);E+=((a[l].observed?.9:P?.94:a[l].close?ei.smoothstep(X,3,5):0)-E)*L,E>.9999&&(E=1),E<1e-4&&(E=0);let ct=25-22.65*E+ut*24+Math.max(0,Math.hypot(z,O)-6)*.87*(1-E);return t.near=Z||a[l].lineup?Math.max(1,ct-Math.max(4.1,Q*.6*Math.tan(V)+1)):1,t.fov=2*Math.atan(Q/(2*ct))*180/Lu,t.aspect=J,t.updateProjectionMatrix(),t.position.set(z+ct*Zs(B)*Js(V),N+ct*Zs(V),O+ct*Js(B)*Js(V)),t.lookAt(z,N,O),t.userData.orbit=ct,H&&(t.translateX(-Q*J*.14),t.translateY(-Q*.052)),{a:B,b:V,k:X,overview:ut,distance:ct}}function I(L){let P=a.findIndex(z=>z.id===L);if(P<0)throw new RangeError("Unknown view");M(P),f=u.slice(),E=a[l].close?1:0,b()}return{update:C,focus:I,get lineup(){return a[l].lineup},get current(){return a[l].id},initialId:a[l].id}}function B1({land:n,group:t,box:e,ball:i,wood:s,dark:r,snow:o,gold:c}){function a(l,f,u,d,g){let x=t(n,l,f,u);x.rotation.y=d;for(let M of[-1,1]){for(let h of[-1,1])e(x,r,M*.78,.21,h*.19,.085,.42,.095);e(x,r,M*.78,.65,-.22,.086,.67,.085),i(x,c,M*.78,1,-.22,.072,.08,.072),e(x,s,M*.9,.59,0,.09,.065,.58),e(x,r,M*.9,.49,.18,.067,.22,.065)}for(let M of[-1,0,1])e(x,s,0,.39,M*.2,1.98,.089,.184);for(let M of[.65,.845])e(x,g,0,M,-.245,1.89,.17,.077);e(x,o,0,.95,-.246,1.89,.06,.11);for(let M of[-.44,.44])e(x,g,M,.461,0,.78,.064,.5);e(x,c,0,.75,-.19,.14,.14,.04).rotation.z=Math.PI/4}for(let l of[-1,1])a(2.74*l,.78,18.67,Math.PI+l*.28,9388137),a(5.95*l,.78,16.68,-l*1.93,5719417);a(-3.97,.17,7.86,2.63,9980742),a(-21.45,1.02,4.17,Math.PI,3700341)}function z1({land:n,group:t,box:e,beam:i,stone:s,twinkle:r,wood:o,dark:c,snow:a,gold:l}){let f=yo/2-.11;for(let u of _o){let S=function(p){e(p,c,0,.204,0,.137,1.16,.137),e(p,l,0,.802,0,.147,.213,.147),e(p,a,0,.944,0,.218,.088,.218)};if(u.kind==="existing"||u.kind==="floor")continue;let d=ci[u.from],g=ci[u.to],x=g[0]-d[0],M=g[2]-d[2],h=Math.hypot(x,M),m=Math.atan2(x,M),y=u.kind==="trail",v=Math.ceil(h/(y?.53:.455)),_=(p,w,T)=>[p[0]+w*M/h,p[1]+T,p[2]-w*x/h];for(let p=0;p<v;p++){let w=ss(u,p/v),T=ss(u,(p+1)/v),A=ss(u,(p+.5)/v);if(y){let I=t(n,...A);I.rotation.y=m,s(I,p%2?12828127:11513557,0,-.036,0,.63,.049,.38);for(let L of[-1,1])s(I,15394559,L*.459,-.021,0,.113,.04,.196);continue}let E=t(n,...A);E.rotation.order="YXZ",E.rotation.set(-Math.atan2(T[1]-w[1],h/v),m,0,"YXZ");let C=Math.hypot(T[1]-w[1],h/v);e(E,p%2?o:10052203,0,-.105,0,yo,.21,C+.002);for(let I of[-1,1])if(e(E,a,I*(f-.05),.018,0,.324,.073,C+.016),p%5===0&&p>0&&p<v-1){let L=t(n,..._(w,I*f,0));S(L),p%10===5&&r(L,"#ff9f46",0,.831,0,1.05,.62)}}if(y)continue;let b=Math.ceil(v/5);for(let p=0;p<b;p++){let w=ss(u,p/b),T=ss(u,(p+1)/b);for(let A of[-1,1]){let E=f*A;i(n,o,_(w,E,-.24),_(T,E,-.24),.185),p>0&&e(n,c,..._(w,E,-.73),.168,1.02,.168),i(n,o,_(w,E,-.91),_(T,E,-.267),.121),i(n,o,_(w,E,-.267),_(T,E,-.91),.121),u.kind==="bridge"&&(i(n,o,_(w,E,.553),_(T,E,.553),.092),i(n,l,_(w,E,.445),_(T,E,.445),.024),p||S(t(n,..._(w,E,0))),p===b-1&&S(t(n,..._(T,E,0))))}}}}function k1({land:n,group:t,box:e,ball:i,cone:s,beam:r,stone:o,wood:c,dark:a,snow:l,gold:f,hot:u,twinkle:d,pine:g,pool:x,lamp:M,garland:h}){for(let[v,_]of[-27.4,-24,-20.6].entries()){let S=t(n,_,1.02,.04),b=[15226755,4823756,9725628][v];if(v<2)for(let w of[0,1.36]){let T=t(S,w,.05,w?2.01:2.17);e(T,f,0,0,0,1.23,.025,1.02),e(T,b,0,.016,0,1.15,.024,.94);for(let A of[-1,1])e(T,l,A*.47,.031,0,.024,.01,.85)}let p=["#ffafba","#93ecff","#f3baff"][v];e(S,c,0,1.02,-.61,2.82,2.03,.15),e(S,"#ffda88",0,1.42,-.515,2.55,1.18,.045);for(let w=-2;w<=2;w++)e(S,a,w*.48,1.42,-.46,.045,1.23,.06);for(let w of[-1,1])e(S,a,1.32*w,1.23,.48,.115,2.46,.12),e(S,c,0,2.48,w*.55,3.1,.15,1.32).rotation.x=w*.46,e(S,l,0,2.58,w*.55,3.15,.13,1.31).rotation.x=w*.46,i(S,p,w*1.26,1.9,.51,.127,.18,.127),d(S,p,w*1.26,1.9,.51,1.51,.75);for(let w=-5;w<=5;w++){let T=w*.28,A=w%2?b:16770753;e(S,A,T,2.34,.94,.282,.106,.8).rotation.x=.45,o(S,A,T,2.12,1.3,.154,.173,.072)}e(S,b,0,.427,.46,2.64,.83,.71);for(let w of[.14,.75])e(S,f,0,w,.825,2.61,.037,.044);e(S,c,0,.88,.49,2.92,.14,.97);for(let w=-2;w<=2;w++){let T=w*.47;if(v===0){s(S,14964345,T,1.1,.55,.13,.31,.165,9);for(let A=-1;A<=1;A++)r(S,16098634,[T,1.17,.55],[T+.13*A,1.63-.08*Math.abs(A),.56],.082)}else if(v===1)s(S,15247953,T,1.15,.55,.034,.4,.16,8),i(S,[16357564,10283739,16774350][(w+2)%3],T,1.4,.55,.187),i(S,15283302,T,1.58,.55,.065);else{s(S,4884329,T,1.063,.55,.119,.24,.17);for(let A=-1;A<=1;A++){let E=[T+.117*A,1.62-.153*Math.abs(A),.58];r(S,4286791,[T,1.14,.55],E,.028),o(S,A?12874746:16757977,...E,.12,.12,.104)}}}i(S,b,0,2.72,1.12,.46,.456,.1);for(let w=0;w<6;w++)o(S,u,.2*Math.cos(w*1.047),2.72+.2*Math.sin(w*1.047),1.23,.082,.082,.06);i(S,f,0,2.72,1.24,.114),x(_,1.02+.04,1,2.62,16756581,.51,!0)}let y=t(n,-27.35,1.02,5.67);y.rotation.y=Math.PI,e(y,3417935,0,.74,0,2.42,1.48,.72),e(y,l,0,1.52,0,2.51,.1,.81);for(let v=0;v<18;v++)v!==7&&v!==10&&e(y,16774880,(v-8.5)*.12,.91,.48,.115,.075,.37),v%7!==2&&v%7!==6&&e(y,a,(v-8)*.12,.98,.416,.065,.08,.2);for(let v of[-.87,.87])s(y,u,v,1.79,0,.11,.46,.11),d(y,f,v,2.05,0,1.15);for(let[v,_,S]of[[-29.6,3.72,2.5],[-28.75,5.3,2],[-26,-2.1,3.95],[-22,-2.2,3.58],[-24.5,8.15,2.05],[-25.8,8,2.9]])g(v,1.02,_,S);h([-28.7,3.95,.3],[-24,4.22,.4],.33,9),h([-24,4.22,.4],[-19.31,3.95,.3],.33,9),M(-25.55,1.02,5.05),M(-21.5,1.02,5.3)}function G1({land:n,group:t,box:e,cone:i,beam:s,ball:r,stone:o,crystal:c,crystalLight:a,pine:l,twinkle:f,glow:u,pool:d,lamp:g,gold:x,snow:M,wood:h,dark:m}){for(let[_,S,b,p]of[[21.7,-4.25,8866440,3.1],[25.8,-4.25,3754649,3.83]]){let w=t(n,_,.57,S);i(w,11771086,0,p/2,0,1.2,p,1,8);for(let T=0;T<8;T++){let A=t(w);A.rotation.y=T*Math.PI/4;let E=T%2?"#ffc380":"#9cefff";e(A,m,0,1.32,1.008,.64,1.75,.15),e(A,E,0,1.32,1.092,.465,1.58,.045),r(A,E,0,2.08,1.085,.233,.295,.04),e(A,m,0,1.33,1.12,.039,1.69,.04),e(A,m,0,1.69,1.12,.48,.049,.04),T%2===0&&f(A,E,0,1.72,1.16,1.73,.43)}if(i(w,b,0,p+.67,0,1.57,1.85,.04,8),i(w,M,0,p+1.013,0,1.198,1.54,.024,8),i(w,x,0,p-.194,0,1.48,.066,1.49,8),r(w,x,0,p+1.93,0,.163),_>24)e(w,x,0,p+2.31,0,.107,.94,.11),e(w,x,0,p+2.48,0,.65,.114,.11);else{let T=t(w,0,p+2.27,0);for(let A=0;A<11;A++){let E=.9+A*.44,C=E+.44;s(T,"#fff9bd",[.41*Math.cos(E),.41*Math.sin(E),0],[.41*Math.cos(C),.41*Math.sin(C),0],.054+.109*Math.sin(A*.314))}}u(w,"#ffbd69",0,p+2.16,0,2.9,.54)}for(let[_,S,b,p]of[[27.8,-.43,1.61,"#bc91ff"],[24.5,3.13,1.48,"#50dafa"]]){let w=t(n,_,.57,S);i(w,6842e3,0,.165,0,b,.33,b,20),i(w,p,0,.332,0,b*.93,.024,b*.93,20);for(let T=0;T<18;T++){let A=T*Math.PI/9;o(w,T%3?M:10126798,b*Math.cos(A),.335,b*Math.sin(A),.31,.153,.319)}for(let T=0;T<12;T++){let A=T*2.4;r(w,"#cfffff",Math.sin(A)*.89,.362+T%4*.073,Math.cos(A)*.78,.084+T%3*.038)}if(_<26){for(let T=-1;T<=1;T++)c(t(w,T*.36,.36,0),T?1.03:1.87,.267,1);a(_,.57+.41,S,1,3.6)}else for(let T=0;T<4;T++)u(w,"#ffcaff",Math.cos(T*2),.74+T*.22,.02,1.62,.28);d(_,.57+.04,S,b*1.72,9922559,.48,!0)}let v=t(n,21.36,.57,1.65);for(let _ of[-.83,.83])e(v,h,_,.47,0,.13,.94,.61);e(v,h,0,.96,0,2.16,.14,.85),e(v,15847578,0,1.05,0,1.55,.052,.73);for(let _ of[-.82,.82])i(v,13717081,_,1.41,0,.12,.71,.11);for(let[_,S,b]of[[28,-3.7,2.9],[29.35,-2.46,2.5],[19.7,-3.71,2.7],[26.81,3.42,2.66],[27.89,2.53,1.87]])l(_,.57,S,b);g(24.53,.57,-3.14),g(22.32,.57,2.13)}function V1({land:n,group:t,box:e,cone:i,beam:s,ball:r,stone:o,wood:c,dark:a,hot:l,gold:f,glow:u,twinkle:d,snow:g,lamp:x,pine:M,surface:h}){let v=t(n,0,.54,-21.36);for(let p of[-1,1])for(let w of[-1,1]){let T=1.88*p,A=1.32*w;i(v,12924738,T,1.52,A,.135,3.04,.121);for(let C of[.18,2.82])i(v,f,T,C,A,.18,.15,.18);let E=t(v,T*1.16,2.27,A*1.27);e(E,c,0,.56,0,.035,.69,.035),r(E,"#ff6845",0,0,0,.215,.324,.215);for(let C of[-.26,.26])i(E,f,0,C,0,.167,.075,.167);d(E,"#ffa45a",0,0,0,1.73,.86)}for(let[p,w,T]of[[3,2.78,2.13],[3.96,1.64,1.26]]){let A=(E,C,I)=>Array.from({length:32},(L,P)=>{let z=P*Math.PI/16,N=Math.cos(z),O=Math.sin(z),B=E/Math.max(Math.abs(N),Math.abs(O));return[N*B*w,p+C+I*(N*O*2)**4,O*B*T]});h(v,2181985,[A(0,-.14,0),A(1,-.1,.38),A(1,0,.38),A(.53,.42,.03),A(.02,1.11,0)]),h(v,g,[A(.99,.031,.38),A(.52,.49,.05),A(0,1.18,0)]),h(v,f,[A(1.003,-.105,.38),A(1.003,-.047,.38)])}r(v,f,0,5.26,0,.17,.26,.17);for(let p of[-1,1]){let w=t(n,p*4.21,.54,-21.33);s(w,c,[0,0,0],[.24*p,2.34,0],.27);for(let T=0;T<9;T++){let A=T*2.4,E=1.27*Math.sin(A),C=1.07*Math.cos(A),I=2.46+T%3*.47;s(w,c,[0,1.42,0],[E,I,C],.092),o(w,[16619708,15694252,16759503][T%3],E,I,C,.885,.667,.842),o(w,g,E,I+.391,C,.728,.362,.72),d(w,"#ff96bc",E,I-.51,C,.83,.8)}x(p*2.74,.54,-25.58),M(7.87*p,.54,-22.3,2.96)}let _=t(n,5.39,.54,-26.21);e(_,c,0,.47,0,2.68,.94,.93),e(_,12924738,0,.99,0,2.91,.082,1.09);for(let p=-1;p<=1;p++){i(_,15316068,p*.76,1.159,0,.35,.26,.35,12);for(let w=-1;w<=1;w++)r(_,16772027,p*.76+.159*w,1.31,.094*w,.132,.142,.16);u(_,l,p*.76,1.65,0,.72,.28)}for(let p of[-6.2,-4.8])i(n,c,p,.54+.92,-21.21,.09,1.84,.09),s(n,f,[p-.27,.54+.91,-21.22],[p+.27,.54+.91,-21.22],.093);for(let p=0;p<8;p++){let w=-6.92+.23*p,T=2.28+.73*Math.cos(4*p);i(n,3371863,w,.54+T*.5,-21.98,.063,T,.067);for(let A of[-1,1])o(n,4886906,w+.23*A,.54+T-.41,-21.98,.39,.117,.125).rotation.z=A*.51}let S=t(n,-5.36,.54,-26.34);for(let p of[-.56,.56,0])s(S,a,[p,0,p?.34:-.59],[0,1.29,0],.087);let b=t(S,0,1.36,0);b.rotation.z=-1.04,i(b,3691916,0,0,0,.13,1.55,.297,12);for(let p of[-.68,.53,.78])i(b,f,0,p,0,p<0?.16:.303,.094,p<0?.16:.303,12)}function H1({group:n,land:t,box:e,cone:i,beam:s,ball:r,stone:o,gold:c,hot:a,snow:l,garland:f,twinkle:u,pine:d,lamp:g}){let x=n(t,0,.78,14.83);i(x,7358579,0,-.037,0,1,.126,1,48).scale.set(6.82,1,3.78),i(x,c,0,.035,0,1,.021,1,48).scale.set(6.57,1,3.55),i(x,5849208,0,.05,0,1,.016,1,48).scale.set(6.5,1,3.49);for(let M=0;M<48;M++){let h=M*Math.PI/24;o(x,M%3?a:"#f7aaf8",6.21*Math.sin(h),.068,3.27*Math.cos(h),.066,.021,.066)}for(let M=0;M<12;M++){let h=n(x);h.rotation.y=M*Math.PI/6,e(h,12227012,0,.061,1.27,.046,.006,2.44);for(let m of[-1,1])e(h,12227012,m*.215,.061,1.92,.048,.006,.65).rotation.y=m*.742}for(let M of[-1,1]){let h=M*5.53,m=12.27;for(let y of[-.27,.27])i(t,3813465,h+y,1.99,m,.09,3.7,.09);for(let y=0;y<6;y++)s(t,c,[h-.27,.31+y*.55,m],[h+.27,.86+y*.55,m],.055);for(let y=0;y<8;y++){let v=y*Math.PI/4;o(t,y%2?a:c,h+.43*Math.sin(v),4+.43*Math.cos(v),m,.095,.095,.095)}r(t,a,h,4,m,.224),u(t,"#ffab56",h,4,m,2.51,.88),d(6.58*M,.78,12.07,2.32),g(5.79*M,.78,17.88),f([h,3.67,m],[M*1.63,3.68,11.64],.58,10),i(t,4404822,M*1.63,1.93,11.64,.058,3.59,.058)}f([-1.63,3.68,11.64],[1.63,3.68,11.64],.34,8)}function W1(n){let{terrace:t,pine:e,land:i,stone:s,snow:r,lamp:o}=n,c=[[-24,3,1.02,7.05,7.8],[24,-1,.57,7.4,7.2],[0,-23.5,.54,10,6.6],[0,15.65,.78,9.7,4.53],[-17,-16,1.33,3.45,3.55],[17,-16,1.33,3.45,3.55],[-16,13,.71,3.2,3],[16,13,.45,3.2,3]];for(let[a,l,f,u,d]of c){t(a,f,l,u,d,4.4);for(let g=0;g<16;g++){let x=g*Math.PI/8,M=a+u*.94*Math.cos(x),h=l+d*.94*Math.sin(x),m=1.8+.53*Math.sin(g*9+a);s(i,4800613,M,f-m-.38,h,1.14,m,1.06),s(i,r,M,f-.4,h,.94,.18,.86)}u<4&&(o(a,f,l+1.99),e(a===16?a-1.95:a-.13,f,l-(a===16?1.46:2.09),2.9),e(a+(a===16?-1:Math.sign(a))*1.21,f,l-2.18,1.75))}k1(n),G1(n),V1(n),H1(n)}var{sin:Pa,cos:js,PI:GM}=Math;function X1({rail:n,land:t,snow:e,stone:i,ball:s,cone:r,pine:o,r:c}){n(-15.93,3.7,-1.63,2,-.058),n(-11.96,3.7,-2.14,2,-.16),n(13.34,2.17,-4.36,4,.46),n(9.86,2.17,-5.78,2,-.45),n(-7.83,1.32,-12.17,3,.17),n(4.1,1.14,-12.02,4,-.07),n(13.03,.58,5.62,4,.29),n(-15.71,1.04,6.75,4,.02);for(let[a,l,f]of[[13.73,.57,5.09],[-14.35,1.04,6.1],[10.06,2.18,-6.18],[-11.52,3.72,-2.02],[2.46,1.14,-15.42]])for(let u=0;u<6;u++){let d=u*.18;i(t,9010365,a+d,l+.094,f,.21,.126+c()*.23,.21),s(t,e,a+d,l+.274,f,.211,.143,.22)}for(let a=0;a<54;a++){let l=a*2*GM/54,f=18.68*js(l),u=-2.1+15.61*Pa(l),d=(.49+.61*c())*(u>10||Math.abs(f)>15?.47:1);i(t,6510484,f,-.53,u,1.82,d,1.35),i(t,e,f,-.51+d*.79,u,1.64,.33,1.11);let g=20.08*js(l),x=-2.1+16.67*Pa(l),M=1.3+.57*js(a*2.37);if(i(t,a%3?5324931:4470628,g,-1.08-M,x,1.75,M+.31,1.42).rotation.y=l*.71,a%4!==1){i(t,e,g,-.86+.129*Pa(a),x,1.63,.27+.1*js(a),1.24).rotation.y=l*.71;for(let h=0;h<3;h++){let m=.34+.27*js(a+2*h);r(t,10138862,g+1.15*js(l)-.29*h*Pa(l),-.9-m*.5,x+.95*Pa(l)+.29*h*js(l),.006,m,.075,5)}}}for(let[a,l,f,u]of[[-13.21,.32,8.55,2.12],[-12.06,.34,9.57,3.27],[13.6,.32,8.53,3.22],[10.69,.33,10,2.73],[9.21,.32,9.04,1.73],[-9.55,.32,9.61,1.94],[-12.79,1.03,6.9,1.69],[14.97,.61,4.87,2.15],[-8.6,1.32,-15.52,1.8],[1.88,1.15,-15.75,1.78]])o(a,l,f,u)}function q1({ledge:n,basin:t,fall:e,pine:i,walk:s,rail:r,lamp:o,garland:c,cone:a,ball:l,land:f,snow:u,wood:d,resident:g,world:x}){n(-1.56,1.69,-11.4,1.08,.76,.23,0),t(-1.58,1.803,-11.64,.86,.74,-11.05,[[-2.4,-.64,-12.8,-11.7]]),e(-1.51,-12.46,1.808,.59,.71,-1),i(.94,.55,-17.19,3.06,!0);for(let M of[[-4.75,.55,-16.76,2.3],[-3.95,.55,-17.71,1.57],[3.57,1.14,-17.19,1.7],[8.52,1.14,-14.26,2.86],[9.67,1.14,-13.92,1.74],[9.53,2.18,-10.62,2.5],[12.73,2.18,-11.9,1.98],[15.65,2.18,-10.65,2.16],[-12.16,3.71,-7.41,2.13],[-15.63,3.71,-7.01,1.72],[-10.8,.55,-12.99,2.37],[-11.94,.55,-13.88,1.65]])i(...M);s([[-3.98,.55,-14.66],[-3.53,.55,-15.92],[-2.49,.55,-16.97],[-.87,.55,-17.02],[.48,.55,-16.09],[1.25,.55,-14.63]]),s([[9.32,2.18,-9.19],[9.94,2.18,-10.98],[11.68,2.18,-11.32],[13.86,2.18,-10.94],[15.12,2.18,-9.83]]),r(9.93,2.18,-11.61,4,.15),r(-13.93,3.71,-7.66,2,.05);for(let M of[[9.92,2.18,-11.58],[12.91,2.18,-12.04],[-13.34,3.71,-7.42],[4.12,5.11,-8.24],[-10.66,.55,-14.44]])o(...M);c([9.92,3.41,-11.58],[12.91,3.41,-12.04],.29,9);for(let M of[-3.56,.36])a(f,d,M,2.31,-17.62,.06,3.54,.038,6),l(f,u,M,4.09,-17.62,.11,.079,.11);c([-3.56,4.02,-17.62],[.36,4.02,-17.62],.36,10);for(let[M,h,m]of[[-5.91,3.7,-7.04],[-3.15,3.7,-6.86],[-1.16,4.45,-9.56],[1.43,4.45,-9.61],[3.22,5.1,-8.18]])a(f,d,M,h+.39,m,.056,.84,.05,6),l(f,u,M,h+.83,m,.108,.065,.108);c([-5.91,4.47,-7.04],[-3.15,4.47,-6.86],.35,8),c([-3.15,4.47,-6.86],[-1.16,5.22,-9.56],.54,9),c([-1.16,5.22,-9.56],[1.43,5.22,-9.61],.32,8),c([1.43,5.22,-9.61],[3.22,5.87,-8.18],.39,7),n(-3.77,2.69,-8.68,1.67,1.38,.1,.16),n(3.79,3.26,-9.7,1.53,1.26,.17,-.18),i(3.82,3.28,-10.09,1.69),g(x,-3.98,2.73,-9.13,12100863,2.7,.81)}function Y1({group:n,land:t,gold:e,dark:i,wood:s,snow:r,beam:o,box:c,ball:a,parcel:l,resident:f,world:u}){let d=n(t,-1.41,.55,-17.63);d.rotation.y=.14;for(let g of[-1,1]){let x=.326*g;o(d,e,[-.94,.064,x],[.85,.064,x],.083),o(d,e,[.85,.064,x],[1.08,.286,x],.085),a(d,e,1.08,.286,x,.068);for(let M of[-1,1])c(d,i,M*.49,.175,x,.092,.25,.079);c(d,12920128,-.085,.449,x,1.54,.332,.104),c(d,e,-.085,.623,x,1.55,.049,.118)}c(d,s,-.05,.296,0,1.66,.1,.72),c(d,11870786,-.841,.58,0,.115,.65,.733);for(let[g,x,M,h,m]of[[-.511,0,.346,.535,2193273],[.013,0,.346,.456,15824204],[-.493,0,.883,.307,13114697],[.435,0,.346,.363,7424190]]){l(d,g,M+h/2,x,h),c(d,m,g,M+h/2,x,h,h,h),c(d,e,g,M+h/2,x,.069,h+.015,h+.012),c(d,e,g,M+h/2,x,h+.012,h+.01,.07);for(let y of[-1,1])a(d,e,g+y*.062,M+h+.041,x,.09,.047,.038).rotation.z=y*.43}f(u,-3.08,.56,-17.68,r,2.49,.82,[-.12,-.31,.36]),f(u,-.44,.56,-16.66,16761486,-2.18,.69)}function Z1({snowman:n,resident:t,world:e,snow:i,pool:s,group:r,land:o,crystal:c,crystalLight:a}){n(14.17,2.18,-10.14,3.62),t(e,11.88,2.18,-10.99,i,2.32,.76),s(-1.49,.568,-17.59,2.24,16748602,.62,!0),s(1.05,.57,-17.21,1.69,16750636,.57,!0);for(let[l,f,u]of[[-3.67,.54,-17.12],[2.21,.55,-16.77],[9.01,2.17,-9.99],[-11.23,.54,-14.74],[.26,4.45,-9.54],[-12.93,3.71,-7.07],[5.97,5.1,-8.09]]){for(let d=-1;d<=1;d++){let g=r(o,l+.25*d,f,u+.104*d);g.rotation.z=-d*.36,c(g,d?.52:.87,.196,d===0?1:d<0?0:2)}a(l,f,u,0,1.95)}}var VM=[X1,q1,Y1,Z1,W1,z1,B1];function J1(n){for(let t of VM)t(n)}var oo=class n extends Ge{constructor(t,e={}){super(t),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let i=this,s=e.color!==void 0?new St(e.color):new St(8355711),r=e.textureWidth||512,o=e.textureHeight||512,c=e.clipBias||0,a=e.shader||n.ReflectorShader,l=e.multisample!==void 0?e.multisample:4,f=new zn,u=new k,d=new k,g=new k,x=new me,M=new k(0,0,-1),h=new Ie,m=new k,y=new k,v=new Ie,_=new me,S=new Rn(r,o,{samples:l,type:Vn}),b=new _n({name:a.name!==void 0?a.name:"unspecified",uniforms:Gl.clone(a.uniforms),fragmentShader:a.fragmentShader,vertexShader:a.vertexShader});b.uniforms.tDiffuse.value=S.texture,b.uniforms.color.value=s,b.uniforms.textureMatrix.value=_,this.material=b,this.onBeforeRender=function(p,w,T){let A=this.getReflectionCamera(T);if(d.setFromMatrixPosition(i.matrixWorld),g.setFromMatrixPosition(T.matrixWorld),x.extractRotation(i.matrixWorld),u.set(0,0,1),u.applyMatrix4(x),m.subVectors(d,g),m.dot(u)>0===!0&&this.forceUpdate===!1)return;m.reflect(u).negate(),m.add(d),x.extractRotation(T.matrixWorld),M.set(0,0,-1),M.applyMatrix4(x),M.add(g),y.subVectors(d,M),y.reflect(u).negate(),y.add(d),A.position.copy(m),A.up.set(0,1,0),A.up.applyMatrix4(x),A.up.reflect(u),A.lookAt(y),A.far=T.far,A.updateMatrixWorld(),A.projectionMatrix.copy(T.projectionMatrix),A.projectionMatrix.elements[8]*=-1,A.projectionMatrix.elements[12]*=-1,_.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),_.multiply(A.projectionMatrix),_.multiply(A.matrixWorldInverse),_.multiply(i.matrixWorld),f.setFromNormalAndCoplanarPoint(u,d),f.applyMatrix4(A.matrixWorldInverse),h.set(f.normal.x,f.normal.y,f.normal.z,f.constant);let C=A.projectionMatrix;A.isOrthographicCamera?(v.x=(Math.sign(h.x)+C.elements[8])/C.elements[0],v.y=(Math.sign(h.y)+C.elements[9])/C.elements[5],v.z=-T.far,v.w=1):(v.x=(Math.sign(h.x)+C.elements[8])/C.elements[0],v.y=(Math.sign(h.y)+C.elements[9])/C.elements[5],v.z=-1,v.w=(1+C.elements[10])/C.elements[14]),h.multiplyScalar(2/h.dot(v)),C.elements[2]=h.x,C.elements[6]=h.y,A.isOrthographicCamera?(C.elements[10]=h.z-c,C.elements[14]=h.w-1):(C.elements[10]=h.z+1-c,C.elements[14]=h.w),i.visible=!1;let I=p.getRenderTarget(),L=p.xr.enabled,P=p.shadowMap.autoUpdate;p.xr.enabled=!1,p.shadowMap.autoUpdate=!1,p.setRenderTarget(S),p.state.buffers.depth.setMask(!0),p.autoClear===!1&&p.clear(),p.render(w,A),p.xr.enabled=L,p.shadowMap.autoUpdate=P,p.setRenderTarget(I);let z=T.viewport;z!==void 0&&p.state.viewport(z),i.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return S},this.dispose=()=>{super.dispose(),S.dispose(),i.material.dispose()},this.getReflectionCamera=function(p){let w=this._reflectionCameras.get(p);return w===void 0&&(w=p.clone(),this._reflectionCameras.set(p,w)),w}}};oo.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};function Du(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},c=n[0].morphTargetsRelative,a=new Pe;a.morphTargetsRelative=c;let l=0;for(let f=0;f<n.length;++f){let u=n[f],d=0,g=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let x in u.attributes){if(!i.has(x))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+x+'" attribute exists among all geometries, or in none of them.'),null;r[x]===void 0&&(r[x]=[]),r[x].push(u.attributes[x]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(c!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let x in u.morphAttributes){if(!s.has(x))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[x].length!==n[0].morphAttributes[x].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have the same number of morph targets for the "'+x+'" morph attribute.'),null;o[x]===void 0&&(o[x]=[]),o[x].push(u.morphAttributes[x]),g++}if(g!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of morph attributes."),null;if(t){let x;if(e)x=u.index.count;else if(u.attributes.position!==void 0)x=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;a.addGroup(l,x,f),l+=x}}if(e){let f=0,u=[];for(let d=0;d<n.length;++d){let g=n[d].index;for(let x=0;x<g.count;++x)u.push(g.getX(x)+f);f+=n[d].attributes.position.count}a.setIndex(u)}for(let f in r){let u=j1(r[f]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;a.setAttribute(f,u)}for(let f in o){let u=o[f][0].length;if(u!==0){a.morphAttributes=a.morphAttributes||{},a.morphAttributes[f]=[];for(let d=0;d<u;++d){let g=[];for(let M=0;M<o[f].length;++M)g.push(o[f][M][d]);let x=j1(g);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;a.morphAttributes[f].push(x)}}}return a}function j1(n){let t,e,i,s=-1,r=0;for(let l=0;l<n.length;++l){let f=n[l];if(t===void 0&&(t=f.array.constructor),t!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=f.itemSize),e!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=f.normalized),i!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=f.isInterleavedBufferAttribute?Nn:f.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=f.count*e}let o=new t(r),c=new Je(o,e,i),a=0;for(let l=0;l<n.length;++l){let f=n[l];if(f.isInterleavedBufferAttribute){let u=a/e;for(let d=0,g=f.count;d<g;d++)for(let x=0;x<e;x++){let M=f.getComponent(d,x);c.setComponent(d+u,x,M)}}else o.set(f.array,a);a+=f.count*e}return s!==void 0&&(c.gpuType=s),c}var HM=new Float64Array(1),JT=new Int32Array(HM.buffer);var Oe=n=>document.getElementById(n),Ut=Math.PI,{sin:et,cos:Et}=Math,tr=245,zt=()=>(tr=tr*16807%2147483647)/2147483647,qe=Oe("scene").getContext("webgl2",{alpha:!0,antialias:!0})?new Yl({canvas:Oe("scene"),alpha:!0,antialias:!0}):O4(),Se=new Pr,Fn=new xn(35,1,1,130);qe.isWebGLRenderer&&(qe.toneMapping=ha,qe.toneMappingExposure=1.02);Se.fog=new Bo(9008831,23,60);function te(n,t=0,e=0,i=0){let s=new Gi;return n.add(s),s.position.set(t,e,i),s}var po=F1(Se,Fn);function wf(n,t,e,i,s){po.add({type:"gift",node:n,local:new k(t,e,i),radius:s*.78})}var Lt=te(Se),WM={},re=14605567,ne=7880262,be=4269894,XM=7920383,Be="#ffcf68",Ui="#fff8c0";function ri(n,t,e,i,s,r){let o=new Ge(t,typeof e=="object"?e:WM[e]??=typeof e=="string"?new an({color:e,fog:!1,toneMapped:!1}):new zs({color:e,flatShading:!0}));return n.add(o),o.position.set(i,s,r),o}var qM=new fs,rg=new qo,YM=new Hr(1,1);function qu(n,t,e,i,s,r,o,c,a){let l=ri(n,t,e,i,s,r);return l.scale.set(o,c,a),l}var Mt=(n,t,e,i,s,r,o,c)=>qu(n,qM,t,e,i,s,r,o,c),Zt=(n,t,e,i,s,r,o=r,c=r)=>qu(n,r<.09?rg:YM,t,e,i,s,r,o,c),he=(n,t,e,i,s,r,o,c)=>qu(n,rg,t,e,i,s,r,o,c);function ge(n,t,e,i,s,r,o,c=0,a=8){return ri(n,new Wo(c,r,o,a),t,e,i,s)}function sn(n,t,e,i,s){let r=new k(...e),o=new k(...i),c=Mt(n,t,...r.clone().lerp(o,.5).toArray(),s,r.distanceTo(o),s);return c.quaternion.setFromUnitVectors(new k(0,1,0),o.sub(r).normalize()),c}function ZM(){let n=document.createElement("canvas");n.width=n.height=128;let t=n.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);return[1,.55,.24,.1,.035,0].forEach((i,s)=>e.addColorStop(s/5,"rgba(255,255,255,"+i+")")),t.fillStyle=e,t.fillRect(0,0,128,128),new Qn(n)}var Af=ZM();function Le(n,t,e,i,s,r,o=.6){let c=new ko(new Fr({map:Af,toneMapped:!1,color:t,opacity:o,depthWrite:!1,blending:ms,fog:!1}));return n.add(c),c.position.set(e,i,s),c.scale.setScalar(r),c}var Ou=[];function JM(){let n=document.createElement("canvas");n.width=n.height=128;let t=n.getContext("2d");t.drawImage(Af.image,0,0),t.fillStyle="#fffad9",t.beginPath(),t.moveTo(64,16);for(let[e,i]of[[66,60],[96,64],[66,68],[64,112],[62,68],[32,64],[62,60]])t.lineTo(e,i);return t.closePath(),t.fill(),new Qn(n)}var Yu=JM();function As(n,t,e,i,s,r,o=.6){let c=Le(n,t,e,i,s,r,o),a=Ou.length;return Ou.push({m:c,size:r,opacity:o,phase:a*2.39996,speed:1.33+.39*et(a*1.47)}),c}function jM(n){let t=.98+.13*un.night-.13*un.dawn;for(let{m:e,size:i,opacity:s,phase:r,speed:o}of Ou){let c=.5+.5*et(n*o+r),a=c**16,l=un.lights*(.5+.5*Et(4*n-r*.14))**4;e.material.opacity=Math.min(1,s*(t*(.39+.54*c+.38*a)+.6*l)),e.scale.setScalar(i*(.81+.21*c+.35*a+.41*l)),e.material.map=a>.4?Yu:Af,e.userData.flash=a}}function Tf(n,t,e,i,s){let r=new aa(16746300,s,5);return n.add(r),r.position.set(t,e,i),r}Se.add(new sa(15720447,12359151,1.04));for(let[n,t,e,i,s]of[[16767677,6,9,4,1.04],[9673983,-5,5,-6,2.34]]){let r=new la(n,s);Se.add(r),r.position.set(t,e,i),qe.shadowMap&&t>0&&(qe.shadowMap.enabled=!0,qe.shadowMap.type=ks,qe.shadowMap.autoUpdate=!1,qe.shadowMap.needsUpdate=!0,r.position.multiplyScalar(3.4),r.castShadow=!0,r.shadow.mapSize.set(2048,2048),Object.assign(r.shadow.camera,{left:-35,right:35,top:35,bottom:-35,near:1,far:82}),r.shadow.camera.updateProjectionMatrix(),r.shadow.bias=-4e-4,r.shadow.normalBias=.026,r.shadow.radius=3)}function Ln(n,t,e){let i=[],s=e[0].length;for(let o=1;o<e.length;o++)for(let c=0;c<s;c++){let a=(c+1)%s,l=e[o-1],f=e[o];i.push(...l[c],...f[c],...l[a],...l[a],...f[c],...f[a])}let r=new Pe;return r.setAttribute("position",new Kt(i,3)),r.setAttribute("uv",new Kt(new Float32Array(i.length/3*2),2)),r.computeVertexNormals(),ri(n,r,t,0,0,0)}function La(n,t,e,i){n.updateMatrixWorld(!0);let s=new k,r=new me;n.traverse(o=>{if(!o.isMesh)return;o.geometry=o.geometry.clone();let c=o.geometry.attributes.position;r.copy(o.matrixWorld).invert();for(let a=0;a<c.count;a++){s.fromBufferAttribute(c,a).applyMatrix4(o.matrixWorld);let l=i*(s[t]-e);l>0&&(s[t]=e+i*.065*Math.tanh(l),s.applyMatrix4(r),c.setXYZ(a,s.x,s.y,s.z))}o.geometry.computeVertexNormals()})}function Zn(n,t,e,i,s){let r=te(Lt,n,t,e);ge(r,3418204,0,-5.3,0,i*.62,10,i,12).scale.z=s/i,ge(r,re,0,-.19,0,i,.4,i*.98,12).scale.z=s/i;let o=26,c=Array.from({length:o},(l,f)=>[2*Ut*(f+zt()*.38)/o,1+zt()*.135,zt()]);function a(l,f,u,d=0){return c.map(([g,x,M])=>[i*x*l*Et(g+d),f+u*(M-.5),s*x*l*et(g+d)])}Ln(r,re,[a(1,-.34,.39),a(1.012,-.13,.19),a(.96,.038,.11),a(.8,.02,.025)]),Ln(r,5324931,[a(.72,-5,1),a(.92,-2.2,1.45,.09),a(1,-.62,.55),a(.99,-.21,.31)]);for(let l=0;l<o;l++){let[f,u,d]=c[l],g=i*Et(f)*u*.92,x=s*et(f)*u*.92,M=1.05+d*2.1,h=Math.min(1.6,i*(.11+zt()*.16)),m=Math.min(1.4,s*(.14+zt()*.12));if(he(r,[5325179,4274538,6444169,3287128][l%4],g,-M-.05,x,h,M,m).rotation.set(zt()*.36-.18,f,zt()*.32-.16),d>.58&&(he(r,re,g,-.22,x,h*1.03,.23+zt()*.14,m*1.1).rotation.y=f),t>1&&d>.5)for(let v=0;v<3;v++){let _=.16+zt()*.51;ge(r,11512058,1.07*g+.09*v,-.21-_/2,x*1.08,.002,_,.04+zt()*.06,5)}}n===-5.02&&(La(r,"x",-1.61,1),La(r,"x",-8.01,-1)),n===-12&&La(r,"x",-9.16,1),n===.13&&La(r,"z",-3.51,1),n===.25&&La(r,"z",-4.97,1)}Zn(-5.02,3.7,-4.6,3.57,3.12);Zn(4.5,5.1,-6.2,3.35,2.8);Zn(.25,4.45,-7.8,2.6,2.7);Zn(.13,2.12,-4.91,2.2,1.46);Zn(-6.7,.25,1,4.9,3.5);Zn(7,.28,-1.4,5.5,3.2);Zn(-3.82,.12,6,4.62,3.4);Zn(8,.14,6.6,3.4,3);Zn(-11,1,5,3.8,3);Zn(0,.18,11.6,12,2.4);Zn(12,.15,0,4,10);Zn(-12,.15,-1,4,9);Zn(0,-.22,-12,15,5.5);for(let n=0;n<96;n++)zt();var og,Zu=[],Ju=[];function gi(n,t,e,i,s=!1){Zu.push([n,t,e,i]);let r=te(Lt,n,t,e);r.scale.setScalar(i),ge(r,ne,0,.16,0,.046,.32,.03);let o=s?6:i>3.5?5:4,c=s?.32:.22+.069*zt();for(let a=0;a<o;a++){let h=function(y,v,_,S=1){return M.map(([b,p,w])=>[u*p*y*Et(b),f+v+w*_,u*p*y*et(b)*S])},l=a/(o-1),f=.14+l*.58,u=c*(1-l*.63),d=.34-.04*l,g=(i>3?7:5)*2,x=a*1.73+zt(),M=Array.from({length:g},(y,v)=>[x+v*2*Ut/g,(v%2?.72:1)*(.82+.27*zt()),(v%2?.019:-.022)+.04*zt()]);Ln(r,s?1459017:2499922,[h(0,.046,0),h(1,0,1),h(.55,d*.36,.53),h(0,d,0)]);let m=s?.064:.046;Ln(r,s?11779052:re,[h(.77,m-.022,.68),h(1.018,m-.006,.86),h(.97,m+.022,.8),h(.79,m+.068,.54),h(.44,d*.54,.34),h(0,d+.022,0)])}if(s){og=Ed(r,Le,Yu);for(let l=0;l<110;l++){let f=l/110,u=f*Ut*9,d=.301-f*.214,g=d*Et(u),x=.165+f*.74,M=d*et(u);if(Zt(r,l%3?Ui:"#ff6850",g,x,M,l%3?.01:.019),l%5===2){let h=he(r,[16720184,16756539,3258088][l%3],g,x-.03,M,.022,.025,.022);Zt(r,Ui,g+.007,x-.022,M+.018,.005)}l%4==0&&As(r,"#ff8634",g,x,M,.17)}let a=new Dn;for(let l=0;l<10;l++){let f=l*Ut/5,u=l%2?.037:.09;a[l?"lineTo":"moveTo"](et(f)*u,Et(f)*u)}ri(r,new di(a,{depth:.02,bevelEnabled:!1}),Ui,0,1.09,0),As(r,"#ff8b21",0,1.09,.05,.55,.91),Le(r,"#ffb33c",0,1.09,0,.9,.24),Tf(Lt,n,t+1,e+.9,5)}}for(let n of[[-5.31,3.7,-5.04,5.12,!0],[-8,3.7,-5,3.8],[-6.97,3.7,-6.1,2.2],[-2,3.7,-6,3.8],[2.3,5.1,-7,2.6],[6.73,5.1,-6.88,3.28],[7.1,.3,-2,3],[9,.3,0,4],[-8.6,.3,1.4,6.2],[-9.24,1,4.6,4.96],[9,.2,6,5],[6.5,.2,7,2.7],[-8.2,.2,7.1,3.1],[-10,.3,-1,6],[3,.3,-2,2.4]])gi(...n);for(let n=0;n<48;n++){let t=zt()*24-12,e=-9-zt()*3.5,i=1.5+zt()*2.45,s=Math.min(1,12.2/Math.hypot(t,e+1.9)),r=t*s,o=-1.9+(e+1.9)*s,c=Math.hypot(r+3.98,o+9.13)<1.57||Math.hypot(r-3.82,o+10.09)<1.25;gi(r,.04,o,i),c&&Lt.children.at(-1).removeFromParent()}function ns(n,t,e,i){let s;for(let r=0;r<=i;r++){let o=r/i,c=n.map((u,d)=>u*(1-o)+t[d]*o-(d===1?e*4*o*(1-o):0));s&&sn(Lt,be,s,c,.021);let[a,l,f]=c;ge(Lt,ne,a,l-.044,f,.035,.086,.044,5),he(Lt,Ui,a,l-.119,f,.066,.093,.066),As(Lt,"#ff8f23",a,l-.117,f+.04,.88,.81),s=c}}ns([-8.6,4.74,1.43],[-9.24,4.72,4.64],.86,9);ns([-8,6.2,-5],[-5.35,6.41,-4.75],.36,10);ns([7.11,2.25,-1.88],[9,3.54,5.99],.82,15);ns([-6,3.51,-1.45],[-4.39,3.48,-1.26],.48,6);var ao,ju=[];function ag(n,t,e,i,s=!1){let r=te(n,0,0,-e);r.rotation.y=Ut,Mt(r,be,0,t,0,i*1.93,.096,.07);for(let o of[-1,1]){let c=i+.23;sn(r,ne,[0,t+1.14,.272],[o*c,t-.15,.272],.105);for(let l=1;l<=7;l++){let f=l/7,u=o*c*f,d=t+1.14-1.29*f;he(r,re,u,d+.15,.28,.173,.104,.129),Zt(r,l%3?Be:"#ff6451",u,d-.082,.31,.047)}if(s&&o<0)continue;let a=te(r,o*i*.49,t*.51,.04);Mt(a,be,0,0,0,.72,.87,.086),Mt(a,"#ffc377",0,0,.052,.582,.733,.04),Mt(a,ne,0,0,.091,.054,.756,.055),Mt(a,ne,0,.054,.091,.61,.055,.055),Mt(a,re,0,-.427,.094,.822,.085,.208),Le(a,"#ff8832",0,0,.163,1.96,.63)}Zt(r,be,0,t+.428,.039,.293,.293,.06),Zt(r,"#ffe3a4",0,t+.428,.077,.23,.23,.042);for(let o of[0,Ut/2])Mt(r,ne,0,t+.428,.126,.466,.045,.035).rotation.z=o;Le(r,"#ff9523",0,t+.428,.156,1.4,.76)}function Bu(n,t,e,i,s,r,o,c,a,l,f){function u(x,M,h){let m=new Dn(M.map(([y,v])=>new _t(y,v)));ri(n,new di(m,{depth:h,bevelEnabled:!1}),x,0,t,-h/2)}let d=c-l;u(e,[[-s,0],[s,0],[s,d-s*a+.035],[0,d+.03],[-s,d-s*a+.035]],r);function g(x,M,h,m,y){let v=h-M*a;u(x,[[-M,v],[0,h],[M,v],[M,v+m],[0,h+m],[-M,v+m]],y)}g(i,o,d,l,f);for(let x of[-1,1])for(let M of[-1,1])for(let h=0;h<4;h++){let m=o-.076-h*.123,y=.105+.143*(.5+.5*Et(h*4.9+M+x)),v=t+d-m*a;ge(n,10672890,M*m,v-y*.5+.032,x*(f/2-.022),.003,y,.046,5)}g(re,o+.039,c-.014,l+.024,f+.076)}function Ku(n,t,e,i,s=!1){Ju.push([n,t,e,i,1]);let r=te(Lt,n,t,e);if(r.rotation.y=i,s||n===-3.45){let f=te(r,-1.46,0,s?.47:-.26);f.rotation.y=s?.12:-.14,Mt(f,ne,0,.62,0,1.51,1.24,1.48);for(let u of[-1,1])Mt(f,be,u*.69,.63,.75,.117,1.24,.11);Bu(f,1.24,ne,be,.755,1.48,1,.63,.59,.158,1.97),Mt(f,be,0,.69,.755,.75,.83,.07),Mt(f,Be,0,.69,.8,.58,.67,.061),Mt(f,ne,0,.69,.84,.049,.7,.061),Mt(f,ne,0,.69,.84,.59,.047,.06),Le(f,"#ff8326",0,.7,.94,1.62,.89)}let o=s?2.45:n<-5?1.35:n>5?1.84:1.6;ag(r,o,1.024,1.27);let c=s?7946041:n>5?6435929:6566464;Mt(r,c,0,o-.03,1.052,2.6,.126,.145),Mt(r,c,0,o+.49,1.054,.133,1.04,.14);for(let f of[-1,1]){sn(r,c,[0,o+1.14,1.28],[f*1.56,o-.229,1.28],.15),sn(r,c,[f*.32,o,1.07],[f*.86,o+.39,1.07],.083);for(let u=0;u<10;u++){let d=u*.274-1.24;he(r,re,f*1.489,o-.056,d,.128,.06+zt()*.095,.235),u%2===0&&ge(r,12042751,f*1.506,o-.305,d,.003,.18+zt()*.31,.046,5)}for(let u=0;u<4;u++)Mt(r,c,f*1.24,.22+u*.37,1.035,.22,.16,.15)}for(let f=0;f<3;f++)Mt(r,f===2?re:ne,0,.03+f*.061,1.61-f*.15,1.27-f*.14,.08,.29);for(let f=0;f<16;f++){let u=f*Ut/8;he(r,f%4===0?13963319:1470546,.154*Et(u),1.32+.154*et(u),1.245,.069,.073,.048)}for(let f of[-1,1])he(r,16064819,f*.064,1.19,1.32,.081,.057,.038);for(let f=0;f<5;f++)Mt(r,f===4?be:c,-.91,o+1.05+f*.168,-.49,.51+(f===4?.086:0),.135,.54);let a=Math.ceil(o/.17);for(let f=0;f<a;f++)Mt(r,f%2?ne:8799308,0,(f+.5)*o/a,0,2.52,o/a,2);Bu(r,o,ne,be,1.26,2,1.56,1.32,.895,.19,2.65);for(let f of[-1,1]){for(let u of[-1,1])Mt(r,be,f*1.2,o/2,u,o*.067,o,.14);for(let u=0;u<10;u++){let d=u/10;Zt(r,re,f*1.53*d,o+1.313-1.359*d,1.294,.176,.123+.054*Et(u*3.8),.15),Zt(r,re,f*1.47,o-.055+.022*et(u*6),u*.276-1.25,.19,.136+.046*Et(u*1.6),.241)}for(let u=0;u<8;u++)Zt(r,u%2?Be:Ui,f*1.51,o-.28,-1.3+u*.36,.046)}function l(f,u,d,g,x=.46,M=.63){let h=te(r,f,u,d);h.rotation.y=g,Mt(h,be,0,0,0,x+.14,M+.14,.1),Mt(h,"#ffcb84",0,0,.06,x,M,.03),Mt(h,ne,0,0,.09,x,.048,.04),Mt(h,ne,0,0,.09,.04,M,.04),Mt(h,re,0,-M/2-.06,.1,x+.17,.07,.14),Le(h,"#ff983d",0,0,.16,1.94,.57)}for(let f of[-1,1]){l(f*.8,.86,1.02,0);for(let u of[-.46,.46])l(f*1.27,.87,u,f*Ut/2)}Mt(r,be,0,.6,1.05,.68,1.24,.1),l(0,.55,1.13,0,.43,1.01),l(0,o+.41,1.02,0,.35,.45),Mt(r,re,0,.07,1.35,1,.14,.5);for(let f=-10;f<=10;f++){let u=f*.148,d=o+1.05-Math.abs(u)*.89;Zt(r,f%3?Ui:"#ff5446",u,d,1.37,.042),f%3===0&&As(r,"#ff862c",u,d,1.39,.54)}Tf(r,0,.73,1.95,6),Mt(r,6044241,-.91,o+.9,-.49,.48,1.86,.5),Mt(r,re,-.91,o+1.83,-.49,.62,.15,.63);for(let f=0;f<7;f++)ju.push([Le(r,"#e1ccff",-.91,o+2,-.49,.8,.3),o,f]);if(s){let f=te(Se,n,t,e);f.rotation.y=i;let u=.58,d=2.99,g=2.04;Mt(r,ne,u,d,1.25,.34,.37,.65),sn(r,be,[u,d,1.4],[u,d,g],.152),ge(r,ne,u,d,1.8,.178,.23,.178,10).rotation.x=Ut/2,ao=te(f,u,d,g),ao.scale.setScalar(.91);for(let x=0;x<4;x++){let M=te(ao);M.rotation.z=x*Ut/2,Mt(M,be,0,.98,0,.11,2,.11),Mt(M,ne,.2,1.28,0,.46,1.4,.08);for(let h=0;h<4;h++)Mt(M,16767655,.2,.79+h*.33,.07,.35,.28,.035)}ge(ao,be,0,0,.068,.237,.18,.237,12).rotation.x=Ut/2,Zt(ao,Be,0,0,.16,.146)}}Ku(-3.45,3.7,-3.85,.21);Ku(4.96,5.1,-6.5,-.35,!0);Ku(5.5,.3,-.85,-.32);gi(-6.4,.26,-.85,3.3);function $u(n,t,e,i,s,r=1.16){let o=te(Lt,n,t,e);o.rotation.y=s;for(let c=0;c<=20;c++){let a=c/20,l=i*(a-.5),f=.46*et(a*Ut);Mt(o,ne,l,f,0,i/20,.16,r).rotation.z=.33*Et(a*Ut);for(let u of[-1,1]){let d=u*(r/2-.03);c%4===0&&(Mt(o,be,l,f+.27,d,.13,.86,.13),Mt(o,re,l,f+.71,d,.16,.07,.16)),Mt(o,ne,l,f+.54,d,i/19,.1,.11).rotation.z=.33*Et(a*Ut),c%2==0&&Zt(o,Be,l,f+.43,d,.04)}}}$u(-.1,.32,1.25,4.65,0);$u(-8.76,3.72,-2.63,3.71,.1);for(let n=0;n<16;n++){let t=2.7+n*.25;Mt(Lt,ne,t,5.51,-4.6,.26,.09,.1),n%3===0&&Mt(Lt,be,t,5.4,-4.6,.1,.78,.1)}for(let n=0;n<12;n++){let t=-5.81+n%4*.506,e=-2.76+Math.floor(n/4)*.401,i=.262+zt()*.155,s=te(Lt,t,3.742,e);wf(s,0,i/2,0,i),s.rotation.y=.35*zt();for(let r of[-1,1])he(s,Be,r*.085,i+.037,0,.106,.053,.045);Mt(s,[13776953,2458032,10428486][n%3],0,i/2,0,i,i,i),Mt(s,Be,0,i/2,0,.06,i+.02,i+.02),Mt(s,Be,0,i/2,0,i+.02,i+.02,.06)}var Mf=new _n({uniforms:{time:{value:0}},vertexShader:"varying vec3 v; void main(){v=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(v,1.);}",fragmentShader:`varying vec3 v;uniform float time;
void main(){vec2 p=v.xz;float w=sin(p.y*31.+time*2.+sin(p.x*6.+time)+sin(p.y*9.+p.x*4.))+sin(p.y*51.-time+p.x);
float b=exp(-abs(p.x-1.-w*.3)*.93);float c=exp(-abs(p.x-4.-w*.46)*1.3);
vec3 col=vec3(.045,.09,.36)+vec3(.04,.28,.48)*(.8+w*.22+b)+vec3(.27,.42,.56)*b+vec3(.74,.2,.23)*c+smoothstep(1.65,2.,w)*vec3(.45,.55,.65);gl_FragColor=vec4(col,1.);}`}),Na=[],cg=new Map,Ef=[new _t(2.12,4.03),new _t(3.29,6.17),new _t(1.29,3.06)],KM={uniforms:{...oo.ReflectorShader.uniforms,swimmers:{value:Ef},time:{value:0}},vertexShader:`uniform mat4 textureMatrix;
  varying vec4 reflection; varying vec2 lake;
  void main(){
   reflection=textureMatrix*vec4(position,1.);
   lake=(modelMatrix*vec4(position,1.)).xz;
   gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  }`,fragmentShader:`uniform vec2 swimmers[3];uniform sampler2D tDiffuse;uniform float time;
  varying vec4 reflection; varying vec2 lake;
  float ripple(vec2 center){
    float d=length(lake-center);
    return sin(21.*d-4.*time)*exp(-1.6*d);
  }
  void main(){
   vec2 uv=reflection.xy/reflection.w;
   float rings=ripple(swimmers[0])+ripple(swimmers[1])+.55*ripple(swimmers[2])+ripple(vec2(0.,2.1));
   float a=sin(lake.y*42.+1.8*time+sin(lake.x*7.+time))+sin(lake.y*73.-time+lake.x*4.);
   float b=sin(lake.x*2.5+time+.3*sin(lake.y*4.));
   vec2 offset=vec2(.002*b+.001*a,.005*a+.021*rings);
   vec3 mirror=texture2D(tDiffuse,uv+offset).rgb;
   float shine=exp(-abs(lake.x-.85+.23*a)*1.06);
   vec3 base=vec3(.016,.047,.19)+vec3(.02,.14,.26)*(.46+.55*b+.14*a+shine);
   gl_FragColor=vec4(base+.52*mirror+vec3(.32,.72,1.)*(.46*max(0.,rings)+.3*smoothstep(1.77,2.,a)),1.);
   #include <colorspace_fragment>
  }`};function lg(n,t,e,i,s=!1){let r=s?512:256,o;if(qe.isWebGLRenderer){o=new oo(n,{textureWidth:r,textureHeight:r,multisample:0,clipBias:.001,shader:KM}),qe.extensions.has("EXT_color_buffer_float")||(o.getRenderTarget().texture.type=vn),o.material.uniforms.time=Mf.uniforms.time,o.material.uniforms.swimmers.value=Ef;let c=o.onBeforeRender,a=new me,l=new me,f=-1/0;o.onBeforeRender=function(u,d,g){if(g===Fn&&(l.multiplyMatrices(g.projectionMatrix,g.matrixWorldInverse),!!Ld(s,!a.equals(l),Qs-f))){if(f=Qs,a.copy(l),s)for(let x of Na)x.visible=!1;try{c.call(this,u,s?d:cg.get(this),g)}finally{if(s)for(let x of Na)x.visible=!0}}}}else o=new Ge(n,Mf);o.rotation.x=-Ut/2,o.position.set(t,e,i),o.userData.poolId=Na.length+1,Na.push(o),Se.add(o)}lg(new ti(16,14),0,-.04,3.1,!0);var zu=[];for(let[n,t]of[[2.12,4.03],[3.29,6.17],[1.29,3.06],[.1,2.14]])for(let e=0;e<2;e++){let i=ri(Se,new ea(.981,1,40),e?"#90d4ff":"#d4eeff",n,-.021,t);i.rotation.x=-Ut/2,zu.push([i,e,Ef[Math.floor(zu.length/2)]])}var fg=[],hg=[],$s=te(Lt);$s.userData.flow=!0;function Es(n,t,e,i,s,r,o){let c=Array.from({length:28},(d,g)=>{let x=g*Ut/14,M=1+.042*et(5*x)+.019*et(9*x);return[i*Et(x)*M,Math.min(s*et(x)*M,r-e)]}),a=(d,g,x=0)=>c.map(([M,h])=>[M*d,g,h*d-x]),l=te($s,n,t,e);l.userData.flow=!0,Ln(l,4431331,[a(.99,-.043),a(1,0)]);let f=new Dn(c.map(([d,g])=>new _t(d,-g)));lg(new na(f),n,t,e);let u=te(Lt,n,t,e);Ln(u,4341107,[a(.78,-.89,.19),a(1.015,-.17,.045),a(1,-.045,.01),a(0,-.043)]);for(let d=0;d<c.length;d++){let[g,x]=c[d],M=n+g,h=e+x;if(o.some(([_,S,b,p])=>M>_&&M<S&&h>b&&h<p))continue;let m=.155+.098*(1+et(d*33+n)),y=m*(.72+.5*Et(d*7)),v=he(Lt,[4736630,5462164,6313354][d%3],M,t-.13,h,m,y+.15,m*.88);v.rotation.y=d,d%3!==1&&(he(Lt,re,M,t+y-.056,h,m*.93,.083,m*.8).rotation.y=d)}for(let d=0;d<9;d++){let g=d*2.4+n;he($s,d%3?"#61bcf8":"#a2edff",n+.61*i*Et(g),t+.005,e+.5*s*et(g),.052+.069*Et(g)**2,.003,.012)}}Es(.04,4.61,-5.56,1.66,1.46,-4.67,[[-1.42,1.54,-5.58,-4]]);Es(-.61,3.37,-3.89,.83,.74,-3.35,[[-1.52,-.12,-4,-2.6],[-1.32,.35,-5,-3.8]]);Es(.76,2.26,-3.57,.71,1.14,-2.74,[[.05,1.18,-3.53,-1.7],[.21,1.55,-5.5,-3.75]]);Es(-.12,.39,-1.35,1.54,2.05,.67,[[-1.61,1.2,-4,-1.95],[-1.21,1.12,-.41,1]]);Es(-.075,.38,.75,.92,1.28,1.672,[[-1.5,1.5,-2,2.4]]);Es(-8.51,3.82,-3.68,.58,1.04,-2.73,[[-9.4,-7.7,-3.6,-2]]);Es(-8.48,.45,-1.95,.67,.85,-1.16,[[-9.26,-7.71,-3,-2]]);function nr(n,t,e,i,s,r=1){let o=[5025791,8448255,6540031,4624127];hg.push([n,i,t+r*.32,s,r]);let c=e-i,a=Math.min(.29,c*.36),l=[];for(let f=0;f<=23;f++){let u=f/23,d=n+(u-.5)*s,g=t+.012*et(13*u)+.009*Et(7*u),x=.036*et(u*Ut),M=(u-.5)*.1,h=[[d,e-.015,g-.49],[d,e,g-.27],[d,e-.015,g-.138],[d,e-.3*a,g-.04],[d,e-a,g+.057],[d+x,e-c*.58,g+.124],[d+M,i+.042,g+.208],[d+M,i,g+.375]];if(r<0)for(let m of h)m[2]=2*t-m[2];l.push(h)}for(let f=0;f<23;f++){let u=l[f],d=l[f+1],g=[];for(let _=1;_<u.length;_++)g.push(...u[_-1],...u[_],...d[_-1],...d[_-1],...u[_],...d[_]);let x=new Pe;x.setAttribute("position",new Kt(g,3)),x.computeVertexNormals();let M=o[Math.floor(f/2)%4];ri($s,x,M,0,0,0).material.side=cn;let h=u.map((_,S)=>new k(..._).lerp(new k(...d[S]),.5)),m=Mt(Se,f%3?"#8adfff":"#d9fbff",0,0,0,s*.018,1,.008);fg.push({glint:m,points:h,phase:zt(),length:.12+zt()*.16,speed:1.13/(.55+c*.44)});let y=h[6],v=Math.min(1,s);he($s,f%2?XM:11729663,y.x,i+.027,y.z+r*.064,(.054+zt()*.078)*v,.029+zt()*.059*v,.095+zt()*.084),f%6===0&&(Le($s,"#71ffff",y.x,e,t+.09,.85,.22),Le($s,"#56ecff",y.x,i+.13,y.z+r*.18,.99,.32)),zt(),zt()}}nr(-.51,-4.46,4.615,3.37,1.11);nr(.91,-4.53,4.615,2.26,.48);nr(-.79,-3.13,3.375,.39,.75);nr(.62,-2.51,2.265,.39,.48);nr(-.07,1.89,.385,-.04,1.17);nr(-8.52,-2.51,3.825,.45,.66);for(let n=0;n<63;n++){let t=zt()*26-13,e=9.5+zt()*2.36;n<25&&(e=1+zt()*5,t=n%2?7+zt()*3:-7-zt()*3),n>=25&&(Math.abs(t)<3.1&&(t+=t<0?-3.2:3.2),Math.abs(t)<8&&(e=Math.min(e,9.68)));let i=.61+zt()**2*1.43,s=.58+zt()*.87;he(Lt,[3945835,6248348,3683688][n%3],t,.065,e,s,i,1.08).rotation.y=zt(),he(Lt,re,t,i*.87,e,s*.88,i*.23,.94)}for(let[n,t]of[[-5.39,6.08],[5.72,6.87],[-4.2,2.6],[3.85,1],[6.75,1],[-6.85,3.1]]){if(n===-4.2)continue;let e=te(Lt,n,.24,t);Mt(e,be,0,.56,0,.071,1.18,.071),Mt(e,be,.14,1.1,0,.43,.058,.06),Mt(e,"#ffe69e",.28,.86,0,.16,.264,.16);for(let i of[-1,1])for(let s of[-1,1])Mt(e,ne,.28+i*.08,.86,s*.08,.021,.27,.021);ge(e,ne,.28,1.046,0,.207,.13,.04,4),Mt(e,be,.28,.71,0,.21,.04,.21),Le(e,"#ff8227",.28,.87,.16,1.68,1)}for(let n=0;n<125;n++){let t=zt()*18-9,e=8.21+zt()*1.39;t>0&&t<5&&(e+=1.43),n%2&&(t=(n%4===1?1:-1)*(3.77+zt()*4),e=.8+zt()*.56),e>8&&Math.abs(t+.91)<1.55&&(t-=3.2);let i=.058+zt()*.23;if(he(Lt,n%5?10590175:9337315,t,.27,e,i,.77*i,i),n%5===0)for(let s=-1;s<=1;s++)sn(Lt,6771348,[t,.29,e],[t+.16*s,.5+zt()*.22,e+zt()*.14],.026)}var ug=[],dg={value:0},Qu=[],mo=[],K1=[8603388,2870008,15034111].map((n,t)=>{let e=new an({color:n,vertexColors:!0,transparent:!!qe.isWebGLRenderer,depthWrite:!0,toneMapped:!1});return e.userData.jewel=!0,e.customProgramCacheKey=()=>"winter-jewel",e.onBeforeCompile=i=>{i.uniforms.gemTime=dg,i.vertexShader=`attribute vec3 seam; varying vec3 vSeam,vEye,vFacet,vCut;
`+i.vertexShader.replace("#include <project_vertex>",`
   #include <project_vertex>
   vEye=-mvPosition.xyz; vFacet=normalMatrix*normal; vSeam=seam; vCut=position;`),i.fragmentShader=`uniform float gemTime;varying vec3 vSeam,vEye,vFacet,vCut;
`+i.fragmentShader.replace("#include <color_fragment>",`
   vec3 eye=normalize(vEye),facet=normalize(vFacet);
   float fres=pow(1.-clamp(dot(facet,eye),0.,1.),2.6);
   vec3 edge=smoothstep(vec3(0.),max(fwidth(vSeam)*1.15,vec3(.0001)),vSeam);
   float bevel=1.-min(edge.x,min(edge.y,edge.z));
   float flash=pow(max(0.,dot(reflect(-eye,facet),normalize(vec3(-.45,.78,.43)))),16.);
   float pulse=.94+.06*sin(1.32*gemTime+dot(vCut,vec3(1.1,.8,.6)));
   vec3 tint=vColor.rgb*(pulse+.18*facet.x+.11*facet.y);
   diffuseColor=vec4(tint+vec3(.67,.83,1.)*(.48*fres+.42*bevel+.6*flash),.81+.18*max(fres,bevel));`)},e});function td(n,t,e,i){let s=new Pe,r=[],o=[],c=[],a=K1[i].color,l=new St([16763903,14221311,16772345][i]),f=(M,h,m)=>[e*m*Et(M*Ut/3),t*h,e*m*et(M*Ut/3)],u=[],d=[],g=[];for(let M=0;M<6;M++)u.push(f(M,-.075,.69)),d.push(f(M,.22+.045*Et(2*M),.92)),g.push(f(M,.66+.071*et(4*M+i),1));function x(M,h,m,y,v,_,S){r.push(...M,...h,...m);for(let b of[y,v,_])o.push(b.r,b.g,b.b);for(let b=0;b<3;b++)for(let p=0;p<3;p++)c.push(p===S||b===p?1:0)}for(let M=0;M<6;M++){let h=(M+1)%6,m=.61+.29*Et(M*3+i),y=a.clone().lerp(l,.44),v=a.clone().multiplyScalar(m),_=a.clone().lerp(l,.17+.14*et(M*4)),S=[.19*e,t,-e*.08];x(u[M],d[M],u[h],y,v,y,0),x(u[h],d[M],d[h],y,v,v,2),x(d[M],g[M],d[h],v,_,v,0),x(d[h],g[M],g[h],v,_,_,2),x(g[M],S,g[h],_,l,_,-1)}if(s.setAttribute("position",new Kt(r,3)),s.setAttribute("color",new Kt(o,3)),s.setAttribute("seam",new Kt(c,3)),s.computeVertexNormals(),ri(n,s,K1[i],0,0,0),!qe.isWebGLRenderer)for(let M of[1,3,5])sn(n,"#ebdaff",g[M],[.19*e,t,-e*.08],.012)}function ed(n,t,e,i,s){po.add({type:"gem",node:Lt,local:new k(n,t+.53,e+.1),radius:.78});let r=[11432959,6742015,16746982][i];mo.push([n,t+.29,e,s*.91,new St(r),.46]);let o=Le(Lt,r,n,t+.42,e,s,.39);o.material.depthTest=!0,Qu.push(o),xi(n,t+.024,e,s*.61,r,.49,!0)}for(let[n,t,e]of[[-5.5,.4,3],[4,.4,1.5],[5.6,.3,6],[2.4,.5,-1],[-5.76,.31,7.52],[-7.47,3.9,-3.46],[2.4,5.3,-5.4],[-2.5,.42,1],[8,.4,2],[-8,1.4,6]]){for(let i=-2;i<=2;i++){let s=.5+zt(),r=te(Lt,n+i*.21,t,e+zt()*.3);r.rotation.z=-i*.25,td(r,s,.199,i===0?1:i<0?0:2)}ed(n,t,e,n<0?0:1,2.54);for(let i=0;i<6;i++){let s=zt()*.85+.15;he(Lt,"#f5dcff",n+zt()-.5,t+s,e+.39,.019,.065,.017)}}function xi(n,t,e,i,s,r,o=!1){let c=new an({map:Af,transparent:!0,depthWrite:!1,opacity:r,color:s,blending:o?ms:ps}),a=ri(Se,new ti(i*2,i*2),c,n,t,e);return a.rotation.x=-Ut/2,ug.push(a),a}for(let[n,t]of[[-2.45,5.5]])xi(n,.21,t,1.15,1380152,.84);var $M=xi(-2.45,.215,5.5,3.3,16738084,.91,!0);for(let[n,t,e]of[[-5.11,.221,6.08],[-3.45,3.79,-2.45],[5.05,.366,.55],[4.16,5.17,-4.99],[4.13,.36,1],[6.02,.26,6.87],[-5.9,.32,.44]])xi(n,t,e,2.13,16754778,.58,!0);var si=[],nd=[],pg=[],id=[],mg=[],gg=[],ir=new zs({vertexColors:!0,flatShading:!0,roughness:.86}),xg=new an({vertexColors:!0,toneMapped:!1});ir.userData.coat=xg.userData.coat=!0;ir.onBeforeCompile=n=>{n.uniforms.softLight={value:ho},n.vertexShader=`varying vec3 vPet;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vPet=(modelMatrix*vec4(position,1.)).xyz;`),n.fragmentShader=`uniform highp sampler3D softLight;varying vec3 vPet;
`+n.fragmentShader.replace("#include <opaque_fragment>",`
 vec3 reflectedTint=texture(softLight,(vPet*2.+vec3(72.5,10.5,68.5))/vec3(144.,40.,136.)).rgb;
 float fluff=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.);
 outgoingLight+=diffuseColor.rgb*(.52*reflectedTint+vec3(.105,.065,.18)*fluff+vec3(.052,.038,.08));
 #include <opaque_fragment>`)};ir.customProgramCacheKey=()=>"fur";function ka(n,t=!1){for(let e of n.children)e.isGroup&&ka(e,t);for(let e of[!0,!1]){let i=[],s=[];for(let r of[...n.children]){if(!r.isMesh||r.material.userData.drop||!!r.material.isMeshBasicMaterial!==e)continue;let o=r.geometry.index?r.geometry.toNonIndexed():r.geometry.clone();r.updateMatrix(),o.applyMatrix4(r.matrix),o.deleteAttribute("uv");let c=r.geometry.userData.detailUV;c&&o.setAttribute("uv",c);let a=r.material.color,l=new Float32Array(o.attributes.position.count*3);if(o.attributes.color)l.set(o.attributes.color.array);else for(let f=0;f<l.length;f+=3)a.toArray(l,f);o.setAttribute("color",new Je(l,3)),s.push(r.geometry),i.push(o),n.remove(r)}if(i.some(r=>r.attributes.uv))for(let r of i)r.attributes.uv||r.setAttribute("uv",new Kt(new Float32Array(r.attributes.position.count*2),2));if(i.length){let r=ri(n,Du(i),e?xg:ir,0,0,0);t&&!e&&!n.userData.deforming&&(r.userData.coarse=Kp(r.geometry,s))}}}function es(n,t,e,i=12){return Ln(n,t,e.map(([s,r,o,c=0,a=0])=>Array.from({length:i},(l,f)=>{let u=2*Ut*f/i;return[a+r*Et(u),s,c+o*et(u)]})))}function QM(n,t){let e=te(n,0,.195,-.35);id.push(e);let i=t?[[0,0,0,.076],[-.14,.066,-.34,.18],[-.49,.092,-.41,.252],[-.748,.09,-.23,.271],[-.789,.058,.095,.241],[-.655,.019,.387,.16],[-.42,.016,.55,.072],[-.32,.057,.604,.005]]:[[0,0,0,.092],[.087,-.041,-.202,.109],[.314,-.058,-.298,.123],[.542,-.059,-.19,.119],[.625,-.076,.042,.105],[.61,-.062,.286,.089],[.515,.011,.406,.024]],s=i.map(([r,o,c,a],l)=>{let f=i[Math.max(0,l-1)],u=i[Math.min(i.length-1,l+1)],d=Math.atan2(u[0]-f[0],u[2]-f[2]);return Array.from({length:9},(g,x)=>{let M=x*2*Ut/9;return[r+a*Et(M)*Et(d),o-a*et(M),c-a*Et(M)*et(d)]})});Ln(e,t?15041874:14795984,s.slice(0,-2)),Ln(e,t?16773091:4796999,s.slice(-3))}function yg(n,t){let e=t==="jelly",i=t==="fox",s=t==="deer";for(let c of[-1,1]){let a=te(n,c*(e?.17:.202),e?.318:.006,e?.414:.363);a.rotation.y=c*.36,nd.push(a),Zt(a,e?"#fff4ff":2561327,0,0,0,.049,.067,.032),e||(Zt(a,"#764169",0,-.028,.025,.029,.021,.009),Zt(a,"#fffefa",-.013,.024,.029,.019,.021,.009),Zt(a,"#ffdfed",.018,-.027,.032,.009));let f=Zt(n,e?"#ffb1ec":16223387,c*(e?.258:.291),e?.249:-.067,e?.381:.303,.063,.023,.018);f.rotation.y=c*.64}if(e){Zt(n,"#ffeafb",0,.265,.449,.031,.014,.013);return}let r=i?.518:s?.489:.459;Zt(n,16773342,0,-.082,.356,i?.207:.161,.102,r-.359),Zt(n,i||s?3678775:12210790,0,-.054,r,i?.048:.034,.025,.024);for(let c of[-1,1])sn(n,7485771,[0,-.098,r-.002],[c*.036,-.083,r-.004],.009)}function $1(n,t,e,i){let s=te(n,0,t,.023);es(s,e,[[-.115,.304,.316],[-.08,.39,.379],[.048,.409,.394],[.113,.339,.329]],16),es(s,i,[[-.07,.393,.38],[-.042,.401,.389]],16);let r=te(s,-.192,-.045,.326);r.rotation.z=-.24,r.rotation.x=-.13,Mt(r,e,0,-.158,0,.156,.335,.073),Mt(r,i,0,-.271,.001,.158,.035,.077);for(let o=-2;o<=2;o++)Mt(r,e,o*.033,-.35,.002,.021,.063,.041)}function t4(n,t){let e=te(n,t*.143,.241,-.064);pg.push([e,t]),es(e,16773372,[[0,.067,.068],[.19,.114,.08],[.43,.123,.07,-.035],[.599,.081,.051,-.09],[.703,.004,.004,-.132]],10),es(e,16750781,[[.069,.006,.006,.069],[.209,.065,.025,.062],[.411,.074,.024,.025],[.552,.039,.019,-.027],[.61,.003,.003,-.049]],10)}function e4(n,t){let e=te(n,.184*t,.24,-.076),i=[[0,0],[.052,.174],[.25,.276],[.332,.415],[.352,.531]];function s(r,o,c){let a=new k(t*r[0],r[1],0),l=new k(t*o[0],o[1],-.01);ge(e,"#ffd9ff",...a.clone().lerp(l,.5).toArray(),c,a.distanceTo(l),c*.69,6).quaternion.setFromUnitVectors(new k(0,1,0),l.clone().sub(a).normalize()),Zt(e,"#fffaff",...l.toArray(),c*.8)}for(let r=1;r<i.length;r++)s(i[r-1],i[r],.051-r*.007);s(i[1],[.029,.374],.03),s(i[2],[.465,.304],.029),s(i[3],[.248,.539],.024),Le(e,"#df83ff",t*.225,.334,0,.914,.88)}function n4(n,t){let e=new zs({color:t,flatShading:!0,roughness:.17,transparent:!!qe.isWebGLRenderer,opacity:.85});e.userData.drop=!0,e.onBeforeCompile=i=>{i.fragmentShader=i.fragmentShader.replace("#include <opaque_fragment>",`
 float halo=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),2.);
 outgoingLight=outgoingLight*.67+diffuseColor.rgb*(.34+.52*halo)+vec3(.23,.32,.49)*halo;
 diffuseColor.a+=.15*halo;
 #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"jelly",es(n,e,[[.012,.004,.004],[.054,.388,.34],[.17,.504,.438],[.33,.469,.43],[.487,.404,.371],[.613,.299,.284,0,-.024],[.69,.151,.156,-.02,-.062],[.714,.001,.001,-.032,-.111]],16),yg(n,"jelly"),Zt(n,"#fff6ff",-.154,.536,.311,.076,.036,.019).rotation.z=.52,Zt(n,"#fffaff",-.244,.463,.3,.026),Le(n,t,0,.28,0,1.59,.33)}for(let[n,t,e,i,s,r]of[[-4,.15,5,16761486,.75],[-4.62,1.32,3.67,re,.71],[-.85,.15,5.4,16243940,-.68],[2.12,-.16,4.03,12161279,-.3],[3.29,-.12,6.17,15239935,-.3],[-3,.28,1.7,5636078,.6],[3,.33,-.2,12100863,-.6],[-13.76,1.07,4.43,re,.86],[-12.48,1.03,4.08,10275071,-.76],[-15.83,3.72,-2.73,16761486,.7],[-12.24,3.72,-2.93,re,-.32],[10.59,.59,-1.61,16754141,-.85,[.24,.18,.32]],[10.36,.59,-3.18,9887727,1.03,[-.22,.12,.18]],[13.82,2.22,-7.01,re,.48],[10.33,2.2,-6.96,12100863,.47],[-3.7,.56,-16.42,re,2.36,[-.13,.14,.08,2.85]],[-5.84,1.34,-14.56,16761486,-2.8],[5.13,1.15,-13.89,16754141,1.7]])Cs(Se,n,t,e,i,s,1,r);function Cs(n,t,e,i,s,r,o=1,c=null){let a=s===12100863?"deer":s===16761486?"fox":s===16243940?"stoat":s===re?"rabbit":"jelly",l=a==="fox",f=a==="deer",u=a==="rabbit",d=a==="jelly",g=l?16752741:f?13548799:u?16774143:16243940,x=te(n,t,e,i),M=te(x);x.scale.setScalar(o),x.rotation.y=r;let h=d&&e<0,m=t===-12.24?[-1.25,1.33,4.5]:t===13.82?[-.75,.88,1.1]:t===10.33?[1.54,.54,1.43]:null,y={body:M,base:x,roam:c,home:x.position.clone(),yaw:r,route:m,legs:[],kind:a,jelly:d,floating:h};if(si.push(y),n===Se&&!h&&(y.shade=xi(t,e+.022,i,o*(l?.92:.746),3283268,.73)),d){n4(M,s);return}let v=te(M,0,f?1.076:l?.475:u?.881:.728,l?.192:f?.226:.077);if(y.head=v,mg.push({head:v,kind:a}),f){Zt(M,g,0,.599,-.1,.314,.272,.493),Zt(M,g,0,.804,.167,.233,.32,.214),Zt(M,16772601,0,.642,-.569,.126,.115,.171).rotation.x=.56;for(let _ of[-1,1]){for(let S of[-.36,.165]){let b=te(M,.166*_,.485,S);y.legs.push([b,_*Math.sign(S)]),ge(b,g,0,-.213,0,.054,.429,.091,7),ge(b,7558804,0,-.423,0,.074,.112,.052,7)}for(let S=0;S<3;S++)Zt(M,"#fff4ea",_*(.29-S*.022),.651+.058*(S%2),-.124-.118*S,.038,.035,.045);e4(v,_),Zt(v,g,_*.416,.159,0,.118,.223,.078).rotation.z=-_*1.02,Zt(v,16760287,_*.451,.188,.051,.063,.149,.042).rotation.z=-_*1.02}Zt(M,8659010,0,.823,.193,.257,.068,.245),Zt(M,Be,0,.757,.427,.061)}else{let _=u?.716:l?.42:.57;es(M,g,[[.021,.172,.23,-.069],[.102,.34,.364,-.09],[_*.56,.388,l?.486:.393,l?-.204:-.076],[_*.88,.32,.327,-.048],[_,.21,.234]]),Zt(M,16774885,0,_*.51,.187,.266,_*.451,.168);for(let S of[-1,1]){let b=te(M,.213*S,.092,l?.324:.244);b.rotation.y=S*.149,l&&(Zt(M,15502162,S*.211,.204,.246,.136,.159,.18).rotation.x=-.44),Zt(b,l?6895434:g,0,0,0,.135,.093,.196);for(let p of[-1,1])Zt(b,l?8471895:16772068,p*.047,-.011,.141,.061,.061,.067);if(u)Zt(M,g,S*.3,.346,.209,.105,.175,.105).rotation.z=-S*.36,t4(v,S);else if(l){let p=te(v,.264*S,.17,-.087);p.rotation.z=-S*.4,es(p,13855299,[[0,.169,.103],[.153,.148,.092],[.332,.053,.047],[.404,.003,.002]],8),es(p,16762024,[[.038,.105,.035,.076],[.139,.086,.035,.071],[.325,.003,.002,.046]],8),Zt(v,16773595,S*.237,-.115,.234,.211,.12,.118).rotation.z=S*.247}else Zt(v,g,S*.317,.214,-.05,.117,.118,.081),Zt(v,16161196,S*.322,.218,.007,.068,.068,.034),Zt(M,g,S*.299,.275,.183,.086,.143,.096)}u?(Zt(M,16775935,0,.222,-.449,.168),$1(M,.587,12982073,16403011)):(QM(M,l),l||$1(M,.476,5321822,11105169))}if(es(v,g,[[-.282,.117,.159],[-.234,.331,.278],[-.116,l?.509:.458,.381],[.006,.46,.403],[.15,.397,.35,-.024],[.274,.294,.258,-.046],[.341,.146,.137,-.053],[.354,0,0,-.053]],16),yg(v,a),y.eyesHere=nd.slice(-2),l&&(y.tail=id.at(-1)),o>.75){let _=Le(v,"#ffe9fb",0,-.096,.55,.1,0);gg.push(_)}}for(let n=0;n<44;n++){let t=zt()*4.19+.55,e=2.1+zt()*4.3;Zt(Lt,n%3?"#75dfff":"#fff8fb",t,.01,e,.05+zt()*.16,.012,.024),n%7===0&&Le(Lt,"#68deff",t,.07,e,.86)}var er=te(Se,-2.45,.25,5.5),_g=[],i4=Tf(er,0,.9,0,13);for(let n=0;n<12;n++){let t=n*Ut/6;he(er,6112077,.68*Et(t),.1,.68*et(t),.22,.18,.2);let e=ge(er,n%2?Be:Ui,.214*Et(t),.56,.216*et(t),.164,.79,0,5);e.rotation.z=.36*Et(t),_g.push(e)}Le(er,"#ff8025",0,.69,.34,3,.88);Le(er,"#ffbb70",0,.78,.21,4.6,.22);for(let n=0;n<5;n++){let t=n*Ut/2.5;sn(er,7155777,[.52*Et(t),.076,.52*et(t)],[-.5*Et(t),.16,-.5*et(t)],.153)}var s4=Array.from({length:19},()=>he(er,zt()>.5?Ui:Be,0,0,0,.014,.05,.014)),r4=tr;sn(Lt,4401480,[-9.56,1,6.01],[-10.12,8.84,6.14],.389);for(let n=0;n<5;n++){let t=n*2.41;sn(Lt,be,[-10.34,6+n*.49,6.14],[-10.34+1.34*Et(t),5.83+n*.49,6.14+1.14*et(t)],.155),he(Lt,2765142,-10.34+Et(t),5.71+n*.49,6.14+et(t),1.15,.63,1.22),he(Lt,re,-10.34+Et(t),6.09+n*.49,6.14+et(t),1.21,.42,1.21)}var bf=te(Lt,-9.5,8.495,6.16);bf.rotation.z=.376;sn(bf,3745342,[-1,.44,0],[3.14,-.02,0],.185);for(let n=0;n<7;n++){let t=-.28+n*.54,e=.35-.13*t,i=.95+.29*Et(3.8*n);sn(bf,be,[t,e,0],[t+.13,e-.27,.91],.088);for(let s=0;s<3;s++){let r=te(bf,t+s*.12,e-s*.121,.33*s);r.rotation.z=-.15,ge(r,2896987,0,-i*.38,0,.03,i*.87,.49,6),he(r,re,0,-.04,0,.56,i*.27,.58)}}ns([-10.19,8.28,6.85],[-6.61,9.46,6.93],.66,8);for(let[n,t]of[[-5.5,8.5],[-4.93,8.42],[.33,9.11],[5.3,8.15]]){for(let e=-1;e<=1;e++){let i=te(Lt,n+e*.19,.22,t);i.rotation.z=-e*.44;let s=(.9+.31*zt())*(e?.72:1.16);td(i,s,.206,e===0?0:e<0?1:2)}ed(n,.22,t,n<0?2:0,2.25)}gi(-9.1,1,5.95,4.65);gi(8.96,.34,6.94,4.19);gi(-8.26,.28,8.2,2.54);gi(7.54,.28,8.6,2.4);tr=r4;function wn(n,t,e,i,s,r,o){let c=te(Lt,n,t,e);c.rotation.y=o;let a=[[-1,-.55],[-.59,-.91],[.41,-1],[.96,-.45],[.88,.24],[.53,.94],[-.25,1],[-.87,.62]],l=(f,u,d,g=0)=>a.map(([x,M],h)=>[i*(f*x+g),u+et(h*7.7+n)*d,s*f*M]);Ln(c,4470628,[l(.54,r-t-.46,.34,.1),l(.9,(r-t)*.43,.52,-.04),l(1,-.26,.1)]),Ln(c,13092607,[l(1,-.26,.1),l(1.017,-.13,.104),l(.86,0,.049),l(0,.024,0)])}wn(-6.75,1.72,3.6,1.74,1.44,0,.17);wn(-7.95,2.45,3.52,1.46,1.37,.14,-.28);wn(-4.8,1.26,3.42,1.49,1.25,-.16,.41);wn(-3.62,.72,2.94,1.23,.93,-.15,-.27);wn(2.31,2.19,-2.9,1.33,1.05,0,.13);wn(5.99,4.13,-3.99,1.52,1.11,.1,-.35);wn(4.35,.72,-2.2,1.08,.94,.1,.52);wn(-1.21,3.23,-4.51,1.42,.84,.1,-.21);wn(.24,3.99,-4.99,.29,.68,.34,.15);wn(-2.25,1.64,-1.46,.91,1.29,-.1,.21);wn(-5.46,2.62,-2.04,1.73,1.07,-.3,.31);wn(3.78,3.85,-4.03,1.19,.94,.39,-.35);wn(7.43,1.37,-2.5,1.53,1.42,-.24,.32);for(let n=0;n<9;n++){let t=n<5?-6.75+n*.93:3.33+(n-5)*.81,e=n<5?-2.09:-4.03,i=n<5?1.54:2.16;he(Lt,[5194358,6575244,3157081][n%3],t,i-.18,e,.84,i+.1,.67).rotation.set(.22*et(n),.35*n,.29*Et(n))}for(let[n,t,e]of[[2.1,2.25,-2.7],[-3.05,.83,2.96],[-6.42,1.82,3.52],[2.68,.37,.82],[1.18,.28,8.1]])for(let i=-1;i<=1;i++){let s=[n+i*.26,t+.59-.18*Math.abs(i),e+.1*i];sn(Lt,10726655,[n,t,e],s,.029),he(Lt,14203647,...s,.081,.17,.072).rotation.z=-i*.7,Le(Lt,"#dd72ff",s[0],s[1],s[2]+.04,.74)}wn(-10.45,3.7,-3.25,1.59,1.72,.15,.01);wn(-.14,.274,-.61,1.72,2.29,-1,.05);for(let n=0;n<11;n++){let t=n/10,e=3.68+t*2.14;he(Lt,7432098,e,.09+t*.12,2.12-t*1.4,.56,.19,.39),he(Lt,re,e,.218+t*.12,2.12-t*1.4,.54,.089,.385)}for(let n=0;n<7;n++){let t=n<3?-1.84+n*.39:1.01+(n-3)*.32;he(Lt,5590149,t,.16,1.51,.29,.29,.33)}var o4=tr;tr=122526;function Jn(n,t,e,i,s,r=3){let o=te(Lt,n,t,e),c=22,a=(l,f,u)=>Array.from({length:c},(d,g)=>{let x=g*2*Ut/c,M=l*(1+.039*et(5*x+n)+.032*Et(8*x+e));return[i*M*Et(x),f+u*(et(g*3.8+n)+.37*Et(g*1.4+e)),s*M*et(x)]});Ln(o,4800613,[a(.81,-r,.33),a(.965,-.72,.19),a(1,-.22,.1)]),Ln(o,re,[a(1,-.27,.1),a(1.012,-.15,.06),a(.99,-.045,.021),a(.94,0,.009),a(0,0,0)])}Jn(-13.72,3.7,-4.53,4.88,4.2,5);Jn(-13.7,1.02,3.26,5.46,4.73);Jn(13.51,.57,-.53,6.55,8.7);Jn(12.8,2.17,-8.65,5.4,4.7,4);Jn(.1,.54,-14.24,14.82,5.5);Jn(-7.28,1.31,-13.67,2.77,4.23);Jn(6.3,1.13,-14.15,4.81,4.45);Jn(0,-.57,-2.12,20.71,17.16,6);Jn(-10.71,.29,9.36,5.24,3.62);Jn(11.84,.31,9.24,5.54,3.72);Jn(7.94,.15,7.56,2.14,2.98);Jn(-7.84,.15,7.56,2.14,2.98);function sd(n,t,e){let i=te(Lt,n,t,e);ge(i,ne,0,.61,0,.064,1.22,.046,6),Mt(i,be,0,1.15,0,.32,.075,.32),Mt(i,"#ffcf85",0,1.34,0,.213,.335,.213);for(let s of[-1,1])for(let r of[-1,1])Mt(i,be,.112*s,1.34,.112*r,.028,.36,.028);ge(i,ne,0,1.575,0,.27,.205,.056,4),ge(i,re,0,1.63,0,.248,.179,.02,4),As(i,"#ff9938",0,1.34,.13,1.48,.8),xi(n,t+.04,e,1.49,16756308,.54,!0)}function Rs(n){for(let t=1;t<n.length;t++){let e=new k(...n[t-1]),i=new k(...n[t]),s=i.clone().sub(e),r=Math.ceil(s.length()/.36),o=Math.atan2(s.x,s.z);for(let c=0;c<r;c++){let a=e.clone().lerp(i,(c+.5)/r);he(Lt,15654128,a.x,a.y-.035,a.z,.56,.049,.396).rotation.y=o;let l=c%2?.102:-.102;he(Lt,10986449,a.x+l*Et(o),a.y+.018,a.z-l*et(o),.049,.008,.091).rotation.y=o+.11*et(c)}}}function Cf(n,t,e,i,s,r=.235,o=0){let c=te(Lt,n,e,t);c.rotation.y=o;for(let a=0;a<=s;a++){let l=(i-e)*a/s;if(Mt(c,ne,0,l-.115,a*r,1.29,.224,r+.02),Mt(c,re,0,l+.002,a*r,1.22,.044,r*.82),a%3===0)for(let f of[-.6,.6])Mt(c,be,f,l+.29,a*r,.098,.82,.098),he(c,re,f,l+.693,a*r,.09,.065,.09)}for(let a of[-.6,.6])sn(c,ne,[a,.59,0],[a,i-e+.59,s*r],.087)}function vg(n,t,e,i){for(let s=0;s<3;s++)for(let r=0;r<4-s;r++){let o=t+(r+s*.5)*.197,c=e+.096+s*.165;ge(n,ne,o,c,i,.103,.63,.103,7).rotation.x=Ut/2,ge(n,13931104,o,c,i+.322,.073,.016,.073,7).rotation.x=Ut/2}Zt(n,re,t+.29,e+.51,i,.36,.09,.35)}function go(n,t,e,i,s,r,o){Ju.push([n,t,e,i,s]);let c=te(Lt,n,t,e);c.rotation.y=i,c.scale.setScalar(s),c.name="cottage";let a=o===1?2.03:1.5;ag(c,a,1.11,1.44,o===2),Mt(c,r,0,a/2,0,2.88,a,2.17),Bu(c,a,r,ne,1.44,2.17,1.73,1.34,.792,.21,2.81);for(let f of[-1,1]){for(let u of[-1,1])Mt(c,be,1.39*f,a/2,u*1.08,.154,a,.15);for(let u=0;u<9;u++){let d=u/8;he(c,re,f*1.696,a-.003,-1.29+d*2.58,.16,.134+.065*et(u*2),.289),he(c,re,f*1.69*d,a+1.38-d*1.35,1.41,.184,.106+.07*zt(),.147),u%2===0&&(he(c,Be,f*1.7*d,a+1.147-d*1.34,1.42,.046,.073,.046),(u===2||u===6)&&As(c,"#ff9931",f*1.7*d,a+1.147-d*1.34,1.49,.63,.74))}for(let u of[0,1]){let d=te(c,u?f*1.47:f*.905,a*.54,u?0:1.117);d.rotation.y=u?f*Ut/2:0,Mt(d,be,0,0,0,.654,.84,.084),Mt(d,"#ffc281",0,0,.05,.536,.703,.038),Mt(d,ne,0,0,.087,.046,.75,.04),Mt(d,ne,0,.075,.087,.58,.051,.04),Mt(d,re,0,-.403,.087,.777,.078,.18),Le(d,"#ff973f",0,0,.15,1.85,.58)}}let l=te(c,0,.05,1.13);if(Mt(l,be,0,.51,0,.736,1.06,.124),Zt(l,be,0,1.01,0,.37,.362,.07),Mt(l,ne,0,.51,.07,.59,1.02,.07),Zt(l,"#ffca80",0,1.02,.081,.27,.266,.032),Mt(l,be,0,.94,.128,.56,.054,.041),Mt(l,be,0,1,.128,.04,.53,.041),Zt(l,Be,.199,.51,.153,.044),Mt(c,ne,0,.078,1.35,1.06,.15,.4),o===1){Mt(c,ne,0,1.68,1.4,2.88,.095,.72),Mt(c,re,0,1.765,1.4,2.96,.088,.75);for(let f of[-1,1])Mt(c,ne,f*1.31,.84,1.62,.106,1.69,.106)}else o===2&&(ge(c,ne,1.23,1.42,-.42,.641,2.82,.51,8),ge(c,re,1.23,3.53,-.42,.83,1.49,.012,8),Zt(c,Be,1.23,4.31,-.42,.091));Mt(c,ne,-.89,a+1.09,-.41,.43,1.61,.43),Mt(c,re,-.89,a+1.89,-.41,.55,.109,.55),vg(c,-1.4,0,1.61);for(let f=0;f<4;f++)ju.push([Le(c,"#ffdcfa",-.89,a+2,-.41,.66,.23),a,f*1.75]);xi(n+1.7*s*et(i),t+.05,e+1.7*s*Et(i),1.78,16750398,.56,!0)}go(-15.66,3.71,-5.15,.41,.86,8997962,0);go(-12.04,3.71,-5.81,-.27,.79,6439766,1);go(14.11,.58,2.44,-.9,.89,8602439,1);go(11.27,2.18,-9.18,-.05,.96,7620452,2);go(-7.1,1.32,-14.43,2.72,.93,9261128,2);go(5.51,1.14,-15.98,-2.48,.86,6636880,0);Cf(-13.5,-.98,3.7,1.02,13,.17);Cf(12.27,-4.65,2.17,.57,9,.205);Rs([[-15.06,3.7,-3.63],[-13.5,3.7,-.65],[-13.5,3.7,-2.57],[-11.62,3.7,-2.57],[-10.56,3.7,-2.8]]);Rs([[-13.5,1.02,2.12],[-12.88,1.02,3.09],[-14,1.02,5],[-11.34,1.02,5.41]]);Rs([[12.27,.57,-2.77],[11.14,.57,-2.22],[11.37,.57,.73],[12.85,.57,3.49]]);Rs([[11.21,2.17,-7.48],[12.27,2.17,-4.88],[12.66,2.17,-7.28],[14.79,2.17,-8.32]]);for(let n of[[-14.45,3.7,-2.1],[-12.6,3.7,-3.49],[-11.7,1.02,4.75],[-14.88,1.02,2.76],[12.95,2.17,-7.85],[11.23,.57,-3.14],[12.31,.57,2.51],[-5.77,1.31,-15.5],[3.59,1.13,-16.43]])sd(...n);function Mg(n,t,e,i,s,r){let o=te(Lt,n,t,e);o.rotation.y=i;for(let c of[-1,1])Mt(o,ne,c*1.09,1.08,0,.115,2.17,.118),Mt(o,ne,0,2.16,c*.42,2.69,.074,1.03).rotation.x=c*.42;Mt(o,ne,0,.38,0,2.38,.76,.93),Mt(o,12023890,0,.811,0,2.53,.107,1.11);for(let c=0;c<11;c++){let a=(c-5)*.244,l=c%2?s:16772543;Mt(o,l,a,2.2,.42,.247,.084,1.016).rotation.x=.42,he(o,l,a,1.95,.86,.15,.18,.066),he(o,re,a,2.39,.06,.22,.135,.34),c%2&&Zt(o,Be,a,1.748,.72,.054);for(let f=0;f<2;f++){let u=r?[15814201,8433237,16096564][c%3]:[12465482,15378779,5809328][c%3];r?he(o,u,a,.958,-.26+f*.35,.127,.127,.127):(wf(o,a,.998,-.24+f*.35,.25),Mt(o,u,a,.998,-.24+f*.35,.21,.258,.24),Mt(o,Be,a,.998,-.24+f*.35,.037,.265,.25))}}Le(o,"#ffa454",0,1.4,.5,2.33,.62),xi(n,t+.039,e+.8,2.5,16756053,.48,!0)}Mg(-15.86,1.02,3.68,1.04,12526657,!1);Mg(-11.32,1.02,2.46,-.4,2712667,!0);ns([-15.2,3.15,4.37],[-10.39,3.28,2.99],.37,17);var lo=te(Lt,-6.62,3.73,-2.82);lo.rotation.y=.19;lo.scale.setScalar(.78);Mt(lo,ne,0,.38,0,1.41,.76,.69);Mt(lo,re,0,.79,0,1.48,.083,.74);for(let n=0;n<5;n++){let t=n*.255-.53;ge(lo,n%2?11937597:2524535,t,.923,0,.079,.224,.097),Zt(lo,Ui,t,1.022,0,.078,.037,.079)}ns([-7.25,4.28,-2.25],[-6.09,4.27,-2.48],.12,5);function Rf(n,t,e,i){let s=te(Lt,n,t,e);s.rotation.y=i,Zt(s,re,0,.38,0,.46,.46,.46),Zt(s,re,0,.969,0,.347),ge(s,12137539,0,.71,0,.365,.138,.34,12);for(let r of[-1,1])Zt(s,be,r*.132,1,.308,.038),sn(s,ne,[r*.32,.49,0],[r*.72,.85,.062],.044);ge(s,16744511,0,.936,.413,.063,.239,.003,7).rotation.x=Ut/2,ge(s,be,0,1.25,0,.39,.073,.39,10),ge(s,be,0,1.414,0,.233,.32,.199,10)}Rf(-14.83,1.03,5.49,.49);Rf(11.65,.61,.34,-.64);Rf(6.71,.35,.95,-.49);function bg(n,t,e,i,s){let r=ge(Lt,7129319,n,t+.024,e,i,.048,i,26);r.scale.z=s/i;for(let o=0;o<34;o++){let c=o*Ut/17;Math.abs(et(c))<.36||e<-10&&et(c)>.84||he(Lt,o%3?re:9603515,n+i*Et(c),t+.044,e+s*et(c),.318,.09+zt()*.131,.296)}for(let o=0;o<17;o++){let c=o*2.399;Mt(Lt,o%4?12446463:9798349,n+Et(c)*i*.71,t+.055,e+et(c)*s*.75,.1+zt()*.43,.009,.017)}$u(n,t+.15,e,i*2+.39,0,n===14.63?yo:1.16)}bg(14.63,.57,-1.78,2.07,2.36);bg(-1.46,.54,-14.63,2.31,1.89);Rs([[-5.61,1.31,-15.48],[-4.96,1.31,-14.66]]);Cf(-4.78,-14.63,1.31,.55,5,.18,Ut/2);Cf(1.66,-14.63,1.13,.56,4,.18,-Ut/2);Rs([[1.79,1.13,-14.63],[3.34,1.13,-15.41],[4.53,1.13,-16.77]]);for(let n of[[-3.84,.56,-13.59],[.98,.56,-15.73],[14.25,.59,4.63],[-11.71,1.06,6.56]])sd(...n);for(let n=0;n<11;n++){let t=5.43-.147*n;if(Mt(Lt,ne,t,.165,2.76,.137,.096,.81),n%5===0)for(let e of[2.38,3.14])ge(Lt,be,t,.112,e,.061,.612,.061,6)}var Ts=te(Se,3.86,.021,4.38);Ts.rotation.y=-.21;var Da=(n,t,e)=>Array.from({length:10},(i,s)=>[Et(s*Ut/5)*n,e+.098*Et(s*Ut/5)**4,et(s*Ut/5)*t]);Ln(Ts,ne,[Da(.56,.209,-.12),Da(.852,.366,.183),Da(.764,.279,.196),Da(.54,.194,.013),Da(0,0,.013)]);for(let n of[-.31,.31])Mt(Ts,13142891,n,.135,0,.135,.06,.53);Cs(Ts,-.28,.164,0,re,-.61,.61);Cs(Se,4.44,.218,2.8,16761486,-.37,.71);Cs(Se,1.29,-.095,3.06,8645342,.88,.68);for(let n of[3.96,5.43])ge(Lt,ne,n,1.08,2.38,.048,1.94,.043,7),Zt(Lt,re,n,2.06,2.38,.092,.067,.092);ns([3.96,1.99,2.38],[5.43,1.99,2.38],.24,5);for(let[n,t,e,i]of[[5,2.74,11673414,.31],[5.22,2.99,2389110,.2]]){wf(Lt,n,.214+i/2,t,i),Mt(Lt,e,n,.214+i/2,t,i,i,i),Mt(Lt,Be,n,.214+i/2,t,i+.006,i+.008,.051),Mt(Lt,Be,n,.214+i/2,t,.051,i+.012,i+.006);for(let s of[-1,1])Zt(Lt,Be,n+.044*s,.25+i,t,.061,.038,.035).rotation.z=s*.49}function Sg(n,t,e,i){ge(n,be,t,e+.026,i,.119,.052,.137,6),ge(n,"#ffe89d",t,e+.149,i,.097,.21,.106,6),ge(n,ne,t,e+.29,i,.147,.086,.046,6),Zt(n,Be,t,e+.348,i,.033),As(n,"#ff962f",t,e+.158,i+.06,1.12,.96)}Sg(Ts,.31,.169,0);Tf(Ts,.27,.53,.1,1.25);var wg=[];for(let[n,t]of[[1.13,4.64],[1.52,5.1],[2.58,5.17],[3.06,2.93]]){let e=te(Se,n,0,t);ge(e,7882071,0,0,0,.155,.08,.206,8),Sg(e,0,.04,0),wg.push(e)}function a4(n,t,e){let i=te(Lt,n,t,e);ge(i,ne,0,.125,0,1.39,.25,1.39,8);for(let s=0;s<8;s++){let r=s*Ut/4;Mt(i,ne,1.13*Et(r),1.35,1.13*et(r),.124,2.26,.124),s!==2&&sn(i,ne,[1.13*Et(r),.86,1.13*et(r)],[1.13*Et(r+Ut/4),.86,1.13*et(r+Ut/4)],.073),Zt(i,Be,1.22*Et(r),2.23,1.22*et(r),.066)}ge(i,ne,0,3.02,0,1.74,1.28,.05,8),ge(i,re,0,3.16,0,1.79,1.39,.07,8),Zt(i,Be,0,3.92,0,.115),Mt(i,Be,0,1.69,0,.33,.55,.33),Le(i,"#ff9837",0,1.69,0,3,.92)}a4(15.04,2.17,-8.72);for(let n=0;n<7;n++)gi(-17.46+.53*et(n),1.03,n<3?-.1-n*.64:1.19+n*.76,1.54+zt()*1.14),gi(17.64+.42*et(n),.58,n===2?-4.31:n===1?-3.02:-3.52+n*1.07,1.83+zt()*1.62);for(let[n,t,e,i]of[[-16.41,3.71,-6.59,2.76],[-14.22,3.71,-6.69,4.29],[-10.9,3.71,-4,2.32],[-10.28,1.03,6.23,2.42],[15.46,.59,4.32,4.11],[10.07,.59,2.59,2.14],[13.51,2.18,-10.34,3.32],[-9,1.32,-14.01,3.3],[7.53,1.14,-15.54,4.2],[2.93,1.14,-13.49,2.45],[-4.83,1.32,-12.96,3.34]])gi(n,t,e,i);for(let n=0;n<9;n++){if(n>1&&n<7)continue;let t=n*2.33-9.32,e=3.02+.83*Et(n*2.6),i=-17.96-.47*Et(n);ge(Lt,6576266,t,e*.5,i,2.68,e,.072,7),ge(Lt,13091313,t,e*.822,i,1.16,e*.48,.012,7)}for(let[n,t,e]of[[-4.93,.16,6.96],[-3.41,.18,7.32],[-6.67,1.85,3.74],[-2.46,.27,1.06],[4.53,.38,1.53],[5.55,.21,6.69],[1.05,.31,9.6],[-14,1.03,4.23],[12.13,.58,3.56]]){for(let i=-2;i<=2;i++){let s=n+.135*i,r=t+.19+zt()*.29;sn(Lt,6838654,[n,t,e],[s,r,e+.047*i],.025),he(Lt,i%2?"#fff1b9":14526719,s,r,e+.047*i,.05,.112,.056).rotation.z=-i*.29}Le(Lt,"#ffc98d",n,t+.35,e+.08,.92,.51)}vg(Lt,-4.98,.2,6.1);Rs([[-4.8,.17,5.96],[-4,.17,6.67],[-2.1,.17,6.54],[-.78,.17,6.14]]);for(let n=0;n<78;n++){let t=-4.64+zt()*4.49,e=5.99+zt()*1.68;he(Lt,"#fff5e5",t,.19,e,.015,.019,.015)}function c4(n,t,e,i,s){let r=te(Lt,n,t,e);r.rotation.y=s;for(let o=0;o<=i;o++){let c=o*.74;Mt(r,ne,c,.36,0,.117,.76,.127),he(r,re,c,.747,0,.115,.069,.134),o<i&&(Mt(r,ne,c+.37,.426,0,.76,.094,.085),Mt(r,re,c+.37,.487,0,.757,.05,.084))}}J1({terrace:Jn,surface:Ln,twinkle:As,glow:Le,hot:Ui,rail:c4,land:Lt,snow:re,stone:he,ball:Zt,cone:ge,pine:gi,r:zt,ledge:wn,basin:Es,fall:nr,walk:Rs,lamp:sd,garland:ns,wood:ne,resident:Cs,world:Se,group:te,gold:Be,dark:be,beam:sn,box:Mt,parcel:wf,snowman:Rf,pool:xi,crystal:td,crystalLight:ed,interactions:po});Cs(Se,-19.6,1.05,4.12,re,-2.29,.55,[.3,-.23,.44]);Cs(Se,26.93,.59,-2.75,7529973,-.67,.77,[-.22,.12,.18]);Cs(Se,2.55,.56,-21.48,re,-1.25,.54,[-.34,.12,.42]);var l4=Md(si);for(let{body:n}of si)ka(n);tr=o4;var f4=si.filter(n=>n.floating),Pn=n=>(n=Math.min(1,Math.max(0,n)),n*n*(3-2*n));function h4(n){for(let t of si){let{base:e,body:i,home:s,kind:r,legs:o,shade:c,head:a,eyesHere:l}=t;if(t.floating){let A=f4.indexOf(t),E=n*.52+A*2;e.position.x=s.x+[.144,.196,.16][A]*et(E),e.position.z=s.z+[.13,.157,.129][A]*et(1.61*E),e.rotation.y=t.yaw+.38*Et(E),Ef[A].set(e.position.x,e.position.z);continue}if(r==="fox"){let A=(n+Math.abs(s.x)*2.5)%29,E=Pn((n-t.touched-2)/1.4)*Pn((A-12)/2.1)*(1-Pn((A-22)/1.36));t.sleep=E,a.position.y=.475-.148*E,a.rotation.x+=.21*E,a.rotation.y-=.44*E,i.scale.y*=1-.13*E;for(let I of l)I.scale.y*=1-.935*E;let C=t.tail;C.rotation.y-=.24*E,C.rotation.x+=.125*E}if(!t.route)continue;let[f,u,d]=t.route,g=r==="deer",x=g?4.8:1.86,M=g?11:8,h=(n+d)%(2*M),m=h>=M,y=h%M,v=Math.min(1,Math.max(0,(y-1.45)/x)),_=Math.atan2(f,u),S=_+(m?Ut:0),b=m?_:_+Ut,p=t.yaw+Math.round((S-t.yaw)/(2*Ut))*2*Ut;e.rotation.y=b+(S-b)*Pn((y-.16)/1.22)+(p-S)*Pn((y-1.5-x)/1.27),e.rotation.y+=(S-p)*Pn((y-M+1.17)/1.17);let w=v,T=0;if(g){let A=v*8*Ut;for(let[E,C]of o)E.rotation.x=C*.32*et(A)*et(Ut*v)**.32,E.position.y=.485+.047*Math.max(0,C*Et(A))*et(Ut*v);a.position.y=1.076+.025*et(2*A)*et(Ut*v)-.176*et(Ut*Pn((y-6.8)/3.7))**2,a.rotation.x+=.55*et(Ut*Pn((y-6.8)/3.7))**2}else{let A=v*3,E=A%1,C=Math.min(1,E/.84);w=(Math.floor(A)+Pn(C))/3,T=.202*4*C*(1-C),i.scale.y*=1-.096*et(Ut*Math.max(0,(E-.84)/.16)),i.rotation.x=-.104*et(2*Ut*C)}m&&(w=1-w),e.position.set(s.x+f*w,s.y+T,s.z+u*w),c.position.set(e.position.x,s.y+.021,e.position.z),c.material.opacity=.73-1.37*T}}var Ag=[],If=[];for(let[n,t,e,i,s]of hg){for(let r=0;r<2;r++){let o=Le(Se,"#a4eaff",n,t,e,.6,.15);Ag.push({m:o,x:n,y:t,z:e,w:i,dir:s,j:r})}for(let r=0;r<11;r++)If.push([n+i*.43*et(r*4.43),t+.034,e,s,r])}for(let n of Qu)for(let t=0;t<5;t++)If.push([n.position.x+.52*Et(t*2.4),n.position.y-.22,n.position.z+.32*et(t*2.4),0,t]);var rd=new Pe,Tg=new Float32Array(If.length*3);rd.setAttribute("position",new Je(Tg,3));var od=new kr(rd,new zr({color:13758463,size:.051,transparent:!0,opacity:.86,depthWrite:!1,blending:ms}));od.frustumCulled=!1;Se.add(od);function u4(n){for(let{m:t,x:e,y:i,z:s,w:r,dir:o,j:c}of Ag){let a=(n*.641+c*.5+e+20)%1;t.position.set(e+r*(c-.5)*.49+.07*et(4*a+e),i+.066+.29*a,s+o*a*.16),t.scale.set(.53+a*.57,.26+a*.48,1),t.material.opacity=.31*et(Ut*a)}If.forEach(([t,e,i,s,r],o)=>{let c=(n*(s?1.66:.38)+o*.618)%1,a=s?(.16+.134*et(o*1.735))*4*c*(1-c):c*.94;Tg.set([t+(s?.13*c*et(o):.126*et(n+r)),e+a,i+s*(.09+.2*c)],o*3)}),rd.attributes.position.needsUpdate=!0}var fo=22.8,ad=new k(0,-6.5,-4),Sf=new Hr(fo,8).scale(1.61,1,1.47),Ua={value:1},ku=te(Se,...ad.toArray()),Gu=ri(Se,Sf,new _n({uniforms:{fade:Ua},transparent:!0,depthWrite:!1,side:Ci,vertexShader:`varying vec3 p;varying vec3 n;varying float elevation;
 void main(){elevation=normal.y;p=(modelViewMatrix*vec4(position,1.)).xyz;n=normalMatrix*normal;gl_Position=projectionMatrix*vec4(p,1.);}`,fragmentShader:`varying vec3 p;varying vec3 n;varying float elevation;uniform float fade;
 void main(){vec3 v=normalize(-p);vec3 face=normalize(cross(dFdx(p),dFdy(p)));
 float edge=pow(1.-clamp(dot(normalize(n),v),0.,1.),2.35);
 float shine=pow(1.-abs(dot(face,v)),3.);
 vec3 ray=refract(-v,normalize(n),.77);
 float sheen=pow(max(0.,1.-abs(ray.y-.21*sin(ray.x*7.)-.29)*6.),4.);
 vec3 hue=mix(vec3(.43,.25,.96),vec3(.89,.82,1.),shine);
 gl_FragColor=vec4(mix(hue,vec3(.42,1.,.96),sheen*.63),(.73*edge+.36*shine+.095*sheen)*smoothstep(.34,.89,elevation)*fade);}`}),...ad.toArray());for(let n=0;n<Sf.attributes.position.count;n+=15){let t=new k().fromBufferAttribute(Sf.attributes.position,n);t.y>fo*.8&&Math.abs(t.z-1.25)<1.58&&(he(ku,"#efeaff",t.x,t.y,t.z,.024,.039,.024),Le(ku,"#ac89ff",t.x,t.y,t.z,.67,.44))}for(let{home:n,route:t,kind:e}of si){if(!t)continue;let[i,s]=t,r=e==="deer"?8:6,o=te(Lt,n.x,n.y+.012,n.z);o.rotation.y=Math.atan2(i,s);for(let c=1;c<r;c++){let a=c%2?.104:-.104,l=c*Math.hypot(i,s)/r;he(o,10852813,a,0,l,.057,.012,.072);for(let f=-1;f<=1;f++)he(o,11378900,a+f*.041,.002,l+.083-.015*Math.abs(f),.019,.009,.026)}}for(let n of si)po.add({type:"friend",onTap:t=>{n.touched=t},node:n.base,local:new k(0,n.jelly?.32:n.kind==="fox"?.42:.65,0),radius:n.jelly?.52:.73}),n.where=new k,n.touched=-10;function d4(n){for(let t of si)t.base.getWorldPosition(t.where);for(let t of si){let{body:e,head:i,where:s,base:r}=t,o=Math.min(1,(n-t.touched)/.92),c=et(Ut*o)**2;if(t.jelly?e.position.y+=.23*c:e.position.y=.22*c,e.scale.y*=1+.16*et(4*Ut*o)*c,i&&(i.rotation.z+=.31*et(3*Ut*o)*c,i.rotation.x-=.23*c),t.visit){t.look=0,i||(e.rotation.y=0);continue}if(t.sleep>.2)continue;let a=3.35**2,l=0;for(let u of si){if(u===t||Math.abs(u.where.y-s.y)>1.4)continue;let d=u.where.distanceToSquared(s);if(d>=a)continue;let g=Math.atan2(u.where.x-s.x,u.where.z-s.z)-r.rotation.y-(r.parent.rotation.y||0),x=Math.atan2(et(g),Et(g));Math.abs(x)>1.75||(a=d,l=x)}let f=(1-Pn((a-5)/6.22))*Math.max(0,et(n*.81))**2;t.look=(t.look||0)*.89+.11*f*Math.sin(l),i?i.rotation.y+=.61*t.look:e.rotation.y=.45*t.look}}var Vu=Array.from({length:3},()=>{let n=te(Se),t=Le(n,"#ffe4a5",0,0,0,1,0);t.material.depthTest=!0;let e=Array.from({length:11},(i,s)=>{let r=te(n),o=s%2?"#fff6cf":"#ffbd5a";return he(r,o,0,0,0,.024,.099,.024),he(r,o,0,0,0,.076,.021,.021),r});return n.visible=!1,{root:n,halo:t,motes:e}}),p4=0;function m4(n){for(let{root:t,halo:e,motes:i,start:s,type:r}of Vu){if(!t.visible)continue;let o=(n-s)/1.24;if(o>=1){t.visible=!1;continue}let c=r==="gem",a=r==="friend",f=(a?.56:c?1.35:.91)*(1-(1-o)**3);e.scale.setScalar((c?4:1.8)*(.18+o)),e.material.opacity=(c?1:.61)*et(Ut*Math.sqrt(o)),i.forEach((u,d)=>{let g=d*2.4,x=f*(.71+.26*Et(d*7));u.position.set(x*Et(g),c?.14+et(g)*f:((a?.72:1.46)+.4*et(d*4))*o-.64*o*o+.23,x*et(g)*(c?.3:1)),u.scale.setScalar(et(Ut*o)**.65*(a?.54:1)),u.quaternion.copy(Fn.quaternion),u.rotateZ(.28*et(d+5*o))})}}function g4(n,t){let e=po.tap(n,t,Oe("scene").getBoundingClientRect(),Qs);if(!e)return;let i=Vu[p4++%Vu.length];i.root.position.copy(e.center),i.root.visible=!0,i.start=Qs,i.type=e.target.type,i.halo.material.color.set(i.type==="gem"?8645887:16760953)}Lt.updateMatrixWorld(!0);var Yn=new Uint8Array(5760*136*4);function Eg(n,t,e,i){for(let s=-2;s<=2;s++)for(let r=-2;r<=2;r++)for(let o=-1;o<=1;o++){let c=Math.round(72+2*n)+s,a=Math.round(10+2*t)+o,l=Math.round(68+2*e)+r;if(c<0||c>=144||l<0||l>=136||a<0||a>=40)continue;let f=((c-72)/2-n)**2+((l-68)/2-e)**2+2*((a-10)/2-t)**2,u=4*(c+144*(a+40*l))+3;Yn[u]=Math.max(Yn[u],107*Math.max(0,1-f/(i*i))**2)}}for(let[n,t,e,i]of Zu)Eg(n,t,e,Math.min(1.37,i*.34));for(let[n,t,e,i,s]of Ju){for(let r=-3;r<=3;r++)for(let o of[-1,1]){let c=r*.44*s,a=o*s;Eg(n+c*Et(i)+a*et(i),t,e-c*et(i)+a*Et(i),.81)}for(let r of[-1,1])for(let o=0;o<5;o++){let c=r*.826*s,a=(1.34+o*.32)*s;mo.push([n+c*Et(i)+a*et(i),t+.085,e-c*et(i)+a*Et(i),(.81+.065*o)*s,new St(16751699),.21-.032*o])}}function x4([n,t,e,i,s,r]){let o=72+2*n,c=10+2*t,a=68+2*e,l=i*2;for(let f=Math.max(0,Math.floor(a-l));f<=Math.min(a+l,135);f++)for(let u=Math.max(0,Math.floor(c-l));u<=Math.min(c+l,39);u++)for(let d=Math.max(0,Math.floor(o-l));d<=Math.min(o+l,143);d++){let g=Math.max(0,1-((d-o)**2+(u-c)**2+(f-a)**2)/(l*l))**3*r*255,x=4*(d+144*(u+40*f));Yn[x]=Math.min(255,Yn[x]+g*s.r),Yn[x+1]=Math.min(255,Yn[x+1]+g*s.g),Yn[x+2]=Math.min(255,Yn[x+2]+g*s.b)}}for(let[n,t,e]of[[-.54,3.44,-4.19],[.91,2.31,-4.16],[-.79,.51,-2.8],[.62,.49,-2.12],[0,.12,2.14],[-8.52,.5,-2.22],[-1.51,.65,-12.86]])mo.push([n,t,e,2.18,new St(3653375),.37]),Le(Se,"#59cfff",n,t+.05,e,1.24,.34);mo.push([-2.45,.66,5.5,2.8,new St(16741436),.65]);Lt.traverse(n=>{if(!n.isSprite||n.material.color.r<.9||n.material.color.b>.42||n.scale.x<1.35)return;let t=n.getWorldPosition(new k);mo.push([t.x,t.y,t.z,1.52,n.material.color,.29])});mo.forEach(x4);var ho=new Cr(Yn,144,40,136);ho.format=Hn;ho.minFilter=ho.magFilter=Qe;ho.needsUpdate=!0;function y4(n){if(n.isMeshBasicMaterial)return n;let t=n.color.getHex(),e=[re,11779052,13092607,13091313].includes(t)?"snow":[ne,8799308,8997962,6439766,8602439,7620452,9261128,6636880,6566464,7946041].includes(t)?"timber":[5324931,5325179,4274538,6444169,3287128,4470628,4800613,4736630,5462164,6313354,4341107,6576266,6510484,3418204].includes(t)?"stone":null;if(!e)return n;let i=n.clone();return i.userData.winter=e,i.roughness=e==="snow"?.71:.88,i.customProgramCacheKey=()=>e,i.onBeforeCompile=s=>{s.uniforms.bounceMap={value:ho},s.vertexShader=`varying vec3 vLand;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vLand=position;`),s.fragmentShader=`uniform highp sampler3D bounceMap; varying vec3 vLand;
`+s.fragmentShader.replace("#include <opaque_fragment>",`
   vec4 indirectTint=texture(bounceMap,(vLand*2.+vec3(72.5,10.5,68.5))/vec3(144.,40.,136.));
   vec3 lightSpill=indirectTint.rgb;
   outgoingLight*=1.-indirectTint.a;
   vec3 nW=transformDirectionByInverseViewMatrix(normal,viewMatrix);
   float wave=sin(3.*vLand.x+2.*vLand.z+.7*sin(vLand.z*4.));
   ${e==="snow"?`
    float frost=pow(1.-max(0.,dot(normal,normalize(vViewPosition))),3.);
    float fleck=fract(52.982*fract(dot(floor(vLand*21.),vec3(.06711,.00583,.753))));
    float grain=smoothstep(.987,1.,fleck)*(1.-smoothstep(.4,1.4,length(fwidth(vLand))*21.));
    outgoingLight*=vec3(.98,.96,1.06)+.025*wave;
    outgoingLight+=vec3(.12,.11,.2)*frost+vec3(.56,.73,.95)*grain+lightSpill*.94;
   `:e==="timber"?`
    float line=dot(vLand.xz,vec2(1.7,1.3));
    float band=vLand.y*66.+1.45*wave+sin(line*4.+vLand.y*8.);
    float fade=1.-smoothstep(.5,3.,fwidth(band));
    outgoingLight*=1.+fade*(.09*sin(band)+.034*cos(band*2.6));
    outgoingLight+=lightSpill*vec3(.69,.46,.38);
   `:`
    float face=sin(dot(nW,vec3(6.4,3.3,5.7)));
    outgoingLight*=vec3(1.+.14*face,.99+.067*wave,1.07-.09*face);
    outgoingLight+=lightSpill*.62+vec3(.011,.009,.033)*max(0.,nW.y);
   `}
   #include <opaque_fragment>`)},i}var Fa=[],Hu=[],Cg=Na.slice(1).map(n=>({plane:n,indices:[]}));function _4(n,t){let e=n.attributes.position,i=t.color;for(let s=0;s<e.count;s+=3){if(Math.max(e.getY(s),e.getY(s+1),e.getY(s+2))<.36)continue;let r=(e.getX(s)+e.getX(s+1)+e.getX(s+2))/3,o=(e.getZ(s)+e.getZ(s+1)+e.getZ(s+2))/3,c=Fa.length/3,a=Math.max(e.getY(s),e.getY(s+1),e.getY(s+2)),l=!1;for(let{plane:f,indices:u}of Cg){let d=f.position;a<=d.y||(d.x-r)**2+(d.z-o)**2>25||(u.push(c,c+1,c+2),l=!0)}if(l)for(let f=s;f<s+3;f++){Fa.push(e.getX(f),e.getY(f),e.getZ(f));let u=t.isMeshBasicMaterial?1.65:.66+.42*n.attributes.normal.getY(f);Hu.push(i.r*u,i.g*u,i.b*u)}}}var Oa=new Map,cd=[];Lt.traverse(n=>{if(!n.isMesh)return;let t=n.geometry.index?n.geometry.toNonIndexed():n.geometry.clone();t.deleteAttribute("uv"),t.applyMatrix4(n.matrixWorld),qe.isWebGLRenderer&&_4(t,n.material),Oa.has(n.material)||Oa.set(n.material,[]),Oa.get(n.material).push(t),cd.push(n)});cd.forEach(n=>n.removeFromParent());for(let[n,t]of Oa){let e=y4(n);for(let i of Dd(t,qe.isWebGLRenderer?16:7)){let s=new Ge(Du(i),e);s.userData.fixed=!0,s.matrixAutoUpdate=!1,s.castShadow=s.receiveShadow=!n.isMeshBasicMaterial,Se.add(s)}}Oa.clear();cd=[];function Rg(n){for(let t=n.children.length-1;t>=0;t--){let e=n.children[t];e.isGroup&&(Rg(e),e.children.length||n.remove(e))}}Rg(Lt);if(Fa.length){let n=new Kt(Fa,3),t=new Kt(Hu,3),e=new an({vertexColors:!0,side:cn});for(let{plane:i,indices:s}of Cg){let r=new Pe,o=new Pr;r.setAttribute("position",n),r.setAttribute("color",t),r.setIndex(s),s.length=0,o.add(new Ge(r,e)),cg.set(i,o)}Fa.length=Hu.length=0}var za=new Float32Array(11250).map((n,t)=>t%3===1?zt()*34-17:t%3===2?zt()*60-34:zt()*68-34),uo=new Pe;uo.setAttribute("position",new Je(za,3));var ii=new Float32Array(za.length/3),Ig=new Float32Array(ii.length),Q1=za.slice();for(let n=0;n<ii.length;n++){let t=n*937%ii.length/ii.length,e=n*1.618034%1;ii[n]=t<.46?1.05+.69*e:t<.8?1.9+1.01*e:t<.96?3.18+1.24*e:4.95+1.26*e,Ig[n]=.37+ii[n]*.142+.27*(n*.31997%1)}uo.setAttribute("diameter",new Je(ii,1));function v4(n){let t=Math.round(ii.length*un.snow);uo.setDrawRange(0,t);for(let e=0;e<t;e++){let i=e*3,s=e*2.39996;za[i]=Q1[i]+un.wind*(1.1+.18*ii[e]+.56*et(.84*n+s))+.24*et(.91*n+s)+.072*ii[e]*et(.41*n+s),za[i+1]=17-(17-Q1[i+1]+Pg*Ig[e])%34}uo.attributes.position.needsUpdate=!0,Ba.position.x=.48*et(n*.35)}var Wu={value:1},Ba=new kr(uo,new _n({uniforms:{dpr:Wu},transparent:!0,depthWrite:!1,vertexShader:`uniform float dpr;attribute float diameter;varying float alpha;varying float cut;
 void main(){
  vec4 p=modelViewMatrix*vec4(position,1.);
  float d=-p.z;
  gl_PointSize=dpr*diameter*clamp(25./max(d,1.),.66,1.14);
  cut=smoothstep(2.5,5.8,diameter);
  alpha=(.66+.15*cut)*smoothstep(13.,21.,d);
  gl_Position=projectionMatrix*p;
 }`,fragmentShader:`varying float alpha;varying float cut;
 void main(){
  vec2 q=abs(gl_PointCoord-.5);
  float dist=mix(length(q),q.x+q.y*.86,cut);
  if(dist>.5||alpha<.01)discard;
  gl_FragColor=vec4(.94,.95,1.,alpha*(1.-smoothstep(.32,.5,dist)));
 }`}));Se.add(Ba);function M4(){let n=document.createElement("canvas");n.width=n.height=640;let t=n.getContext("2d"),e=t.createImageData(640,640),i=65129,s=Float32Array.from({length:65536},()=>(i=i*16807%2147483647)/2147483647);function r(o,c){let a=Math.floor(o),l=Math.floor(c),f=Pn(o-a),u=Pn(c-l),d=a+256*l&65535,g=d+256&65535;return(s[d]*(1-f)+s[d+1&65535]*f)*(1-u)+(s[g]*(1-f)+s[g+1&65535]*f)*u}for(let o=0,c=0;o<640;o++)for(let a=0;a<640;a++,c+=4){let l=(a-319.5)/236,f=(o-319.5)/236,u=Math.hypot(l,f),d=e.data;if(u>1){d[c]=160,d[c+1]=100,d[c+2]=255,d[c+3]=96*Math.exp(-15*(u-1));continue}let g=Math.sqrt(1-u*u),x=l*3.8+g*1.5,M=f*4.2-.76*l,h=.47*r(x,M)+.28*r(x*2.8,M*2.8)+.16*r(x*7,M*7)+.09*r(x*23,M*23),m=Pn((h-.532)*6.5),y=Math.max(0,-.52*l-.83*f+.13*g),v=(1-g)**3,_=v*(.42+.85*y),S=y**2,b=m*(.21+.79*y);d[c]=34+64*S+116*b+147*_,d[c+1]=23+41*S+73*b+135*_,d[c+2]=81+81*S+88*b+138*_,d[c+3]=251}return t.putImageData(e,0,0),n}function b4(){let n=M4(),t=Oe("sky"),e=t.getContext("2d",{alpha:!1}),i=document.createElement("canvas"),s=i.getContext("2d"),r=document.createElement("canvas");r.width=r.height=768;let o=r.getContext("2d");o.translate(384,384),o.scale(2,2),o.rotate(-.34),o.strokeStyle="#c3aaff",o.lineWidth=5,o.shadowBlur=32,o.shadowColor="#915aff";function c(y){o.beginPath(),o.ellipse(0,0,138,21,0,y,y+Ut),o.stroke()}c(Ut);let a=o.createRadialGradient(29,38,8,0,0,84);a.addColorStop(0,"#181041"),a.addColorStop(.85,"#574395"),a.addColorStop(1,"#caabff"),o.fillStyle=a,o.beginPath(),o.arc(0,0,84,0,7),o.fill(),o.save(),o.clip(),o.shadowBlur=0;for(let y=0;y<120;y++)o.fillStyle=y%2?"#8277ff19":"#ffc6ff12",o.beginPath(),o.arc(zt()*166-83,zt()*166-83,1+zt()*8,0,7),o.fill();o.restore(),c(0);let l=[];for(let y=0;y<22200;y++){let v=zt()*2*Ut,_=zt()*2-1,S=Math.sqrt(1-_*_);l.push([S*et(v),_,-S*Et(v),zt()**6*1.23+.31,.18+.82*zt()])}let f=Array.from({length:4096},(y,v)=>{let _=v*Ut/2048;return[.009-.032*et(13*_)-.012*et(31*_),.74+.15*Et(73*_)+.08*et(183*_)]}),u=[[0,13,9,49],[.32,31,20,78],[.53,80,45,148],[.83,139,111,200],[1,151,131,209]],d=Array.from({length:1025},(y,v)=>{let _=v/1024,S=Math.max(1,u.findIndex(w=>w[0]>=_)),b=u[S-1],p=u[S];return[1,2,3].map(w=>b[w]+(p[w]-b[w])*(_-b[0])/(p[0]-b[0]))}),g,x,M,h,m=-1;return(y,v,_,S)=>{let b=Math.min(devicePixelRatio,1.65,2048/Math.max(innerWidth,innerHeight)),p=Math.round(innerWidth*b),w=Math.round(innerHeight*b),T=g===y&&x===v&&M===_&&t.width===p&&t.height===w;if(t.width!==p||t.height!==w||!h)t.width=p,t.height=w,i.width=Math.ceil(p/5),i.height=Math.ceil(w/5),h=s.createImageData(i.width,i.height);else if(T?S-m<.19||v-_*Ut/360>.13:S-m<.032)return;m=S,g=y,x=v,M=_;let A=w/(2*Math.tan(_*Ut/360)),E=et(y),C=Et(y),I=et(v),L=Et(v),P=i.width,z=i.height,N=h.data,{dusk:O,dawn:B,night:V}=un,X=92*O+18*B-31*V,J=28*O+52*B-22*V,Z=30*B-12*O-14*V;for(let $=0,lt=0;$<z;$++){let Rt=(.5-($+.5)/z)*w/A,wt=Rt*L-I,Vt=L+Rt*I;for(let qt=0;qt<P;qt++){let it=((qt+.5)/P-.5)*p/A,K=wt/Math.sqrt(1+Rt*Rt+it*it),ft=d[Math.max(0,Math.min(1024,Math.round((.17-K)*1190)))],vt=0,mt=0;if(K>-.11&&K<.29){let Dt=Math.floor((Math.atan2(it,Vt)-y)*2048/Ut),[ie,oe]=f[Dt+Math.floor(S*7)&4095],[ae,G]=f[Dt+569-Math.floor(S*4)&4095],de=K-ie-.008*et(S*.37+Dt*(6*Ut/4096)),jt=K-.043-ae*.83;vt=.67*G*Math.exp(-jt*jt*918),vt+=.81*oe*Math.exp(-((de-.041)**2)*440),mt=oe*Math.exp(-de*de*2350)+.31*G*Math.exp(-jt*jt*1720)}let Bt=Math.max(0,1-Math.abs(K+.08)*2.05);N[lt++]=ft[0]+54*vt+5*mt+X*Bt,N[lt++]=ft[1]+43*vt+94*mt+J*Bt,N[lt++]=ft[2]+108*vt+88*mt+Z*Bt,N[lt++]=255}}s.putImageData(h,0,0),e.drawImage(i,0,0,p,w),e.fillStyle="#fffaff";function H($,lt,Rt,wt,Vt){let qt=-$*E-Rt*C,it=qt*L-lt*I;if(it<=.01)return;let K=p/2+A*($*C-Rt*E)/it,ft=w/2-A*(lt*L+qt*I)/it;if(wt<0){let mt=.079*A/it*320/236;e.drawImage(n,K-mt,ft-mt,2*mt,2*mt);return}if(!wt){let mt=.026*A/it,Bt=mt*384/168;e.drawImage(r,K-Bt,ft-Bt,Bt*2,Bt*2);return}if(K<-6||ft<-6||K>p+6||ft>w+6)return;let vt=wt*b;e.globalAlpha=Vt,e.fillRect(K-vt*.5,ft-vt*.5,vt,vt),wt>1.39&&(e.globalAlpha=Vt*.66,e.fillRect(K-.4,ft-2*vt,.8,4*vt),e.fillRect(K-2*vt,ft-.4,4*vt,.8))}for(let $=0;$<l.length;$++){let lt=l[$];H(lt[0],lt[1],lt[2],lt[3],lt[4])}e.globalAlpha=1;let Q=Math.min(.105,Math.max(0,(p/w-1)*.25)),ut=.166+Q,ct=.244+Q;H(et(ut),.055,-Et(ut),-1,1),H(et(ct),.002,-Et(ct),0,1)}}var mi=document.createElement("canvas"),ue=mi.getContext("2d");Oe("sky").after(mi);mi.style.pointerEvents="none";var yf=null,tg=-1;function S4(n,t,e,i){let s=Math.floor((n+12)/18),r=(n+12)%18/1.58;if(s!==tg&&(tg=s,yf={lon:-t,angle:e,span:Math.tan(i*Ut/360),dir:s%2?1:-1}),r>=1&&!yf)return;let o=innerWidth,c=innerHeight;if((mi.width!==o||mi.height!==c)&&(mi.width=o,mi.height=c),ue.clearRect(0,0,o,c),r>=1){yf=null;return}let{lon:a,angle:l,span:f,dir:u}=yf,d=c/(2*Math.tan(i*Ut/360));function g(m){let y=a+t+u*f*(m-.5)*.94,v=Math.atan(f*(.938-.29*m))-l,_=Et(v)*Et(y)*Et(e)-et(v)*et(e);return _<.2?null:[o*.5+d*et(y)*Et(v)/_,c*.5-d*(et(v)*Et(e)+Et(v)*Et(y)*et(e))/_]}let x=g(r),M=g(r-.33);if(!x||!M)return;let h=ue.createLinearGradient(...M,...x);h.addColorStop(0,"#ab71ff00"),h.addColorStop(.74,"#c69cffae"),h.addColorStop(1,"#fffaff"),ue.globalAlpha=et(Ut*r)**.64,ue.strokeStyle=h,ue.lineWidth=1.7,ue.shadowBlur=9,ue.shadowColor="#c283ff",ue.beginPath(),ue.moveTo(...M),ue.lineTo(...x),ue.stroke(),ue.fillStyle="#fff",ue.beginPath(),ue.arc(...x,2.24,0,2*Ut),ue.fill()}var Ks;function w4(n,t,e,i){let s=(n+77)%90/10;if(s>=1){Ks&&(ue.clearRect(0,0,innerWidth,innerHeight),Ks=null);return}let r=innerWidth,o=innerHeight,c=o/(2*Math.tan(i*Ut/360));Ks||(Ks={a:t,span:Math.atan((r*.5+150)/c),alt:Math.atan(o*.391/c)-e}),(mi.width!==r||mi.height!==o)&&(mi.width=r,mi.height=o),ue.clearRect(0,0,r,o);let a=t-Ks.a+(2*s-1)*Ks.span,l=Ks.alt+.023*et(Ut*s),f=Et(l)*Et(a)*Et(e)-et(l)*et(e);if(f<.15)return;let u=r*.5+c*et(a)*Et(l)/f,d=o*.5-c*(et(l)*Et(e)+Et(l)*Et(a)*et(e))/f,g=Math.min(1.15,Math.max(.52,r/1250));ue.save(),ue.translate(u,d),ue.scale(g,g),ue.rotate(-.08*Et(Ut*s)),ue.globalAlpha=Pn(s*9)*Pn((1-s)*9);let x="#271338",M="#cf2947",h="#fff4da",m="#ffd079";function y(_,S,b,p,w=p){ue.fillStyle=_,ue.beginPath(),ue.ellipse(S,b,p,w,0,0,2*Ut),ue.fill()}function v(_,S,...b){ue.beginPath(),ue.moveTo(b[0],b[1]);for(let p=2;p<b.length;p+=2)ue.lineTo(b[p],b[p+1]);S?(ue.strokeStyle=_,ue.lineWidth=S,ue.stroke()):(ue.fillStyle=_,ue.fill())}ue.lineCap="round",ue.shadowBlur=5,ue.shadowColor="#ffbe7b";for(let _=0;_<35;_++){let S=(_*.618+n*.64)%1;y(_%2?h:m,-55-S*124,9+S*(16+11*et(_*12+n*3)),1.8*(1-S))}ue.shadowBlur=0,v(m,1,-26,-3,5,5,28,0,57,-3),y("#75335c",-50,-4,10,12),y(M,-31,-4,9,11),y(h,-29,-15,7),y("#ffbc8f",-25,-15,4),y(h,-25,-10,5),v(M,0,-38,-18,-34,-26,-45,-22,-35,-29,-22,-19),v(h,2.6,-37,-18,-22,-18),y(h,-45,-22,2.6),v(M,5,-31,-6,-21,-3),y(x,-20,-3,3),v("#881538",0,-63,-9,-50,0,-18,0,-10,-5,-17,10,-53,10),v(m,2,-63,-9,-50,0,-18,0,-10,-5),v(m,1.8,-59,14,-16,14,-10,10,-11,8);for(let _ of[-49,-23])v(m,2,_,9,_,14);for(let _=0;_<2;_++){ue.save(),ue.translate(13+_*37,-2-_*4+2*et(n*5+_)),y(x,0,0,11,5),v(x,5,6,0,11,-10),y(x,13,-10,5,3),v(x,2,12,-11,8,-17,8,-22),v(x,1.6,9,-16,4,-18,2,-22),v(x,1.6,8,-18,12,-21),v(m,1.6,6,-7,11,-5);for(let S of[-1,1]){let b=et(6*n+_)*S*4;v(x,2,S*6,2,S*9+b,7,S*15+b,9-b*.6)}_&&(ue.shadowBlur=7,ue.shadowColor="#ff5533",y("#ff7354",18,-10,2)),ue.restore()}ue.restore()}var A4=b4(),T4=Td(Se),un=Uf(0),Nu=0,Pg=0,sr=ir.clone();sr.userData.actor=!0;sr.flatShading=!1;sr.onBeforeCompile=n=>{ir.onBeforeCompile(n),n.fragmentShader=n.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight+=.40*diffuseColor.rgb;
#include <opaque_fragment>`)};sr.customProgramCacheKey=()=>"actor";var Pf=sr.clone();Pf.map=ys;Pf.onBeforeCompile=sr.onBeforeCompile;Pf.customProgramCacheKey=()=>"actor-thread";var qn=location.hash==="#duo"?a1():null;qn&&(Oe("pairLink").href="./",Oe("pairLink").textContent="\uAE30\uBCF8 \uB9C8\uC744\uB85C \uB3CC\uC544\uAC00\uAE30 \u2197");var Sn=D1({world:Se,group:te,mesh:ri,box:Mt,cone:ge,combinePet:ka,pool:xi,actorMat:sr,texturedActorMat:Pf,coatMat:ir},qn?.actors??U1,po,qn?.registry),E4=tm({world:Se,group:te,ball:Zt,box:Mt,combinePet:ka}),C4=Id(Oe),R4=Ad({world:Se,ball:Zt}),I4=kd({world:Se,ball:Zt,box:Mt}),P4=c1({world:Se,group:te,box:Mt,ball:Zt,pool:xi,combinePet:ka}),eg=Oe("activityLabel"),L4=Gd(Oe,Sn),ts=Oe("speech"),_f=new k,ng="",Uu=0,Fu=0,ig=0;function D4(n){if(!Oe("journal").hidden||!Oe("planner").hidden){ts.hidden=!0;return}let t=Sn.speaker(n);if(!t){ts.hidden=!0;return}Fn.updateMatrixWorld(),_f.fromArray(t.position),_f.y+=t.height+.12,_f.project(Fn);let{x:e,y:i,z:s}=_f;if(ts.hidden=Math.abs(e)>1.03||Math.abs(i)>1.2||Math.abs(s)>1,ts.hidden)return;(ng!==t.name+t.line||ig!==innerWidth)&&(ng=t.name+t.line,ig=innerWidth,ts.firstElementChild.textContent=t.name,ts.lastElementChild.textContent=t.line,Uu=ts.offsetWidth,Fu=ts.offsetHeight);let r=Math.max(8,Math.min(innerWidth-Uu-8,(e+1)*innerWidth/2-Uu/2)),o=Math.max(co.hidden&&Oe("snapshot").hidden||innerHeight<=460&&innerWidth/innerHeight>=1.55?60:123,Math.min(innerHeight-128-Fu,(1-i)*innerHeight/2-Fu));ts.style.transform="translate("+Math.round(r)+"px,"+Math.round(o)+"px)"}var hn=O1({$:Oe,cam:Fn,tap:g4,treeBases:Zu,landmarks:qn?[...Pu.filter(n=>!n.lineup),qn.view]:Pu,residents:Sn.views,bounds:N1}),N4=Sd(Oe,hn,Sn);qn&&(Oe("observe").hidden=!0);var co=Oe("showtime");co.onclick=()=>hn.focus("stage");var U4=l1(Oe,Fn,hn,Sn),F4=Pd(),Xu=1;onresize=()=>{Wu.value=Math.min(devicePixelRatio,1.65)*Xu,qe.setPixelRatio(Wu.value),qe.setSize(innerWidth,innerHeight,!1)};onresize();var sg=!0,Qs=0,vf;document.addEventListener("visibilitychange",()=>{vf=void 0});qe.setAnimationLoop(n=>{if(document.hidden)return;let t=vf==null?0:Math.max(0,(n-vf)*.001);vf=n;let e=Qs+Math.min(1,t),i=1-Math.exp(-Math.min(.095,t)*6.5);if(qe.isWebGLRenderer){let h=F4(t);h!==Xu&&(Xu=h,onresize())}let s=Math.max(0,Math.min(.5,e-Qs));Nu+=s,un=Uf(Nu),Pg+=s*(.69+.5*un.snow),Qs=e,sg&&(Sn.greet(hn.initialId,e),sg=!1);let r=Cd(un);Oe("climate").textContent!==r.label&&(Oe("climate").textContent=r.label),Sn.update(e,hn.lineup,!0,l4,r),N4(e);let o=Sn.event;if(R4(hn.lineup?null:o?.solo),I4(hn.lineup?null:o),co.hidden=!o||!!hn.lineup||hn.current==="stage"||!Oe("planner").hidden||!Oe("journal").hidden,!co.hidden){let h="\u2726 "+(o.extra?.label??o.solo?.title??o.title)+(o.age?" \uAD00\uB78C\uD558\uAE30 \u203A":" \xB7 "+o.count+"/"+o.cast.length+" \uBAA8\uC784 \u203A");co.textContent!==h&&(co.textContent=h)}if(qn){let[h,m]=Sn.views.map(v=>v.camera);for(let v=0;v<3;v++)qn.view.camera[v]=(h[v]+m[v])/2;let y=Math.hypot(h[0]-m[0],h[2]-m[2]);qn.view.camera[3]=1.61*Math.max(0,1-Math.abs(qn.view.camera[0])/3),qn.view.camera[5]=Math.min(3.34,12/(y+1.6)),qn.view.camera[4]=Math.min(.94,.25+y*.05+.37*Math.min(1,Math.abs(qn.view.camera[0])/2))}let c=hn.current==="duo"?Sn.label("ddddragon"):Sn.label(hn.current);eg.textContent!==c&&(eg.textContent=c),L4(hn.current,e);let{a,b:l,k:f,overview:u,distance:d}=hn.update(i);D4(hn.current==="duo"?"ddddragon":hn.current),Sn.adjustDetail(Fn),P4(Sn.active),E4(Sn.visitors,Sn.meetings,e,Fn),U4(e),Se.fog.near=d-1,T4(un,d),A4(a,l,Fn.fov,e),S4(e,a,l,Fn.fov),w4(e,a,l,Fn.fov),Ua.value=(1-ei.smoothstep(f,1.12,1.64))*ei.smoothstep(Fn.position.distanceTo(ad),fo+.5,fo+3)*(1-.68*u),Gu.visible=Ua.value>.001,ku.visible=Ua.value>.68;for(let[h,m,y]of zu){y&&(h.position.x=y.x,h.position.z=y.y);let v=(e*.46+m*.5)%1;h.scale.setScalar(.41+v*.58),h.visible=v<.84}og?.(Nu),jM(e),dg.value=e,Qu.forEach((h,m)=>h.material.opacity=.36+.056*et(e*1.32+1.76*m)),Mf.uniforms.time.value=e,ao.rotation.z=e*.28;let g=.58*et(e*9.7)+.28*et(e*17.4)+.14*et(e*3.3),x=Sn.active.get("camp")?.effectWeight??0;i4.intensity=13.6+2.65*g+4*x,$M.material.opacity=.81+.115*g+.12*x,s4.forEach((h,m)=>{let y=(e*.55+m*.618)%1;h.position.set(.34*et(7*m+y*2)+(.3+.19*et(.43*e))*y,.48+y*1.51,.29*Et(m)),h.scale.y=.055*(1-y)}),_g.forEach((h,m)=>{h.scale.y=.94+.21*et(e*7+m*7)+.15*Et(e*4.6+m*2),h.position.y=.154+.386*h.scale.y,h.rotation.z=.38*Et(m*Ut/6)+.2*et(e*4+m*.5)}),wg.forEach((h,m)=>{h.position.y=.009+.014*et(e*1.7+m),h.rotation.z=.065*et(e*1.41+m),h.position.x=[1.13,1.6,2.92,3.06][m]+.072*et(.64*e+m)}),Ts.position.y=.024+.012*et(e*2),Ts.rotation.x=.039*et(e*1.55),nd.forEach((h,m)=>{let y=Math.floor(m/2),v=(e+y*1.462)%(3.55+.23*(y%5));h.scale.y=.057+.943*Math.min(1,Math.abs(v-.12)*9)}),pg.forEach(([h,m],y)=>{let v=e*2.22+Math.floor(y/2)*2.38;h.rotation.z=-m*(.398+.068*m+.066*et(v)-.225*Math.max(0,Et(v+.24*m))**12),h.rotation.x=-.063+.092*et(v*.53+y)}),id.forEach((h,m)=>{h.rotation.y=.084*et(1.65*e+m),h.rotation.x=.042*Et(e*1.85+m)}),mg.forEach(({head:h,kind:m},y)=>{let v=e*.84+2.319*y,_=Math.max(0,et(v))**3;h.rotation.y=(m==="deer"?.48:.188)*_*et(v*.49),h.rotation.x=.041*et(v*2.26)+(m==="fox"?.068:0)+.067*_,h.rotation.z=.045*Et(v*1.52)}),gg.forEach((h,m)=>{let y=(e+m*1.932)%(4.1+.24*(m%4))/1.19;h.visible=y<1,h.visible&&(h.position.set(.074*y,-.096+.243*y,.55+.406*y),h.scale.setScalar(.121+.467*y),h.material.opacity=.29*et(Ut*y)*(1-.4*y))}),si.forEach(({body:h,jelly:m,floating:y},v)=>{let _=e*2.25+v*3.13,S=et(_);h.scale.y=1+(m?.094:.017)*S,m&&(h.scale.x=h.scale.z=1-.041*S,h.rotation.z=.061*et(.76*_),h.position.y=y?.035*et(_*.81):.009)}),h4(e);for(let h of si)bd(h,t);d4(e),m4(e),u4(e);let M=.34+.39*un.wind+.42*et(.43*e)+.18*et(.81*e);ju.forEach(([h,m,y])=>{let v=(e*.31+y/7)%1;h.position.set(-.91+v*M+.11*v*et(10*v+e),m+1.9+v*2.1,-.49+.19*v*et(2*v+.48*e)),h.material.opacity=.49*(1-v),h.scale.setScalar(.64+v)});for(let{glint:h,points:m,phase:y,length:v,speed:_}of fg){let S=(y+e*_)%1,b=2+S*S*4,p=Math.floor(b),w=b-p,T=m[p],A=m[p+1];h.position.lerpVectors(T,A,w);let E=T.y-A.y,C=A.z-T.z,I=Math.hypot(E,C);h.position.z+=Math.sign(C)*.012*E/I,h.position.y+=.012*Math.abs(C)/I,h.scale.y=Math.min(v,2*I*Math.min(w,1-w)),h.rotation.x=-Math.atan2(C,E)}v4(e),qe.render(Se,Fn),C4(o,hn.current==="stage",e)});function O4(){let n=null,t,e=Oe("scene"),i=e.getContext("2d"),s,r,o,c,a;return{setPixelRatio(){},setSize(l,f){n=null;let u=Math.min(1,1024/l,1100/f,Math.sqrt(54e4/(l*f)));s=e.width=Math.floor(u*l),r=e.height=Math.floor(u*f),t=new Uint8Array(s*r),o=i.createImageData(s,r),c=new Float32Array(s*r),a=new Uint32Array(o.data.buffer)},setAnimationLoop(l){let f=-100;function u(d){d-f>45&&(f=d,l(d)),requestAnimationFrame(u)}requestAnimationFrame(u)},render(l,f){l.updateMatrixWorld(),f.updateMatrixWorld();let u=new me().multiplyMatrices(f.projectionMatrix,f.matrixWorldInverse),d=new me,g=new k,x=g.clone(),M=g.clone(),h=g.clone(),m=g.clone(),y=new St,v=new $n().setFromProjectionMatrix(u),_=[],S=[];t.fill(0);let b=255;c.fill(2),a.fill(0),l.traverseVisible(O=>{O.isPointLight&&_.push([O.getWorldPosition(new k),O.intensity])});let p=r*.5*f.projectionMatrix.elements[5],w=1-10/f.near;function T(O){return O.applyMatrix4(u),O.z=1+10*(O.z+f.projectionMatrix.elements[10])/-f.projectionMatrix.elements[14],O.x=(1+O.x)*s*.5,O.y=(1-O.y)*r*.5,O}let A=[],E=[];l.traverseVisible(O=>{if(!O.isMesh||O.material.transparent){(O.isSprite||O.isPoints||O.isLineSegments||O===Gu)&&S.push(O);return}v.intersectsObject(O)&&(O.userData.fixed?A:E).push(O)});let C=new k;function I(O,B,V){C.fromBufferAttribute(O,B).transformDirection(V);let{x:X,y:J,z:Z}=C;return .92+.21*(.52*X+.78*J+.35*Z)+.07*Math.max(0,-.53*X+.55*J-.65*Z)}function L(O){let B=O.geometry,V=B.attributes.position,X=B.index?.array,J=X?X.length:V.count,Z=O.matrixWorld,H=O.material,Q=H.userData.portrait,ut=Q?.read(),ct=B.attributes.uv,$=O.userData.fixed?O.userData.baked??=new Uint32Array(J/3):null,lt=V.array,Rt=u.elements,wt=new k,Vt=new k,qt=new k;function it(K,ft){let vt=lt[ft],mt=lt[ft+1],Bt=lt[ft+2],Dt=Rt[3]*vt+Rt[7]*mt+Rt[11]*Bt+Rt[15];return Dt<f.near?!1:(K.x=(1+(Rt[0]*vt+Rt[4]*mt+Rt[8]*Bt+Rt[12])/Dt)*s*.5,K.y=(1-(Rt[1]*vt+Rt[5]*mt+Rt[9]*Bt+Rt[13])/Dt)*r*.5,K.z=1-10/Dt,!0)}for(let K=0;K<J;K+=3){let ft=0,vt=0,mt=0,Bt=$&&$[K/3];if($){let gt=K*3;if(!it(wt,gt)||!it(Vt,gt+3)||!it(qt,gt+6)||(Vt.x-wt.x)*(qt.y-wt.y)>(qt.x-wt.x)*(Vt.y-wt.y)&&H.side!==cn||Math.ceil(Math.min(wt.x,Vt.x,qt.x))>Math.min(s-1,Math.max(wt.x,Vt.x,qt.x))||Math.ceil(Math.min(wt.y,Vt.y,qt.y))>Math.min(r-1,Math.max(wt.y,Vt.y,qt.y))||Math.max(wt.x,Vt.x,qt.x)<0||Math.max(wt.y,Vt.y,qt.y)<0)continue}if(Bt)ft=Bt&255,vt=Bt>>8&255,mt=Bt>>16&255;else{if(g.fromBufferAttribute(V,X?X[K]:K).applyMatrix4(Z),x.fromBufferAttribute(V,X?X[K+1]:K+1).applyMatrix4(Z),M.fromBufferAttribute(V,X?X[K+2]:K+2).applyMatrix4(Z),h.subVectors(x,g),m.subVectors(M,g),h.cross(m),H.side!==cn&&h.dot(m.subVectors(f.position,g))<0)continue;if(h.normalize(),H.color){if(y.copy(H.color),H.userData.coat&&y.fromBufferAttribute(B.attributes.color,K),H.userData.drop&&y.multiplyScalar(1.2).addScalar(.12*(1-h.dot(m.copy(f.position).sub(g).normalize()))**2),H.userData.jewel){let gt=B.attributes.color;y.setRGB(0,0,0);for(let F=K;F<K+3;F++)y.r+=gt.getX(F)/3,y.g+=gt.getY(F)/3,y.b+=gt.getZ(F)/3;let ht=(1-Math.max(0,h.dot(m.copy(f.position).sub(g).normalize())))**2;y.addScalar(.25*ht+.02)}if(!H.isMeshBasicMaterial){let gt=Math.max(0,.52*h.x+.78*h.y+.35*h.z),ht=Math.max(0,-.53*h.x+.55*h.y-.65*h.z),F=0;for(let ot=0;ot<_.length;ot++){let yt=_[ot],bt=yt[0].distanceToSquared(g);bt<13&&(F+=yt[1]*Math.max(0,1-bt/13)/((1+bt)*4))}if(h.y>.965&&g.y<.25&&H.userData.winter==="snow"&&(F=0),y.r*=.161+.36*gt+.17*ht+.8*F,y.g*=.126+.27*gt+.237*ht+.395*F,y.b*=.355+.29*gt+.78*ht+.125*F,H.userData.coat&&y.multiplyScalar(1.09),H.userData.actor){let ot=B.attributes.color;y.setRGB(ot.getX(K)*(.87+.18*F),ot.getY(K)*(.8+.1*F),ot.getZ(K)*(.91+.06*F))}let nt=H.userData.winter;if(nt){let ot=Math.round(72+(g.x+x.x+M.x)*2/3),yt=Math.round(10+(g.y+x.y+M.y)*2/3),bt=Math.round(68+(g.z+x.z+M.z)*2/3),Tt=4*(ot+144*(yt+40*bt)),$t=(nt==="snow"?.39:.36)/255;nt==="stone"&&y.multiplyScalar(1+.172*et(h.x*6.4+h.y*3.3+h.z*5.7)),nt==="snow"&&y.addScalar(.037*ht),ot>=0&&ot<144&&bt>=0&&bt<136&&yt>=0&&yt<40&&(y.multiplyScalar(1-Yn[Tt+3]/410),y.r+=$t*Yn[Tt],y.g+=$t*Yn[Tt+1],y.b+=$t*Yn[Tt+2])}}y.convertLinearToSRGB(),ft=Math.min(255,y.r*255),vt=Math.min(255,y.g*255),mt=Math.min(255,y.b*255)}$&&($[K/3]=4278190080|ft|vt<<8|mt<<16)}if($?(g.copy(wt),x.copy(Vt),M.copy(qt)):(T(g),T(x),T(M)),g.z>=1||x.z>=1||M.z>=1)continue;if(H.color&&!H.isMeshBasicMaterial){let gt=Math.max(0,Math.min(.51,(10/(1-g.z)-f.userData.orbit+2)/40));ft+=(120-ft)*gt,vt+=(94-vt)*gt,mt+=(183-mt)*gt}let Dt=x.x-g.x,ie=x.y-g.y,oe=M.x-g.x,ae=M.y-g.y,G=Dt*ae-oe*ie;if(Math.abs(G)<.001||G>0&&H.side!==cn)continue;let de=Math.max(0,Math.ceil(Math.min(g.x,x.x,M.x))),jt=Math.min(s-1,Math.max(g.x,x.x,M.x)),Me=Math.max(0,Math.ceil(Math.min(g.y,x.y,M.y))),dt=Math.min(r-1,Math.max(g.y,x.y,M.y));if(de>jt||Me>dt)continue;let Te=4278190080|ft|vt<<8|mt<<16,Gt=ae/G,Xt=-ie/G,U=0,R=0,q=0,pt=0,at=0,At=0,Ct=0,st=0,rt=0;if(H.userData.actor){let gt=B.attributes.normal,ht=B.attributes.color.array,F=K*3;if(ht[F]!==ht[F+3]||ht[F]!==ht[F+6]||ht[F+1]!==ht[F+4]||ht[F+1]!==ht[F+7]||ht[F+2]!==ht[F+5]||ht[F+2]!==ht[F+8]){let nt=.45*ft/(ht[F]+.006),ot=.45*vt/(ht[F+1]+.006),yt=.45*mt/(ht[F+2]+.006);pt=(ht[F+3]-ht[F])*nt,at=(ht[F+6]-ht[F])*nt,At=(ht[F+4]-ht[F+1])*ot,Ct=(ht[F+7]-ht[F+1])*ot,st=(ht[F+5]-ht[F+2])*yt,rt=(ht[F+8]-ht[F+2])*yt}U=I(gt,K,Z),R=I(gt,K+1,Z)-U,q=I(gt,K+2,Z)-U}for(let gt=Me;gt<=dt;gt++){let ht=((de-g.x)*ae-(gt-g.y)*oe)/G,F=((gt-g.y)*Dt-(de-g.x)*ie)/G;for(let nt=de,ot=gt*s+de;nt<=jt;nt++,ot++,ht+=Gt,F+=Xt){if(ht<-1e-5||F<-1e-5||ht+F>1.00001)continue;let yt=g.z+ht*(x.z-g.z)+F*(M.z-g.z);if(!(yt<w||yt>=c[ot]))if(c[ot]=yt,t[ot]=Q?.paintedShade?b:O.userData.poolId||0,Q){let bt=X?X[K]:K,Tt=X?X[K+1]:K+1,$t=X?X[K+2]:K+2,xt=Q.size,pe=(1-ht-F)*ct.getX(bt)+ht*ct.getX(Tt)+F*ct.getX($t),Yt=(1-ht-F)*ct.getY(bt)+ht*ct.getY(Tt)+F*ct.getY($t);a[ot]=ut[Math.min(xt-1,Math.max(0,(1-Yt)*xt|0))*xt+Math.min(xt-1,Math.max(0,pe*xt|0))]}else if(U){let bt=U+ht*R+F*q;if(H.map===ys&&ct&&ct.getY(K)>0){let Tt=(1-ht-F)*ct.getX(K)+ht*ct.getX(K+1)+F*ct.getX(K+2),$t=(1-ht-F)*ct.getY(K)+ht*ct.getY(K+1)+F*ct.getY(K+2);bt*=.55+.45*ys.image.data[4*(($t*255|0)*256+(Tt*255|0))]/255}a[ot]=4278190080|Math.min(255,(ft+pt*ht+at*F)*bt)|Math.min(255,(vt+At*ht+Ct*F)*bt)<<8|Math.min(255,(mt+st*ht+rt*F)*bt)<<16}else H.color?a[ot]=Te:a[ot]=4289483816}}}}if(n&&n.matrix.equals(u))a.set(n.color),c.set(n.depth);else{for(let O of A)L(O);n||(n={matrix:new me,color:new Uint32Array(a.length),depth:new Float32Array(c.length)}),n.matrix.copy(u),n.color.set(a),n.depth.set(c)}for(let O of E)L(O);let P=Mf.uniforms.time.value;for(let O=0;O<s;O++){let B=-1,V=0;for(let X=0,J=O;X<r;X++,J+=s){if(!t[J]||t[J]===b)continue;V!==t[J]&&(V=t[J],B=X);let Z=et(X*1.45+et(O*.087+2*P)+P)+et(X*.33+O*.06-P),H=Math.max(0,Math.min(B-1,Math.floor(B-(X-B)*.72+Z*3))),Q=a[H*s+O]||4287252003,ut=12*Z+41*et(O*.032+.2*Z+et(X*.22)*.21)**8,ct=10+ut+(Q&255)*.44,$=43+ut+(Q>>8&255)*.48,lt=102+ut+(Q>>16&255)*.49;a[J]=4278190080|Math.max(0,ct)|Math.min(255,$)<<8|Math.min(255,lt)<<16}}let z=ei.smoothstep(f.userData.orbit,2.3,10),N=[1,-1,s,-s,4,-4,4*s,-4*s,9+s*6,-9+s*6,9-s*6,-9-s*6];for(let O=s*7;O<c.length-s*7;O++){if(c[O]===2||t[O]===b)continue;let B=0;for(let V=0;V<12;V++){let X=c[O]-c[O+N[V]];X>(V<4?53e-5:V<8?.0021:.005)&&X<.026&&(B+=.061*(1-X*29))}if(B){B*=.15+.85*z;let V=a[O];a[O]=4278190080|(V&255)*(1-B)|(V>>8&255)*(1-B)<<8|(V>>16&255)*(1-B*.64)<<16}}for(let O of ug){if(!O.visible)continue;let B=T(g.copy(O.position)),V=O.geometry.parameters.width/2,X=p*(1-B.z)/10,J=X*V,Z=J*f.matrixWorld.elements[6]*-1,H=Math.max(J*.12,J*Math.abs(f.position.y-O.position.y)*(1-B.z)/10),Q=10*f.matrixWorld.elements[5]/(p*Math.max(.1,f.position.y-O.position.y)),ut=y.copy(O.material.color).convertLinearToSRGB(),ct=O.material.blending===ms;for(let $=Math.max(0,Math.floor(B.y-H));$<Math.min(r,B.y+H);$++)for(let lt=Math.max(0,Math.floor(B.x-J));lt<Math.min(s,B.x+J);lt++){let Rt=$*s+lt,wt=((lt-B.x)/J)**2+(($-B.y)/H)**2;if(wt>1)continue;let Vt=Math.max(0,1-Math.abs(c[Rt]-B.z+($-B.y)*Q)/.012);if(!Vt)continue;let qt=Vt*(1-Math.sqrt(wt))**2*O.material.opacity,it=a[Rt],K=ct?1:1-qt;a[Rt]=4278190080|Math.min(255,(it&255)*K+255*ut.r*qt)|Math.min(255,(it>>8&255)*K+255*ut.g*qt)<<8|Math.min(255,(it>>16&255)*K+255*ut.b*qt)<<16}}i.putImageData(o,0,0),i.save(),i.globalCompositeOperation="lighter";for(let O of S){if(O===Gu){let B=Sf.attributes.position;for(let V=0;V<B.count;V+=3){if(g.fromBufferAttribute(B,V),x.fromBufferAttribute(B,V+1),M.fromBufferAttribute(B,V+2),g.y<fo*.39)continue;h.subVectors(x,g).cross(m.subVectors(M,g)).normalize();let X=h.dot(m.copy(f.position).sub(O.position).sub(g).normalize());X<0||X>.64||(i.globalAlpha=.66*(1-X)**2.46*ei.smoothstep(g.y/fo,.34,.89)*Ua.value,i.fillStyle=V%2?"#9465ff":"#696dee",T(g.add(O.position)),T(x.add(O.position)),T(M.add(O.position)),i.beginPath(),i.moveTo(g.x,g.y),i.lineTo(x.x,x.y),i.lineTo(M.x,M.y),i.closePath(),i.fill(),i.strokeStyle="#b1a4ff",i.stroke())}continue}if(O.isSprite){T(O.getWorldPosition(g));let B=O.getWorldScale(x).x*p*(1-g.z)/20;if(!Number.isFinite(B)||B<=0||g.x<-B||g.x>s+B||g.y<-B||g.y>r+B||g.z>c[(g.y|0)*s+(g.x|0)]+.01)continue;let V=i.createRadialGradient(g.x,g.y,0,g.x,g.y,B),X="#"+O.material.color.getHexString();V.addColorStop(0,X),V.addColorStop(.36,X+"45"),V.addColorStop(1,X+"00"),i.fillStyle=V,i.globalAlpha=O.material.opacity*(hn.lineup?.28:1),i.fillRect(g.x-B,g.y-B,2*B,2*B),O.userData.flash>.4&&(i.globalAlpha=.73*O.userData.flash,i.drawImage(Yu.image,g.x-B,g.y-B,2*B,2*B))}else{let B=O.geometry.attributes.position;i.fillStyle=i.strokeStyle="white",i.globalAlpha=O===od?.88:O.isPoints?.72:.026,i.beginPath();for(let V=0,X=O===Ba?uo.drawRange.count:B.count;V<X;V++)if(T(g.fromBufferAttribute(B,V).applyMatrix4(O.matrixWorld)),O.isPoints){if(g.z>.41&&g.z<1&&g.z<c[(g.y|0)*s+(g.x|0)]){let J=O===Ba?.5*ii[V]*Math.min(1.14,Math.max(.66,2.5*(1-g.z))):.85;O===Ba&&ii[V]>3.5?(i.moveTo(g.x,g.y-J),i.lineTo(g.x+J*.88,g.y),i.lineTo(g.x,g.y+J),i.lineTo(g.x-J*.88,g.y),i.closePath()):(i.moveTo(g.x+J,g.y),i.arc(g.x,g.y,J,0,2*Ut))}}else V%2?i.lineTo(g.x,g.y):i.moveTo(g.x,g.y);O.isPoints?i.fill():i.stroke()}}i.restore(),qe.isWebGLRenderer||(i.save(),i.globalCompositeOperation="source-atop",i.fillStyle=un.night>.3?"#21184f":un.dusk>un.dawn?"#ff9567":"#96ddff",i.globalAlpha=.09*Math.max(un.dusk,un.dawn,un.night),i.fillRect(0,0,s,r),i.restore())}}}})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
