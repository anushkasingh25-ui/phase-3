let input = document.getElementById("taskInput");
let btn = document.getElementById("addBtn");
let list = document.getElementById("list");

btn.addEventListener("click", function() {
  
  let task = input.value;

  if (task === "") {
    alert("Please enter a task");
    return;
  }

  // create li
  let li = document.createElement("li");
  li.innerText = task;

  // create delete button
  let del = document.createElement("span");
  del.innerText = "X";
  del.classList.add("delete");

  // delete functionality
  del.addEventListener("click", function() {
    li.remove();
  });

  li.appendChild(del);
  list.appendChild(li);

  input.value = ""; // clear input
});