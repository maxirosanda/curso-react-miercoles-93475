import styles from "./index.module.css"
import CardProduct from "../CardProduct/CardProduct"

function ProductsContainer(){

const products = [
  {
    title: "Lavarropas Automático",
    description: "Lavarropas automático de carga frontal con capacidad de 8 kg.",
    price: 450000
  },
  {
    title: "Heladera No Frost",
    description: "Heladera No Frost con freezer superior y capacidad de 320 litros.",
    price: 680000
  },
  {
    title: "Microondas Digital",
    description: "Microondas digital de 20 litros con múltiples niveles de potencia.",
    price: 180000
  },
  {
    title: "Cocina a Gas",
    description: "Cocina a gas de 4 hornallas con horno y encendido eléctrico.",
    price: 520000
  },
  {
    title: "Aspiradora Ciclónica",
    description: "Aspiradora ciclónica de alta potencia con depósito lavable.",
    price: 210000
  },
  {
    title: "Licuadora Multifunción",
    description: "Licuadora de 600 W con vaso de vidrio y varias velocidades.",
    price: 95000
  },
  {
    title: "Horno Eléctrico",
    description: "Horno eléctrico de 45 litros con temporizador y grill.",
    price: 240000
  },
  {
    title: "Cafetera Automática",
    description: "Cafetera automática con sistema de preparación rápida y espumador.",
    price: 310000
  },
  {
    title: "Ventilador de Pie",
    description: "Ventilador de pie con 3 velocidades y cabezal oscilante.",
    price: 85000
  },
  {
    title: "Termotanque Eléctrico",
    description: "Termotanque eléctrico de 80 litros con control de temperatura.",
    price: 390000
  }
];
    return(
        <section className={styles.container}>
            {
            products.map(product => {
            return (<CardProduct title={product.title} description={product.description} price={product.price}/>)
            })
            }
            
        </section>
    )
}

export default ProductsContainer