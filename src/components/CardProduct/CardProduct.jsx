import styles from "./index.module.css"

function CardProduct({title,description,price}){
    return(
            <div className={styles.card}>
                <h3>{title}</h3>
                <p>{description}</p>
                <p>{price} Pesos</p>
                <button>Agregar al carrito</button>
            </div>
    )
}

export default CardProduct