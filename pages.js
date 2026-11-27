document.querySelectorAll('.project-row').forEach((row)=>{
  row.addEventListener('pointerenter',()=>row.classList.add('is-hovered'));
  row.addEventListener('pointerleave',()=>row.classList.remove('is-hovered'));
  row.addEventListener('focusin',()=>row.classList.add('is-hovered'));
  row.addEventListener('focusout',(event)=>{if(!row.contains(event.relatedTarget))row.classList.remove('is-hovered')});
  // Project URLs will be assigned from the user's Google Sheet in the next step.
  row.addEventListener('click',(event)=>{
    const target=row.dataset.projectUrl;
    if(!target){event.preventDefault();}
  });
});
