const form = document.querySelector('#form');
const username = document.querySelector('#username');
const email = document.querySelector('#email');
const password = document.querySelector('#password');
const cpassword = document.querySelector('#cpassword');
form.addEventListener('submit',(e)=>{
    e.preventDefault();
    ValidateInputs();
})
function ValidateInputs(){
    const usernameVal = username.value.trim();
    const emailVal = email.value.trim();
    const passwordVal = password.value.trim();
    const cpasswordVal = cpassword.value.trim();
if(usernameVal===''){
    setError(username, 'username is required')
}else{
    setSuccess(username)
}
if(passwordVal ===''){
    setError(password,'password is required')
}else if(passwordVal.length<8){
    setError(password,'password must be 8 character ')
}else{
    setSuccess(password)
}
if(cpasswordVal === ''){
    setError(cpassword,'conform password is requird ')
}else if(cpasswordVal!==passwordVal){
    setError(cpassword,'password dose not match')
}else{
    setSuccess(cpassword)
}
   
}
function setError(element , message){
    const inputclass = element.parentElement;
    const errorElement = inputclass.querySelector('.error')
    errorElement.innerText = message;
    inputclass.classList.add('error')
    inputclass.classList.remove('success')

}
function setSuccess(element){
    const inputclass =element.parentElement;
    errorElement = inputclass.querySelector('.error')
    errorElement.innerText= '';
    inputclass.classList.add('success')
    inputclass.classList.remove('error')
}

