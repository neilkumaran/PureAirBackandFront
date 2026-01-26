/**
 * CSV Viewer and Upload Component
 * 
 * Features:
 * - Drag & drop or file select for CSV upload
 * - CSV preview with proper parsing (handles quoted fields)
 * - File validation (type, size, format)
 * - Submit to backend API
 */
import React, { useState, useCallback } from 'react';
import {
  Box,
  Paper,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  IconButton,
  Button,
  Alert,
} from '@mui/material';
import {
  CloudUpload as UploadIcon,
  Close as CloseIcon,
  InsertDriveFile as FileIcon,
  CheckCircle as CheckIcon,
  Refresh as SelectAnotherIcon,
  Send as SubmitIcon,
} from '@mui/icons-material';

const CSVViewer = () => {
  const [csvData, setCsvData] = useState(null);
  const [headers, setHeaders] = useState([]);
  const [fileName, setFileName] = useState('');
  const [selectedFile, setSelectedFile] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  /**
   * Parse a single CSV line, respecting quoted fields with commas
   * Example: "Last, First",25,"City, State" -> ["Last, First", "25", "City, State"]
   */
  const parseCSVLine = (line) => {
    const result = [];
    let current = '';
    let inQuotes = false;
    
    for (let i = 0; i < line.length; i++) {
      const char = line[i];
      const nextChar = line[i + 1];
      
      if (char === '"') {
        if (inQuotes && nextChar === '"') {
          // Escaped quote inside quoted field
          current += '"';
          i++; // Skip the next quote
        } else {
          // Toggle quote state
          inQuotes = !inQuotes;
        }
      } else if (char === ',' && !inQuotes) {
        // End of field
        result.push(current.trim());
        current = '';
      } else {
        current += char;
      }
    }
    
    // Push the last field
    result.push(current.trim());
    
    return result;
  };

  const parseCSV = (text) => {
    const lines = text.trim().split('\n').map(line => line.replace(/\r$/, ''));
    if (lines.length === 0) return { headers: [], data: [] };

    const headers = parseCSVLine(lines[0]);

    const data = lines.slice(1).map((line) => {
      return parseCSVLine(line);
    });

    return { headers, data };
  };

  // Handle file selection with validation
  const handleFile = (file) => {
    if (!file) return;
    
    setError('');
    
    // Validate file extension
    const validExtensions = ['.csv'];
    const fileExtension = file.name.toLowerCase().slice(file.name.lastIndexOf('.'));
    if (!validExtensions.includes(fileExtension)) {
      setError('Invalid file type. Please upload a CSV file only.');
      return;
    }
    
    // Validate MIME type (additional security check)
    const validMimeTypes = ['text/csv', 'application/csv', 'text/plain', 'application/vnd.ms-excel'];
    if (file.type && !validMimeTypes.includes(file.type)) {
      setError('Invalid file type. Please upload a CSV file only.');
      return;
    }
    
    // Validate file size (max 10MB)
    const maxSize = 10 * 1024 * 1024;
    if (file.size > maxSize) {
      setError('File too large. Maximum file size is 10MB.');
      return;
    }

    setFileName(file.name);
    setSelectedFile(file);
    setSubmitted(false);

    const reader = new FileReader();
    reader.onload = (e) => {
      const text = e.target.result;
      const { headers, data } = parseCSV(text);
      setHeaders(headers);
      setCsvData(data);
    };
    reader.readAsText(file);
  };

  const handleFileInput = (e) => {
    const file = e.target.files[0];
    handleFile(file);
  };

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    handleFile(file);
  }, []);

  const handleDragOver = useCallback((e) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const clearFile = () => {
    setCsvData(null);
    setHeaders([]);
    setFileName('');
    setSelectedFile(null);
    setError('');
    setSubmitted(false);
  };

  const handleSubmit = async () => {
    if (!selectedFile) {
      setError('No file selected');
      return;
    }
    
    setSubmitting(true);
    try {
      const formData = new FormData();
      formData.append('file', selectedFile);
      
      const response = await fetch('http://localhost:5000/api/upload', {
        method: 'POST',
        credentials: 'include',
        body: formData,
      });
      
      const data = await response.json();
      
      if (data.success) {
        setSubmitted(true);
        setSelectedFile(null);
      } else {
        setError(data.message || 'Failed to submit. Please try again.');
      }
    } catch (err) {
      setError('Failed to submit. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        background: '#f5f5f5',
        p: { xs: 2, md: 4 },
      }}
    >
      <Box sx={{ maxWidth: '1200px', mx: 'auto' }}>
        {/* Header */}
        <Typography
          variant="h4"
          sx={{
            color: '#1a1a1a',
            fontWeight: 600,
            textAlign: 'center',
            mb: 4,
            pt: 2,
          }}
        >
          Upload Volunteer Hours
        </Typography>

        {/* Error Alert */}
        {error && (
          <Alert 
            severity="error" 
            onClose={() => setError('')}
            sx={{ mb: 3, borderRadius: 2 }}
          >
            {error}
          </Alert>
        )}

        {/* Success Alert */}
        {submitted && (
          <Alert 
            severity="success" 
            sx={{ mb: 3, borderRadius: 2 }}
          >
            Your volunteer hours have been submitted successfully! They are now pending review.
          </Alert>
        )}

        {/* Upload Area */}
        {!csvData && (
          <Paper
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            sx={{
              p: { xs: 4, md: 6 },
              textAlign: 'center',
              borderRadius: 3,
              backgroundColor: 'rgba(255, 255, 255, 0.95)',
              border: `2px dashed ${isDragging ? '#4a5568' : 'rgba(0,0,0,0.2)'}`,
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              boxShadow: '0 8px 32px rgba(0, 0, 0, 0.15)',
              '&:hover': {
                borderColor: '#4a5568',
                backgroundColor: 'rgba(255, 255, 255, 1)',
              },
            }}
          >
            <input
              type="file"
              accept=".csv"
              onChange={handleFileInput}
              style={{ display: 'none' }}
              id="csv-upload"
            />
            <label htmlFor="csv-upload" style={{ cursor: 'pointer', display: 'block' }}>
              <Box
                sx={{
                  width: 80,
                  height: 80,
                  borderRadius: '50%',
                  backgroundColor: isDragging ? '#4a5568' : 'rgba(74, 85, 104, 0.1)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  mx: 'auto',
                  mb: 3,
                  transition: 'all 0.3s ease',
                }}
              >
                <UploadIcon
                  sx={{
                    fontSize: 40,
                    color: isDragging ? '#fff' : '#4a5568',
                  }}
                />
              </Box>
              <Typography
                variant="h6"
                sx={{
                  color: '#1a1a1a',
                  fontWeight: 600,
                  mb: 1,
                }}
              >
                Drop your CSV file here
              </Typography>
              <Typography variant="body2" sx={{ color: 'rgba(0,0,0,0.5)' }}>
                or click to browse from your computer
              </Typography>
              <Typography
                variant="caption"
                sx={{
                  display: 'block',
                  mt: 2,
                  color: 'rgba(0,0,0,0.4)',
                }}
              >
                Supports .csv files
              </Typography>
            </label>
          </Paper>
        )}

        {/* File Loaded State */}
        {csvData && (
          <>
          <Paper
            sx={{
              borderRadius: 3,
              backgroundColor: 'rgba(255, 255, 255, 0.95)',
              boxShadow: '0 8px 32px rgba(0, 0, 0, 0.15)',
              overflow: 'hidden',
            }}
          >
            {/* File Info Header */}
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                p: 2,
                borderBottom: '1px solid rgba(0,0,0,0.1)',
                backgroundColor: 'rgba(74, 85, 104, 0.05)',
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Box
                  sx={{
                    width: 40,
                    height: 40,
                    borderRadius: 2,
                    backgroundColor: '#4a5568',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <FileIcon sx={{ color: '#fff', fontSize: 20 }} />
                </Box>
                <Box>
                  <Typography variant="body1" sx={{ fontWeight: 600, color: '#1a1a1a' }}>
                    {fileName}
                  </Typography>
                  <Typography variant="caption" sx={{ color: 'rgba(0,0,0,0.5)' }}>
                    {csvData.length} rows · {headers.length} columns
                  </Typography>
                </Box>
                <CheckIcon sx={{ color: '#22c55e', fontSize: 20 }} />
              </Box>
              <IconButton
                onClick={clearFile}
                sx={{
                  color: 'rgba(0,0,0,0.4)',
                  '&:hover': {
                    color: '#ef4444',
                    backgroundColor: 'rgba(239, 68, 68, 0.1)',
                  },
                }}
              >
                <CloseIcon />
              </IconButton>
            </Box>

            {/* Table */}
            <TableContainer sx={{ maxHeight: '60vh' }}>
              <Table stickyHeader size="small">
                <TableHead>
                  <TableRow>
                    {headers.map((header, index) => (
                      <TableCell
                        key={index}
                        sx={{
                          backgroundColor: '#4a5568',
                          color: '#fff',
                          fontWeight: 600,
                          fontSize: '0.875rem',
                          borderBottom: 'none',
                          py: 1.5,
                        }}
                      >
                        {header}
                      </TableCell>
                    ))}
                  </TableRow>
                </TableHead>
                <TableBody>
                  {csvData.map((row, rowIndex) => (
                    <TableRow
                      key={rowIndex}
                      sx={{
                        '&:nth-of-type(odd)': {
                          backgroundColor: 'rgba(0,0,0,0.02)',
                        },
                        '&:hover': {
                          backgroundColor: 'rgba(0,0,0,0.05)',
                        },
                        transition: 'background-color 0.2s ease',
                      }}
                    >
                      {row.map((cell, cellIndex) => (
                        <TableCell
                          key={cellIndex}
                          sx={{
                            color: '#1a1a1a',
                            fontSize: '0.875rem',
                            py: 1.5,
                            borderBottom: '1px solid rgba(0,0,0,0.06)',
                          }}
                        >
                          {cell}
                        </TableCell>
                      ))}
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>

            {/* Empty State */}
            {csvData.length === 0 && (
              <Box sx={{ textAlign: 'center', py: 6 }}>
                <Typography variant="body1" sx={{ color: 'rgba(0,0,0,0.5)' }}>
                  No data rows found in this CSV file.
                </Typography>
              </Box>
            )}
          </Paper>

          {/* Action Buttons */}
          <Box 
            sx={{ 
              display: 'flex', 
              justifyContent: 'center', 
              gap: 2, 
              mt: 3,
              flexWrap: 'wrap',
            }}
          >
            <Button
              variant="outlined"
              startIcon={<SelectAnotherIcon />}
              onClick={clearFile}
              sx={{
                borderColor: '#4a5568',
                color: '#4a5568',
                textTransform: 'none',
                px: 3,
                py: 1.5,
                borderRadius: 2,
                '&:hover': {
                  borderColor: '#374151',
                  backgroundColor: 'rgba(74, 85, 104, 0.05)',
                },
              }}
            >
              Select Different File
            </Button>
            <Button
              variant="contained"
              startIcon={<SubmitIcon />}
              onClick={handleSubmit}
              disabled={submitting || submitted || csvData.length === 0}
              sx={{
                backgroundColor: '#22c55e',
                color: '#fff',
                textTransform: 'none',
                px: 4,
                py: 1.5,
                borderRadius: 2,
                '&:hover': {
                  backgroundColor: '#16a34a',
                },
                '&:disabled': {
                  backgroundColor: 'rgba(34, 197, 94, 0.5)',
                  color: 'rgba(255,255,255,0.7)',
                },
              }}
            >
              {submitting ? 'Submitting...' : submitted ? 'Submitted!' : 'Submit Hours'}
            </Button>
          </Box>
          </>
        )}
      </Box>
    </Box>
  );
};

export default CSVViewer;
