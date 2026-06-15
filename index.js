let len = document.querySelector("#length")
let vol = document.querySelector("#volume")
let mas = document.querySelector("#mass")
let btn = document.querySelector("button")
let inp = document.querySelector("input")

inp.addEventListener("keydown", e => {
    if (e.key === "Enter") btn.click();
});

btn.addEventListener("click",function(){

    len.innerHTML = `<p>
                    ${inp.value} meters = ${(inp.value*3.281).toFixed(3)} feet |
                    ${inp.value} feet = ${(inp.value*0.305).toFixed(3)} meters 
                    </p>` 

    vol.innerHTML = `<p>
                    ${inp.value} liters = ${(inp.value*0.264).toFixed(3)} gallons |
                    ${inp.value} gallons = ${(inp.value*3.785).toFixed(3)} liters 
                    </p>` 

    mas.innerHTML = `<p>
                    ${inp.value} kilos = ${(inp.value*2.204).toFixed(3)} pounds |
                    ${inp.value} pounds = ${(inp.value*0.454).toFixed(3)} kilos 
                    </p>` 

})


