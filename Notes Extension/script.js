const text1= document.getElementById("text");

text.addEventListener("input",()=>{
    localStorage.setItem("text",text1.value);

})

 text1.value=localStorage.getItem("text")||"";

const mybutton=document.getElementById("button");

mybutton.addEventListener("click",()=>{
    
const {jsPDF}=window.jspdf;
const mydoc=new jsPDF({
    orientation:"portrait",
    format:"a4"
});

const line=mydoc.splitTextToSize(text1.value, 180);

mydoc.text(line,10,10);
mydoc.save(text.pdf);












},false)