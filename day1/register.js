const form=document.getElementById("registrationForm");
form.addEventListener("submit",(event)=>{
    event.preventDefault();
    if (form.checkValidity()){
        alert("Registration Successful!")
    };
    form.reset()
})