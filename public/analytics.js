(function(global){
  'use strict';
  const allowedEvents=new Set([
    'form_start','form_submit','generate_lead','whatsapp_click',
    'phone_click','email_click','portfolio_view','service_view','contact_cta_click',
    'solutions_view','pricing_view'
  ]);
  let consentGranted=false;
  global.EaglebytesAnalytics={
    setConsent(value){consentGranted=value===true},
    takeEnquiryContext(){
      const url=new URL(global.location.href);
      if(!url.searchParams.has('enquiry'))return null;
      const enquiry=url.searchParams.get('enquiry')||'';
      url.searchParams.delete('enquiry');
      global.history.replaceState(global.history.state,'',`${url.pathname}${url.search}${url.hash}`);
      return enquiry
    },
    track(name){
      if(!consentGranted||!allowedEvents.has(name)||typeof global.gtag!=='function')return false;
      global.gtag('event',name);
      return true
    }
  }
})(window);
