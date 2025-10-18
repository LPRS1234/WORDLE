import { idioms } from "./idioms.js";

const idiomsMeans = document.querySelector(".idiomsMeans");
const inputs = document.querySelector(".Inputs");

//난수 생성 함수
function getRandomInt(min, max) {
  const minCeiled = Math.ceil(min);
  const maxFloored = Math.floor(max);
  return Math.floor(Math.random() * (maxFloored - minCeiled) + minCeiled); // 최댓값은 제외, 최솟값은 포함
};

//난수 생성 및 답 생성
const index = getRandomInt(0, idioms.length);
let ANSWER = idioms[index];
//console.log(ANSWER)


//뜻(문제) 보여주기
function showMeaning() {
    if(!idiomsMeans) {
        console.error("idiomsMeans 요소를 찾을 수 없습니다!");
        return
    }

    const mean = document.createElement("h2");
    mean.innerText = `${ANSWER.meaning}`
    idiomsMeans.appendChild(mean);
};



document.addEventListener("DOMContentLoaded", showMeaning);