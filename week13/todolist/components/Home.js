import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addTask, removeTask, toggleTask } from '../reducers/tasks';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTrash } from '@fortawesome/free-solid-svg-icons';
import styles from '../styles/Home.module.css';

function Home() {
  const dispatch = useDispatch();
  const tasks = useSelector((state) => state.tasks.value);

  const [taskName, setTaskName] = useState('');
  const [isUrgent, setIsUrgent] = useState(false);

  const handleAdd = () => {
    if (taskName.trim() === '') {
      return;
    }
    dispatch(addTask({ id: Date.now(), name: taskName, isUrgent: isUrgent, isDone: false }));
    setTaskName('');
    setIsUrgent(false);
  };

  // Les tâches urgentes en premier
  const sortedTasks = [...tasks].sort((a, b) => b.isUrgent - a.isUrgent);

  const taskList = sortedTasks.map((task) => (
    <div key={task.id} className={styles.task}>
      <div className={styles.taskSection}>
        <input type="checkbox" className={styles.completeCheckbox} checked={task.isDone} onChange={() => dispatch(toggleTask(task.id))} />
        <p style={{ textDecoration: task.isDone ? 'line-through' : 'none' }}>{task.name}</p>
        {task.isUrgent && <span className={styles.urgentBadge}>URGENT</span>}
      </div>
      <FontAwesomeIcon icon={faTrash} className={styles.delete} onClick={() => dispatch(removeTask(task.id))} />
    </div>
  ));

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <div className={styles.addContainer}>
          <input type="text" placeholder="Task" id="taskName" className={styles.addTask} onChange={(e) => setTaskName(e.target.value)} value={taskName} />
          <div className={styles.urgentSection}>
            <input type="checkbox" id="urgent" className={styles.urgentCheckbox} onChange={(e) => setIsUrgent(e.target.checked)} checked={isUrgent} />
            <span className={styles.urgent}>URGENT</span>
          </div>
          <button id="add" className={styles.button} onClick={() => handleAdd()}>ADD TASK</button>
        </div>

        <div className={styles.tasksContainer}>
          {taskList}
        </div>
      </div>
    </div>
  );
}

export default Home;
