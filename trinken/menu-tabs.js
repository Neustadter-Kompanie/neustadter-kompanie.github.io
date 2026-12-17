/* Gemeinsame Artikel-Reiter für Karte, Konto und Kasse. */
(function(){
  const order=["Alkoholfrei","Alkoholisch","Essen"];
  function labelFor(category) {
    const name=String(category||"Getränke").trim()||"Getränke";
    return name.toLocaleLowerCase("de-DE")==="snacks" ? "Essen" : name;
  }
  window.nkProductTabs=function(group,grid){
    let selected="";
    let entries=[];
    function show(label){
      selected=label;
      for(const button of group.children)button.setAttribute("aria-pressed",String(button.dataset.category===label));
      for(const item of entries)item.element.hidden=item.label!==label;
    }
    function render(products){
      const focused=document.activeElement?.dataset.category;
      entries=products.map(item=>({element:item.element,label:labelFor(item.category)}));
      const labels=[...new Set(entries.map(item=>item.label))];
      const categories=[...order.filter(x=>labels.includes(x)),...labels.filter(x=>!order.includes(x))];
      group.replaceChildren();
      grid.replaceChildren(...entries.map(item=>item.element));
      group.hidden=categories.length<=1;
      for(const category of categories){
        const button=document.createElement("button");
        button.type="button";button.dataset.category=category;
        button.textContent=category;
        button.addEventListener("click",()=>show(category));
        group.append(button);
      }
      show(categories.includes(selected)?selected:(categories[0]||selected));
      if(!group.hidden&&focused){
        const next=[...group.children].find(button=>button.dataset.category===focused);
        if(next)next.focus();
      }
    }
    return {render};
  };
})();
