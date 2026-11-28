//index
let date=document.getElementById('dates');
let today = new Date();
day=today.getDate();
day.className='ii';

let year=today.getFullYear();
let yearHtm=document.getElementById('month-year');
let month=today.getMonth();
let months=['January','February','March','April','May','June','July','August','September','October','November','December'];
let monthName=months[month];
let divMonth=document.createElement('div');
divMonth.className='month';
divMonth.textContent=monthName;
yearHtm.append(divMonth);
let divYear=document.createElement('div');
divYear.className='year';
divYear.textContent=year;
yearHtm.append(divYear);
let lastDay = new Date(year, month+1 , 0);
let daysCount = lastDay.getDate();
for(let i=1;i<=daysCount;i++){
    let newDate=document.createElement('div');
    newDate.className='date';
    newDate.textContent=i;
    if(i === day && month === today.getMonth() && year === today.getFullYear()){
        newDate.className = 'ii'
    };
    date.append(newDate);
};
let prev=document.getElementById('prev');
prev.addEventListener('click',function(){
    month = month - 1;
    if(month<0){
        month=11;
        year-=1
    }
    let lastDay = new Date(year, month+1 , 0);
    let daysCount = lastDay.getDate();
    date.innerHTML = '';
    for(let i=1;i<=daysCount;i++){
        let newDate=document.createElement('div');
        newDate.className='date';
        newDate.textContent=i;
        if(i === day && month === today.getMonth() && year === today.getFullYear()){
            newDate.className = 'ii'
        };
        date.append(newDate);
    };
    divMonth.remove();
    divYear.remove();
    divMonth=document.createElement('div');
    divMonth.className='month';
    divMonth.textContent=months[month];
    yearHtm.append(divMonth);
    divYear=document.createElement('div');
    divYear.className='year';
    divYear.textContent=year;
    yearHtm.append(divYear);
});

let next=document.getElementById('next');
next.addEventListener('click',function(){
    month=month+1;
    if(month>11){
        month=0;
        year+=1
    }
    let lastDay = new Date(year, month+1 , 0);
    let daysCount = lastDay.getDate();
    date.innerHTML = '';
    for(let i=1;i<=daysCount;i++){
        let newDate=document.createElement('div');
        newDate.className='date';
        newDate.textContent=i;
        if(i === day && month === today.getMonth() && year === today.getFullYear()){
            newDate.className = 'ii'
        };
        date.append(newDate);
    };
    divMonth.remove();
    divYear.remove();
    divMonth=document.createElement('div');
    divMonth.className='month';
    divMonth.textContent=months[month];
    yearHtm.append(divMonth);
    divYear=document.createElement('div');
    divYear.className='year';
    divYear.textContent=year;
    yearHtm.append(divYear);
});
let destNum = document.getElementById('destNum');
let visitNum = document.getElementById('visitNum');
destNum.textContent = localStorage.getItem('destCount') || 0;
visitNum.textContent = localStorage.getItem('visitCount') || 0;