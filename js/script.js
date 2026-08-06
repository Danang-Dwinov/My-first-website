const loginpage = document.getElementById("login-page");
const homepage = document.getElementById("home-page");
const profilepage = document.getElementById("profile-page");
const loginbtn = document.getElementById("login-submit-btn");
const signupbtn = document.getElementById("signup-submit-btn");
const homeToProfilebtn = document.getElementById("home-footer-profile");
const profileToHomebtn = document.getElementById("profile-footer-home");

const optionlogin = document.getElementById("opsi-login");
const optionsignup = document.getElementById("opsi-signup");
const formlogin = document.getElementById("form-login");
const formsignup = document.getElementById("form-signup");

const pagelatest = document.getElementById("page-latest");
const pageheadline = document.getElementById("page-headline");
const pagepopuler = document.getElementById("page-populer");
const pageeconomy = document.getElementById("page-economy");
const pagetecnology = document.getElementById("page-tecnology");
const pagemarket = document.getElementById("page-market");
const pagefinance = document.getElementById("page-finance");
const pagepolitics = document.getElementById("page-politics");
const pageai = document.getElementById("page-ai");
const pageworld = document.getElementById("page-world");
const pagesport = document.getElementById("page-sport");

const navlatestbtn = document.getElementById("nav-latest");
const navheadlinebtn = document.getElementById("nav-headline");
const navpopulerbtn = document.getElementById("nav-populer");
const naveconomybtn = document.getElementById("nav-economy");
const navtecnologybtn = document.getElementById("nav-tecnology");
const navmarketbtn = document.getElementById("nav-market");
const navfinancebtn = document.getElementById("nav-finance");
const navpoliticsbtn = document.getElementById("nav-politics");
const navaibtn = document.getElementById("nav-ai");
const navworldbtn = document.getElementById("nav-world");
const navsportbtn = document.getElementById("nav-sport");

const pageProfileToHomebtn = document.getElementById("profile-footer-home");

const btnFiturDetail= document.getElementById("button-click-detail");
const btnFiturFavorit= document.getElementById("button-click-favorit");
const btnFiturNotif= document.getElementById("button-click-notif");
const btnFiturPrivacy= document.getElementById("button-click-privacy");
const btnFiturHelp= document.getElementById("button-click-help");
const btnFiturAbout= document.getElementById("button-click-about");
const btnFiturLogout = document.getElementById("button-click-logout");

const detailpage = document.getElementById("page-detail-profile");
const favoritpage = document.getElementById("page-favorit-profile");
const notifpage = document.getElementById("page-notif-profile");
const privacypage = document.getElementById("page-privacy-profile");
const helppage = document.getElementById("page-help-profile");
const aboutpage = document.getElementById("page-about-profile");

const btnBackDetail = document.getElementById("link-back-detail");
const btnBackFavorit = document.getElementById("link-back-favorit");
const btnBackNotif = document.getElementById("link-back-notif");
const btnBackPrivacy = document.getElementById("link-back-privacy");
const btnBackHelp = document.getElementById("link-back-help");
const btnBackAbout = document.getElementById("link-back-about");

window.addEventListener("load", () => {
    alert("Website masih tahap perkembangan, lakukan Sign Up agar logika berjalan!.");
});

loginbtn.addEventListener("click",
function(event){
  event.preventDefault();
  loginpage.style.display="none";
  homepage.style.display="block";
});
signupbtn.addEventListener("click",
function(event){
  event.preventDefault();
  dataProfileHead();
  dataProfileDetail();
  loginpage.style.display="none";
  homepage.style.display="block";
});

optionlogin.addEventListener("click", function(){
  formlogin.style.display="block";
  formsignup.style.display="none";
  // set color//
  optionlogin.style.backgroundColor="red";
  optionlogin.style.color="white";
  
  optionsignup.style.backgroundColor="white";
  optionsignup.style.color="black";
});
optionsignup.addEventListener("click", function(){
  formlogin.style.display="none";
  formsignup.style.display="block";
  
  optionlogin.style.backgroundColor="white";
  optionlogin.style.color="black";
  
  optionsignup.style.backgroundColor="red";
  optionsignup.style.color="white";
});

navlatestbtn.addEventListener("click", 
function(){
  pagelatest.style.display="block";
  pageheadline.style.display="none";
  pagepopuler.style.display="none";
  pageeconomy.style.display="none";
  pagetecnology.style.display="none";
  pagemarket.style.display="none";
  pagefinance.style.display="none";
  pagepolitics.style.display="none";
  pageai.style.display="none";
  pageworld.style.display="none";
  pagesport.style.display="none";
});
navheadlinebtn.addEventListener("click", 
function(){
  pagelatest.style.display="none";
  pageheadline.style.display="block";
  pagepopuler.style.display="none";
  pageeconomy.style.display="none";
  pagetecnology.style.display="none";
  pagemarket.style.display="none";
  pagefinance.style.display="none";
  pagepolitics.style.display="none";
  pageai.style.display="none";
  pageworld.style.display="none";
  pagesport.style.display="none";
});
navpopulerbtn.addEventListener("click", 
function(){
  pagelatest.style.display="none";
  pageheadline.style.display="none";
  pagepopuler.style.display="block";
  pageeconomy.style.display="none";
  pagetecnology.style.display="none";
  pagemarket.style.display="none";
  pagefinance.style.display="none";
  pagepolitics.style.display="none";
  pageai.style.display="none";
  pageworld.style.display="none";
  pagesport.style.display="none";
});
naveconomybtn.addEventListener("click", 
function(){
  pagelatest.style.display="none";
  pageheadline.style.display="none";
  pagepopuler.style.display="none";
  pageeconomy.style.display="block";
  pagetecnology.style.display="none";
  pagemarket.style.display="none";
  pagefinance.style.display="none";
  pagepolitics.style.display="none";
  pageai.style.display="none";
  pageworld.style.display="none";
  pagesport.style.display="none";
});
navtecnologybtn.addEventListener("click", 
function(){
  pagelatest.style.display="none";
  pageheadline.style.display="none";
  pagepopuler.style.display="none";
  pageeconomy.style.display="none";
  pagetecnology.style.display="block";
  pagemarket.style.display="none";
  pagefinance.style.display="none";
  pagepolitics.style.display="none";
  pageai.style.display="none";
  pageworld.style.display="none";
  pagesport.style.display="none";
});
navmarketbtn.addEventListener("click", 
function(){
  pagelatest.style.display="none";
  pageheadline.style.display="none";
  pagepopuler.style.display="none";
  pageeconomy.style.display="none";
  pagetecnology.style.display="none";
  pagemarket.style.display="block";
  pagefinance.style.display="none";
  pagepolitics.style.display="none";
  pageai.style.display="none";
  pageworld.style.display="none";
  pagesport.style.display="none";
});
navfinancebtn.addEventListener("click", 
function(){
  pagelatest.style.display="none";
  pageheadline.style.display="none";
  pagepopuler.style.display="none";
  pageeconomy.style.display="none";
  pagetecnology.style.display="none";
  pagemarket.style.display="none";
  pagefinance.style.display="block";
  pagepolitics.style.display="none";
  pageai.style.display="none";
  pageworld.style.display="none";
  pagesport.style.display="none";
});
navpoliticsbtn.addEventListener("click", 
function(){
  pagelatest.style.display="none";
  pageheadline.style.display="none";
  pagepopuler.style.display="none";
  pageeconomy.style.display="none";
  pagetecnology.style.display="none";
  pagemarket.style.display="none";
  pagefinance.style.display="none";
  pagepolitics.style.display="block";
  pageai.style.display="none";
  pageworld.style.display="none";
  pagesport.style.display="none";
});
navaibtn.addEventListener("click", 
function(){
  pagelatest.style.display="none";
  pageheadline.style.display="none";
  pagepopuler.style.display="none";
  pageeconomy.style.display="none";
  pagetecnology.style.display="none";
  pagemarket.style.display="none";
  pagefinance.style.display="none";
  pagepolitics.style.display="none";
  pageai.style.display="block";
  pageworld.style.display="none";
  pagesport.style.display="none";
});
navworldbtn.addEventListener("click", 
function(){
  pagelatest.style.display="none";
  pageheadline.style.display="none";
  pagepopuler.style.display="none";
  pageeconomy.style.display="none";
  pagetecnology.style.display="none";
  pagemarket.style.display="none";
  pagefinance.style.display="none";
  pagepolitics.style.display="none";
  pageai.style.display="none";
  pageworld.style.display="block";
  pagesport.style.display="none";
});
navsportbtn.addEventListener("click", 
function(){
  pagelatest.style.display="none";
  pageheadline.style.display="none";
  pagepopuler.style.display="none";
  pageeconomy.style.display="none";
  pagetecnology.style.display="none";
  pagemarket.style.display="none";
  pagefinance.style.display="none";
  pagepolitics.style.display="none";
  pageai.style.display="none";
  pageworld.style.display="none";
  pagesport.style.display="block";
});

// Navigasi footer//
homeToProfilebtn.addEventListener("click", function(){
  homepage.style.display="none";
  profilepage.style.display="block";
});
profileToHomebtn.addEventListener("click", function(){
  homepage.style.display="block";
  profilepage.style.display="none";
});

btnFiturDetail.addEventListener("click", 
function(){
  detailpage.style.display="block";
  profilepage.style.display="none";
});
btnFiturFavorit.addEventListener("click", 
function(){
  favoritpage.style.display="block";
  profilepage.style.display="none";
});
btnFiturNotif.addEventListener("click", 
function(){
  notifpage.style.display="block";
  profilepage.style.display="none";
});
btnFiturPrivacy.addEventListener("click", 
function(){
  privacypage.style.display="block";
  profilepage.style.display="none";
});
btnFiturHelp.addEventListener("click", 
function(){
  helppage.style.display="block";
  profilepage.style.display="none";
});
btnFiturAbout.addEventListener("click", 
function(){
  aboutpage.style.display="block";
  profilepage.style.display="none";
});
btnFiturLogout.addEventListener("click", 
function(){
  loginpage.style.display="block";
  profilepage.style.display="none";
});

btnBackDetail.addEventListener("click", 
function(){
  detailpage.style.display="none";
  profilepage.style.display="block";
});
btnBackFavorit.addEventListener("click", 
function(){
  favoritpage.style.display="none";
  profilepage.style.display="block";
});
btnBackNotif.addEventListener("click", 
function(){
  notifpage.style.display="none";
  profilepage.style.display="block";
});
btnBackPrivacy.addEventListener("click", 
function(){
  privacypage.style.display="none";
  profilepage.style.display="block";
});
btnBackHelp.addEventListener("click", 
function(){
  helppage.style.display="none";
  profilepage.style.display="block";
});
btnBackAbout.addEventListener("click", 
function(){
  aboutpage.style.display="none";
  profilepage.style.display="block";
});

function dataProfileHead(){
  let input_signup_username = document.getElementById("signup-username-input").value;
  let input_signup_email = document.getElementById("signup-email-input").value;
  
  document.getElementById("username-text-head").textContent = input_signup_username;
  document.getElementById("email-text-head").textContent = input_signup_email;
};

function dataProfileDetail(){
  let input_signup_name = document.getElementById("signup-name-input").value;
  let input_signup_username = document.getElementById("signup-username-input").value;
  let input_signup_date = document.getElementById("signup-date-input").value;
  let input_signup_no_phone = document.getElementById("signup-no-phone-input").value;
  let input_signup_email = document.getElementById("signup-email-input").value;
  
  document.getElementById("text-detail-name").textContent = input_signup_name;
  document.getElementById("text-detail-username").textContent = input_signup_username;
  document.getElementById("text-detail-dateofbirth").textContent = input_signup_date;
  document.getElementById("text-detail-no-phone").textContent = input_signup_no_phone;
  document.getElementById("text-detail-email").textContent = input_signup_email;
};