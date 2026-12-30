/* ===== GOOGLE ADSENSE =====
   Khi AdSense duyệt, chỉ cần dán mã nhà xuất bản vào giữa hai dấu nháy dưới đây,
   ví dụ: var ADSENSE_CLIENT = "ca-pub-1234567890123456";
   (Tuỳ chọn) dán mã từng ô quảng cáo (data-ad-slot) vào ADSENSE_SLOTS.
   Để trống thì trang không hiện ô quảng cáo nào. */
var ADSENSE_CLIENT = "";
var ADSENSE_SLOTS = { top: "", middle: "", bottom: "" };

(function(){
  if(!ADSENSE_CLIENT) return;
  var s=document.createElement('script');
  s.async=true;s.crossOrigin='anonymous';
  s.src='https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client='+encodeURIComponent(ADSENSE_CLIENT);
  document.head.appendChild(s);
  document.querySelectorAll('.ad-slot[data-pos]').forEach(function(box){
    var slot=ADSENSE_SLOTS[box.getAttribute('data-pos')]||'';
    if(!slot) return; /* chưa có mã ô: để Google Auto ads tự đặt quảng cáo */
    box.innerHTML='<div class="ad-label">Advertisement</div><ins class="adsbygoogle" style="display:block" data-ad-client="'+ADSENSE_CLIENT+'" data-ad-slot="'+slot+'" data-ad-format="auto" data-full-width-responsive="true"></ins>';
    (window.adsbygoogle=window.adsbygoogle||[]).push({});
  });
})();

/* Video: bấm ảnh mới tải trình phát YouTube (trang nhẹ, nhanh) */
document.querySelectorAll('.vid button[data-id]').forEach(function(b){
  b.addEventListener('click',function(){
    var f=document.createElement('iframe');
    f.src='https://www.youtube-nocookie.com/embed/'+b.dataset.id+'?autoplay=1&rel=0';
    f.allow='autoplay; encrypted-media; picture-in-picture';f.allowFullscreen=true;f.title=b.getAttribute('aria-label')||'Video';
    b.replaceWith(f);
  });
});
document.querySelectorAll('[data-year]').forEach(function(e){e.textContent=new Date().getFullYear();});
