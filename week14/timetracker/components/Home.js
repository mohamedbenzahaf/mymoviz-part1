import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addActivity } from '../reducers/activities';
import Activity from './Activity';
import styles from '../styles/Home.module.css';

function Home() {
  const dispatch = useDispatch();
  const activities = useSelector((state) => state.activities.value);
  const [name, setName] = useState('');

  const handleAdd = () => {
    if (!name.trim()) return;
    dispatch(addActivity(name.trim()));
    setName('');
  };

  const activitiesComponents = activities.map((data) => {
    return <Activity key={data.id} {...data} />;
  });

  return (
    <div className={styles.container}>
      <div className={styles.topSection}>
        <div className={styles.trackerWindow}>
          <div className={styles.trackerHeader}>
            Time tracker
          </div>
          <div className={styles.addSection}>
            <input
              type="text"
              placeholder="Activity name"
              id="activityName"
              onChange={(e) => setName(e.target.value)}
              value={name}
            />
            <button id="add" onClick={handleAdd}>Add activity</button>
          </div>
        </div>
      </div>

      <div className={styles.bottomSection}>
        {activitiesComponents}
      </div>
    </div>
  );
}

export default Home;
