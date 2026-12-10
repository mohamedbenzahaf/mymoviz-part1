import { useSelector } from 'react-redux';
import styles from '../styles/UserInfos.module.css';

function UserInfos() {
	const user = useSelector((state) => state.user.value);

	return (
		<div>
			<h4 className={styles.title}>
				My username is in the redux store:
				<span className={styles.userInfos}>{user.username}</span>
			</h4>
			<h4 className={styles.title}>
				My token is in the redux store:
				<span className={styles.userInfos}>{user.token}</span>
			</h4>
		</div>
	);
}

export default UserInfos;
