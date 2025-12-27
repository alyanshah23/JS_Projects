function generate(){
  let name=nameInput();
  let email=emailInput();
  let phone=phoneInput();
  let address=addressInput();
  let summary=summaryInput();
  let skills=skillsInput();
  let education=educationInput();
  let experience=experienceInput();

  if(!name||!email||!phone||!address||!summary||!skills||!education||!experience){
    alert("All Fields are Required");
    return;
  }

  document.getElementById("rname").innerText=name;
  document.getElementById("rContact").innerText=email+" | "+phone+" | "+address;
  document.getElementById("rSummary").innerText=summary;
  document.getElementById("rEducation").innerText=education;
  document.getElementById("rExperience").innerText=experience;

  let list="";
  let arr=skills.split(",");
  for(let i=0;i<arr.length;i++){
    list+="<li>"+arr[i].trim()+"</li>";
  }
  document.getElementById("rSkills").innerHTML=list;
//   document.querySelector(".result").style.display = "block";
}

function nameInput(){return document.getElementById("name").value;}
function emailInput(){return document.getElementById("email").value;}
function phoneInput(){return document.getElementById("phone").value;}
function addressInput(){return document.getElementById("address").value;}
function summaryInput(){return document.getElementById("summary").value;}
function skillsInput(){return document.getElementById("skills").value;}
function educationInput(){return document.getElementById("education").value;}
function experienceInput(){return document.getElementById("experience").value;}





