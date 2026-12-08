// Contact page: validated contact form plus direct contact details.
// On a valid submission the data is captured and the visitor is redirected to
// the Home page, which shows a confirmation message.
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../api.js";
import PageHeader from "../components/PageHeader.jsx";
import { profile } from "../data/profile.js";

const emptyForm = { firstName: "", lastName: "", contactNumber: "", email: "", message: "" };
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// Accepts digits, spaces, dashes, dots, parentheses and an optional leading "+".
const phonePattern = /^\+?[0-9\s().-]{7,20}$/;

// Returns an object with one error message per invalid field (empty when valid).
function validate(values) {
  const errors = {};
  if (values.firstName.trim().length < 2) errors.firstName = "Please enter your first name.";
  if (values.lastName.trim().length < 2) errors.lastName = "Please enter your last name.";
  if (!phonePattern.test(values.contactNumber.trim())) errors.contactNumber = "Please enter a valid contact number.";
  if (!emailPattern.test(values.email.trim())) errors.email = "Please enter a valid email address.";
  if (values.message.trim().length < 10) errors.message = "Your message should be at least 10 characters long.";
  return errors;
}

export default function Contact() {
  const navigate = useNavigate();
  const { contact } = profile;

  const [formValues, setFormValues] = useState(emptyForm);
  const [formErrors, setFormErrors] = useState({});

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormValues((current) => ({ ...current, [name]: value }));
    // Remove the error of the field being edited as soon as the visitor types.
    if (formErrors[name]) {
      setFormErrors((current) => ({ ...current, [name]: undefined }));
    }
  };

  const [submitError, setSubmitError] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();
    const errors = validate(formValues);
    setFormErrors(errors);
    if (Object.keys(errors).length > 0) return;

    // Save the message in the database before leaving the page.
    try {
      const { firstName: firstname, lastName: lastname, email, contactNumber, message } = formValues;
      await api("/api/contacts", "POST", { firstname, lastname, email, contactNumber, message });
    } catch (err) {
      setSubmitError(err.message);
      return;
    }

    // Redirect to the Home page with a confirmation.
    navigate("/", {
      state: {
        contactSubmission: {
          firstName: formValues.firstName.trim(),
          lastName: formValues.lastName.trim(),
          contactNumber: formValues.contactNumber.trim(),
          email: formValues.email.trim(),
          message: formValues.message.trim(),
        },
      },
    });
  };

  // Small helper to render a labelled field with its error message.
  const renderField = ({ id, label, type = "text", autoComplete, multiline = false }) => {
    const errorId = `${id}-error`;
    const hasError = Boolean(formErrors[id]);
    const sharedProps = {
      id,
      name: id,
      value: formValues[id],
      onChange: handleChange,
      autoComplete,
      "aria-invalid": hasError,
      "aria-describedby": hasError ? errorId : undefined,
      required: true,
    };

    return (
      <div className={`form-field ${hasError ? "has-error" : ""}`}>
        <label htmlFor={id}>{label}</label>
        {multiline ? <textarea rows="6" {...sharedProps} /> : <input type={type} {...sharedProps} />}
        {hasError && (
          <p id={errorId} className="field-error" role="alert">
            {formErrors[id]}
          </p>
        )}
      </div>
    );
  };

  return (
    <>
      <PageHeader
        title="Contact Me"
        intro="Have a question, a project idea or an internship opportunity? Send me a message and I will get back to you."
      />

      <section className="section">
        <div className="container contact-grid">
          <form className="contact-form" onSubmit={handleSubmit} noValidate>
            <h2>Send a message</h2>
            <div className="form-row">
              {renderField({ id: "firstName", label: "First name", autoComplete: "given-name" })}
              {renderField({ id: "lastName", label: "Last name", autoComplete: "family-name" })}
            </div>
            {renderField({ id: "contactNumber", label: "Contact number", type: "tel", autoComplete: "tel" })}
            {renderField({ id: "email", label: "Email address", type: "email", autoComplete: "email" })}
            {renderField({ id: "message", label: "Message", multiline: true })}
            {submitError && <p className="field-error" role="alert">{submitError}</p>}
            <button type="submit" className="button button-primary">Send message</button>
          </form>

          <aside className="contact-details">
            <h2>Direct contact</h2>
            <ul>
              <li>
                <span className="detail-label">Email</span>
                <a href={`mailto:${contact.email}`}>{contact.email}</a>
              </li>
              <li>
                <span className="detail-label">Phone</span>
                <a href={`tel:${contact.phoneLink}`}>{contact.phone}</a>
              </li>
              <li>
                <span className="detail-label">Based in</span>
                <span>{contact.location}</span>
                <span className="detail-note">{contact.currentLocation}</span>
              </li>
              <li>
                <span className="detail-label">LinkedIn</span>
                <a href={contact.linkedin} target="_blank" rel="noopener noreferrer">
                  linkedin.com/in/zaloa-fernandezsoto
                </a>
              </li>
              <li>
                <span className="detail-label">GitHub</span>
                <a href={contact.github} target="_blank" rel="noopener noreferrer">
                  github.com/ZaloaFernandezSoto
                </a>
              </li>
            </ul>
          </aside>
        </div>
      </section>
    </>
  );
}
