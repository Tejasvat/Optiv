

# AI Document Analysis & PII Masking System

A full-stack application that **analyzes uploaded documents and extracts meaningful insights while masking sensitive information (PII)**.

The system supports **PDF, PowerPoint, Excel, and Image files**, automatically generating:

* File description
* Key findings
* Sensitive data masking

The project combines **React (frontend), Flask (backend), and AI-based document analysis**.

---

This system:

1. Accepts document uploads
2. Extracts textual information
3. Masks Personally Identifiable Information (PII)
4. Uses AI to generate **file descriptions and key insights**

Supported file formats:

* PDF
* PPT / PPTX
* Excel (XLS / XLSX)
* Images (PNG / JPG)

---

# System Architecture

```
React Frontend
      │
      ▼
Flask API Server
      │
      ▼
Document Processing Layer
      │
      ├── PDF Processing
      ├── PowerPoint Processing
      ├── Excel Processing
      └── Image Processing
      │
      ▼
PII Masking Engine
      │
      ▼
AI Analysis Module
      │
      ▼
JSON Response (description + insights)
```

---

# Key Features

* Multi-format document analysis
* Automatic PII masking
* AI-generated document summaries
* File upload API
* Cross-origin frontend integration (React + Flask)
* Structured output including descriptions and key findings

---

# PII Detection

The system masks sensitive information using regex patterns such as:

| PII Type     | Example                                 |
| ------------ | --------------------------------------- |
| Email        | [user@email.com](mailto:user@email.com) |
| Employee ID  | EMP123                                  |
| Token Serial | HT-1234-AB                              |
| Full Names   | Mr. John Smith                          |
| Credit Card  | 1234 5678 9012 3456                     |

Example transformation:

```
John Smith → <FULL_NAME>
john@email.com → <EMAIL>
```

---

# Project Structure

```
project-root
│
├── frontend
│   ├── components/
│   ├── pages/
│   ├── App.jsx
│   └── index.js
│
├── backend
│   ├── app.py
│   ├── ai.py
│   ├── excel.py
│   ├── ppt.py
│   ├── new_pdf.py
│   ├── image.py
│   └── uploads/
│
├── requirements.txt
└── README.md
```

---

# Backend API

### Health Check

```
GET /
```

Response:

```
Flask server is running!
```

---

### Upload File

```
POST /upload
```

Supported formats:

```
pdf
ppt
pptx
xls
xlsx
jpg
png
```

Example response:

```json
{
 "filename": "report.pdf",
 "file_type": "PDF",
 "file_description": "Security audit report summarizing firewall logs and system access patterns.",
 "key_findings": [
   "Multiple failed login attempts detected",
   "Firewall rule misconfiguration identified"
 ]
}
```

---

# Installation

### Clone the repository

```
git clone https://github.com/yourusername/document-analysis-system
cd document-analysis-system
```

---

# Backend Setup

Install dependencies:

```
pip install -r requirements.txt
```

Run Flask server:

```
python app.py
```

Server runs on:

```
http://localhost:5000
```

---

# Frontend Setup

Navigate to frontend folder:

```
npm install
npm start
```

React app will run on:

```
http://localhost:3000
```




