import React from 'react';

const Products = (props) => {
  return (
    <div className="w-72 py-8 mx-8">
      <div className="w-96  bg-orange-200 shadow-lg rounded-lg p-10  ">
        <h2>{props.product.pname}</h2>
        <p>{props.product.size}</p>
        <p>{props.product.price}</p>
        <img src={props.product.img} height={100} width={100} />
      </div>
    </div>
  );
}

export default Products;
