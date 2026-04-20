import { useState } from 'react';
import { FormValidator, Validators } from 'react-form-validator-widget';
import 'react-form-validator-widget/style.css';
import './index.css';

function App() {
  const [submittedData, setSubmittedData] = useState<any>(null);

  const schema = {
    username: {
      rules: [
        Validators.required('Username is mandatory'),
        Validators.minLength(3, 'Username must be at least 3 characters')
      ]
    },
    email: {
      rules: [
        Validators.required('Email is required'),
        Validators.email('Please enter a valid email address')
      ]
    },
    password: {
      rules: [
        Validators.required('Password is required'),
        Validators.minLength(8, 'Password must be at least 8 characters'),
        Validators.pattern(/^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/, 'Password must contain at least one letter and one number')
      ]
    }
  };

  const fields = [
    { name: 'username', label: 'Username', placeholder: 'Enter your username' },
    { name: 'email', label: 'Email Address', type: 'email', placeholder: 'name@example.com' },
    { name: 'password', label: 'Password', type: 'password', placeholder: '••••••••' }
  ];

  const handleSubmit = (values: any) => {
    console.log('Form Submitted:', values);
    setSubmittedData(values);
    
    // Demonstrate polyfill usage (Objects built-in or polyfilled)
    if (typeof Object.myFromEntries === 'function') {
      const entries = Object.entries(values);
      const clonedValues = Object.myFromEntries(entries);
      console.log('Polyfill Object.myFromEntries result:', clonedValues);
    }
  };

  return (
    <div className="demo-container">
      <div className="glass-card">
        <h1 className="demo-title">Join Us</h1>
        <p className="demo-subtitle">Experience the future of form validation.</p>
        
        <FormValidator
          schema={schema}
          fields={fields}
          onSubmit={handleSubmit}
          submitButtonText="Create Account"
          formClassName="custom-form"
          inputClassName="custom-input"
          buttonClassName="custom-button"
        />

        {submittedData && (
          <div className="success-message">
            Success! Welcome aboard, {submittedData.username}.
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
