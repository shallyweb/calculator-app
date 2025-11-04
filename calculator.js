let input=document.querySelector('#angel')
let calculateBtn= document.querySelector('#calculateBtn')
let clearBtn = document.querySelector('#clearBtn')
function press(btn) {
     input.value += btn
    }
    calculateBtn.addEventListener('click', function(){
        input.value =eval(input.value)
    })
    clearBtn.addEventListener('click', function(){
        input.value=""
    })