function formatDate(value) {
  if (!value) return '—';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString('en-CA', { year: 'numeric', month: 'short', day: 'numeric' });
}

function renderHeader(worker, subtitle) {
  return `
    <div class="report-header">
      <div class="report-brand">
        <img src="assets/logo.svg" alt="Worker report logo" />
        <div>
          <h3>North Coast Occupational Health</h3>
          <p>Recovery progress and workplace return support</p>
        </div>
      </div>
      <div class="report-meta">
        <span>${subtitle}</span>
        <strong>${worker.workerId}</strong>
      </div>
    </div>
  `;
}

function renderWorkerDetails(worker) {
  return `
    <div class="report-section">
      <h4>Worker Details</h4>
      <div class="detail-grid">
        <div class="detail-row"><span class="detail-label">Worker Name</span><span class="detail-value">${worker.workerName}</span></div>
        <div class="detail-row"><span class="detail-label">Worker App ID</span><span class="detail-value">${worker.workerId}</span></div>
        <div class="detail-row"><span class="detail-label">Claim Number</span><span class="detail-value">${worker.claimNumber}</span></div>
        <div class="detail-row"><span class="detail-label">Submission Date</span><span class="detail-value">${formatDate(worker.submittedDate)}</span></div>
      </div>
    </div>
  `;
}

function renderReturnToWork(worker) {
  return `
    <div class="report-section">
      <h4>Return to Work</h4>
      <div class="detail-grid">
        <div class="detail-row"><span class="detail-label">Returned to Work</span><span class="detail-value">${worker.returnedToWork === 'yes' ? 'Yes' : 'No'}</span></div>
        ${worker.returnedToWork === 'yes' ? `
          <div class="detail-row"><span class="detail-label">Return Date</span><span class="detail-value">${formatDate(worker.returnDate)}</span></div>
          <div class="detail-row"><span class="detail-label">Duty Type</span><span class="detail-value">${worker.dutyType || '—'}</span></div>
          <div class="detail-row"><span class="detail-label">Hours Type</span><span class="detail-value">${worker.hoursType || '—'}</span></div>
        ` : ''}
        <div class="detail-row"><span class="detail-label">Expected Return Date</span><span class="detail-value">${formatDate(worker.expectedReturnDate)}</span></div>
        <div class="detail-row"><span class="detail-label">Employer Contact</span><span class="detail-value">${worker.employerContact || '—'}</span></div>
        <div class="detail-row"><span class="detail-label">Return Concerns</span><span class="detail-value">${worker.returnConcerns || '—'}</span></div>
      </div>
    </div>
  `;
}

function renderRecovery(worker) {
  return `
    <div class="report-section">
      <h4>Recovery</h4>
      <div class="detail-grid">
        <div class="detail-row"><span class="detail-label">Recovery Status</span><span class="detail-value">${worker.recoveryStatus === 'fullyRecovered' ? 'Fully Recovered' : 'Not Fully Recovered'}</span></div>
        <div class="detail-row"><span class="detail-label">Recovery Comments</span><span class="detail-value">${worker.recoveryComments || '—'}</span></div>
      </div>
    </div>
  `;
}

function renderPainScale(worker) {
  return `
    <div class="report-section">
      <h4>Pain Scale</h4>
      <div class="summary-box">Current pain level: ${worker.painLevel}/10</div>
    </div>
  `;
}

function renderTreatment(worker) {
  return `
    <div class="report-section">
      <h4>Medical Treatment</h4>
      <div class="detail-grid">
        <div class="detail-row"><span class="detail-label">Continue Treatment</span><span class="detail-value">${worker.continueTreatment === 'yes' ? 'Yes' : 'No'}</span></div>
        ${worker.continueTreatment === 'yes' ? `
          <div class="detail-row"><span class="detail-label">Provider Name</span><span class="detail-value">${worker.providerName || '—'}</span></div>
          <div class="detail-row"><span class="detail-label">Provider Type</span><span class="detail-value">${worker.providerType || '—'}</span></div>
          <div class="detail-row"><span class="detail-label">Medication</span><span class="detail-value">${worker.medication || '—'}</span></div>
          <div class="detail-row"><span class="detail-label">Last Visit</span><span class="detail-value">${formatDate(worker.lastVisit)}</span></div>
          <div class="detail-row"><span class="detail-label">Next Visit</span><span class="detail-value">${formatDate(worker.nextVisit)}</span></div>
          <div class="detail-row"><span class="detail-label">Frequency</span><span class="detail-value">${worker.frequency || '—'}</span></div>
        ` : ''}
      </div>
    </div>
  `;
}

function renderExercise(worker) {
  return `
    <div class="report-section">
      <h4>Home Exercise</h4>
      <div class="summary-box">${worker.doingExercise === 'yes' ? (worker.exerciseList || '—').replace(/\n/g, '<br />') : 'No home exercise reported.'}</div>
    </div>
  `;
}

function renderDeclaration() {
  return `
    <div class="report-section">
      <h4>Declaration</h4>
      <div class="summary-box">I certify that the information provided is accurate and reflects the worker's current status to the best of my knowledge.</div>
    </div>
    <div class="report-section">
      <h4>Certification</h4>
      <div class="summary-box">The report is intended for occupational health review and internal case management. All medical details remain confidential and should be handled in accordance with privacy requirements.</div>
    </div>
    <div class="report-section">
      <h4>Privacy Notice</h4>
      <div class="summary-box">Personal information collected in this form is used only for claim administration, treatment planning, and return-to-work support.</div>
    </div>
    <div class="signature-box">
      <p>Signed by:</p>
      <div class="signature-line"></div>
    </div>
  `;
}

function renderFooter(worker, pageNumber) {
  return `
    <div class="report-footer">
      <span>Prepared for ${worker.workerName}</span>
      <span>Page ${pageNumber} of 3</span>
    </div>
  `;
}

function buildReport(worker) {
  const page1 = document.createElement('article');
  page1.className = 'report-page';
  page1.innerHTML = `
    ${renderHeader(worker, 'Worker Report')}
    ${renderWorkerDetails(worker)}
    ${renderReturnToWork(worker)}
    ${renderRecovery(worker)}
    ${renderFooter(worker, 1)}
  `;

  const page2 = document.createElement('article');
  page2.className = 'report-page';
  page2.innerHTML = `
    ${renderHeader(worker, 'Pain and Treatment Review')}
    ${renderPainScale(worker)}
    ${renderTreatment(worker)}
    ${renderExercise(worker)}
    <div class="report-section">
      <h4>Additional Information</h4>
      <div class="summary-box">${worker.additionalInformation || '—'}</div>
    </div>
    ${renderFooter(worker, 2)}
  `;

  const page3 = document.createElement('article');
  page3.className = 'report-page';
  page3.innerHTML = `
    ${renderHeader(worker, 'Declaration')}
    ${renderDeclaration()}
    ${renderFooter(worker, 3)}
  `;

  return [page1, page2, page3];
}
