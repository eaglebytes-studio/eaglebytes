(function(global){
  'use strict';
  const allowedEvents=new Set([
    'form_start','form_submit','generate_lead','whatsapp_click',
    'phone_click','email_click','portfolio_view','service_view',
    'pricing_view','solutions_view'
  ]);
  let consentGranted=false;
  global.EaglebytesAnalytics={
    setConsent(value){consentGranted=value===true},
    track(name){
      if(!consentGranted||!allowedEvents.has(name)||typeof global.gtag!=='function')return false;
      global.gtag('event',name);
      return true
    }
  }
})(window);
