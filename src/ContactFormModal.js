import { useState, useRef } from 'react';
import styles from './ContactFormModal.module.css';
import ReCAPTCHA from 'react-google-recaptcha';

const ContactFormModal = ({ isOpen, onClose, language, translations }) => {
  const t = translations;
  const formRef = useRef();
  const recaptchaRef = useRef();

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    company: '',
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [captchaValue, setCaptchaValue] = useState(null);

  const validateForm = () => {
    const newErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = t.validation.fullNameRequired;
    }

    if (!formData.email.trim()) {
      newErrors.email = t.validation.emailRequired;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = t.validation.emailInvalid;
    }

    if (!formData.company.trim()) {
      newErrors.company = t.validation.companyRequired;
    }

    if (!captchaValue) {
      newErrors.captcha = t.validation.captchaRequired;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));

    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleCaptchaChange = (value) => {
    setCaptchaValue(value);
    if (errors.captcha) {
      setErrors(prev => ({ ...prev, captcha: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    setIsSubmitting(true);

    try {
      // Prepare form data for Formspree
      const formspreeData = {
        fullName: formData.fullName,
        email: formData.email,
        phone: formData.phone || 'ไม่ระบุ',
        company: formData.company,
        message: formData.message || 'ไม่มีข้อความเพิ่มเติม',
        language: language === 'th' ? 'ไทย' : 'English',
        _subject: `[Fello Trial] คำขอทดลองใช้งานจาก ${formData.fullName}`,
        _replyto: formData.email,
        _captcha: captchaValue
      };

      // Send to Formspree
      // Replace YOUR_FORM_ID with your actual Formspree form ID
      const response = await fetch('https://formspree.io/f/mzzjpvap', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(formspreeData)
      });

      if (response.ok) {
        // Success - close modal and show success message
        onClose(true);

        // Reset form
        setFormData({
          fullName: '',
          email: '',
          phone: '',
          company: '',
          message: ''
        });
        setCaptchaValue(null);
        if (recaptchaRef.current) {
          recaptchaRef.current.reset();
        }
      } else {
        const errorData = await response.json();
        console.error('Formspree error:', errorData);

        // Check if it's an activation error
        if (response.status === 403 || errorData.error === 'Activate your form') {
          alert('⚠️ กรุณา Activate Form ก่อน!\n\n1. ตรวจสอบอีเมล sarun.mono@gmail.com\n2. คลิกลิงก์ Activate จาก Formspree\n3. ลองส่งใหม่อีกครั้ง');
        }

        throw new Error(errorData.error || 'Form submission failed');
      }
    } catch (error) {
      console.error('Form submission error:', error);
      onClose(false);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className={styles.modalOverlay} onClick={() => onClose()}>
      <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
        <button className={styles.closeButton} onClick={() => onClose()}>
          ×
        </button>

        <h2 className={styles.modalTitle}>{t.title}</h2>
        <p className={styles.modalSubtitle}>{t.subtitle}</p>

        <form ref={formRef} onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.formGroup}>
            <label htmlFor="fullName">{t.form.fullName} *</label>
            <input
              type="text"
              id="fullName"
              name="fullName"
              value={formData.fullName}
              onChange={handleInputChange}
              placeholder={t.form.fullNamePlaceholder}
              className={errors.fullName ? styles.error : ''}
            />
            {errors.fullName && <span className={styles.errorMessage}>{errors.fullName}</span>}
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="email">{t.form.email} *</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              placeholder={t.form.emailPlaceholder}
              className={errors.email ? styles.error : ''}
            />
            {errors.email && <span className={styles.errorMessage}>{errors.email}</span>}
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="phone">{t.form.phone}</label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleInputChange}
              placeholder={t.form.phonePlaceholder}
            />
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="company">{t.form.company} *</label>
            <input
              type="text"
              id="company"
              name="company"
              value={formData.company}
              onChange={handleInputChange}
              placeholder={t.form.companyPlaceholder}
              className={errors.company ? styles.error : ''}
            />
            {errors.company && <span className={styles.errorMessage}>{errors.company}</span>}
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="message">{t.form.message}</label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleInputChange}
              placeholder={t.form.messagePlaceholder}
              rows="4"
            />
          </div>

          <div className={styles.captchaContainer}>
            <ReCAPTCHA
              ref={recaptchaRef}
              sitekey="6LeIxAcTAAAAAJcZVRqyHh71UMIEGNQ_MXjiZKhI" // Replace with your reCAPTCHA site key
              onChange={handleCaptchaChange}
              hl={language}
            />
            {errors.captcha && <span className={styles.errorMessage}>{errors.captcha}</span>}
          </div>

          <div className={styles.buttonGroup}>
            <button
              type="button"
              onClick={() => onClose()}
              className={styles.cancelButton}
              disabled={isSubmitting}
            >
              {t.form.cancel}
            </button>
            <button
              type="submit"
              className={styles.submitButton}
              disabled={isSubmitting}
            >
              {isSubmitting ? t.form.sending : t.form.submit}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ContactFormModal;