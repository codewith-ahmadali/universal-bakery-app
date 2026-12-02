const menubuttons= document.querySelectorAll('.menu-button');
const toastblock = document.querySelector('.toast');
const showBtn = document.querySelector('.showBtn');
const hideBtn = document.querySelector('.hideBtn');
const checkBoxBg = document.querySelector('.checkOutBg');
const checkList = document.querySelector('.listWrapper');
const removeBtn = document.querySelector('.remove');
const basketBtn = document.querySelector('.basketLink');
let countItem = 0;
let showList = false;

menubuttons.forEach(function(button){
    button.addEventListener('click',function(){
    countItem++;
    if(countItem===1){
    showList=true;
    const paraHead = document.createElement('p');
    paraHead.textContent=`Item Name`;
    paraHead.style.backgroundColor='rgb(123, 48, 48)';
    checkList.appendChild(paraHead);
    }
    const para = document.createElement('p');
    let item= button.value;
    para.textContent=button.value;
    checkList.appendChild(para);
    toastblock.textContent=`${item} added to basket`;
    toastblock.classList.add('show');

    setTimeout(function(){
        toastblock.classList.remove('show');
    },3000);
});
});

showBtn.addEventListener('click',()=>{
    checkBoxBg.classList.add('show');
    showBtn.classList.add('hide');
    if(countItem>=1){
        isShow();
    }
})

basketBtn.addEventListener('click',()=>{
    checkBoxBg.classList.add('show');
    showBtn.classList.add('hide');
    if(countItem>=1){
        isShow();
    }
})

hideBtn.addEventListener('click', () =>{
    removeList();
    checkBoxBg.classList.remove('show');
    showBtn.classList.remove('hide');
})

removeBtn.addEventListener('click',() =>{
    checkList.innerHTML='';
    removeList();
    countItem=0;
})

function isShow(){
    if(showList){
        checkList.classList.add('show');
    }
}

function removeList(){
    checkList.classList.remove('show');
}