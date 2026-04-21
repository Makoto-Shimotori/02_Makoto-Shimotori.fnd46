"use strict";
// 1行目に記載している "use strict" は削除しないでください

//タスクを保存する箱
let tasks = [];

//入力値のイベント連携
let addButton = document.getElementById("addTask");
let textInput = document.getElementById("taskText");
let dateInput = document.getElementById("taskDate");
let importanceInput = document.getElementById("taskImportance");

//追加ボタンが押されたとき
addButton.addEventListener("click", function () {

  // 入力された値を取得
  let text = textInput.value;
  let date = dateInput.value;
  let importance = importanceInput.value;

  // どれか空なら何もしない
  if (text === "" || date === "") {
    return;
  }

  // タスク箱に追加
  tasks.push({
    text: text,
    date: date,
    importance: importance
  });

  // 入力欄を空にする
  textInput.value = "";

  // 画面を更新
  renderTasks();
});

//画面を描き直す関数
function renderTasks() {

  // すでにあるタスク表示を全部消す
  let areas = ["q1", "q2", "q3", "q4"];
  areas.forEach(function (id) {
    let area = document.getElementById(id);
    let taskElements = area.querySelectorAll(".task");

    taskElements.forEach(function (el) {
      el.remove();
    });
  });

  // 保存されているタスクを1つずつ表示
  tasks.forEach(function (task, index) {

    // 表示用の箱を作る
    let div = document.createElement("div");
    div.className = "task";

    // 中身を書き込む
    div.innerHTML =
      task.text +
      "<br>期限：" +
      task.date +
      ' <button>済</button>';

    // 「済」ボタンが押されたら削除
    let doneButton = div.querySelector("button");
    doneButton.addEventListener("click", function (event) {
      event.stopPropagation(); // 親クリックを止める
      tasks.splice(index, 1);
      renderTasks();
    });

    // タスク本体をクリックしたら編集
    div.addEventListener("click", function () {
      let newText = prompt("修正内容を入力してください", task.text);
      if (newText !== null && newText !== "") {
        task.text = newText;
        renderTasks();
      }
    });

    // どの象限に入れるか決めて追加
    let quadrantId = decideQuadrant(task);
    document.getElementById(quadrantId).appendChild(div);
  });
}

//象限を決める関数
function decideQuadrant(task) {

  let today = new Date();
  let dueDate = new Date(task.date);

  // 残り日数を計算
  let diffTime = dueDate - today;
  let diffDays = diffTime / (1000 * 60 * 60 * 24);

  let isUrgent = diffDays <= 7;
  let isImportant = task.importance === "high";

  if (isUrgent && isImportant) {
    return "q1";
  } else if (!isUrgent && isImportant) {
    return "q2";
  } else if (!isUrgent && !isImportant) {
    return "q3";
  } else {
    return "q4";
  }
}

//定期的に位置を見直す
setInterval(function () {
  renderTasks();
}, 60 * 60 * 1000);
``















