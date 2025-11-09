import React from 'react';
import useCoustomAPI from '../hooks/useCoustomAPI';

const ProductsList = () => {
  const { products, loading, error } = useCoustomAPI('https://fakestoreapi.com/products');

  if (loading) return <div className="spinner-border m-5" role="status"></div>;

  if (error) {
    return (
      <div className="alert alert-danger text-center m-4" role="alert">
        ❌ Error while loading products: {error}
      </div>
    );
  }

  return (
    <div className="container">
      <h3 className="my-3">Product List</h3>

      <div className="row">
        {products.map((prod, i) => (
          <div className="col-12 col-md-6 col-lg-3 mb-3" key={i}>
            <div className="card h-100">
              <img
                src={prod.image}
                className="card-img-top p-3"
                alt={prod.title}
                style={{ height: '200px', objectFit: 'contain' }}
              />
              <div className="card-body">
                <h5 className="card-title">{prod.title}</h5>
                <p className="card-text">
                  {prod.description.slice(0, 50)}...
                </p>
              </div>
              <div className="card-footer text-muted">
                Price: ${prod.price}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductsList;
