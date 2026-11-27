const menubuttons= document.querySelectorAll('.menu-button');
const toastblock = document.querySelector('.toast');

menubuttons.forEach(function(button){
    button.addEventListener('click',function(){
    let item= button.value;
    toastblock.textContent=`${item} added to basket`;
    toastblock.classList.add('show');

    setTimeout(function(){
        toastblock.classList.remove('show');
    },3000);
});
});
