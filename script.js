// Simple dropdown and demo login handling
document.addEventListener('click', function(e){
  const loginBtn = document.getElementById('loginBtn');
  const loginMenu = document.getElementById('loginMenu');
  if(!loginBtn) return;
  if(loginBtn.contains(e.target)){
    loginMenu.classList.toggle('hidden');
  } else {
    if(!loginMenu.classList.contains('hidden')) loginMenu.classList.add('hidden');
  }
});

// Demo login form behavior: prevent real submission and simulate success
const loginForm = document.getElementById('loginForm');
if(loginForm){
  loginForm.addEventListener('submit', function(ev){
    ev.preventDefault();
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    if(!email || !phone){ alert('Please fill email and phone'); return; }
    alert('Signed in (demo). You can now push this to GitHub and wire up a backend.');
    // redirect to home
    window.location.href = 'index.html';
  });
}
