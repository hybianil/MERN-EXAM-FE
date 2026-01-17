import React from "react";

const Browse = () => {
  return (
    <div className="container mt-4">
      <h4 className="text-center">Browse Recipes</h4>

      <input
        type="text"
        className="form-control mt-3"
        placeholder="Search recipe..."
      />
    </div>
  );
};

export default Browse;
