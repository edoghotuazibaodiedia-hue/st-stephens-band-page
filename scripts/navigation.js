const menuBtn = document.getElementById("menu_btn")
const menu = document.getElementById("aside")

menu.style.display = "none"

function showMenu(){
    menu.classList.add("showMenu")
    menu.style.display = "block"
}

function hideMenu(){
    menu.classList.remove("showMenu")
    menu.style.display = "none"
}

function toggleMenu(){
    if(menu.style.display === "none"){
        showMenu()
    } else{
        hideMenu()
    }
}