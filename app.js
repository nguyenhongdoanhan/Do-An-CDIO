function login(e){
    e.preventDefault();
    localStorage.setItem("user","ok");
    window.location.href="onboarding.html";
}

function signup(e){
    e.preventDefault();
    localStorage.setItem("user","ok");
    window.location.href="onboarding.html";
}

function next(page){
    window.location.href = page;
}

function checkLogin(){
    if(!localStorage.getItem("user")){
        window.location.href="index.html";
    }
}

function logout(){
    localStorage.removeItem("user");
    window.location.href="index.html";
}
