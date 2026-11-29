(function(){
var P=[
['m','m01','Wine checks saree'],['m','m02','Navy blue embroidered saree'],['m','m03','Pink printed saree'],['m','m04','Baby pink saree'],['m','m05','Rani pink ombre saree'],['m','m06','Teal zari work saree'],['m','m07','Rani pink Banarasi saree'],['m','m08','Plum Banarasi saree'],['m','m09','Pink Banarasi saree'],['m','m10','Black zari saree'],['m','m11','Maroon Banarasi saree'],['m','m12','Pink designer saree'],['m','m13','Green check saree'],['m','m14','Peacock blue saree'],
['s','s01','Embroidered sarees in stock'],['s','s02','Bandhani sarees'],['s','s03','Embroidered dupatta set'],['s','s04','Bandhani sarees in many colours'],['s','s05','Purple designer saree'],['s','s06','Zari embroidery dupatta'],['s','s07','Printed sarees'],['s','s08','Maroon embroidered dupatta'],['s','s09','Maroon scalloped dupatta'],['s','s10','Maroon sequin saree'],['s','s11','Festive lehenga and blouse'],['s','s12','Red bridal piece'],['s','s13','Black embroidered lehenga'],
['f','f01','Pink fabric with zari border'],['f','f02','Cream fabric with jacquard border'],['f','f03','Plum fabric with zari border'],['f','f04','Rani pink fabric'],['f','f05','Green fabric with zari border'],['f','f06','Wine buti fabric'],['f','f07','Gold zari on black'],['f','f08','Floral embroidered fabric'],['f','f09','Black sequin fabric'],['f','f10','Velvet embroidery fabric'],['f','f11','Embroidered net fabric'],['f','f12','Chikankari style fabric'],['f','f13','Sequin georgette fabric'],['f','f14','Digital floral print fabric'],['f','f15','Printed fabric'],['f','f16','Cotton cloth'],['f','f17','Jacquard weave fabric'],['f','f18','Bandhani print rolls'],['f','f19','Dual jari fabric'],['f','f20','Striped fabric'],['f','f21','Foil print fabric']
];
var g=document.getElementById('grid'),cur=[],idx=0;
P.forEach(function(p,i){
  var b=document.createElement('button');b.className='it';b.dataset.c=p[0];b.dataset.i=i;
  b.innerHTML='<img loading="lazy" src="images/'+p[1]+'.jpg" alt="'+p[2]+'"><span>'+p[2]+'</span>';
  g.appendChild(b);
});
function filt(f){
  document.querySelectorAll('#tabs button').forEach(function(t){t.classList.toggle('on',t.dataset.f===f)});
  g.querySelectorAll('.it').forEach(function(b){b.hidden=!(f==='all'||b.dataset.c===f)});
}
document.getElementById('tabs').addEventListener('click',function(e){if(e.target.dataset.f)filt(e.target.dataset.f)});
document.querySelectorAll('.cats a').forEach(function(a){a.addEventListener('click',function(){filt(a.dataset.f)})});

var lb=document.getElementById('lb'),li=document.getElementById('lbi'),la=document.getElementById('lba');
function vis(){return [].filter.call(g.querySelectorAll('.it'),function(b){return !b.hidden})}
function show(n){
  cur=vis();idx=(n+cur.length)%cur.length;var p=P[cur[idx].dataset.i];
  li.src='images/'+p[1]+'.jpg';li.alt=p[2];
  la.href='https://wa.me/919413001153?text='+encodeURIComponent('Hello, I am interested in: '+p[2]+' (Nilkanth Cloth Store website)');
}
g.addEventListener('click',function(e){var b=e.target.closest('.it');if(!b)return;cur=vis();show(cur.indexOf(b));lb.hidden=false;document.body.style.overflow='hidden'});
function close(){lb.hidden=true;document.body.style.overflow=''}
document.getElementById('lbx').onclick=close;
document.getElementById('lbp').onclick=function(){show(idx-1)};
document.getElementById('lbn').onclick=function(){show(idx+1)};
lb.addEventListener('click',function(e){if(e.target===lb)close()});
document.addEventListener('keydown',function(e){if(lb.hidden)return;if(e.key==='Escape')close();if(e.key==='ArrowLeft')show(idx-1);if(e.key==='ArrowRight')show(idx+1)});

var nav=document.getElementById('nav'),bg=document.getElementById('burger');
bg.onclick=function(){var o=nav.classList.toggle('open');bg.setAttribute('aria-expanded',o)};
nav.addEventListener('click',function(e){if(e.target.tagName==='A'){nav.classList.remove('open');bg.setAttribute('aria-expanded','false')}});

document.getElementById('form').addEventListener('submit',function(e){
  e.preventDefault();var f=e.target;
  var t='Hello Nilkanth Cloth Store,%0AName: '+encodeURIComponent(f.n.value)+'%0APhone: '+encodeURIComponent(f.p.value)+'%0ALooking for: '+encodeURIComponent(f.t.value)+'%0AMessage: '+encodeURIComponent(f.m.value||'-');
  window.open('https://wa.me/919413001153?text='+t,'_blank');
});
document.getElementById('yr').textContent=new Date().getFullYear();
})();
