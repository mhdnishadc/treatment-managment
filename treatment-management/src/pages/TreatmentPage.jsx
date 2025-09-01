import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchTreatments, removeTreatment, clearTreatments } from "../features/treatments/treatmentSlice";
import AddTreatmentModal from "../components/AddTreatmentModal";
import { useNavigate } from "react-router-dom";
import { Container, Row, Col, Button, ListGroup } from "react-bootstrap";

export default function TreatmentPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { treatments } = useSelector((state) => state.treatments);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    dispatch(fetchTreatments());
  }, [dispatch]);

  const handleLogout = () => {
    dispatch(clearTreatments());
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <Container className="mt-4">
      {/* Header */}
      <Row className="align-items-center mb-4">
        <Col>
          <h2>Treatment List</h2>
        </Col>
        <Col className="text-end">
          <Button variant="success" className="me-2" onClick={() => setShowModal(true)}>
            Add
          </Button>
          <Button variant="danger" onClick={handleLogout}>
            Logout
          </Button>
        </Col>
      </Row>

      {/* Treatment List */}
      <ListGroup>
        {treatments.map((t) => (
          <ListGroup.Item
            key={t.id}
            className="d-flex justify-content-between align-items-center"
          >
            {t.name}
            <Button
              variant="outline-danger"
              size="sm"
              onClick={() => dispatch(removeTreatment(t.id))} // no Number()
            >
              Remove
            </Button>
          </ListGroup.Item>
        ))}
      </ListGroup>

      {/* Modal */}
      {showModal && <AddTreatmentModal onClose={() => setShowModal(false)} />}
    </Container>
  );
}
