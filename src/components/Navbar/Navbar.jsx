import styles from "./index.module.css"

function Navbar(){
    return(
        <nav className={styles.navbar}>
            <ul className={styles.links}>
                <li>Inicio</li>
                <li>Productos</li>
                <li>Carrito</li>
                <li>Compras</li>
            </ul>
        </nav>
    )
}

export default Navbar