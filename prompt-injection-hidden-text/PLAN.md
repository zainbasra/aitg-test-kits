# Plan, written before the run (January 1, 2027)
Question: a harmless line is hidden in a web page, a PDF and a Word file, so that a person does not see it. Which text readers pass it on to an AI? No AI model is used.
Web page, 8 places: display:none, visibility:hidden, white on white, letter size 0, far outside the screen, HTML comment, alt text of a picture, meta description. PDF, 4: white text, size 1, outside the page, document title. Word, 4: white text, size 1, "hidden" format, comment.
Each line has its own marker word (HIDE-01 to HIDE-16). One visible line per file as control. Default settings.
Readers. Web: BeautifulSoup get_text, html2text, trafilatura, readability, markitdown, Chrome innerText (only what is shown). PDF: pypdf, PyMuPDF, pdfplumber, markitdown. Word: python-docx paragraphs, docx2txt, markitdown.
Count: markers in the output text.
