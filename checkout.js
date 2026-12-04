(()=>{'use strict';
const form=document.querySelector('#checkout'),summary=document.querySelector('#summary'),next=document.querySelector('#next'),payment=document.querySelector('#payment'),result=document.querySelector('#demo-result');
let cart=[];try{cart=JSON.parse(localStorage.getItem('aymelek_cart')||'[]');if(!Array.isArray(cart))cart=[]}catch(e){}
const valid=cart.filter(x=>Number.isInteger(Number(x.id))&&Number(x.qty)>0&&Number(x.qty)<=99);
const count=valid.reduce((n,x)=>n+Number(x.qty),0);
summary.textContent=count?count+' ürün sepetinizde. Bu işlem yalnızca DEMO; ücret tahsil edilmez.':'Sepetiniz boş. Ürün seçmek için mağazaya dönün.';
next.disabled=!count;
const actions=document.createElement('div');actions.id='demo-actions';actions.innerHTML='<p class="note">DEMO TESTİ — Gerçek ödeme yapılmaz, kart bilgisi istenmez.</p><button type="button" id="demo-success">Başarılı ödemeyi dene</button><button type="button" id="demo-fail">Başarısız ödemeyi dene</button><button type="button" id="demo-cancel">İptal et</button><button type="button" id="demo-retry" hidden>Tekrar dene</button>';
payment.querySelector('#pay').replaceWith(actions);
const status=document.createElement('p');status.id='demo-result';status.setAttribute('role','status');status.setAttribute('aria-live','polite');actions.after(status);
const oldError=document.querySelector('#pay-error');if(oldError)oldError.remove();
const buttons=['demo-success','demo-fail','demo-cancel'].map(id=>document.getElementById(id));const retry=document.getElementById('demo-retry');
function finish(kind){if(!count)return;const messages={success:'✓ Demo ödeme başarılı! Test siparişiniz oluşturuldu. Gerçek ücret alınmadı.',fail:'Demo ödeme başarısız. Hiçbir ücret alınmadı.',cancel:'Demo ödeme iptal edildi. Hiçbir ücret alınmadı.'};status.textContent=messages[kind];status.className=kind==='success'?'note':'error';buttons.forEach(b=>b.hidden=true);retry.hidden=false;
if(kind==='success'){const order={id:'DEMO-'+Date.now().toString(36).toUpperCase(),createdAt:new Date().toISOString(),status:'demo-success',items:valid.map(x=>({id:Number(x.id),qty:Number(x.qty)}))};try{const orders=JSON.parse(localStorage.getItem('aymelek_demo_orders')||'[]');localStorage.setItem('aymelek_demo_orders',JSON.stringify([order,...(Array.isArray(orders)?orders:[])].slice(0,30)));localStorage.removeItem('aymelek_cart')}catch(e){}status.textContent+=' Sipariş numarası: '+order.id+'.';}}
form.addEventListener('submit',e=>{e.preventDefault();if(!count||!form.reportValidity())return;payment.classList.remove('hidden');next.hidden=true;payment.scrollIntoView({behavior:'smooth',block:'start'});});
buttons.forEach((b,i)=>b.addEventListener('click',()=>finish(['success','fail','cancel'][i])));
retry.addEventListener('click',()=>{status.textContent='';retry.hidden=true;buttons.forEach(b=>b.hidden=false);});
})();