function soma(){
    let valor = document.getElementById("numero").innerHTML
    let n = Number(valor)
     n = n+1
     document.getElementById("numero").innerHTML=n
     let valo2= document.getElementById("segundo")
     valo2.style.display="flex"
     valo2.innerHTML=n-1
     if(n === 10){
                valo2.style.display="none"
        let h1= document.getElementById("numero")
        h1.style.color="red"
         document.getElementById("numero").innerHTML="antigio o numero 10"
        }
     if(isNaN(n)){ 
    
            document.getElementById("numero").innerHTML="actualiza"
              valo2.style.display="none"
        
     }
     
}