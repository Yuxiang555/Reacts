import { useState } from "react";

export default function AdminPanel({
  adminAccount,
  products,
  onCreateProduct,
  onUpdateProduct,
  onDeleteProduct
}) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [authError, setAuthError] = useState("");
  const [credentials, setCredentials] = useState({ username: "", password: "" });
  const [formData, setFormData] = useState({ name: "", price: "", image: "" });
  const [editingId, setEditingId] = useState(null);

  const handleLogin = (event) => {
    event.preventDefault();
    const isValid =
      credentials.username === adminAccount.username &&
      credentials.password === adminAccount.password;

    if (!isValid) {
      setAuthError("Invalid username or password.");
      return;
    }

    setIsLoggedIn(true);
    setAuthError("");
  };

  const resetForm = () => {
    setFormData({ name: "", price: "", image: "" });
    setEditingId(null);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const trimmedName = formData.name.trim();
    const trimmedImage = formData.image.trim();
    const parsedPrice = Number(formData.price);

    if (!trimmedName || !trimmedImage || Number.isNaN(parsedPrice) || parsedPrice <= 0) {
      return;
    }

    const payload = {
      name: trimmedName,
      image: trimmedImage,
      price: parsedPrice
    };

    if (editingId) {
      onUpdateProduct(editingId, payload);
    } else {
      onCreateProduct(payload);
    }

    resetForm();
  };

  const handleEdit = (product) => {
    setEditingId(product.id);
    setFormData({
      name: product.name,
      price: String(product.price),
      image: product.image
    });
  };

  if (!isLoggedIn) {
    return (
      <section className="admin-card">
        <h2 className="admin-title">ADMIN LOGIN</h2>
        <form className="admin-login-form" onSubmit={handleLogin}>
          <input
            placeholder="Username"
            value={credentials.username}
            onChange={(event) =>
              setCredentials((prev) => ({ ...prev, username: event.target.value }))
            }
          />
          <input
            type="password"
            placeholder="Password"
            value={credentials.password}
            onChange={(event) =>
              setCredentials((prev) => ({ ...prev, password: event.target.value }))
            }
          />
          {authError && <div className="err-p5">{authError}</div>}
          <button type="submit" className="buy-btn">
            LOGIN
          </button>
          <p className="admin-note">Demo account: admin / 123456</p>
        </form>
      </section>
    );
  }

  return (
    <section className="admin-card">
      <h2 className="admin-title">PRODUCT ADMIN</h2>

      <form className="admin-product-form" onSubmit={handleSubmit}>
        <input
          placeholder="Ten game"
          value={formData.name}
          onChange={(event) => setFormData((prev) => ({ ...prev, name: event.target.value }))}
        />
        <input
          type="number"
          min="1"
          placeholder="Gia"
          value={formData.price}
          onChange={(event) => setFormData((prev) => ({ ...prev, price: event.target.value }))}
        />
        <input
          placeholder="Link anh"
          value={formData.image}
          onChange={(event) => setFormData((prev) => ({ ...prev, image: event.target.value }))}
        />

        <div className="admin-form-actions">
          <button type="submit" className="buy-btn">
            {editingId ? "UPDATE PRODUCT" : "ADD PRODUCT"}
          </button>
          {editingId && (
            <button type="button" className="back-btn" onClick={resetForm}>
              CANCEL EDIT
            </button>
          )}
        </div>
      </form>

      <div className="admin-table-wrap">
        <table className="admin-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>NAME</th>
              <th>PRICE</th>
              <th>ACTIONS</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr key={product.id}>
                <td>{product.id}</td>
                <td>{product.name}</td>
                <td>${product.price}</td>
                <td className="admin-actions">
                  <button className="add-btn" onClick={() => handleEdit(product)} type="button">
                    EDIT
                  </button>
                  <button
                    className="add-btn admin-delete"
                    onClick={() => onDeleteProduct(product.id)}
                    type="button"
                  >
                    DELETE
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
