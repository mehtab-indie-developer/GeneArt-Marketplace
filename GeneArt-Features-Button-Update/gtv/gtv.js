(()=>{'use strict';
const $=s=>document.querySelector(s);
const layout=$('#gtvLayout');
const toggle=$('#gtvMenuToggle');
const toast=$('#gtvToast');
let toastTimer=0;
function showNotice(message){
 toast.textContent=message;
 toast.classList.add('visible');
 window.clearTimeout(toastTimer);
 toastTimer=window.setTimeout(()=>toast.classList.remove('visible'),2300);
}
toggle.addEventListener('click',()=>{
 const collapsed=layout.classList.toggle('is-collapsed');
 toggle.setAttribute('aria-expanded',String(!collapsed));
});
$('#gtvSubmitVideo').addEventListener('click',()=>showNotice('Video submission will be added in the next stage.'));
document.querySelectorAll('[data-gtv-placeholder]').forEach(button=>{
 button.addEventListener('click',()=>{
  const label=button.dataset.gtvPlaceholder;
  if(label!=='Home')showNotice(label+' will be added in the next stage.');
  document.querySelectorAll('[data-gtv-placeholder]').forEach(item=>item.removeAttribute('aria-current'));
  button.setAttribute('aria-current','page');
 });
});
$('#gtvSearchForm').addEventListener('submit',event=>{
 event.preventDefault();
 showNotice('GTV search will be connected when the video catalogue is added.');
});
})();