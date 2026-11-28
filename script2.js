//destinations
let destNum=document.getElementById('destNum');
let visitNum=document.getElementById('visitNum');
let visitedBut=document.querySelectorAll('.visitedBut');
let toVisit=document.querySelectorAll('.toVisit');
let count = Number(localStorage.getItem('visitCount')) || 0;
let count2 = Number(localStorage.getItem('destCount')) || 0;
for(let i=0; i<visitedBut.length; i++){
    if(localStorage.getItem('visited-'+i) =='true'){
        visitedBut[i].classList.add('active')
}};
for(let i=0; i<toVisit.length; i++){
    if(localStorage.getItem('toVisit-'+i)=='true'){
        toVisit[i].classList.add('active')
}};
for(let i=0;i<visitedBut.length;i++){
    visitedBut[i].addEventListener('click',function(){
        visitedBut[i].classList.toggle('active');
        if(visitedBut[i].classList.contains('active')){
            count+=1
        }  else{
            count-=1
        }
        localStorage.setItem('visited-'+i,visitedBut[i].classList.contains('active'));
        localStorage.setItem('visitCount', count); 
})};
for(let i=0;i<toVisit.length;i++){
    toVisit[i].addEventListener('click',function(){
        toVisit[i].classList.toggle('active');
        if (toVisit[i].classList.contains('active')) {
            count2 += 1;
        } else {
            count2 -= 1;
        }
        localStorage.setItem('toVisit-'+i,toVisit[i].classList.contains('active'));
        localStorage.setItem('destCount', count2);
})};
let resetAll=document.getElementById('resetAll');
resetAll.addEventListener('click',function(){
    count=0;
    count2=0;
    localStorage.setItem('visitCount',0);
    localStorage.setItem('destCount',0);
    for(let i=0;i<visitedBut.length;i++){
        localStorage.removeItem('visited-'+i);
        visitedBut[i].classList.remove('active');
    }
    for(let i=0;i<toVisit.length;i++){
        localStorage.removeItem('toVisit-'+i);
        toVisit[i].classList.remove('active');
}});