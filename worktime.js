let startbtn = document.getElementById("start");
let stopbtn = document.getElementById("end");
let timer = document.getElementById("timer");
//event listener
startbtn.addEventListener("click", start);
stopbtn.addEventListener("click", stop);
function start() {
  console.log("start");
  STARTTIME = Date.now();
  ID = setInterval(changetimer, 1000);
}
function changetimer() {
  console.log("end");
  let ENDTIME = Date.now();
  let totaltime = ENDTIME - STARTTIME;
  console.log(totaltime);
  let seconds = (totaltime / 1000) % 60;
  let minutes = totaltime / 60000;
  console.log(`Total time: ${minutes} minutes and ${seconds} seconds`);
  timer.innerText = Math.floor(minutes) + ":" + Math.floor(seconds);
}
function stop() {
    console.log("stop");
  clearInterval(ID);
}
