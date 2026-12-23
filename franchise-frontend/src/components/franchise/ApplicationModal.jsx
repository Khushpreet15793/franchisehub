
import { useEffect, useState } from 'react';
import { franchiseCategories } from '../../data/franchiseCategories';

const API_URL = import.meta.env.VITE_API_BASE_URL;

const createInitialForm = (category = '') => ({
    emailId: '',
    name: '',
    mobile: '',
    address: '',
    businessName: '',
    siteLocation: '',
    areaDimensions: '',
    floor: '',
    city: '',
    state: '',
    pincode: '',
    ownershipStatus: '',
    category,
});

export default function ApplicationModal({
    isOpen,
    onClose,
    initialCategory = '',
}) {
    const [formData, setFormData] = useState(() =>
        createInitialForm(initialCategory)
    );

    const [submitted, setSubmitted] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitError, setSubmitError] = useState('');

    // Reset form whenever the modal opens.
    useEffect(() => {
        if (isOpen) {
            setFormData(createInitialForm(initialCategory));
            setSubmitted(false);
            setSubmitError('');
            setIsSubmitting(false);
        }
    }, [isOpen, initialCategory]);

    // Handle Escape key and background scrolling.
    useEffect(() => {
        if (!isOpen) return;

        const previousOverflow = document.body.style.overflow;

        const handleEscape = (event) => {
            if (event.key === 'Escape' && !isSubmitting) {
                onClose();
            }
        };

        document.addEventListener('keydown', handleEscape);
        document.body.style.overflow = 'hidden';

        return () => {
            document.removeEventListener('keydown', handleEscape);
            document.body.style.overflow = previousOverflow;
        };
    }, [isOpen, onClose, isSubmitting]);

    if (!isOpen) return null;

    // Update form state.
    const handleChange = (event) => {
        const { name, value } = event.target;

        setFormData((current) => ({
            ...current,
            [name]: value,
        }));

        setSubmitError('');
    };

    // Submit application to Laravel API.
    const handleSubmit = async (event) => {
        event.preventDefault();

        setIsSubmitting(true);
        setSubmitError('');

        try {
            const response = await fetch(
                `http://127.0.0.1:8000/api/franchise-applications`,
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        Accept: 'application/json',
                    },
                    body: JSON.stringify(formData),
                }
            );

            const result = await response.json();

            if (!response.ok) {
                if (response.status === 422) {
                    const validationMessages = Object.values(
                        result.errors || {}
                    ).flat();

                    throw new Error(
                        validationMessages.join(' ') ||
                        'Please check the submitted information.'
                    );
                }

                throw new Error(
                    result.message || 'Unable to submit your application.'
                );
            }

            setSubmitted(true);
        } catch (error) {
            setSubmitError(
                error.message || 'Something went wrong. Please try again.'
            );
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleClose = () => {
        if (!isSubmitting) {
            onClose();
        }
    };

    return (
        <div
            className="modal-overlay"
            onMouseDown={(event) => {
                if (event.target === event.currentTarget) {
                    handleClose();
                }
            }}
        >
            <section
                className="application-modal"
                role="dialog"
                aria-modal="true"
                aria-labelledby="application-title"
            >
                <button
                    type="button"
                    className="modal-close"
                    onClick={handleClose}
                    aria-label="Close application form"
                    disabled={isSubmitting}
                >
                    ×
                </button>

                {submitted ? (
                    <div className="modal-success">
                        <div className="success-icon">✓</div>

                        <span className="eyebrow">
                            Application submitted
                        </span>

                        <h2>Your franchise journey starts here.</h2>

                        <p>
                            Thank you for your interest. Your application
                            has been successfully submitted. Our team
                            will review your details.
                        </p>

                        <button
                            type="button"
                            className="btn btn-primary"
                            onClick={handleClose}
                        >
                            Close
                        </button>
                    </div>
                ) : (
                    <>
                        <span className="eyebrow">
                            YOUR FRANCHISE ENQUIRY
                        </span>

                        <h2 id="application-title">
                            Tell us what you would like to build.
                        </h2>

                        <p className="modal-description">
                            Share your contact details and proposed
                            franchise location.
                        </p>

                        <form
                            className="application-form"
                            onSubmit={handleSubmit}
                        >
                            <div className="form-field">
                                <label htmlFor="name">Full name</label>
                                <input
                                    id="name"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    autoComplete="name"
                                    required
                                />
                            </div>

                            <div className="form-row">
                                <div className="form-field">
                                    <label htmlFor="emailId">
                                        Email address
                                    </label>
                                    <input
                                        id="emailId"
                                        type="email"
                                        name="emailId"
                                        value={formData.emailId}
                                        onChange={handleChange}
                                        autoComplete="email"
                                        required
                                    />
                                </div>

                                <div className="form-field">
                                    <label htmlFor="mobile">
                                        Mobile number
                                    </label>
                                    <input
                                        id="mobile"
                                        type="tel"
                                        name="mobile"
                                        value={formData.mobile}
                                        onChange={handleChange}
                                        autoComplete="tel"
                                        maxLength={20}
                                        required
                                    />
                                </div>
                            </div>

                            <div className="form-field">
                                <label htmlFor="address">Address</label>
                                <textarea
                                    id="address"
                                    name="address"
                                    value={formData.address}
                                    onChange={handleChange}
                                    autoComplete="street-address"
                                    rows={3}
                                    required
                                />
                            </div>

                            <div className="form-field">
                                <label htmlFor="businessName">
                                    Business name
                                </label>
                                <input
                                    id="businessName"
                                    name="businessName"
                                    value={formData.businessName}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="form-field">
                                <label htmlFor="siteLocation">
                                    Proposed site location
                                </label>
                                <input
                                    id="siteLocation"
                                    name="siteLocation"
                                    value={formData.siteLocation}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="form-row">
                                <div className="form-field">
                                    <label htmlFor="areaDimensions">
                                        Area dimensions
                                    </label>
                                    <input
                                        id="areaDimensions"
                                        name="areaDimensions"
                                        value={formData.areaDimensions}
                                        onChange={handleChange}
                                        placeholder="e.g. 1000 sq. ft."
                                        required
                                    />
                                </div>

                                <div className="form-field">
                                    <label htmlFor="floor">Floor</label>
                                    <input
                                        id="floor"
                                        name="floor"
                                        value={formData.floor}
                                        onChange={handleChange}
                                        placeholder="e.g. Ground floor"
                                        required
                                    />
                                </div>
                            </div>

                            <div className="form-row">
                                <div className="form-field">
                                    <label htmlFor="city">City</label>
                                    <input
                                        id="city"
                                        name="city"
                                        value={formData.city}
                                        onChange={handleChange}
                                        autoComplete="address-level2"
                                        required
                                    />
                                </div>

                                <div className="form-field">
                                    <label htmlFor="state">State</label>
                                    <input
                                        id="state"
                                        name="state"
                                        value={formData.state}
                                        onChange={handleChange}
                                        autoComplete="address-level1"
                                        required
                                    />
                                </div>
                            </div>

                            <div className="form-row">
                                <div className="form-field">
                                    <label htmlFor="pincode">Pincode</label>
                                    <input
                                        id="pincode"
                                        name="pincode"
                                        value={formData.pincode}
                                        onChange={handleChange}
                                        autoComplete="postal-code"
                                        maxLength={10}
                                        required
                                    />
                                </div>

                                <div className="form-field">
                                    <label htmlFor="ownershipStatus">
                                        Ownership status
                                    </label>
                                    <select
                                        id="ownershipStatus"
                                        name="ownershipStatus"
                                        value={formData.ownershipStatus}
                                        onChange={handleChange}
                                        required
                                    >
                                        <option value="">
                                            Select ownership
                                        </option>
                                        <option value="owned">Owned</option>
                                        <option value="rental">Rental</option>
                                    </select>
                                </div>
                            </div>

                            <div className="form-field">
                                <label htmlFor="category">
                                    Franchise category
                                </label>

                                <select
                                    id="category"
                                    name="category"
                                    value={formData.category}
                                    onChange={handleChange}
                                    required
                                >
                                    <option value="">
                                        Select category
                                    </option>

                                    {franchiseCategories.map((category) => (
                                        <option
                                            key={category.id}
                                            value={category.id}
                                        >
                                            {category.name}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            {submitError && (
                                <p
                                    className="form-error"
                                    role="alert"
                                >
                                    {submitError}
                                </p>
                            )}

                            <button
                                type="submit"
                                className="btn btn-primary form-submit"
                                disabled={isSubmitting}
                            >
                                {isSubmitting
                                    ? 'Submitting...'
                                    : 'Submit your application'}

                                {!isSubmitting && <span>↗</span>}
                            </button>

                            <p className="form-disclaimer">
                                An application is not a franchise approval
                                or investment commitment.
                            </p>
                        </form>
                    </>
                )}
            </section>
        </div>
    );
}
