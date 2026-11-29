function ContactForm() {
  const [values, setValues] = React.useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = React.useState({});
  const [status, setStatus] = React.useState('');

  function validate(nextValues) {
    const nextErrors = {};
    if (!nextValues.name.trim()) nextErrors.name = 'Please enter your name.';
    else if (nextValues.name.trim().length > 100) nextErrors.name = 'Name must be 100 characters or fewer.';

    const email = nextValues.email.trim();
    if (!email) nextErrors.email = 'Please enter your email address.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      nextErrors.email = 'Please enter a valid email address.';
    } else if (email.length > 254) {
      nextErrors.email = 'Email must be 254 characters or fewer.';
    }

    if (!nextValues.message.trim()) nextErrors.message = 'Please enter a message.';
    else if (nextValues.message.trim().length > 2000) {
      nextErrors.message = 'Message must be 2,000 characters or fewer.';
    }
    return nextErrors;
  }

  function handleChange(event) {
    const { name, value } = event.target;
    const nextValues = { ...values, [name]: value };
    setValues(nextValues);
    if (errors[name]) {
      const nextErrors = validate(nextValues);
      setErrors((current) => ({ ...current, [name]: nextErrors[name] }));
    }
  }

  function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    setStatus('');
    if (Object.keys(nextErrors).length) {
      const firstInvalidField = ['name', 'email', 'message'].find((field) => nextErrors[field]);
      event.currentTarget.elements.namedItem(firstInvalidField)?.focus();
      return;
    }

    const subject = encodeURIComponent(`Portfolio message from ${values.name.trim()}`);
    const body = encodeURIComponent(
      `Name: ${values.name.trim()}\nEmail: ${values.email.trim()}\n\n${values.message.trim()}`
    );
    setStatus('Your email app should open with the message ready to send.');
    window.location.href = `mailto:moron3331@gmail.com?subject=${subject}&body=${body}`;
  }

  function fieldError(field) {
    return errors[field]
      ? React.createElement('span', { className: 'field-error', id: `${field}-error`, role: 'alert' }, errors[field])
      : null;
  }

  return React.createElement(
    'form',
    { className: 'contact-form', onSubmit: handleSubmit, noValidate: true },
    React.createElement('label', { htmlFor: 'contact-name' }, 'Your name',
      React.createElement('input', {
        id: 'contact-name', name: 'name', type: 'text', autoComplete: 'name', maxLength: 100,
        placeholder: 'Your name', value: values.name, onChange: handleChange,
        'aria-invalid': Boolean(errors.name), 'aria-describedby': errors.name ? 'name-error' : undefined
      }), fieldError('name')),
    React.createElement('label', { htmlFor: 'contact-email' }, 'Your email',
      React.createElement('input', {
        id: 'contact-email', name: 'email', type: 'email', autoComplete: 'email', maxLength: 254,
        placeholder: 'you@example.com', value: values.email, onChange: handleChange,
        'aria-invalid': Boolean(errors.email), 'aria-describedby': errors.email ? 'email-error' : undefined
      }), fieldError('email')),
    React.createElement('label', { htmlFor: 'contact-message' }, 'Message',
      React.createElement('textarea', {
        id: 'contact-message', name: 'message', maxLength: 2000,
        placeholder: 'What would you like to discuss?', value: values.message, onChange: handleChange,
        'aria-invalid': Boolean(errors.message), 'aria-describedby': errors.message ? 'message-error' : undefined
      }), fieldError('message')),
    React.createElement('button', { className: 'btn-primary', type: 'submit' }, 'Prepare email'),
    React.createElement('p', { className: 'form-status', role: 'status', 'aria-live': 'polite' }, status)
  );
}

// Export as a global so the component can be mounted from the portfolio's Babel script.
window.ContactForm = ContactForm;
