document.getElementById("percentageform").addEventListener("submit", (event) => {
    event.preventDefault();
    let totalMarks = Number(document.getElementById("totalMarks").value)
    let obtainedMarks =Number(document.getElementById("obtainedMarks").value)
    let marksPercentage = ((obtainedMarks * 100) / totalMarks);
    document.getElementById("percentage").innerText = marksPercentage + "%";
    if (totalMarks <= 0 || obtainedMarks < 0 || totalMarks < obtainedMarks){
       alert("Enter Valid Numbers");
        return;
    }
    if (marksPercentage >= 80 && marksPercentage <= 100) {
        document.getElementById("grade").innerHTML = "A1 Grade";
    }
    else if (marksPercentage >= 70 && marksPercentage <= 79) {
        document.getElementById("grade").innerHTML = "A Grade";
    }
    else if (marksPercentage >= 60 && marksPercentage <= 69) {
        document.getElementById("grade").innerHTML = "B Grade";
    }
    else if (marksPercentage >= 50 && marksPercentage <= 59) {
        document.getElementById("grade").innerHTML = "C Grade";
    }
    else if (marksPercentage >= 40 && marksPercentage <= 49) {
        document.getElementById("grade").innerHTML = "D Grade";
    }
    else {
        document.getElementById("grade").innerHTML = "FAil";
    }
})