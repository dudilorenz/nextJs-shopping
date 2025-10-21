import styles from './page.module.css';
import Hero from './homepage/hero';
import Categorise from './homepage/Categories';
import Products from './homepage/Products';

export default function Home() {
  return (
    <div className={styles.homepage}>
      <Hero/>
      <Categorise/>
      <Products/>
    </div>
  )
}
