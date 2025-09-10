//1
function getUserData() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ name: "Alice", age: 25 });
    }, 2000);
  });
};

getUserData()
  .then((user) => {
    console.log("Данные пользователя:", user);
    return user.age;
  })
  .then((age) => {
    console.log("Возраст пользователя:", age);
    return age >= 18 ? "Совершеннолетний" : "Несовершеннолетний";
  })
  .then((status) => {
    console.log("Статус:", status);
  });

  //2
  function fetchData1() {
  return new Promise((resolve) => {
    setTimeout(() => resolve("Данные 1 (3 сек)"), 3000);
  });
};

function fetchData2() {
  return new Promise((resolve) => {
    setTimeout(() => resolve("Данные 2 (5 сек)"), 5000);
  });
};

Promise.all([fetchData1(), fetchData2()])
  .then((results) => {
    console.log("Оба промиса завершены:");
    console.log(results[0]); 
    console.log(results[1]); 
  });

//3
function randomPromise1() {
  const time = Math.floor(Math.random() * 5000) + 1000;
  return new Promise((resolve) => {
    setTimeout(() => resolve(`Промис 1 выполнился за ${time} мс`), time);
  });
};

function randomPromise2() {
  const time = Math.floor(Math.random() * 5000) + 1000;
  return new Promise((resolve) => {
    setTimeout(() => resolve(`Промис 2 выполнился за ${time} мс`), time);
  });
};

Promise.race([randomPromise1(), randomPromise2()])
  .then((result) => {
    console.log("Первым завершился:", result);
  });  