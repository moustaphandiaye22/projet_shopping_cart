import { useState, useEffect } from 'react';
import './App.css';
import { Cadre } from './components/cadre/cadre';
import useFetch from './utils/fetch';



function App() {
    const [cart, setCart] = useState(() => {
    const storedCart = localStorage.getItem('cart');
    return storedCart ? JSON.parse(storedCart) : [];
  });
  const { data, loading, error } = useFetch();

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  const ajoutCommande = (product) => {
    const exist = cart.find((x) => x.id === product.id);
    if (exist) {
      setCart(
        cart.map((x) =>
          x.id === product.id ? { ...exist, quantity: exist.quantity + 1 } : x
        )
      );
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
    
  }
  const ModifierCommande = (id ,change) => {
    setCart(
      cart.map((x) =>
        x.id === id ? { ...x, quantity: x.quantity + change } : x
      )
    );
    if (change === -1 && cart.find((x) => x.id === id).quantity === 1 ) {
      setCart(cart.filter((x) => x.id !== id));
      return ;
    }
  }
  const SupprimerCommande = (id) => {
    setCart(cart.filter((x) => x.id !== id));

  }
  const  total = cart.reduce((a, c) => a + c.price * c.quantity, 0);
  if (loading) return <div>Chargement...</div>;
  if (error) return <div>Erreur : {error}</div>;

  return (
    <>
      <Cadre
        products={data}
        cart={cart}
        ajoutCommande={ajoutCommande}
        ModifierCommande={ModifierCommande}
        SupprimerCommande={SupprimerCommande}
        total={total}
      />
    </>
  )
}

export default App;
