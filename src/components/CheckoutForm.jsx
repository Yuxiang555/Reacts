import { useState } from "react";

export default function CheckoutForm({ total, onOrderSuccess }) {
  const [formData, setFormData] = useState({ name: "", address: "" });
  const [errors, setErrors] = useState({});

  const validate = () => {
    let newErrors = {};
    if (formData.name.trim().length < 3) {
      newErrors.name = "CODENAME TOO SHORT! (Min 3 chars)";
    }
    if (!formData.address.trim()) {
      newErrors.address = "SHIPPING ADDRESS IS REQUIRED!";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      alert(`MISSION START! Order for ${formData.name} confirmed.`);
      onOrderSuccess();
    }
  };

  return (
    <div className="p5-form-container">
      <form className="p5-form" onSubmit={handleSubmit}>
        <h2 style={{color: 'black', textAlign: 'center'}}>CHECKOUT</h2>
        
        <input 
          placeholder="YOUR CODENAME"
          onChange={e => setFormData({...formData, name: e.target.value})}
        />
        {errors.name && <div className="err-p5">{errors.name}</div>}
        
        <input 
          placeholder="SHIPPING ADDRESS"
          onChange={e => setFormData({...formData, address: e.target.value})}
        />
        {errors.address && <div className="err-p5">{errors.address}</div>}
        
        <div style={{textAlign: 'center', marginTop: '20px'}}>
          <p style={{color: 'black'}}>TOTAL: ${total}</p>
          <button type="submit" className="buy-btn">CONFIRM ORDER</button>
        </div>
      </form>
    </div>
  );
}