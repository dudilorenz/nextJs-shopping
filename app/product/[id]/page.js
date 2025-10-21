import Image from 'next/image'; 

import styles from './page.module.css';


export default async function page({params}) {
    const {id} = await params;

    const data = await fetch(`https://dummyjson.com/products/${id}`);
    const product = await data.json();



  return (
    <div className={`${styles['product-page']} container`}>
        <section className={styles.photo}>
          <Image 
            src={product.images[0]}
              alt={product.title}
              width={344}
              height={344}
            
          />
        </section>
        <section className={styles.info}>
          <h1>{product.title}</h1>
          <p className={styles.price}>$ {product.price}</p>
          <p>{product.description}</p>

          <div className={styles['add-to-bag']}>
              <button>Add to Bag</button>
          </div>
        </section>
    </div>
  )
}
