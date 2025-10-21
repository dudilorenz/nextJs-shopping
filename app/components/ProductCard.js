import styles from './productCard.module.css';
import Image from 'next/image';
import Link from 'next/link';

export default function ProductCard({product}) {
    
  return (
    <li className={styles['product-card']}>
        <Link href={`/product/${product.id}`}>
            <Image 
                src={product.thumbnail}
                width={256}
                height={256}
                alt={product.title}
            />
            <div className={styles.info}>
                <h3>{product.title}</h3>
                <p>{product.price}</p>
            </div>
        </Link>
    </li>
  )
}
