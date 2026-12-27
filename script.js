document.querySelector('.menu-toggle')?.addEventListener('click',function(){const nav=document.querySelector('#nav');const open=nav.classList.toggle('open');this.setAttribute('aria-expanded',String(open));});document.querySelectorAll('footer small').forEach(el=>{el.innerHTML=el.innerHTML.replace('<span id="year"></span>',new Date().getFullYear());});
const contactForm=document.querySelector('#copycraft-contact-form');
contactForm?.addEventListener('submit',async(event)=>{
  event.preventDefault();
  const button=contactForm.querySelector('button[type="submit"]');
  const status=document.querySelector('#contact-status');
  button.disabled=true;
  button.textContent='Sending…';
  status.textContent='Sending your project inquiry…';
  try{
    const payload=Object.fromEntries(new FormData(contactForm).entries());
    const response=await fetch('https://mobyrvrdrsjepsmsqfof.supabase.co/functions/v1/copycraft-intake',{
      method:'POST',
      headers:{
        'Content-Type':'application/json',
        'apikey':'sb_publishable_z9HRVekmkW9-uKbwplzWuw_UmcSDfG_'
      },
      body:JSON.stringify(payload)
    });
    const result=await response.json();
    if(!response.ok) throw new Error(result.error||'We could not send your inquiry. Please try again.');
    contactForm.reset();
    status.textContent='Thanks! Your inquiry has been received by CopyCraft Studio.';
  }catch(error){
    status.textContent=error.message||'Something went wrong. Please try again.';
  }finally{
    button.disabled=false;
    button.textContent='Send project inquiry';
  }
});
