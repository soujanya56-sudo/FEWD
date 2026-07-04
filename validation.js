addEventListener('DOMContentLoaded',()=>{
    const form=document.getElementById('myForm');
    const email=document.getElementById('email');
    const password=document.getElementById('password');
    const username=document.getElementById('username');
    const emailFeedback=document.getElementById('emailFeedback');
    const passwordFeedback=document.getElementById('passwordFeedback');
    const usernameFeedback=document.getElementById('usernameFeedback');

    email.addEventListener('input',()=>{
        if(email.validity.valid){
            emailFeedback.textContent='valid email address';
            emailFeedback.className='valid';
        }else{
            emailFeedback.textContent=' please enter a valid email address';
            emailFeedback.className='error';
        }
    });

    password.addEventListener('input',()=>{
        if(password.value.length>=8){
            passwordFeedback.textContent='password is strong';
            passwordFeedback.className='valid';
        }else{
            passwordFeedback.textContent='password must be atleast 8 characters long';
            passwordFeedback.className='error'; 
        }
    });
    username.addEventListener('input',()=>{
        if(username.value.length>=3){
            usernameFeedback.textContent='username looks good';
            usernameFeedback.className='valid';
        }else{
            usernameFeedback.textContent='username must be atleast 3 characters long';
            usernameFeedback.className='error'; 
        }
    });
    form.addEventListener('submit',(event)=>{
        if(!email.validity.valid ||password.value.length<8 ||username.length<8){
            event.preventDefault();
            alert('Please fill the form correctly before submitting');
        }
    });
});