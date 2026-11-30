var m=document.getElementById('menu'),u=document.getElementById('nav');
m.onclick=function(){u.classList.toggle('open')};
var r=document.getElementById('role');
if(r){var w=['AI Enthusiast','Python Developer','Web Developer','Django Developer'],i=0,c=0,d=false;
(function t(){var s=w[i];r.textContent=s.slice(0,c);
if(!d&&c<s.length){c++;setTimeout(t,90)}else if(!d){d=true;setTimeout(t,1300)}
else if(c>0){c--;setTimeout(t,45)}else{d=false;i=(i+1)%w.length;setTimeout(t,300)}})()}
var f=document.getElementById('cf');
if(f)f.onsubmit=function(e){e.preventDefault();
var n=f.name.value,em=f.email.value,ms=f.msg.value;
location.href='mailto:sachingowda177143@gmail.com?subject='+encodeURIComponent('Portfolio message from '+n)+'&body='+encodeURIComponent(ms+'\n\nFrom: '+n+' ('+em+')');
document.getElementById('ok').textContent='Opening your email app to send the message…'};