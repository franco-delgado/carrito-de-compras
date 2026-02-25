import { useContext } from "react";
import { Card } from "../components/card";
import { ProductosContext } from "../context/productosContext"
import { CarritoContext } from "../context/CarritoContext"

export const ComprasPage = () => {
  const { productos } = useContext(ProductosContext);

    const {listaCompras, agregarCompra, aumentarCantidad, disminuirCantidad, eliminarCompra} = useContext(CarritoContext)

    const handleAgregar = (compra) => {
      agregarCompra(compra)
    }
    const handleQuitar = (id) => {
      eliminarCompra(id)
    }
    const handlerAumentar = (id) => {
      aumentarCantidad(id)
    }
    const handlerDisminuir = (id) => {
      disminuirCantidad(id)
    }

  return (
    <>
      <h1>Compras: </h1>
      <hr />
      {productos.map((producto) => (
        <Card
          key={producto.id}
          imagen={producto.image}
          titulo={producto.title}
          descripcion={producto.description}
          precio={producto.price}
          handleAgregar={() => handleAgregar(producto)}
          handleQuitar={() => handleQuitar(producto.id)}
        ></Card>
      ))}
    </>
  );
};
