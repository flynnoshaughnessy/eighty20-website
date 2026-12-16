(()=>{
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 document.querySelectorAll('#faq details').forEach(row=>{
   const title=row.querySelector('summary'),answer=row.querySelector('p')
   let anim,fade,intent
   function settle(){
     if(!anim)return
     row.open=intent
     anim.cancel();fade.cancel()
     anim=fade=null
     row.classList.remove('gliding','closingAnswer')
   }
   title.addEventListener('click',event=>{
     if(reduced.matches)return
     event.preventDefault()
     const opening=anim?!intent:!row.open
     const height=row.getBoundingClientRect().height
     const opacity=row.open?getComputedStyle(answer).opacity:0
     if(anim){anim.cancel();fade.cancel()}
     intent=opening
     row.classList.add('gliding')
     row.classList.toggle('closingAnswer',!opening)
     row.open=opening
     const target=row.getBoundingClientRect().height
     row.open=true
     const options={duration:opening?440:365,easing:'cubic-bezier(.25,.65,.25,1)',fill:'both'}
     anim=row.animate([{height:height+'px'},{height:target+'px'}],options)
     fade=answer.animate([{opacity:opacity},{opacity:opening?1:0}],{...options,easing:opening?'ease-in':'ease-out'})
     const current=anim
     current.onfinish=()=>{if(anim===current)settle()}
   })
   window.addEventListener('resize',settle)
   reduced.addEventListener('change',settle)
 })
})()
