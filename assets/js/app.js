const cl = console.log;

const sidebar = document.getElementById('sidebar')
const sidebarclose = document.getElementById('sidebarclose')
const SideBarOpen = document.getElementById('SideBarOpen')
const backDrop = document.getElementById('backDrop')

function onsidebartoggle(){
    sidebar.classList.toggle('active')
    backDrop.classList.toggle('active')
}


SideBarOpen.addEventListener("click", onsidebartoggle)
sidebarclose.addEventListener("click", onsidebartoggle)
backDrop.addEventListener('click',onsidebartoggle)