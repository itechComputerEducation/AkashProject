function login(){
 let user = document.getElementById("username").value;
 let pass = document.getElementById("password").value;

 if(user === "admin" && pass === "1234"){
   localStorage.setItem("student","admin");
   window.location = "Dashboard.html";
 } else {
   document.getElementById("msg").innerHTML = "Invalid Login";
 }
}
function showSection(id){
 let sections = document.querySelectorAll(".section");
 sections.forEach(sec => sec.style.display="none");
 document.getElementById(id).style.display="block";
}

function checkAnswer(){
 let ans = document.querySelector("input[name='q1']:checked").value;
 if(ans==="4"){
   document.getElementById("result").innerHTML="Correct!";
 } else {
   document.getElementById("result").innerHTML="Wrong!";
 }
}

function runCode(){
 let code = document.getElementById("code").value;
 document.getElementById("output").innerHTML = 
   "Output:\nHello I-Tech (Demo Only)";
}

fetch("data.xml")
.then(response => response.text())
.then(str => (new window.DOMParser()).parseFromString(str,"text/xml"))
.then(data=>{
 let notices = data.getElementsByTagName("notice");
 let output="";
 for(let i=0;i<notices.length;i++){
   output += "<h4>"+notices[i].children[0].textContent+"</h4>";
   output += "<p>"+notices[i].children[1].textContent+"</p>";
 }
 document.getElementById("noticeData").innerHTML=output;
});
