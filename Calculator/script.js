const display = document.getElementById('display');
const themeToggle = document.getElementById('themeToggle');

// Theme: load saved preference
(function(){
  const saved = localStorage.getItem('theme') || 'dark';
  if(saved === 'light'){
    document.body.classList.add('light');
    themeToggle.checked = true;
  } else {
    document.body.classList.remove('light');
    themeToggle.checked = false;
  }
})();

themeToggle.addEventListener('change', ()=>{
  if(themeToggle.checked){
    document.body.classList.add('light');
    localStorage.setItem('theme','light');
  } else {
    document.body.classList.remove('light');
    localStorage.setItem('theme','dark');
  }
});

function append(value){
  display.value += value;
}

function clearDisplay(){ display.value = ''; }

function deleteChar(){ display.value = display.value.slice(0, -1); }

function calculate(){
  try {
    // Replace Unicode division sign if present
    const exp = display.value.replace(/÷/g,'/').replace(/×/g,'*').replace(/−/g,'-').replace(/π/g,'Math.PI');
    const result = eval(exp);
    if(result === Infinity || isNaN(result)) display.value = 'Error';
    else display.value = String(result);
  } catch(e){
    display.value = 'Error';
  }
}

function square(){
  try {
    const v = parseFloat(display.value);
    display.value = String(Math.pow(v,2));
  } catch { display.value = 'Error'; }
}

function power(){ display.value += '**'; }

function sqrt(){
  try {
    const v = parseFloat(display.value);
    display.value = String(Math.sqrt(v));
  } catch { display.value = 'Error'; }
}

function inverse(){
  try {
    const v = parseFloat(display.value);
    display.value = String(1/v);
  } catch { display.value = 'Error'; }
}
if ('serviceWorker' in navigator) navigator.serviceWorker.register('/service-worker.js');