import React, { useState } from 'react';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogActions from '@mui/material/DialogActions';
import Typography from '@mui/material/Typography';
import withRoot from '../withRoot.jsx';

function Index() {
  const [open, setOpen] = useState(false);

  return (
    <div style={{ textAlign: 'center', paddingTop: 160 }}>
      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        aria-labelledby="password-dialog-title"
        aria-describedby="password-dialog-description"
      >
        <DialogTitle id="password-dialog-title">Super Secret Password</DialogTitle>
        <DialogContent>
          <DialogContentText id="password-dialog-description">1-2-3-4-5</DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button color="primary" onClick={() => setOpen(false)}>
            OK
          </Button>
        </DialogActions>
      </Dialog>
      <Typography variant="h4" gutterBottom>
        Material-UI
      </Typography>
      <Typography variant="subtitle1" gutterBottom>
        example project
      </Typography>
      <Button variant="contained" color="secondary" onClick={() => setOpen(true)}>
        Super Secret Password
      </Button>
    </div>
  );
}

export default withRoot(Index);
