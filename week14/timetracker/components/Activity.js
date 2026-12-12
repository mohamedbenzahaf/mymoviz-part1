import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { removeActivity, startTimer, stopTimer, tick } from '../reducers/activities';
import styles from '../styles/Activity.module.css';

function Activity(props) {
  const dispatch = useDispatch();
  const timer = new Date(props.seconds * 1000).toISOString().slice(11, 19);

  useEffect(() => {
    if (!props.isRunning) return;

    const interval = setInterval(() => dispatch(tick(props.id)), 1000);
    return () => clearInterval(interval);
  }, [props.isRunning, props.id, dispatch]);

  return (
    <>
      <div className={styles.activityWindow}>
        <div className={styles.activityHeader}>
          {props.name}
          <div
            className={`${styles.delete} delete`}
            onClick={() => dispatch(removeActivity(props.id))}
          >
            X
          </div>
        </div>

        {timer}

        <div className={styles.buttonSection}>
          <button onClick={() => dispatch(startTimer(props.id))}>Start</button>
          <button onClick={() => dispatch(stopTimer(props.id))}>Stop</button>
        </div>
      </div>
    </>
  );
}

export default Activity;
