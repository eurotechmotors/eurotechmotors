/* Eurotech Motor's: año del pie de página y botón "Copiar correo". */
document.getElementById('yr').textContent=new Date().getFullYear();
var b=document.getElementById('cp');
b.addEventListener('click',function(){
  var t='eurotechmotors206@gmail.com',ok=function(){b.textContent='Copiado';setTimeout(function(){b.textContent='Copiar correo'},1800)};
  try{navigator.clipboard.writeText(t).then(ok,function(){})}catch(e){}
});
