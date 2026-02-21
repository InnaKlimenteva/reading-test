const start = document.querySelector('.start');
const finish = document.querySelector('.finish');
const result = document.querySelector('.result');
const text = document.querySelector('.text');
let timer = 0;


start.addEventListener('click', function(){
    start.classList.add('removeBtn');
    let timerID= setInterval(function(){
        timer++;
        finish.textContent = `${timer} sec`;
        
    }, 1000);

    finish.addEventListener('click', function(){
        clearInterval(timerID);
        text.style.display = 'none'; 
    })
})

    result.addEventListener('click', function(){
       let score = 0;
       if(answerOne.checked){
        score++;
       }
       if(answerTwo.checked){
        score++;
       }
       if(answerThree.checked){
        score++;
       }
       if(answerFour.checked){
        score++;
       }

      
        if (timer >60 && score >=3){
            Swal.fire({
                title: "Очень хорошо!",
                text: `Твой результат ${Math.floor(172/timer)} слов в секунду.`,
                imageUrl: "https://media.istockphoto.com/id/1190550908/photo/archery-target-and-arrow-3d-on-blue-sky.webp?b=1&s=170667a&w=0&k=20&c=LWOiv-uub6iFFudy4StN9Wkmkd93kYHI-b46tfzzx_8=",
                imageWidth: 400,
                imageHeight: 200,
                imageAlt: "Custom image"
              });
           
        }
        else if(timer <=60 && score >=3){
            Swal.fire({
                title: "Чемпион!",
                text: `Твой результат ${Math.floor(172/timer)} слов в секунду. `,
                imageUrl: "https://media.istockphoto.com/id/959599356/photo/young-business-boy-wins-go-cart-race.webp?b=1&s=170667a&w=0&k=20&c=SdTI3VqIg1-4y6hOi5GXvcxZr64swYc0O4xvRBJlJrE=",
                imageWidth: 400,
                imageHeight: 200,
                imageAlt: "Custom image"
              });
           
        }
        else {
            Swal.fire({
                title: "Твой результат ниже нормы.",
                text: "Попробуй еще раз!",
                imageUrl: "https://images.unsplash.com/photo-1453227588063-bb302b62f50b?w=700&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8c2FkJTIwZmFjZXxlbnwwfHwwfHx8MA%3D%3D",
                imageWidth: 400,
                imageHeight: 200,
                imageAlt: "Custom image"
              });
        }

    })

  

  



 