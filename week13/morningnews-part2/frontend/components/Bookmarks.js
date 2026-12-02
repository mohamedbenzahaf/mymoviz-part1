import Head from 'next/head';
import { useSelector } from 'react-redux';
import Article from './Article';
import styles from '../styles/Bookmarks.module.css';

function Bookmarks() {
	const bookmarks = useSelector((state) => state.bookmarks.value);

	let articles = <p>No bookmark</p>;
	if (bookmarks.length > 0) {
		articles = bookmarks.map((data, i) => {
			return <Article key={i} {...data} isBookmarked={true} />;
		});
	}

	return (
		<div>
			<Head>
				<title>Morning News - Bookmarks</title>
			</Head>
			<div className={styles.container}>
				<h2>Bookmarks</h2>
				{articles}
			</div>
		</div>
	);
}

export default Bookmarks;
