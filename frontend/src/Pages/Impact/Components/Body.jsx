import React, { useState } from 'react';
import { Box, Grid, Typography, Button, Modal } from '@mui/material';
import { motion } from 'framer-motion';

const sampleDocuments = [
  {
    id: 1,
    title: "Superintendent Dr Sutter's Endorsement",
    date: "Oct 2024",
    source: "PTHSD BOE",
    pdfUrl: `${window.location.origin}/Endorse to the Pure Air Project Inc..pdf`,
    imageUrl: `${window.location.origin}/sutter.webp`,
  },
  {
    id: 2,
    title: "Rockaway Meadow's Letter of Appreciation",
    date: "Dec 2024",
    source: "Rockaway Meadow Elementary School",
    pdfUrl: `${window.location.origin}/Letter_of_Appreciation.pdf`,
    imageUrl: `${window.location.origin}/rockmed.jpeg`,
  },
  {
    id: 3,
    title: "Parsippany Focus Article",
    date: "Oct 2024",
    source: "Page 8 of Parsippany Focus, Oct 2024 edition",
    pdfUrl: `${window.location.origin}/focus.pdf`,
    imageUrl: `${window.location.origin}/parfocus.jpeg  `,
    imageFit: 'contain',
  },
  {
    id: 4,
    title: "Patch Article",
    date: "Apr 2024",
    source: "Dangers Of Youth Vaping: Parsippany Teens Tackle Issue, Urge Awareness",
    websiteUrl: 'https://patch.com/new-jersey/parsippany/dangers-youth-vaping-parsippany-teens-tackle-issue-urge-awareness?fbclid=PAQ0xDSwMDhilleHRuA2FlbQIxMQABp-PZhMpPKjv13nIZ4lOYyIX_afmiox5cNgQ13hR0WRTnIp2cvlKrFiRfimOs_aem_F3cHu5GEVxujOrYz8A9hDQ',
    imageUrl: `${window.location.origin}/patch.jpg`,
    imageFit: 'contain',
  },
  {
    id: 5,
    title: "Parsippany Focus Article",
    date: "May 2024",
    source: "PHHS Students Discuss Dangers of Vaping",
    websiteUrl: 'https://parsippanyfocus.com/2024/05/12/phhs-students-discuss-dangers-of-vaping/?fbclid=PAQ0xDSwMDhh9leHRuA2FlbQIxMQABp_DLaElX1ls45RRBEiHfP5zRHdsBII-lI6KpKB32nBkf7Wzb9ivyJ3-IZGRL_aem_k5luycDPay_sC77l7fKrZQ',
    imageUrl: `${window.location.origin}/parfocus.jpeg  `,
    imageFit: 'contain',
  },
];

const DocumentBox = ({ document }) => {
  const [open, setOpen] = useState(false);
  const [thumbSrc, setThumbSrc] = useState(null);

  React.useEffect(() => {
    if (!document.pdfUrl && !document.imageUrl) {
      setThumbSrc(null);
      return;
    }

    const candidates = [];
    if (document.imageUrl) candidates.push(document.imageUrl);
    if (document.pdfUrl) {
      candidates.push(document.pdfUrl.replace(/\.pdf$/i, '.png'));
      candidates.push(document.pdfUrl.replace(/\.pdf$/i, '.jpg'));
    }

    let cancelled = false;

    const tryNext = (index) => {
      if (cancelled || index >= candidates.length) {
        if (!cancelled) setThumbSrc(null);
        return;
      }

      const url = candidates[index];
      const img = new Image();
      img.onload = () => {
        if (!cancelled) setThumbSrc(url);
      };
      img.onerror = () => {
        tryNext(index + 1);
      };
      img.src = url;
    };

    tryNext(0);

    return () => {
      cancelled = true;
    };
  }, [document.pdfUrl, document.imageUrl]);

  return (
    <motion.div
      whileHover={{ scale: 1.1, transition: { duration: 0.3 } }}
      className="bg-white rounded-lg shadow-lg p-6 overflow-hidden"
      style={{
        border: '5px solid #678a6b',
        transition: 'all 0.3s ease-in-out',
        height: 'auto',
      }}
    >
      <Typography variant="h5" sx={{ color: '#678a6b', mb: 1, fontWeight: 600 }}>
        {document.title}
      </Typography>
      <Typography variant="subtitle1" sx={{ color: '#8769ac', mb: 1 }}>
        {document.date}
      </Typography>
      <Typography variant="body2" sx={{ color: '#2c3e2e', mb: 2 }}>
        Source: {document.source}
      </Typography>

  <Box sx={{ height: { xs: 140, sm: 220, md: 320 }, transition: 'height 0.3s ease-in-out', mb: 2 }}>
        {thumbSrc ? (
          <a href={document.websiteUrl || document.pdfUrl} target="_blank" rel="noopener noreferrer">
            <img
              src={thumbSrc}
              alt={`${document.title} cover`}
              style={{
                width: '100%',
                height: '100%',
                objectFit: document.imageFit === 'contain' ? 'contain' : 'cover',
                borderRadius: 8,
                backgroundColor: document.id === 4 ? '#ffffff' : (document.imageFit === 'contain' ? '#000' : 'transparent'),
                padding: document.imageFit === 'contain' ? 8 : 0,
              }}
            />
          </a>
        ) : (
          <a href={document.websiteUrl || document.pdfUrl} target="_blank" rel="noopener noreferrer">
            <div
              style={{
                width: '100%',
                height: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: document.id === 4 ? '#ffffff' : 'linear-gradient(135deg,#e7d7fc,#f5f5f5)',
                borderRadius: 8,
                color: '#2c3e2e',
                padding: 12,
                textAlign: 'center',
              }}
            >
              <div>
                <div style={{ fontSize: 18, fontWeight: 700 }}>{document.title}</div>
                <div style={{ fontSize: 14, opacity: 0.8 }}>{document.source} • {document.date}</div>
                <div style={{ marginTop: 8, fontSize: 13, opacity: 0.9 }}>{document.websiteUrl ? 'Open website' : 'Click to open PDF'}</div>
              </div>
            </div>
          </a>
        )}
      </Box>

      <Button
        variant="contained"
        color="primary"
        sx={{ mt: 0 }}
        onClick={() => {
          if (document.websiteUrl) {
            window.open(document.websiteUrl, '_blank', 'noopener,noreferrer');
            return;
          }
          setOpen(true);
        }}
      >
        {document.websiteUrl ? 'Open Website' : 'View Full PDF'}
      </Button>

      <Modal open={open} onClose={() => setOpen(false)}>
        <Box
          sx={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: '80%',
            height: '80%',
            bgcolor: 'white',
            boxShadow: 24,
            p: 4,
            overflow: 'auto',
          }}
        >
          <iframe
            src={document.pdfUrl}
            title={document.title}
            width="100%"
            height="100%"
            style={{ border: 'none' }}
          />
          <Button variant="contained" color="secondary" sx={{ mt: 2 }} onClick={() => setOpen(false)}>
            Close
          </Button>
        </Box>
      </Modal>
    </motion.div>
  );
};

const Body = () => {
  return (
    <Box
      sx={{
        minHeight: '100vh',
        height: '50%',
        background: 'linear-gradient(135deg, #e7d7fc 0%, #f5f5f5 100%)',
        p: 4,
        display: 'flex',
        justifyContent: 'flex-start',
        alignItems: 'flex-start',
        position: 'relative',
      }}
    >
      <Grid container spacing={4}>
        {sampleDocuments.map((doc) => (
          <Grid item xs={12} md={6} lg={4} key={doc.id}>
            <DocumentBox document={doc} />
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default Body;