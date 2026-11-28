/* ====== تنظیمات: این مقادیر را ویرایش کنید ====== */
const SITE={
  phone:"989120000000",      /* شماره واتساپ بدون + و صفر اول، مثال: 989121234567 */
  email:"info@example.com",
  github:{user:"YOUR-USERNAME",repo:"YOUR-REPO",branch:"main"}
};
/* ================================================= */
document.querySelectorAll('[data-aparat]').forEach(b=>{
  b.addEventListener('click',()=>{
    const id=b.dataset.aparat;if(!id||id.startsWith('HASH'))return alert('کد ویدیوی آپارات را در data-aparat همین باکس قرار دهید.');
    b.innerHTML='<iframe src="https://www.aparat.com/video/video/embed/videohash/'+encodeURIComponent(id)+'/vt/frame" allowfullscreen title="'+(b.dataset.title||'ویدیو')+'"></iframe>';
  },{once:true});
});
const f=document.getElementById('lead-form');
if(f){f.addEventListener('submit',e=>{e.preventDefault();
  const d=Object.fromEntries(new FormData(f));
  const t=`سلام، من ${d.name} هستم.%0Aخدمت مورد نیاز: ${d.service}%0Aشماره تماس: ${d.phone}%0Aتوضیحات: ${d.msg}`;
  if(d.channel==='email')location.href=`mailto:${SITE.email}?subject=${encodeURIComponent('درخواست مشاوره - '+d.service)}&body=${t.replace(/%0A/g,'%0D%0A')}`;
  else window.open(`https://wa.me/${SITE.phone}?text=${t}`,'_blank');
});}
document.querySelectorAll('[data-wa]').forEach(a=>a.href=`https://wa.me/${SITE.phone}`);
