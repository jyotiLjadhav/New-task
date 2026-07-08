function validateForm(form) {
  const errors = {};
  const requiredFields = ['workerName', 'workerId', 'claimNumber', 'submittedDate'];

  requiredFields.forEach((fieldName) => {
    const field = form.elements[fieldName];
    const value = field instanceof RadioNodeList ? '' : (field?.value || '').trim();
    if (!value) {
      errors[fieldName] = 'This field is required.';
    }
  });

  const submittedDateValue = form.elements.submittedDate?.value;
  if (submittedDateValue && Number.isNaN(new Date(submittedDateValue).getTime())) {
    errors.submittedDate = 'Please enter a valid date.';
  }

  const returnDate = form.elements.returnDate?.value;
  if (form.elements.returnedToWork?.value === 'yes' && returnDate && Number.isNaN(new Date(returnDate).getTime())) {
    errors.returnDate = 'Please enter a valid date.';
  }

  Object.entries(errors).forEach(([fieldName, message]) => {
    const errorNode = document.querySelector(`[data-error-for="${fieldName}"]`);
    if (errorNode) {
      errorNode.textContent = message;
    }
  });

  document.querySelectorAll('.error').forEach((node) => {
    const fieldName = node.getAttribute('data-error-for');
    if (!errors[fieldName]) {
      node.textContent = '';
    }
  });

  return Object.keys(errors).length === 0;
}
