function calculator(arg){
let box=document.getElementById('box')
box.value+=arg
}
function deleteonevalue(){
  let box=document.getElementById('box')
  box.value=box.value.slice(0,-1)  
}

function calculateresult(){
    let box=document.getElementById('box')
    try{
      box.value=eval(box.value)
    }
    catch{
        box.value="Write Correct Answer"
    }
   

}

function restartcalculator(){
    window.location="index.html"
}
