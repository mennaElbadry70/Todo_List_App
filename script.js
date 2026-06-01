/*
1- Add a task when click on Add Button
- Check if there is no value -> User clicked Add without entering anything
- check if there is a value then create list item and add it to the ul

2- Clear input after adding a new task
3- Onclick on img circle -> checked or uncehcked
4- onclick on x icon to remove a task
5- Add functionality when click enter it will add a new task
6- Save tasks in the local storage
*/

const inputTask = document.getElementById('input-task');
const taskList = document.getElementById('task-list');
const btn = document.querySelector('.btn');
const form = document.querySelector('form')

//Add new task to the list
const addTask = function (e) {
    e.preventDefault();
    let taskValue = inputTask.value;

    if (!taskValue) {
        alert('You Must add a task');
    }
    else {
        let li = document.createElement('li');
        let span = document.createElement('span');

        //Populate the ul
        li.innerHTML = taskValue;
        taskList.appendChild(li);

        span.innerHTML = '&times;';
        li.appendChild(span)

        //Clear Input
        inputTask.value = '';
        setTask();
    }
};

//Delete and Check Task
const checkTask = function (e) {
    // console.log(e.target);
    if (e.target.tagName === 'LI') {
        e.target.classList.toggle('checked');
        setTask()

    } else if (e.target.tagName === 'SPAN') {
        e.target.parentElement.remove();
        setTask()
    }
};



form.addEventListener('submit', addTask);
taskList.addEventListener('click', checkTask);


//Save data to local storage
function setTask() {
    localStorage.setItem('lists', taskList.innerHTML);
}

//Get saved tasks from local storge
function loadTask() {
    taskList.innerHTML = localStorage.getItem('lists')
}

loadTask();