
let btn = document.getElementById("btn");
let display = document.getElementById("display");
btn.addEventListener("click" ,function(e){ 
  if (e.target.tagName === "INPUT") {
    let value = e.target.value;
    
    if (value === '=') {
        try {
            display.value = eval(display.value);
        } catch (error) {
            display.value = 'error';
        }
    }else if(value === "AC"){
            display.value = "";
        }else if(value === "DEL"){
            display.value = display.value.slice(0 , -1)
        }else {
            display.value += value;
        }
  }
})


