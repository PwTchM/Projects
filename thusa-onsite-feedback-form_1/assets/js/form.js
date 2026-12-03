(function(){
  var questions = [
    {key:"Neatness", title:"Neatness",
     text:"How neat and organised does our resource keep your site (server room, cabinets, cabling, workspace)?"},
    {key:"Proactivity", title:"Proactivity",
     text:"How well does our resource spot issues and act on them before you have to ask?"},
    {key:"Onsite Resource", title:"Onsite resource",
     text:"How reliable and professional is our resource, and how clearly do they communicate with your staff?"},
    {key:"Overall Satisfaction", title:"Overall satisfaction",
     text:"How satisfied are you with Thusa's onsite service overall?"}
  ];
  var labels = {1:"Poor",2:"Fair",3:"Good",4:"Very good",5:"Excellent"};
  var wrap = document.getElementById('questions');

  questions.forEach(function(q,i){
    var id = 'q'+(i+1);
    var html = '<div class="q" id="'+id+'-box"><div class="q-head"><span class="dot">'+(i+1)+'</span><div><h3>'+q.title+' <span class="req">*</span></h3><p>'+q.text+'</p></div></div><div class="rating" role="radiogroup" aria-label="'+q.title+'">';
    for(var n=1;n<=5;n++){
      html += '<input type="radio" id="'+id+'-'+n+'" name="'+q.key+' (1-5)" value="'+n+'"><label for="'+id+'-'+n+'">'+n+'<small>'+labels[n]+'</small></label>';
    }
    html += '</div><div class="err-msg">Please select a rating.</div></div>';
    wrap.insertAdjacentHTML('beforeend', html);
  });

  wrap.addEventListener('change', function(e){
    var box = e.target.closest('.q'); if(box) box.classList.remove('error');
  });
  if(/[?&]sent=1/.test(location.search)){ document.getElementById('fbForm').style.display='none'; document.getElementById('thanks').style.display='block'; }
  document.getElementById('yr').textContent = new Date().getFullYear();

  var form = document.getElementById('fbForm');
  form.addEventListener('submit', function(e){
    e.preventDefault();
    var ok = true, first = null;

    ['company','name'].forEach(function(id){
      var el = document.getElementById(id);
      if(!el.value.trim()){ ok=false; el.style.borderColor='#c62828'; first = first || el; }
      else el.style.borderColor='';
    });
    var em = document.getElementById('email');
    if(em.value && !em.checkValidity()){ ok=false; em.style.borderColor='#c62828'; first = first || em; } else em.style.borderColor='';

    questions.forEach(function(q,i){
      var box = document.getElementById('q'+(i+1)+'-box');
      if(!box.querySelector('input:checked')){ ok=false; box.classList.add('error'); first = first || box; }
    });
    if(!ok){ first.scrollIntoView({behavior:'smooth',block:'center'}); return; }

    var btn = document.getElementById('submitBtn');
    var fail = document.getElementById('failMsg');
    function showFail(msg){
      btn.disabled=false; btn.textContent='Submit feedback';
      fail.innerHTML = msg; fail.style.display='block';
      fail.scrollIntoView({behavior:'smooth',block:'center'});
    }

    // FormSubmit cannot accept submissions from a page opened directly from disk (file://)
    if(location.protocol === 'file:'){
      showFail('This form must be opened from a website (http/https), not directly from your computer. ' +
               'Upload the folder to your web host, or test it with a local web server.');
      return;
    }

    btn.disabled = true; btn.textContent = 'Sending...';
    fail.style.display='none';

    // Redirect target for the standard (non-AJAX) fallback
    var next = form.querySelector('input[name="_next"]');
    if(!next){ next=document.createElement('input'); next.type='hidden'; next.name='_next'; form.appendChild(next); }
    next.value = location.href.split('#')[0].split('?')[0] + '?sent=1';

    var data = {};
    new FormData(form).forEach(function(v,k){ if(k!=='_next') data[k]=v; });

    fetch('https://formsubmit.co/ajax/farai.pawandiwa@thusa.co.za', {
      method:'POST',
      headers:{'Content-Type':'application/json','Accept':'application/json'},
      body: JSON.stringify(data)
    }).then(function(r){ return r.json().catch(function(){ return {success:false, message:'HTTP '+r.status}; }); })
      .then(function(res){
        if(res && (res.success === true || res.success === 'true')){
          form.style.display='none';
          document.getElementById('thanks').style.display='block';
          window.scrollTo({top:0,behavior:'smooth'});
          return;
        }
        var m = (res && res.message) ? String(res.message) : '';
        if(/activat/i.test(m)){
          showFail('This form has not been activated yet. Please check the inbox of farai.pawandiwa@thusa.co.za ' +
                   'for the FormSubmit activation email, click <b>Activate Form</b>, then submit again.');
        } else {
          // Fall back to a standard form post (works where AJAX is blocked)
          form.submit();
        }
      })
      .catch(function(){
        // Network/CORS/firewall issue with AJAX - fall back to a standard form post
        form.submit();
      });
  });
})();
