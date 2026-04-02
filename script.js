const input=document.getElementById("searching");
const counttext=document.getElementById("count");
const button=document.getElementById("searchbutton");
button.disabled=true;
input.addEventListener("input",function(){
    let text=input.value;
    let length=text.length;
    counttext.innerText=length+"/50";
    if(length===0){
        button.disabled=true;
    }
    else{
        button.disabled=false;
    }
})