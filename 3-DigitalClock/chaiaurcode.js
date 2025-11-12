const clockTime = document.querySelector('#clock');

setInterval(function(){
  const date = new Date();
  //console.log(date.toLocaleTimeString())

  clockTime.innerHTML = date.toLocaleTimeString()
} , 1000)