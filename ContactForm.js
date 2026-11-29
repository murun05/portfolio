function ContactForm() {
  const [values, setValues] = React.useState({
    name: '',
    email: '',
    reason: '',
    source: '',
    message: '',
    consent: false
  });
  const [errors, setErrors] = React.useState({});
  const [submitted, setSubmitted] = React.useState(false);

  function validate(nextValues) {
    const nextErrors = {};
    const name = nextValues.name.trim();
    const email = nextValues.email.trim();
    const message = nextValues.message.trim();

    if (!name) nextErrors.name = 'Please enter your name.';
    if (!email) nextErrors.email = 'Please enter your email address.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!nextValues.reason) nextErrors.reason = 'Please choose a contact reason.';
    if (!message) nextErrors.message = 'Please enter a message.';
    if (!nextValues.consent) nextErrors.consent = 'Please confirm that you may be contacted about your message.';
    return nextErrors;
  }

  const isValid = Object.keys(validate(values)).length === 0;

  function handleChange(event) {
    const { name, value, type, checked } = event.target;
    const nextValues = { ...values, [name]: type === 'checkbox' ? checked : value };
    setValues(nextValues);

    if (errors[name] || (name === 'reason' && errors.reason) || (name === 'consent' && errors.consent)) {
      const nextErrors = validate(nextValues);
      setErrors((current) => ({ ...current, [name]: nextErrors[name] || '' }));
    }
  }

  function handleBlur(event) {
    const { name } = event.target;
    const nextErrors = validate(values);
    setErrors((current) => ({ ...current, [name]: nextErrors[name] || '' }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      const firstInvalid = ['name', 'email', 'reason', 'message', 'consent'].find((field) => nextErrors[field]);
      event.currentTarget.elements.namedItem(firstInvalid)?.focus();
      return;
    }

    const subject = encodeURIComponent(`Portfolio message: ${values.reason} — ${values.name.trim()}`);
    const body = encodeURIComponent(
      `Name: ${values.name.trim()}\nEmail: ${values.email.trim()}\nReason: ${values.reason}\n` +
      `How they found me: ${values.source || 'Not specified'}\nReply consent: Yes\n\n${values.message.trim()}`
    );
    setSubmitted(true);
    window.location.href = `mailto:moron3331@gmail.com?subject=${subject}&body=${body}`;
  }

  function startAnotherMessage() {
    setValues({ name: '', email: '', reason: '', source: '', message: '', consent: false });
    setErrors({});
    setSubmitted(false);
  }

  function fieldError(field) {
    return errors[field]
      ? React.createElement('span', {
          className: 'field-error', id: `${field}-error`, role: 'alert'
        }, errors[field])
      : null;
  }

  if (submitted) {
    return React.createElement('div', { className: 'form-success', role: 'status', 'aria-live': 'polite' },
      React.createElement('p', null, `Thank you, ${values.name.trim()}! Your email app should open with your message ready to send.`),
      React.createElement('button', { className: 'btn-secondary', type: 'button', onClick: startAnotherMessage }, 'Send another message')
    );
  }

  const field = (label, name, control, required = false) =>
    React.createElement('div', { className: 'form-field', key: name },
      React.createElement('label', { htmlFor: `contact-${name}` }, label, required ? ' (required)' : ''),
      control,
      fieldError(name)
    );

  return React.createElement('form', { className: 'contact-form', onSubmit: handleSubmit, noValidate: true },
    field('Your name', 'name', React.createElement('input', {
      id: 'contact-name', name: 'name', type: 'text', autoComplete: 'name', maxLength: 100,
      placeholder: 'Your name', value: values.name, onChange: handleChange, onBlur: handleBlur,
      required: true, 'aria-invalid': Boolean(errors.name),
      'aria-describedby': errors.name ? 'name-error' : undefined
    }), true),

    field('Your email', 'email', React.createElement('input', {
      id: 'contact-email', name: 'email', type: 'email', autoComplete: 'email', maxLength: 254,
      placeholder: 'you@example.com', value: values.email, onChange: handleChange, onBlur: handleBlur,
      required: true, 'aria-invalid': Boolean(errors.email),
      'aria-describedby': errors.email ? 'email-error' : undefined
    }), true),

    React.createElement('fieldset', {
      className: 'choice-group', 'aria-describedby': errors.reason ? 'reason-error' : undefined
    },
      React.createElement('legend', null, 'What would you like to discuss? (required)'),
      ['Project collaboration', 'Job opportunity', 'Question', 'Other'].map((reason) =>
        React.createElement('label', { className: 'choice-option', key: reason, htmlFor: `reason-${reason.toLowerCase().replace(/\s+/g, '-')}` },
          React.createElement('input', {
            id: `reason-${reason.toLowerCase().replace(/\s+/g, '-')}`,
            type: 'radio', name: 'reason', value: reason, checked: values.reason === reason,
            onChange: handleChange, onBlur: handleBlur, required: true,
            'aria-invalid': Boolean(errors.reason)
          }), reason
        )
      ),
      fieldError('reason')
    ),

    field('How did you hear about me? (optional)', 'source', React.createElement('select', {
      id: 'contact-source', name: 'source', value: values.source, onChange: handleChange
    },
      React.createElement('option', { value: '' }, 'Choose a source (optional)'),
      ['GitHub', 'LinkedIn', 'University', 'Friend or colleague', 'Search engine', 'Other'].map((source) =>
        React.createElement('option', { value: source, key: source }, source)
      )
    )),

    field('Message', 'message', React.createElement('textarea', {
      id: 'contact-message', name: 'message', placeholder: 'What would you like to discuss?',
      maxLength: 500, value: values.message, onChange: handleChange, onBlur: handleBlur,
      required: true, 'aria-invalid': Boolean(errors.message),
      'aria-describedby': errors.message ? 'message-error message-count' : 'message-count'
    }), true),
    React.createElement('p', { className: 'form-note', id: 'message-count', 'aria-live': 'polite' },
      `${values.message.length}/500 characters`
    ),

    React.createElement('div', { className: 'consent-field' },
      React.createElement('label', { htmlFor: 'contact-consent' },
        React.createElement('input', {
          id: 'contact-consent', name: 'consent', type: 'checkbox', checked: values.consent,
          onChange: handleChange, onBlur: handleBlur, required: true,
          'aria-invalid': Boolean(errors.consent),
          'aria-describedby': errors.consent ? 'consent-error' : undefined
        }),
        ' I agree that Murun may reply to my message using the email address provided. (required)'
      ),
      fieldError('consent')
    ),

    React.createElement('button', {
      className: 'btn-primary', type: 'submit', disabled: !isValid
    }, 'Send message'),
    React.createElement('p', { className: 'form-note' },
      'Your email app will open with the message ready to send.'
    ),
    React.createElement('p', { className: 'form-status', role: 'status', 'aria-live': 'polite' }, '')
  );
}

// Export as a global so the component can be mounted from the portfolio's Babel script.
window.ContactForm = ContactForm;
