
import products from '../data/products.json';

export default function Home(){
  const handleBuy = async (priceEnv) => {
    const res = await fetch('/api/create-checkout-session', {
      method:'POST',
      headers:{'Content-Type':'application/json'},
      body: JSON.stringify({ priceEnv })
    });
    const data = await res.json();
    if(data?.url) window.location.href = data.url;
    else alert(data?.error || 'Checkout failed');
  };

  return (
    <main>
      <header className="header">
        <div className="title">AI Prompt Store <span className="badge">Stripe</span></div>
        <a href="https://stripe.com" target="_blank" rel="noreferrer">Powered by Stripe</a>
      </header>
      <section style={{padding:'0 1.25rem 2rem'}}>
        <h1 style={{fontSize:'2rem',margin:'0 0 1rem'}}>Choose your prompt tier</h1>
        <div className="grid">
          {products.map(p => (
            <div className="card" key={p.id}>
              <h3 style={{marginTop:0}}>{p.name}</h3>
              <p style={{color:'var(--muted)'}}>{p.description}</p>
              <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginTop:'0.5rem'}}>
                <strong>{p.displayPrice}</strong>
                <button className="button" onClick={()=>handleBuy(p.priceEnv)}>Buy</button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
