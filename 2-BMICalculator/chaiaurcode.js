const form = document.querySelector('form');

form.addEventListener('submit' , function(e) {
  e.preventDefault();

  const weight = parseInt(document.querySelector('#weight').value);
  const height = parseInt(document.querySelector('#height').value);
  const result = document.querySelector('#results');
  const resultotp = document.querySelector('#resultsotp');

  if(weight === '' || weight < 0 || isNaN(weight)){
    result.innerHTML = `Please enter valid weight ${weight}`
  }
  else if(height === '' || height < 0 || isNaN(height)){
    result.innerHTML = `Please enter valid weight ${height}`
  }
  else{
    const bmi = (weight / ((height*height)/10000))
    result.innerHTML = bmi;

    if(bmi < 18.6){
      resultotp.innerHTML = "You are underweight"
    }
    else if(bmi > 24.9){
      resultotp.innerHTML = "You are overweight"
    }
    else{
      resultotp.innerHTML = "You are fit"
    }
  }
  
})