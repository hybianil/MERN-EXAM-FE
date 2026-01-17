import React, { useState } from "react";
import { Container, Button } from "react-bootstrap";
import { createRecipe } from "../services/AllApi";

const Create = () => {
  const [recipe, setRecipe] = useState({
    title: "",
    description: "",
    ingredients: "",
    steps: "",
    author: "",
    image: null,
  });

  
  const handleChange = (e) => {
    setRecipe({ ...recipe, [e.target.name]: e.target.value });
  };


  const handleImage = (e) => {
    setRecipe({ ...recipe, image: e.target.files[0] });
  };

  
  const handleSubmit = async (e) => {
    e.preventDefault();

    
    const formData = new FormData();
    formData.append("title", recipe.title);
    formData.append("description", recipe.description);
    formData.append("ingredients", recipe.ingredients);
    formData.append("steps", recipe.steps);
    formData.append("author", recipe.author);
    if (recipe.image) formData.append("image", recipe.image);

    try {
      const response = await createRecipe(formData);
      alert("Recipe created successfully!");
      console.log(response.data);
      setRecipe({ title: "", description: "", ingredients: "", steps: "", author: "", image: null });
    } catch (error) {
      console.error(error);
      alert("Failed to create recipe");
    }
  };

  return (
    <Container className="mt-4">
      <h3>Create Recipe</h3>

      <input
        type="text"
        name="title"
        value={recipe.title}
        onChange={handleChange}
        className="form-control mb-2"
        placeholder="Title"
      />
      <input
        type="text"
        name="description"
        value={recipe.description}
        onChange={handleChange}
        className="form-control mb-2"
        placeholder="Description"
      />
      <input
        type="text"
        name="ingredients"
        value={recipe.ingredients}
        onChange={handleChange}
        className="form-control mb-2"
        placeholder="Ingredients "
      />
      <input
        type="text"
        name="steps"
        value={recipe.steps}
        onChange={handleChange}
        className="form-control mb-2"
        placeholder="Steps "
      />
      <input
        type="text"
        name="author"
        value={recipe.author}
        onChange={handleChange}
        className="form-control mb-2"
        placeholder="Author"
      />
      <input
        type="file"
        onChange={handleImage}
        className="form-control mb-3"
      />

      <Button onClick={handleSubmit} variant="success">Create Recipe</Button>
    </Container>
  );
};

export default Create;
