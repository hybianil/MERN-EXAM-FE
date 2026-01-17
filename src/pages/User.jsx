import React from "react";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import { Link } from "react-router-dom";

const User = () => {
  return (
    <Container className="mt-4">

   
      <Row className="mb-4">
        <Col>
          <h1 className="text-center">Recipe Sharing Platform</h1>
          <p className="text-center text-muted">
            Create, browse, and share your favorite recipes with others
          </p>
        </Col>
      </Row>

      <Row className="mb-4 text-center">
        <Col>
          <Link to="/create" className="btn btn-primary me-3">
            Create Recipe
          </Link>
          <Link to="/update" className="btn btn-success">
            Browse Recipes
          </Link>
        </Col>
      </Row>

      <Row>
        <Col md={4}>
          <Card className="mb-3">
            <Card.Img
              variant="top"
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRlPQXFO4B201Ry8o7_Soa7dwhJBrtcwJdE0w&s"
            />
            <Card.Body>
              <Card.Title>Chicken Biriyani</Card.Title>
              <Card.Text>
                Traditional Kerala style biriyani with rich spices.
              </Card.Text>
              <input
                type="text"
                className="form-control mb-2"
                value="By Anil"
                readOnly
              />
              <Button size="sm" variant="info" className="me-2">View</Button>
              <Button size="sm" variant="warning" className="me-2">Edit</Button>
              <Button size="sm" variant="danger">Delete</Button>
            </Card.Body>
          </Card>
        </Col>

        <Col md={4}>
          <Card className="mb-3">
            <Card.Img
              variant="top"
              src="https://hips.hearstapps.com/hmg-prod/images/best-homemade-pancakes-index-640775a2dbad8.jpg"
            />
            <Card.Body>
              <Card.Title>Pancakes</Card.Title>
              <Card.Text>
                Soft and fluffy pancakes perfect for breakfast.
              </Card.Text>
              <input
                type="text"
                className="form-control mb-2"
                value="By Maria"
                readOnly
              />
              <Button size="sm" variant="info" className="me-2">View</Button>
              <Button size="sm" variant="warning" className="me-2">Edit</Button>
              <Button size="sm" variant="danger">Delete</Button>
            </Card.Body>
          </Card>
        </Col>

        <Col md={4}>
          <Card className="mb-3">
            <Card.Img
              variant="top"
              src="https://images.unsplash.com/photo-1600891964599-f61ba0e24092"
            />
            <Card.Body>
              <Card.Title>Veg Fried Rice</Card.Title>
              <Card.Text>
                Easy and quick fried rice with fresh vegetables.
              </Card.Text>
              <input
                type="text"
                className="form-control mb-2"
                value="By Admin"
                readOnly
              />
              <Button size="sm" variant="info" className="me-2">View</Button>
              <Button size="sm" variant="warning" className="me-2">Edit</Button>
              <Button size="sm" variant="danger">Delete</Button>
            </Card.Body>
          </Card>
        </Col>
      </Row>

    </Container>
  );
};

export default User;

