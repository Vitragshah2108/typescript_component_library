import React, { useState } from 'react';
import { Button } from './components/Button';
import { Input } from './components/Input';
import { Card } from './components/Card';
import { Modal } from './components/Modal';
import { Badge } from './components/Badge';
import { Spinner } from './components/Spinner';
import { Alert } from './components/Alert';
import './App.css';

const App: React.FC = () => {
  const [inputValue, setInputValue] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [alertVisible, setAlertVisible] = useState(true);
  const [loading, setLoading] = useState(false);

  const handleLoading = (): void => {
    setLoading(true);
    setTimeout(() => setLoading(false), 2000);
  };

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-content">
          <h1>TypeScript Component Library</h1>
          <p>React + TypeScript components</p>
          <div className="header-badges">
            <Badge variant="primary">React</Badge>
            <Badge variant="success">TypeScript</Badge>
          </div>
        </div>
      </header>

      <main className="app-main">
        {/* Alerts Section */}
        {alertVisible && (
          <section className="component-section">
            <Alert
              variant="info"
              title="Welcome!"
              onClose={() => setAlertVisible(false)}
            >
              Welcome to the component library. All components are fully typed.
            </Alert>
          </section>
        )}

        {/* Buttons Section */}
        <section className="component-section">
          <h2 className="section-title">Buttons</h2>
          <div className="component-demo">
            <Card title="Button Variants">
              <div className="button-group">
                <Button variant="primary" onClick={() => alert('Primary clicked!')}>
                  Primary
                </Button>
                <Button variant="secondary" onClick={() => alert('Secondary clicked!')}>
                  Secondary
                </Button>
                <Button variant="danger" onClick={() => alert('Danger clicked!')}>
                  Danger
                </Button>
              </div>
            </Card>

            <Card title="Button Sizes">
              <div className="button-group">
                <Button size="sm" variant="primary">Small</Button>
                <Button size="md" variant="primary">Medium</Button>
                <Button size="lg" variant="primary">Large</Button>
              </div>
            </Card>

            <Card title="With Loading State">
              <div className="button-group">
                <Button variant="primary" onClick={handleLoading} disabled={loading}>
                  {loading ? <Spinner size="sm" variant="primary" /> : 'Click to Load'}
                </Button>
                <Button variant="secondary" disabled>
                  Disabled
                </Button>
              </div>
            </Card>
          </div>
        </section>

        {/* Badges Section */}
        <section className="component-section">
          <h2 className="section-title">Badges</h2>
          <div className="component-demo">
            <Card title="Badge Variants">
              <div className="badge-group">
                <Badge variant="primary">Primary</Badge>
                <Badge variant="secondary">Secondary</Badge>
                <Badge variant="success">Success</Badge>
                <Badge variant="warning">Warning</Badge>
                <Badge variant="danger">Danger</Badge>
                <Badge variant="info">Info</Badge>
              </div>
            </Card>

            <Card title="Badge Sizes">
              <div className="badge-group">
                <Badge size="sm" variant="primary">Small</Badge>
                <Badge size="md" variant="primary">Medium</Badge>
                <Badge size="lg" variant="primary">Large</Badge>
              </div>
            </Card>
          </div>
        </section>

        {/* Inputs Section */}
        <section className="component-section">
          <h2 className="section-title">Inputs</h2>
          <div className="component-demo">
            <Card title="Text Input">
              <Input
                value={inputValue}
                onChange={setInputValue}
                placeholder="Type something here..."
              />
              <p className="input-hint">
                Current value: <strong>{inputValue || '(empty)'}</strong>
              </p>
            </Card>

            <Card title="Disabled Input">
              <Input
                value="This input is disabled"
                onChange={() => {}}
                disabled
              />
            </Card>
          </div>
        </section>

        {/* Alerts Section */}
        <section className="component-section">
          <h2 className="section-title">Alerts</h2>
          <div className="component-demo">
            <Card>
              <Alert variant="success" title="Success!">
                Your action was completed successfully.
              </Alert>
              <Alert variant="warning" title="Warning">
                Please review your input before proceeding.
              </Alert>
              <Alert variant="danger" title="Error">
                Something went wrong. Please try again.
              </Alert>
              <Alert variant="info" title="Information">
                Here's some helpful information for you.
              </Alert>
            </Card>
          </div>
        </section>

        {/* Spinners Section */}
        <section className="component-section">
          <h2 className="section-title">Spinners</h2>
          <div className="component-demo">
            <Card title="Spinner Sizes">
              <div className="spinner-group">
                <div className="spinner-item">
                  <Spinner size="sm" variant="primary" />
                  <span>Small</span>
                </div>
                <div className="spinner-item">
                  <Spinner size="md" variant="primary" />
                  <span>Medium</span>
                </div>
                <div className="spinner-item">
                  <Spinner size="lg" variant="primary" />
                  <span>Large</span>
                </div>
              </div>
            </Card>

            <Card title="Spinner Variants">
              <div className="spinner-group">
                <div className="spinner-item">
                  <Spinner variant="primary" />
                  <span>Primary</span>
                </div>
                <div className="spinner-item">
                  <Spinner variant="secondary" />
                  <span>Secondary</span>
                </div>
                <div className="spinner-item">
                  <Spinner variant="success" />
                  <span>Success</span>
                </div>
                <div className="spinner-item">
                  <Spinner variant="danger" />
                  <span>Danger</span>
                </div>
              </div>
            </Card>
          </div>
        </section>

        {/* Modal Section */}
        <section className="component-section">
          <h2 className="section-title">Modal</h2>
          <div className="component-demo">
            <Card title="Modal Dialog">
              <Button variant="primary" onClick={() => setModalOpen(true)}>
                Open Modal
              </Button>
              <p className="modal-hint">Click the button to open a modal dialog.</p>
            </Card>
          </div>
        </section>

        {/* Cards Section */}
        <section className="component-section">
          <h2 className="section-title">Cards</h2>
          <div className="component-demo">
            <Card title="Card with Title">
              <p>This is a card component with a title. It provides a clean container for content.</p>
            </Card>

            <Card>
              <p>This is a card component without a title. It still provides the same styling.</p>
            </Card>
          </div>
        </section>

        {/* Combined Example */}
        <section className="component-section">
          <h2 className="section-title">Combined Example</h2>
          <div className="component-demo">
            <Card title="Complete Form Example">
              <div className="form-example">
                <div className="form-group">
                  <label>Username</label>
                  <Input
                    value={inputValue}
                    onChange={setInputValue}
                    placeholder="Enter your username"
                  />
                </div>
                <div className="form-group">
                  <label>Status</label>
                  <div className="badge-group">
                    <Badge variant="success">Active</Badge>
                    <Badge variant="info">Verified</Badge>
                  </div>
                </div>
                <div className="form-actions">
                  <Button variant="primary" onClick={() => alert(`Submitted: ${inputValue}`)}>
                    Submit
                  </Button>
                  <Button variant="secondary" onClick={() => setInputValue('')}>
                    Clear
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        </section>
      </main>

      {/* Modal */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Welcome to Modal"
        size="md"
      >
        <div className="modal-content">
          <p>This is a modal component.</p>
          <p>You can close it by clicking the X button, clicking outside, or pressing Escape.</p>
          <div className="modal-actions">
            <Button variant="primary" onClick={() => setModalOpen(false)}>
              Got it!
            </Button>
            <Button variant="secondary" onClick={() => setModalOpen(false)}>
              Close
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default App;
