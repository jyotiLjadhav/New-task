# Medical & Travel Expense Request Generator

## Project Overview

Medical & Travel Expense Request Generator is a web-based application used to create, manage, preview, and print employee medical expense claims.

The application allows users to enter worker information, medical expenses, transportation expenses, and automatically generate a professional A4 expense report.

---

# Features

## Dashboard

- Create Expense Report
- Load Sample Data


## Worker Information

The system collects:

- Worker Name
- Worker App ID
- Claim Number
- Submitted Date


## Medical Expense Sections

### Prescription Drugs

Features:

- Add multiple medicines
- Purchase date
- Prescription date
- Healthcare provider
- Amount


### Over Counter Drugs

Features:

- Add multiple OTC medicines
- Seller information
- Reason
- Amount


### Medical Supplies

Features:

- Add medical items
- Prescription status
- Provider
- Seller
- Amount


## Travel Expenses

### Parking

Stores:

- Healthcare address
- Appointment date
- Amount
- Meter information


### Mileage

Stores:

- Healthcare address
- Workplace address
- Round trip KM
- Provider


### Bus / Taxi

Stores:

- Starting location
- Destination
- Transport type
- Amount


---

# Report Generation

The application creates a two-page A4 report.

## Page 1

Contains:

- Report Header
- Worker Information
- Prescription Drugs
- OTC Drugs
- Medical Supplies


## Page 2

Contains:

- Parking
- Mileage
- Bus / Taxi
- Expense Totals
- Privacy Notice


---

# Technologies Used

## Frontend

- HTML5
- CSS3
- JavaScript ES6


## Browser APIs

- DOM Manipulation
- Window Print API


---

# Project Structure
