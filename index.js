const nav_button = document.querySelector(".menu-listbutton");
const nav_bar =document.querySelector(".navigation-bar");

    nav_button.addEventListener('click',function(){
        nav_bar.classList.toggle("is-open");
        const isOpen=nav_bar.classList.contains("is-open");
        nav_button.setAttribute("aria-expanded",isOpen);
    });
