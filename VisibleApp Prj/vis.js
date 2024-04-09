const c=document.getElementById("c");
const o=document.getElementById("o");
const d=document.getElementById("d");
const r=document.getElementById("r");
const i=document.getElementById("i");
const n=document.getElementById("n");
const codrin=document.getElementById("complete");

c.addEventListener("click",()=>{
  c.style.display="none";
  o.style.display="block";
});
o.addEventListener("click",()=>{
    o.style.display="none";
    d.style.display="block";
});
d.addEventListener("click",()=>{
    d.style.display="none";
    r.style.display="block";
});
r.addEventListener("click",()=>{
    r.style.display="none";
    i.style.display="block";
});
i.addEventListener("click",()=>{
    i.style.display="none";
    n.style.display="block";
});
n.addEventListener("click",()=>{
    n.style.display="none";
    codrin.style.display="block";
});
codrin.addEventListener("click",()=>{
    codrin.style.display="none";
    c.style.display="block";
});