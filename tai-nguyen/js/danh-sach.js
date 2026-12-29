(async function(){
 const grid=document.querySelector('[data-place-grid]');
 if(!grid)return;
 const search=document.querySelector('[data-place-search]');
 const base=document.body.dataset.base || './';
 try{
  const response=await fetch(base+'du-lieu/dia-danh.json');
  if(!response.ok) throw new Error('Không tải được dữ liệu địa danh');
  const places=await response.json();
  function render(q=''){
   const filtered=places.filter(p=>(p.name+' '+p.category+' '+p.summary).toLowerCase().includes(q.toLowerCase()));
   grid.innerHTML=filtered.length?filtered.map(p=>`
    <article class="card">
      <div class="card-visual"><span>✦</span></div>
      <div class="card-body">
       <div class="tag">${p.category||'Địa danh'}</div>
       <h3>${escapeHtml(p.name)}</h3>
       <p>${escapeHtml(p.summary||'Thông tin đang được cập nhật.')}</p>
       <a class="button" href="${base+ p.slug}">Khám phá địa danh →</a>
      </div>
    </article>`).join(''):'<div class="empty">Chưa tìm thấy địa danh phù hợp.</div>';
  }
  function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
  render();
  if(search)search.addEventListener('input',e=>render(e.target.value));
 }catch(e){grid.innerHTML='<div class="empty">Danh mục đang được cập nhật. Vui lòng thử lại sau.</div>';}
})();
