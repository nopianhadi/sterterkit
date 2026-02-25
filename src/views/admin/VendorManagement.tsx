import React, { useState } from 'react';
import {
  Box,
  Card,
  CardHeader,
  CardContent,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  InputAdornment,
  IconButton,
  Chip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  Grid,
  Switch,
  FormControlLabel,
} from '@mui/material';
import {
  Search as SearchIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Check as CheckIcon,
  Close as CloseIcon,
} from '@mui/icons-material';

interface Vendor {
  id: number;
  companyName: string;
  category: string;
  email: string;
  phoneNumber: string;
  isVerified: boolean;
  isActive: boolean;
  clients: number;
  revenue: number;
}

const VendorManagement: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [vendors, setVendors] = useState<Vendor[]>([
    {
      id: 1,
      companyName: 'Premium Photography',
      category: 'Photography',
      email: 'info@premiumphoto.com',
      phoneNumber: '+91 9876543210',
      isVerified: true,
      isActive: true,
      clients: 24,
      revenue: 245000,
    },
    {
      id: 2,
      companyName: 'Floral Designs',
      category: 'Florist',
      email: 'design@floral.com',
      phoneNumber: '+91 9876543211',
      isVerified: false,
      isActive: true,
      clients: 15,
      revenue: 150000,
    },
    {
      id: 3,
      companyName: 'Grand Caterers',
      category: 'Catering',
      email: 'info@grandcaterers.com',
      phoneNumber: '+91 9876543212',
      isVerified: true,
      isActive: false,
      clients: 32,
      revenue: 450000,
    },
  ]);
  const [openDialog, setOpenDialog] = useState(false);
  const [selectedVendor, setSelectedVendor] = useState<Vendor | null>(null);

  const handleViewDetails = (vendor: Vendor) => {
    setSelectedVendor(vendor);
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setSelectedVendor(null);
  };

  const handleVerifyVendor = (id: number) => {
    setVendors(
      vendors.map((v) =>
        v.id === id ? { ...v, isVerified: !v.isVerified } : v
      )
    );
  };

  const handleToggleActive = (id: number) => {
    setVendors(
      vendors.map((v) =>
        v.id === id ? { ...v, isActive: !v.isActive } : v
      )
    );
  };

  const handleDeleteVendor = (id: number) => {
    setVendors(vendors.filter((v) => v.id !== id));
  };

  const filteredVendors = vendors.filter(
    (vendor) =>
      vendor.companyName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      vendor.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      vendor.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <Box>
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          mb: 3,
        }}
      >
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 'bold', mb: 1 }}>
            Vendor Management
          </Typography>
          <Typography variant="body2" color="textSecondary">
            Verify and manage all vendors on the platform
          </Typography>
        </Box>
      </Box>

      <Card>
        <CardContent sx={{ pb: 0 }}>
          <TextField
            fullWidth
            placeholder="Search vendors by name, email, or category..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon />
                </InputAdornment>
              ),
            }}
            sx={{ mb: 2 }}
          />
        </CardContent>

        <TableContainer>
          <Table>
            <TableHead>
              <TableRow sx={{ backgroundColor: '#f5f5f5' }}>
                <TableCell sx={{ fontWeight: 'bold' }}>Company Name</TableCell>
                <TableCell sx={{ fontWeight: 'bold' }}>Category</TableCell>
                <TableCell sx={{ fontWeight: 'bold' }}>Email</TableCell>
                <TableCell sx={{ fontWeight: 'bold' }}>Clients</TableCell>
                <TableCell sx={{ fontWeight: 'bold' }}>Status</TableCell>
                <TableCell sx={{ fontWeight: 'bold' }} align="center">
                  Verified
                </TableCell>
                <TableCell sx={{ fontWeight: 'bold' }} align="center">
                  Active
                </TableCell>
                <TableCell sx={{ fontWeight: 'bold' }} align="right">
                  Actions
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredVendors.map((vendor) => (
                <TableRow key={vendor.id} hover>
                  <TableCell sx={{ fontWeight: 500 }}>{vendor.companyName}</TableCell>
                  <TableCell>{vendor.category}</TableCell>
                  <TableCell>{vendor.email}</TableCell>
                  <TableCell>{vendor.clients}</TableCell>
                  <TableCell>
                    <Chip
                      label={vendor.isActive ? 'Active' : 'Inactive'}
                      color={vendor.isActive ? 'success' : 'error'}
                      size="small"
                      variant="outlined"
                    />
                  </TableCell>
                  <TableCell align="center">
                    <IconButton
                      size="small"
                      color={vendor.isVerified ? 'success' : 'error'}
                      onClick={() => handleVerifyVendor(vendor.id)}
                    >
                      {vendor.isVerified ? <CheckIcon /> : <CloseIcon />}
                    </IconButton>
                  </TableCell>
                  <TableCell align="center">
                    <Switch
                      checked={vendor.isActive}
                      onChange={() => handleToggleActive(vendor.id)}
                      size="small"
                    />
                  </TableCell>
                  <TableCell align="right">
                    <IconButton
                      size="small"
                      color="primary"
                      onClick={() => handleViewDetails(vendor)}
                    >
                      <EditIcon />
                    </IconButton>
                    <IconButton
                      size="small"
                      color="error"
                      onClick={() => handleDeleteVendor(vendor.id)}
                    >
                      <DeleteIcon />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Card>

      {/* Vendor Details Dialog */}
      <Dialog open={openDialog} onClose={handleCloseDialog} maxWidth="md" fullWidth>
        <DialogTitle>{selectedVendor?.companyName}</DialogTitle>
        <DialogContent sx={{ pt: 2 }}>
          {selectedVendor && (
            <Grid container spacing={2}>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Company Name"
                  value={selectedVendor.companyName}
                  disabled
                  sx={{ mb: 2 }}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Category"
                  value={selectedVendor.category}
                  disabled
                  sx={{ mb: 2 }}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Email"
                  value={selectedVendor.email}
                  disabled
                  sx={{ mb: 2 }}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Phone"
                  value={selectedVendor.phoneNumber}
                  disabled
                  sx={{ mb: 2 }}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Total Clients"
                  value={selectedVendor.clients}
                  disabled
                  sx={{ mb: 2 }}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Total Revenue"
                  value={`₹${selectedVendor.revenue.toLocaleString()}`}
                  disabled
                  sx={{ mb: 2 }}
                />
              </Grid>
              <Grid item xs={12}>
                <FormControlLabel
                  control={
                    <Switch
                      checked={selectedVendor.isVerified}
                      onChange={() => handleVerifyVendor(selectedVendor.id)}
                    />
                  }
                  label="Verified Vendor"
                />
              </Grid>
              <Grid item xs={12}>
                <FormControlLabel
                  control={
                    <Switch
                      checked={selectedVendor.isActive}
                      onChange={() => handleToggleActive(selectedVendor.id)}
                    />
                  }
                  label="Active"
                />
              </Grid>
            </Grid>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDialog}>Close</Button>
          <Button variant="contained" onClick={handleCloseDialog}>
            Save Changes
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default VendorManagement;
