import { elExample, elBox } from "./elements.mjs";

function random(point = 1) {
  return Math.trunc(Math.random() * point);
}

function results(result) {
  const arr = [];
  while (true) {
    if (arr.length === 16) {
      break;
    } else {
      arr.push(random(100));
    }
    arr.push(random(100));
  }

  const randomIndex = random(arr.length);
  arr[randomIndex] = result;
  return arr;
}

function changeAction() {
  const mathSign = ["+", "-", "*", "/"];
  let randomIndex = random(mathSign.length);

  let a = random(10);
  let b = random(10);
  const sign = mathSign[randomIndex];
  if (sign === "/") {
    while (a < b || a % b !== 0) {
      a = random(10);
      b = random(10);
    }
  }

  const display = `${a}${mathSign[randomIndex]}${b}`;
  const result = eval(display);
  return { display, result };
}

const { display, result } = changeAction();
elExample.innerText = display;
elBox.innerHTML = null;
function ui(result) {
  let resArr = results(result);
  console.log(resArr);
  resArr.forEach((element) => {
    const span = document.createElement("span");
    span.innerText = element;
    elBox.appendChild(span);
  });
}

ui(result);


