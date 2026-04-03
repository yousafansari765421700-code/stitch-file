function showMessage() {
  alert("Welcome to my landing page!");
}
const greetUser = () => {
  console.log("Hello User!");
};
let userName = "Yousaf"; // global variable

function showName() {
  console.log(userName);
}
function calculate() {
  let result = 10 + 5; // local variable
  console.log(result);
}
function counter() {
  let count = 0;

  return function () {
    count++;
    console.log(count);
  };
}

const increment = counter();
increment();
increment();