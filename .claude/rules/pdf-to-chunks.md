---
paths:
  - "pdf_to_chunks.py"
---

# pdf_to_chunks.py conventions (BERT route, for when we get there)
- PyMuPDF primary, pdfplumber for tables only (no PyPDF2). bert-base-uncased tokenizer. 480-token chunks.
- Never lowercase / remove stopwords (BERT needs raw text). Scanned/encrypted → fail loudly.
