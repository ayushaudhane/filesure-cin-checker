# FileSure --- CIN & LLPIN Checker

**A browser-based tool to validate the structure of Indian Corporate
Identity Numbers (CINs) and decode the information contained in CINs and
LLPINs.**

[![Live
Demo](https://img.shields.io/badge/Live%20Demo-Open%20FileSure-2563eb?style=for-the-badge)](https://filesure-cin-checker-silk.vercel.app)
[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)](https://vite.dev/)
[![Deployment](https://img.shields.io/badge/Deployed%20on-Vercel-black?logo=vercel)](https://vercel.com/)

## Overview

FileSure helps users perform quick, browser-based structural checks on
Indian company identifiers. Paste one identifier or a list of
identifiers, run the validation, review decoded fields and validation
messages, and export the results as a CSV file.

The application is designed to make CIN and LLPIN formats easier to
understand while clearly distinguishing **format validation** from
verification against official government records.

## Live application

**[Open FileSure CIN
Checker](https://filesure-cin-checker-silk.vercel.app)**

## Features

-   **Bulk input:** Enter multiple CINs and LLPINs, one identifier per
    line (up to 500 entries per batch).
-   **CIN structure validation:** Checks the expected 21-character
    structure and validates individual sections.
-   **LLPIN format validation:** Checks the seven-character pattern in
    the form `AAA-1234`.
-   **Identifier decoding:** Displays available information such as
    listing indicator, state, incorporation year, company type and
    registration number for CINs.
-   **Detailed feedback:** Reports structural errors and informational
    warnings instead of stopping at the first issue.
-   **Results filtering:** View all, valid-format or invalid-format
    results.
-   **CSV export:** Download processed results, including errors and
    warnings.
-   **Copy results:** Copy a concise validation summary.
-   **Sample data:** Load example identifiers to explore the tool.
-   **Browser-based processing:** Validation is performed in the
    browser; no backend or database is required for the current
    functionality.

## Understanding the formats

### Corporate Identity Number (CIN)

A CIN is structured as a 21-character identifier:

  -------------------------------------------------------------------------
  Position                        Length Field            What FileSure
                                                          checks or
                                                          displays
  ---------------- --------------------- ---------------- -----------------
  1                                    1 Listing          `L` (listed) or
                                         indicator        `U` (unlisted)

  2--6                                 5 Industry code    Five-digit
                                                          numeric structure

  7--8                                 2 State code       Recognised
                                                          state/territory
                                                          code

  9--12                                4 Incorporation    Four-digit year
                                         year             within the
                                                          supported range

  13--15                               3 Company type     Three uppercase
                                         code             letters; known
                                                          codes are decoded

  16--21                               6 Registration     Six-digit numeric
                                         number           structure
  -------------------------------------------------------------------------

### LLP Identification Number (LLPIN)

The current LLPIN check recognises the structural pattern:

``` text
AAA-1234
```

FileSure identifies a matching value as an LLPIN. State, incorporation
year, listing status and industry code are not decoded from this format
by the application.

## Validation scope and limitations

Please read this before relying on a result:

-   **Format validation is not registry verification.** A structurally
    valid identifier is not proof that a company or LLP exists.
-   FileSure does **not** connect to the Ministry of Corporate Affairs
    (MCA) database or verify an entity's current registration or active
    status.
-   The five-digit CIN industry section is checked for numeric format.
    The application does not currently verify it against the complete
    official NIC classification.
-   Known company-type codes are decoded using the application's
    supported code list. An unrecognised three-letter code is reported
    as a warning requiring verification.
-   LLPIN validation currently checks the identifier's format only; it
    does not verify the LLP against MCA records.
-   Decoded fields may still be displayed when another part of a CIN is
    invalid. This helps users identify which sections could be read,
    while the overall result remains invalid if structural errors are
    present.

**Use FileSure as a format-checking and learning aid, not as a
substitute for official MCA verification or legal due diligence.**

## Tech stack

-   **React** --- user interface
-   **Vite** --- development server and production build
-   **JavaScript** --- validation and decoding logic
-   **CSS** --- application styling
-   **Lucide React** --- interface icons
-   **Vercel** --- deployment and hosting
-   **GitHub** --- source control

## Run locally

### Prerequisites

-   Node.js (a current LTS version is recommended)
-   npm

### Setup

1.  Clone the repository:

    ``` bash
    git clone https://github.com/ayushaudhane/filesure-cin-checker.git
    ```

2.  Open the project directory:

    ``` bash
    cd filesure-cin-checker
    ```

3.  Install dependencies:

    ``` bash
    npm install
    ```

4.  Start the development server:

    ``` bash
    npm run dev
    ```

5.  Open the local URL printed in your terminal (Vite commonly uses
    `http://localhost:5173`).

### Production build

To create a production build:

``` bash
npm run build
```

To preview the production build locally:

``` bash
npm run preview
```

## How to use

1.  Open the [FileSure live
    application](https://filesure-cin-checker-silk.vercel.app).
2.  Paste CINs or LLPINs into the input area, with one identifier per
    line.
3.  Select **Validate identifiers**.
4.  Review the validity status, decoded fields, errors and warnings.
5.  Use the result filters to focus on valid-format or invalid entries.
6.  Select **Export CSV** to download the results, or **Copy** for a
    short summary.

You can select **Try sample data** to load example values and explore
the interface.

## Project structure

``` text
filesure-cin-checker/
├── public/             # Static public assets
├── src/
│   ├── assets/         # Application assets
│   ├── App.jsx         # Main UI and identifier validation logic
│   ├── App.css         # Application styles
│   ├── index.css       # Global styles
│   └── main.jsx        # React application entry point
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## Example test inputs

The following are **illustrative test strings** for trying the
application's format checks. They should not be treated as confirmation
of real company records.

``` text
L17110MH1973PLC019786
U72900MH2020PTC123456
AAA-1234
INVALID123
U72900XX2020PTC123456
```

## Deployment

The project is connected to the GitHub repository and deployed on
Vercel. New commits pushed to the production branch can trigger a
deployment through the connected Git integration.

-   **Repository:** https://github.com/ayushaudhane/filesure-cin-checker
-   **Live URL:** https://filesure-cin-checker-silk.vercel.app

## Future improvements

Possible next steps include:

-   Add a verified, maintainable NIC code reference dataset.
-   Expand and document the supported company-type code reference.
-   Add optional MCA record lookup if an authorised and reliable
    integration is available.
-   Add automated unit tests for valid, invalid and boundary-case
    identifiers.
-   Improve accessibility and add more detailed downloadable reports.

## Author

**Ayusha Udhane**

B.Tech --- Information Technology

GitHub: [@ayushaudhane](https://github.com/ayushaudhane)

------------------------------------------------------------------------

*FileSure is an independent project. It is not an official MCA service
and is not affiliated with or endorsed by the Ministry of Corporate
Affairs, Government of India.*
