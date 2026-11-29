/* Local-only initialization of the captured Slick presentation plugin. No KMK APIs. */
(()=>{
  function init(){
    document.querySelectorAll('.filter-elements').forEach(row=>{
      if(!row.querySelector('#login-holder'))return;
      row.classList.remove('hidden');
      function choose(mode){row.querySelectorAll(':scope>.box').forEach(box=>box.hidden=!box.matches(mode));document.querySelectorAll('.filter-buttons[data-filter]').forEach(button=>button.classList.toggle('active-form',button.dataset.filter===mode));}
      choose((document.body.dataset.previewRoute||location.pathname).split('?')[0]==='/kayitol'?'.register':'.login');
      document.querySelectorAll('.filter-buttons[data-filter]').forEach(button=>button.addEventListener('click',event=>{event.preventDefault();choose(button.dataset.filter);}));
    });
    const jq=window.jQuery;if(!jq?.fn?.slick)return;
    const main=jq('.product-image-slider'),thumbs=jq('.product-image-slider-thumbnails');
    if(!main.length)return;
    main.slick({dots:false,fade:true,slidesToShow:1,slidesToScroll:1,adaptiveHeight:true,asNavFor:thumbs,infinite:false});
    thumbs.slick({slidesToShow:4,slidesToScroll:1,asNavFor:main,dots:false,focusOnSelect:true,infinite:false});
    document.body.dataset.previewGallery='slick';
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
