/* Galeri Demo · scripted player. Every run is identical: no real AI, no network. */
(function(){
  let token=0;
  const STOP=Symbol('stop');
  const $=(s,r=document)=>r.querySelector(s);
  const K={
    $, token:()=>token,
    // cancel-aware pause
    wait(ms){const t=token;return new Promise((res,rej)=>setTimeout(()=>t===token?res():rej(STOP),ms))},
    // create element from html, append to parent, keep chat scrolled to bottom
    add(parent,html){const d=document.createElement('div');d.innerHTML=html.trim();const e=d.firstElementChild;parent.appendChild(e);K.scroll(parent);return e},
    scroll(p){p=p||$('.body');if(p&&p.scrollTo)p.scrollTo({top:p.scrollHeight,behavior:'smooth'})},
    // type text into an element, char by char
    async type(el,text,speed=34){el.classList.remove('ph');el.innerHTML='<span></span><i class="caret"></i>';const s=el.firstChild;for(const ch of text){s.textContent+=ch;await K.wait(ch===' '?speed*.6:speed+(Math.random()<.08?110:0))}el.querySelector('.caret')?.remove()},
    // fake input bar: type, then "send" as a bubble
    async say(text,opts={}){const f=$('.inp .field');if(f){await K.type(f,text,opts.speed);await K.wait(350);f.classList.add('ph');f.textContent=f.dataset.ph||'Ketik pesan…'}
      return K.add($('.body'),`<div class="msg me">${text}<small>${opts.time||K.clock()}</small></div>`)},
    bot(html,opts={}){return K.add($('.body'),`<div class="msg bot">${html}<small>${opts.time||K.clock()}</small></div>`)},
    sys(text){return K.add($('.body'),`<div class="sys">${text}</div>`)},
    async think(label,ms=1600){const e=K.add($('.body'),`<div class="think"><div class="dots"><span></span><span></span><span></span></div>${label}</div>`);await K.wait(ms);e.remove();},
    card(html){return K.add($('.body'),`<div class="cardx">${html}</div>`)},
    clock(){return '09.4'+(1+(token%3))},
    // highlight step i in the .flow list (0-based); -1 clears
    step(i){document.querySelectorAll('.flow li').forEach((li,j)=>{li.classList.toggle('on',j===i);li.classList.toggle('done',i>=0&&j<i)})},
    // wire up: run(K) is the scripted story, reset() clears the screen
    play(run,reset){
      const idle=$('.idle'),bPlay=$('#play'),bAgain=$('#again');
      async function start(){token++;reset&&reset();K.step(-1);idle&&idle.classList.add('off');bPlay&&(bPlay.disabled=true);
        try{await run(K);K.step(99)}catch(e){if(e!==STOP)console.error(e)}
        finally{bPlay&&(bPlay.disabled=false)}}
      function stop(){token++;reset&&reset();K.step(-1);idle&&idle.classList.remove('off');bPlay&&(bPlay.disabled=false)}
      idle&&idle.querySelector('button').addEventListener('click',start);
      bPlay&&bPlay.addEventListener('click',start);
      bAgain&&bAgain.addEventListener('click',stop);
      reset&&reset();
      if(location.hash==='#auto')start(); // for headless screenshots
    }
  };
  window.K=K;
})();
