const menuIcon= document.querySelector("#menu-icon");
const navlinks =document.querySelector(".nav-links");
const btnGithub=document.getElementById("github-btn")
menuIcon.onclick = () => {
     navlinks.classList.toggle('active');
}

btnGithub.onclick = () => {
     window.location.href="https://github.com/Rago-B"
}