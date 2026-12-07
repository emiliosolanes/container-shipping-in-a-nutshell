// ISO 6346 check digit
module.exports=function(code){const v={};let n=10;for(const c of 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'){if(n%11===0)n++;v[c]=n++;}
let s=0;[...code].forEach((c,i)=>{s+=(/\d/.test(c)?+c:v[c])*2**i});return (s%11)%10;}
