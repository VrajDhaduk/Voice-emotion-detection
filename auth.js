function signup() {
    const user = document.getElementById("signupUser").value;
    const pass = document.getElementById("signupPass").value;
  
    if (!user || !pass) {
      alert("Please fill all fields");
      return;
    }
  
    localStorage.setItem("user", user);
    localStorage.setItem("pass", pass);
    window.location.href = "login.html";
  }
  
  function login() {
    const user = document.getElementById("loginUser").value;
    const pass = document.getElementById("loginPass").value;
  
    if (
      user === localStorage.getItem("user") &&
      pass === localStorage.getItem("pass")
    ) {
      window.location.href = "index.html";
    } else {
      alert("Invalid credentials");
    }
  }
  