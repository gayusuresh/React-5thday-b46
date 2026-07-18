import React from 'react';

const Navbar = () => {
  return (
    <div>
      <div className="bg-teal-800 text-white p-4  flex justify-between items-center ">
        <div className="flex flex-row  gap-4">
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTmAluACccR1_lpt4EjyEb9QOQdLN4Qsvq0aXxDB9-k9g&s=10"
            alt="notfound"
            height={80}
            width={40}
            className="rounded-full"
          />
          <h2 className="text-3xl">OnlineShopping</h2>
        </div>
        <div className="flex flex-row  mx-8  gap-8 text-lg ">
          <a href="#">Home</a>
          <a href="#">AboutUs</a>
          <a href="#">Services</a>
          <a href="#">Contact</a>
        </div>
      </div>
    </div>
  );
}

export default Navbar;
