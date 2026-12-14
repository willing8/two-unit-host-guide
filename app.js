(function(){
  var state={listings:null,channels:null,task:null};
  document.querySelectorAll('.opt').forEach(function(btn){
    btn.addEventListener('click',function(){
      var q=btn.getAttribute('data-q');
      document.querySelectorAll('.opt[data-q="'+q+'"]').forEach(function(b){b.setAttribute('aria-pressed','false');});
      btn.setAttribute('aria-pressed','true');
      state[q]=btn.getAttribute('data-v');
      render();
    });
  });
  function render(){
    if(!state.listings||!state.channels||!state.task)return;
    var title,body,ctaText,ctaHref,ctaAff;
    if(state.task==='direct'){
      title='You need a direct-booking website first';
      body='With '+state.listings+' listing(s), a no-code booking site is the fastest way to take commission-free reservations from repeat guests and social media. Lodgify Starter (up to 2 properties, from $26/month billed annually) is built for exactly this. Hospitable also offers direct booking, but only from its Professional plan ($59/month).';
      ctaText='See Lodgify plans';ctaHref='https://www.lodgify.com/pricing/';ctaAff='lodgify';
    }else if(state.task==='pricing'){
      title='You need dynamic pricing without another subscription';
      body='Hospitable includes dynamic pricing in every paid plan. The Host plan ($29/month for 1 property, $39 for 2) covers a side-hustle portfolio, and the free Essentials plan lets you sync calendars and messages before you pay anything.';
      ctaText='See Hospitable pricing';ctaHref='https://hospitable.com/pricing';ctaAff='hospitable';
    }else if(state.listings==='3+'||state.channels==='3+'){
      title='You are outgrowing side-hustle tools';
      body='With 3+ listings or channels, compare a full property management system. Hostaway is quote-based (its form starts at 2 listings) and built for growing portfolios. Hospitable Professional ($59/month, 2 properties included) is the transparent-price alternative.';
      ctaText='Compare all three tools';ctaHref='compare.html';ctaAff='internal-compare';
    }else{
      title='Start free: calendar + inbox sync for 1-2 listings';
      body='Most 1-2 listing hosts do not need a full PMS yet. Hospitable Essentials is free with unlimited properties, all booking channels and a unified inbox. Upgrade to Host ($29/month) only when automated guest messages and dynamic pricing save you real hours.';
      ctaText='Start with Hospitable Essentials (free)';ctaHref='https://hospitable.com/pricing';ctaAff='hospitable';
    }
    var r=document.getElementById('result');
    r.innerHTML='<h3>'+title+'</h3><p>'+body+'</p><p><a class="btn block" data-affiliate="'+ctaAff+'" rel="sponsored nofollow noopener" href="'+ctaHref+'">'+ctaText+'</a></p><p class="small">Prices checked December 14, 2026. Always confirm current pricing on the official site before subscribing.</p>';
    r.classList.add('show');
    r.scrollIntoView({behavior:'smooth',block:'nearest'});
  }
})();
