import styles from './categories.module.css';

export default async function Categories() {
    const data = await fetch('https://dummyjson.com/products/categories');
    const categories = await data.json();

  return (
    <div className={styles.categories}>
        <h2>Our Categories</h2>
        <ul className={`${styles.wrapper} container`}>
            {
                categories.map(category=>(
                    <li className={styles.category} key={category['slug']}><a href="#">{category['name']}</a></li>
                ))
            }
        </ul>
    </div>
  )
}
