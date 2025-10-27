document.addEventListener('DOMContentLoaded', function(){
    const q = document.getElementById('q');
    const sort = document.getElementById('sort');
    const list = document.getElementById('list');

    function getItems(){
        return Array.from(list.querySelectorAll('.journey-item'));
    }

    function filterAndRender(){
        const term = q.value.trim().toLowerCase();
        let items = getItems();

        // filter
        items.forEach(li => {
            const title = (li.dataset.title || '').toLowerCase();
            const desc = (li.dataset.desc || '').toLowerCase();
            const matched = term === '' || title.includes(term) || desc.includes(term);
            li.style.display = matched ? '' : 'none';
        });

        // sort
        const order = sort.value;
        items.sort((a,b)=>{
            const ta = (a.dataset.title || '').toLowerCase();
            const tb = (b.dataset.title || '').toLowerCase();
            if(ta < tb) return order === 'title_asc' ? -1 : 1;
            if(ta > tb) return order === 'title_asc' ? 1 : -1;
            return 0;
        });

        // re-append in order
        items.forEach(li => list.appendChild(li));

        // show empty state
        const anyVisible = items.some(li => li.style.display !== 'none');
        let emptyNode = list.querySelector('.no-results');
        if(!anyVisible){
            if(!emptyNode){
                emptyNode = document.createElement('li');
                emptyNode.className = 'no-results';
                emptyNode.textContent = 'No items match your search.';
                list.appendChild(emptyNode);
            }
        } else if(emptyNode){
            emptyNode.remove();
        }
    }

    if(q) q.addEventListener('input', filterAndRender);
    if(sort) sort.addEventListener('change', filterAndRender);

    // initial
    filterAndRender();
});
