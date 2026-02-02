// src/App.js
import React, { useState } from 'react';
import Navbar from 'react-bootstrap/Navbar';
import Nav from 'react-bootstrap/Nav';
import Container from 'react-bootstrap/Container';
import Card from 'react-bootstrap/Card';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Button from 'react-bootstrap/Button';
import 'bootstrap/dist/css/bootstrap.min.css';

const cardsData = [
  {
    id: 1,
    title: "Programmation",
    text: "Apprendre React, JavaScript, TypeScript et les outils modernes du web.",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800",
    alt: "Code"
  },
  {
    id: 2,
    title: "Développement",
    text: "Créer des interfaces modernes, responsives et accessibles.",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800",
    alt: "Développeur"
  },
  {
    id: 3,
    title: "Projets",
    text: "Réaliser des applications complètes du début à la fin.",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800",
    alt: "Équipe"
  }
];

function App() {
  //etat pour suivre quelle carte est ouverte
  const [expandedId, setExpandedId] = useState(null); //expandedId est l'id de la carte ouverte
                                                      //setExpandedId permet de changer cette valeur
                                                      //useState(null) initialise expandedId a null (aucune carte ouverte)

  //gere la logique d'ouverture/fermeture des cartes
  const toggleExpand = (id) => {
    setExpandedId(expandedId === id ? null : id); //si la carte cliquée est déjà ouverte, on la ferme (setExpandedId(null))
                                                  //sinon on ouvre la carte cliquée (setExpandedId(id))
  };

  return (
    <div className="App">

      <Navbar bg="dark" variant="dark" expand="lg" sticky="top">
        <Container>
          <Navbar.Brand>Mon Projet</Navbar.Brand>
          <Nav className="me-auto">
            <Nav.Link>Accueil</Nav.Link>
            <Nav.Link>À propos</Nav.Link>
            <Nav.Link>Contact</Nav.Link>
          </Nav>
        </Container>
      </Navbar>

      <Container className="my-5 text-center">
        <h1 className="display-4 fw-bold">Bienvenue</h1>
        <p className="lead text-muted">Clique sur une image pour voir les détails</p>
      </Container>

      <Container className="pb-5">
        <Row md={3} className="g-4">
          {cardsData.map(({ id, title, text, image, alt }) => {
            const isExpanded = expandedId === id;

            return (
              <Col key={id}>
                <Card 
                  className="shadow-sm overflow-hidden border-0"
                  style={{
                    cursor: 'pointer',
                    height: isExpanded ? 'auto' : '220px', 
                    transition: 'height 0.4s ease'
                  }}
                >
                  <Card.Img
                    onClick={() => toggleExpand(id)} //clique sur l'image pour ouvrir/fermer la carte
                    variant="top"
                    src={image}
                    alt={alt}
                    style={{
                      height: '220px',
                      objectFit: 'cover'
                    }}
                  />

                  {/* Contenu qui apparaît seulement sur la carte cliquée */}
                  {isExpanded && (
                    <Card.Body className="pt-3">
                      <Card.Title className="h4">{title}</Card.Title>
                      <Card.Text>{text}</Card.Text>
                      <Button variant="primary" size="sm">
                        Découvrir
                      </Button>
                    </Card.Body>
                  )}
                </Card>
              </Col>
            );
          })}
        </Row>
      </Container>
    </div>
  );
}

export default App;

{/* autre methodes: 
  // src/App.js
import React, { useReducer } from 'react';
import Navbar from 'react-bootstrap/Navbar';
import Nav from 'react-bootstrap/Nav';
import Container from 'react-bootstrap/Container';
import Card from 'react-bootstrap/Card';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Button from 'react-bootstrap/Button';
import 'bootstrap/dist/css/bootstrap.min.css';

const cardsData = [
  {
    id: 1,
    title: "Programmation",
    text: "Apprendre React, JavaScript, TypeScript et les outils modernes du web.",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800",
    alt: "Code"
  },
  {
    id: 2,
    title: "Développement",
    text: "Créer des interfaces modernes, responsives et accessibles.",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800",
    alt: "Développeur"
  },
  {
    id: 3,
    title: "Projets",
    text: "Réaliser des applications complètes du début à la fin.",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800",
    alt: "Équipe"
  }
];

// ── Reducer ────────────────────────────────────────────────
function expandedReducer(state, action) {
  switch (action.type) {
    case 'TOGGLE':
      return state === action.id ? null : action.id;
    default:
      return state;
  }
}

function App() {
  const [expandedId, dispatch] = useReducer(expandedReducer, null);

  const toggleExpand = (id) => {
    dispatch({ type: 'TOGGLE', id });
  };

  return (
    <div className="App">
      <Navbar bg="dark" variant="dark" expand="lg" sticky="top">
        <Container>
          <Navbar.Brand>Mon Projet</Navbar.Brand>
          <Nav className="me-auto">
            <Nav.Link>Accueil</Nav.Link>
            <Nav.Link>À propos</Nav.Link>
            <Nav.Link>Contact</Nav.Link>
          </Nav>
        </Container>
      </Navbar>

      <Container className="my-5 text-center">
        <h1 className="display-4 fw-bold">Bienvenue</h1>
        <p className="lead text-muted">Clique sur une image pour voir les détails</p>
      </Container>

      <Container className="pb-5">
        <Row md={3} className="g-4">
          {cardsData.map(({ id, title, text, image, alt }) => {
            const isExpanded = expandedId === id;

            return (
              <Col key={id}>
                <Card
                  className="shadow-sm overflow-hidden border-0"
                  style={{
                    cursor: 'pointer',
                    height: isExpanded ? 'auto' : '220px',
                    transition: 'height 0.4s ease'
                  }}
                >
                  <Card.Img
                    onClick={() => toggleExpand(id)}
                    variant="top"
                    src={image}
                    alt={alt}
                    style={{
                      height: '220px',
                      objectFit: 'cover'
                    }}
                  />

                  {isExpanded && (
                    <Card.Body className="pt-3">
                      <Card.Title className="h4">{title}</Card.Title>
                      <Card.Text>{text}</Card.Text>
                      <Button variant="primary" size="sm">
                        Découvrir
                      </Button>
                    </Card.Body>
                  )}
                </Card>
              </Col>
            );
          })}
        </Row>
      </Container>
    </div>
  );
}

export default App;
*/}