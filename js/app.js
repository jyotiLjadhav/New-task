const form = document.getElementById('workerForm');
const reportPreview = document.getElementById('reportPreview');
const painValue = document.getElementById('painValue');
const painLevel = document.getElementById('painLevel');
const dashboard = document.getElementById('dashboard');
const app = document.getElementById('app');
const startBtn = document.getElementById('startBtn');
const resetBtn = document.getElementById('resetBtn');
const sampleBtn = document.getElementById('sampleBtn');
const printBtn = document.getElementById('printBtn');
const generateBtn = document.getElementById('generateBtn');

function toggleSection(sectionId, shouldShow) {
  const section = document.getElementById(sectionId);
  if (!section) return;
  section.classList.toggle('hidden', !shouldShow);
}

function updateConditionalSections() {
  const returnedToWork = form.querySelector('input[name="returnedToWork"]:checked')?.value;
  const continueTreatment = form.querySelector('input[name="continueTreatment"]:checked')?.value;
  const doingExercise = form.querySelector('input[name="doingExercise"]:checked')?.value;

  toggleSection('returnDetails', returnedToWork === 'yes');
  toggleSection('treatmentDetails', continueTreatment === 'yes');
  toggleSection('exerciseDetails', doingExercise === 'yes');
}

function getFormValue(name) {
  const field = form.elements[name];
  if (!field) return '';
  if (field instanceof RadioNodeList) {
    return Array.from(field).find((item) => item.checked)?.value || '';
  }
  if (field.type === 'checkbox') {
    return field.checked ? 'on' : '';
  }
  return field.value;
}

function setFormValue(name, value) {
  const field = form.elements[name];
  if (!field) return;
  if (field instanceof RadioNodeList) {
    const radio = Array.from(field).find((item) => item.value === String(value));
    if (radio) radio.checked = true;
    return;
  }
  if (field.type === 'checkbox') {
    field.checked = Boolean(value);
    return;
  }
  field.value = value ?? '';
}

function collectWorkerData() {
  const worker = {
    workerName: getFormValue('workerName').toString().trim(),
    workerId: getFormValue('workerId').toString().trim(),
    claimNumber: getFormValue('claimNumber').toString().trim(),
    submittedDate: getFormValue('submittedDate').toString().trim(),
    returnedToWork: getFormValue('returnedToWork').toString() || 'no',
    returnDate: getFormValue('returnDate').toString().trim(),
    dutyType: getFormValue('dutyType').toString().trim(),
    hoursType: getFormValue('hoursType').toString().trim(),
    expectedReturnDate: getFormValue('expectedReturnDate').toString().trim(),
    employerContact: getFormValue('employerContact').toString().trim(),
    returnConcerns: getFormValue('returnConcerns').toString().trim(),
    recoveryStatus: getFormValue('recoveryStatus').toString() || 'fullyRecovered',
    recoveryComments: getFormValue('recoveryComments').toString().trim(),
    painLevel: Number(getFormValue('painLevel') || 5),
    continueTreatment: getFormValue('continueTreatment').toString() || 'no',
    providerName: getFormValue('providerName').toString().trim(),
    providerType: getFormValue('providerType').toString().trim(),
    medication: getFormValue('medication').toString().trim(),
    lastVisit: getFormValue('lastVisit').toString().trim(),
    nextVisit: getFormValue('nextVisit').toString().trim(),
    doingExercise: getFormValue('doingExercise').toString() || 'no',
    exerciseList: getFormValue('exerciseList').toString().trim(),
    additionalInformation: getFormValue('additionalInformation').toString().trim()
  };
  return worker;
}

function renderReport() {
  const worker = collectWorkerData();
  const pages = buildReport(worker);
  reportPreview.innerHTML = '';
  pages.forEach((page) => reportPreview.appendChild(page));
}

function fillFormData(worker) {
  const entries = Object.entries(worker);
  entries.forEach(([key, value]) => {
    setFormValue(key, value);
  });

  painValue.textContent = worker.painLevel || 5;
  painLevel.value = worker.painLevel || 5;
  updateConditionalSections();
}

function resetForm() {
  form.reset();
  painValue.textContent = '5';
  painLevel.value = '5';
  document.querySelectorAll('input[name="returnedToWork"]').forEach((radio) => {
    radio.checked = radio.value === 'no';
  });
  document.querySelectorAll('input[name="continueTreatment"]').forEach((radio) => {
    radio.checked = radio.value === 'no';
  });
  document.querySelectorAll('input[name="doingExercise"]').forEach((radio) => {
    radio.checked = radio.value === 'no';
  });
  document.querySelectorAll('input[name="recoveryStatus"]').forEach((radio) => {
    radio.checked = radio.value === 'fullyRecovered';
  });
  updateConditionalSections();
}

function handleGenerate() {
  if (!validateForm(form)) {
    return;
  }
  renderReport();
  app.classList.remove('hidden');
  dashboard.classList.add('hidden');
}

startBtn.addEventListener('click', () => {
  dashboard.classList.add('hidden');
  app.classList.remove('hidden');
});

generateBtn.addEventListener('click', handleGenerate);
resetBtn.addEventListener('click', resetForm);
sampleBtn.addEventListener('click', () => fillFormData(sampleWorker));
printBtn.addEventListener('click', () => window.print());

painLevel.addEventListener('input', () => {
  painValue.textContent = painLevel.value;
});

Array.from(form.querySelectorAll('input[type="radio"], input[type="range"]')).forEach((element) => {
  element.addEventListener('change', updateConditionalSections);
  element.addEventListener('input', updateConditionalSections);
});

form.addEventListener('input', updateConditionalSections);
form.addEventListener('change', updateConditionalSections);

resetForm();
renderReport();
