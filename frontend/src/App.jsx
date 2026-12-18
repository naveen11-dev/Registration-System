
import { useState } from 'react'
import './App.css'

function App() {
  const [formData, setFormData] = useState({
    first_name: '',
    last_name: '',
    email: '',
    gender: '',
    phone_number: '',
    password: '',
    confirm_password: '',
    address: '',
  })

  const [profileImage, setProfileImage] = useState(null)
  const [errors, setErrors] = useState({})
  const [message, setMessage] = useState('')
  const [registrationSuccess, setRegistrationSuccess] = useState(false)

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target

    // Phone number: allow digits only and maximum 10 digits
    const updatedValue =
      name === 'phone_number'
        ? value.replace(/\D/g, '').slice(0, 10)
        : value

    setFormData((previous) => ({
      ...previous,
      [name]: updatedValue,
    }))

    setErrors((previous) => ({
      ...previous,
      [name]: '',
      general: '',
    }))
  }

  // Handle profile image selection
  const handleImageChange = (e) => {
    setProfileImage(e.target.files[0] || null)

    setErrors((previous) => ({
      ...previous,
      profile_image: '',
    }))
  }

  // Validate registration details
  const validateForm = () => {
    const newErrors = {}

    const requiredFields = [
      'first_name',
      'last_name',
      'email',
      'gender',
      'phone_number',
      'password',
      'confirm_password',
    ]

    const hasEmptyRequiredField = requiredFields.some(
      (field) => !formData[field].trim()
    )

    if (hasEmptyRequiredField) {
      newErrors.general = 'Please fill all the required fields.'
    }

    // First name validation
    if (
      formData.first_name &&
      !/^[A-Za-z]{2,30}$/.test(formData.first_name)
    ) {
      newErrors.first_name =
        'First name must contain 2-30 letters only.'
    }

    // Last name validation
    if (
      formData.last_name &&
      !/^[A-Za-z]{2,30}$/.test(formData.last_name)
    ) {
      newErrors.last_name =
        'Last name must contain 2-30 letters only.'
    }

    // Email validation
    if (
      formData.email &&
      (formData.email.length > 300 ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
    ) {
      newErrors.email = 'Please enter a valid email address.'
    }

    // Gender validation
    if (
      formData.gender &&
      !['Male', 'Female'].includes(formData.gender)
    ) {
      newErrors.gender = 'Please select a valid gender.'
    }

    // Phone number validation
    if (
      formData.phone_number &&
      !/^[0-9]{10}$/.test(formData.phone_number)
    ) {
      newErrors.phone_number =
        'Phone number must contain exactly 10 digits.'
    }

    // Password validation
    if (
      formData.password &&
      !/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{6,20}$/.test(
        formData.password
      )
    ) {
      newErrors.password =
        'it must contains atleast 1 Lowercase,Uppercase,Special_charater with in 6-20 characters'
    }

    // Confirm password validation
    if (
      formData.confirm_password &&
      formData.password !== formData.confirm_password
    ) {
      newErrors.confirm_password = 'Passwords do not match.'
    }

    // Address validation
    if (formData.address.length > 1000) {
      newErrors.address = 'Address cannot exceed 1000 characters.'
    }

    // Profile image validation
    if (profileImage) {
      const allowedTypes = [
        'image/jpeg',
        'image/png',
        'image/gif',
      ]

      if (!allowedTypes.includes(profileImage.type)) {
        newErrors.profile_image =
          'Only JPG, PNG and GIF images are accepted.'
      } else if (
        profileImage.size < 50 * 1024 ||
        profileImage.size > 200 * 1024
      ) {
        newErrors.profile_image =
          'Image size must be between 50 KB and 200 KB.'
      }
    }

    setErrors(newErrors)

    return Object.keys(newErrors).length === 0
  }

  // Submit registration details to FastAPI
  const handleSubmit = async (e) => {
    e.preventDefault()
    setMessage('')

    if (!validateForm()) {
      return
    }

    const formDataToSend = new FormData()

    Object.entries(formData).forEach(([key, value]) => {
      formDataToSend.append(key, value)
    })

    if (profileImage) {
      formDataToSend.append('profile_image', profileImage)
    }

    try {
      const response = await fetch(
        'http://127.0.0.1:8000/users/register',
        {
          method: 'POST',
          body: formDataToSend,
        }
      )

      const result = await response.json()

      if (!response.ok) {
        const errorMessage =
          typeof result.detail === 'string'
            ? result.detail
            : 'Registration failed. Please check your details.'

        setMessage(errorMessage)
        return
      }

      // Registration successful: show success card
      setRegistrationSuccess(true)

      // Clear form data
      setFormData({
        first_name: '',
        last_name: '',
        email: '',
        gender: '',
        phone_number: '',
        password: '',
        confirm_password: '',
        address: '',
      })

      setProfileImage(null)
      setErrors({})
      e.target.reset()

    } catch (error) {
      setMessage(
        'Unable to connect to the server. Please try again.'
      )
    }
  }

  return (
    <div
      className={`registration-container ${
        registrationSuccess ? 'success-container' : ''
      }`}
    >

      {registrationSuccess ? (

        /* Registration success card */
        <div className="success-card" role="status">

          <div className="success-icon">
            ✓
          </div>

          <div className="thank-you-label">
            THANK YOU
          </div>

          <h2>
            Your Registration Is Successful!
          </h2>

          <p>
            Your details have been submitted successfully.
            Thank you for registering with BSE Tec.
          </p>

        </div>

      ) : (

        /* Registration form */
        <div className="registration-card">

          <h1>User Registration</h1>

          <p>
            Create your account by filling in the details below.
          </p>

          <form onSubmit={handleSubmit} noValidate>

            {/* API response message */}
            {message && (
              <p className="response-message" role="alert">
                {message}
              </p>
            )}

            {/* General required field message */}
            {errors.general && (
              <p className="error general-error" role="alert">
                {errors.general}
              </p>
            )}

            {/* First Name and Last Name */}
            <div className="form-row">

              <div className="form-group">
                <label htmlFor="first_name">First Name *</label>

                <input
                  id="first_name"
                  type="text"
                  name="first_name"
                  placeholder="Enter first name"
                  value={formData.first_name}
                  onChange={handleChange}
                />

                {errors.first_name && (
                  <small className="error">
                    {errors.first_name}
                  </small>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="last_name">Last Name *</label>

                <input
                  id="last_name"
                  type="text"
                  name="last_name"
                  placeholder="Enter last name"
                  value={formData.last_name}
                  onChange={handleChange}
                />

                {errors.last_name && (
                  <small className="error">
                    {errors.last_name}
                  </small>
                )}
              </div>

            </div>

            {/* Email */}
            <div className="form-group">
              <label htmlFor="email">Email Address *</label>

              <input
                id="email"
                type="email"
                name="email"
                placeholder="Enter your email address"
                value={formData.email}
                onChange={handleChange}
              />

              {errors.email && (
                <small className="error">
                  {errors.email}
                </small>
              )}
            </div>

            {/* Gender Radio Buttons */}
            <div className="form-group">
              <label>Gender *</label>

              <div className="gender-options">

                <label className="gender-option">
                  <input
                    type="radio"
                    name="gender"
                    value="Male"
                    checked={formData.gender === 'Male'}
                    onChange={handleChange}
                  />
                  <span>Male</span>
                </label>

                <label className="gender-option">
                  <input
                    type="radio"
                    name="gender"
                    value="Female"
                    checked={formData.gender === 'Female'}
                    onChange={handleChange}
                  />
                  <span>Female</span>
                </label>

              </div>

              {errors.gender && (
                <small className="error">
                  {errors.gender}
                </small>
              )}
            </div>

            {/* Phone Number */}
            <div className="form-group">
              <label htmlFor="phone_number">Phone Number *</label>

              <input
                id="phone_number"
                type="tel"
                name="phone_number"
                placeholder="Enter 10-digit phone number"
                value={formData.phone_number}
                onChange={handleChange}
                inputMode="numeric"
                maxLength={10}
              />

              {errors.phone_number && (
                <small className="error">
                  {errors.phone_number}
                </small>
              )}
            </div>

            {/* Password */}
            <div className="form-group">
              <label htmlFor="password">Password *</label>

              <input
                id="password"
                type="password"
                name="password"
                placeholder="Create a password"
                value={formData.password}
                onChange={handleChange}
              />

              {errors.password && (
                <small className="error">
                  {errors.password}
                </small>
              )}
            </div>

            {/* Confirm Password */}
            <div className="form-group">
              <label htmlFor="confirm_password">
                Confirm Password *
              </label>

              <input
                id="confirm_password"
                type="password"
                name="confirm_password"
                placeholder="Re-enter your password"
                value={formData.confirm_password}
                onChange={handleChange}
              />

              {errors.confirm_password && (
                <small className="error">
                  {errors.confirm_password}
                </small>
              )}
            </div>

            {/* Address */}
            <div className="form-group">
              <label htmlFor="address">Address</label>

              <textarea
                id="address"
                name="address"
                placeholder="123 example street"
                rows="3"
                value={formData.address}
                onChange={handleChange}
              />

              {errors.address && (
                <small className="error">
                  {errors.address}
                </small>
              )}
            </div>

            {/* Profile Image */}
            <div className="form-group">
              <label htmlFor="profile_image">
                Profile Picture
              </label>

              <input
                id="profile_image"
                type="file"
                name="profile_image"
                accept=".jpg,.jpeg,.png,.gif"
                onChange={handleImageChange}
              />

              {errors.profile_image && (
                <small className="error">
                  {errors.profile_image}
                </small>
              )}

              <small>
                Accepted formats: JPG, PNG and GIF (50-200 KB).
              </small>
            </div>

            {/* Register Button */}
            <button type="submit">
              Register
            </button>

          </form>
        </div>
      )}

    </div>
  )
}

export default App
