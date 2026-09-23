document.addEventListener("DOMContentLoaded", () => {
 const form=document.getElementById("loginForm");
 if(form) form.addEventListener("submit", fakeLogin);
});

async function fakeLogin(e){
 e.preventDefault();
 const username=document.getElementById("loginUser").value.trim();
 const password=document.getElementById("loginPassword").value;
 try{const r=await fetch("/api/login",{method:"POST",headers:{"Content-Type":"application/json"},credentials:"same-origin",body:JSON.stringify({username,password})});
 if(r.ok){const d=await r.json();toast("Login successful.");setTimeout(()=>location.href=d.role==="super_admin"?"admin.html":"dashboard.html",250);return}
 }catch(err){}
 toast("Invalid username or password.");
}
async function fakeSignup(e){
 e.preventDefault();
 const name=document.getElementById("signupName").value.trim();
 const username=document.getElementById("signupUser").value.trim();
 const email=document.getElementById("signupEmail").value.trim();
 const password=document.getElementById("signupPassword").value;
 try{
  const r=await fetch("/api/signup",{method:"POST",headers:{"Content-Type":"application/json"},credentials:"same-origin",body:JSON.stringify({name,username,email,password})});
  const d=await r.json();
  if(r.ok){toast("Account created — welcome to Mentora!");setTimeout(()=>location.href="dashboard.html",250);return}
  toast(d.error||"Could not create account.");
 }catch(err){toast("Could not connect to Mentora.");}
}
function toast(msg){const el=document.createElement("div");el.className="toast";el.textContent=msg;document.body.appendChild(el);setTimeout(()=>el.remove(),2500)}
