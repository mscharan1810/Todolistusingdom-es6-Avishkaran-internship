const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');
addBtn.addEventListener('click', () => {
    addTask();
});
taskInput.addEventListener('keypress', (event) => {
    if (event.key === 'Enter') {
        addTask();
    }
});
const addTask = () => {
    const taskText = taskInput.value.trim();

    if (taskText === '') {
        alert('Please enter a task before adding!');
        return; 
    }
    const li = document.createElement('li');
    li.textContent = taskText;
    li.addEventListener('click', () => {
        li.classList.toggle('completed');
    });
    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'X'; 
    deleteBtn.className = 'delete-btn';
    deleteBtn.addEventListener('click', (event) => {
        event.stopPropagation();
        li.remove();
    });
    li.appendChild(deleteBtn);
    taskList.appendChild(li);
    taskInput.value = '';
};
